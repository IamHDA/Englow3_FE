import {
  BlogModerationAction,
  BlogReportReason,
  BlogReportStatus,
  BlogTargetStatus,
  BlogTargetType,
  blogKeys,
  blogQueries,
  createQueryClient,
} from "@englow3/api";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { api } from "@/lib/api/client";

import { createAccountStore } from "../../../testing/accountStore";
import { renderInApp, resetLanguage } from "../../../testing/providers";

import { AdminBlogTargetView } from "./index";

const refresh = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  show: vi.fn(),
}));
const account = vi.hoisted(() => ({
  store: null as ReturnType<typeof createAccountStore> | null,
}));
vi.mock("@/features/account", async () => {
  const { useSyncExternalStore } = await import("react");
  return {
    useAccountProfile: () =>
      useSyncExternalStore(
        (listener) => account.store!.subscribe(listener),
        () => account.store!.get(),
      ),
  };
});
vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const AUTHOR = { userId: "author-1", displayName: "An", avatarUrl: null };

const TARGET = {
  targetType: BlogTargetType.POST,
  targetId: "p1",
  targetStatus: BlogTargetStatus.PUBLISHED,
  author: AUTHOR,
  content: {
    title: "A reported post",
    body: "Some text",
    postId: null,
    createdAt: "2026-11-16T03:00:00Z",
    images: [],
    tags: [],
  },
  reports: [
    {
      id: "r1",
      reason: BlogReportReason.SPAM,
      detail: null,
      status: BlogReportStatus.OPEN,
      resolutionNote: null,
      createdAt: "2026-11-16T04:00:00Z",
      resolvedAt: null,
      reporter: { userId: "rep-1", displayName: "Binh", avatarUrl: null },
    },
  ],
  actions: [],
};

let client = createQueryClient();

beforeEach(() => {
  client = createQueryClient();
  // The target is in the cache, and nothing asks for it again.
  client.setQueryDefaults(blogKeys.all, { staleTime: Infinity });
  client.setQueryData(blogKeys.adminTarget(BlogTargetType.POST, "p1"), TARGET);
  vi.clearAllMocks();
  refresh.mockClear();
  account.store = createAccountStore({
    profile: null,
    hasError: false,
    loading: true,
    refresh,
  });
});
afterEach(() => {
  resetLanguage();
  client.clear();
});

function draw(language: "vi" | "en" = "vi") {
  renderInApp(
    <QueryClientProvider client={client}>
      <AdminBlogTargetView type={BlogTargetType.POST} id="p1" />
    </QueryClientProvider>,
    language,
  );
}

const formControls = () => document.querySelectorAll('input[type="radio"]');
const skeletons = () => document.querySelectorAll(".mantine-Skeleton-root");

describe("AdminBlogTargetView: the form and whose content it is", () => {
  it("draws no form while the viewer's profile loads, only a placeholder - the content is already there", () => {
    draw();

    expect(formControls()).toHaveLength(0);
    expect(
      screen.queryByRole("button", { name: "Thực hiện" }),
    ).not.toBeInTheDocument();
    expect(skeletons().length).toBeGreaterThan(0);
    expect(screen.getByText("Some text")).toBeInTheDocument();
  });

  it("draws the form for somebody else's content once the profile arrives", () => {
    draw();

    act(() =>
      account.store!.set({ profile: { id: "moderator-1" }, loading: false }),
    );

    expect(formControls().length).toBeGreaterThan(0);
    expect(
      screen.getByRole("button", { name: "Thực hiện" }),
    ).toBeInTheDocument();
    expect(skeletons()).toHaveLength(0);
  });

  it.each(["vi", "en"] as const)(
    "says the content is the moderator's own, in %s, and draws no form, once the profile arrives",
    (language) => {
      draw(language);

      act(() =>
        account.store!.set({ profile: { id: AUTHOR.userId }, loading: false }),
      );

      expect(
        screen.getByText(
          /(tự kiểm duyệt nội dung của mình|moderate your own content)/,
        ),
      ).toBeInTheDocument();
      expect(formControls()).toHaveLength(0);
    },
  );

  it.each(["vi", "en"] as const)(
    "draws no form, and says why with a retry, when the profile failed to load, in %s",
    (language) => {
      draw(language);

      act(() => account.store!.set({ hasError: true, loading: false }));

      expect(formControls()).toHaveLength(0);
      expect(
        screen.getByText(
          /(Chưa xác định được tài khoản|Could not tell who you are)/,
        ),
      ).toBeInTheDocument();
      act(() => {
        screen.getByRole("button", { name: /(Thử lại|Try again)/ }).click();
      });
      expect(refresh).toHaveBeenCalledTimes(1);
    },
  );

  it("draws the form after a failed profile loads on retry", () => {
    draw();
    act(() => account.store!.set({ hasError: true, loading: false }));
    expect(formControls()).toHaveLength(0);

    act(() =>
      account.store!.set({ profile: { id: "moderator-1" }, hasError: false }),
    );

    expect(formControls().length).toBeGreaterThan(0);
  });
});

/** The queue, held open the way the page behind a target would hold it. */
function QueueOpen() {
  useQuery(blogQueries.adminQueue(api));
  return null;
}

describe("AdminBlogTargetView: acting on the content", () => {
  it("sends the action, shows the content as the answer says it now, and asks the queue on screen again", async () => {
    const moderated = { ...TARGET, targetStatus: BlogTargetStatus.HIDDEN };
    mocks.get.mockResolvedValue(
      answer(200, {
        items: [],
        page: 0,
        size: 20,
        totalItems: 0,
        totalPages: 0,
      }),
    );
    mocks.post.mockResolvedValue(answer(200, moderated));
    account.store = createAccountStore({
      profile: { id: "moderator-1" },
      hasError: false,
      loading: false,
      refresh,
    });
    const user = userEvent.setup();
    renderInApp(
      <QueryClientProvider client={client}>
        <QueueOpen />
        <AdminBlogTargetView type={BlogTargetType.POST} id="p1" />
      </QueryClientProvider>,
    );
    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(1));
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/blog/queue",
      expect.anything(),
    );

    await user.click(screen.getByRole("radio", { name: /^Ẩn/ }));
    await user.type(screen.getByLabelText(/^Lý do/), "Spam links");
    await user.click(screen.getByRole("button", { name: "Thực hiện" }));

    await waitFor(() =>
      expect(mocks.show).toHaveBeenCalledWith({
        color: "teal",
        message: "Đã xử lý.",
      }),
    );
    // The type is in the path in lower case; the action and reason are the body.
    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/blog/targets/{type}/{id}/actions",
      {
        params: { path: { type: "post", id: "p1" } },
        body: { action: BlogModerationAction.HIDE, reason: "Spam links" },
      },
    );
    expect(
      client.getQueryData(blogKeys.adminTarget(BlogTargetType.POST, "p1")),
    ).toEqual(moderated);
    // The queue on screen was asked again, the target was not.
    await waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(2));
    expect(mocks.get.mock.calls.map(([path]) => path)).toEqual([
      "/api/admin/blog/queue",
      "/api/admin/blog/queue",
    ]);
  });

  it("shows nothing as done when the backend refuses", async () => {
    mocks.post.mockResolvedValue(
      answer(403, { code: "BLOG_MODERATION_OWN_CONTENT" }),
    );
    account.store = createAccountStore({
      profile: { id: "moderator-1" },
      hasError: false,
      loading: false,
      refresh,
    });
    const user = userEvent.setup();
    draw();

    await user.click(screen.getByRole("radio", { name: /^Ẩn/ }));
    await user.type(screen.getByLabelText(/^Lý do/), "Spam links");
    await user.click(screen.getByRole("button", { name: "Thực hiện" }));

    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
    expect(mocks.show).not.toHaveBeenCalled();
    expect(
      client.getQueryData(blogKeys.adminTarget(BlogTargetType.POST, "p1")),
    ).toEqual(TARGET);
  });
});
