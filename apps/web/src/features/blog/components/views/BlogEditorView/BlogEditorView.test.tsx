import { blogKeys, createQueryClient, type BlogPost } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { post } from "../../../testing/cacheFixtures";
import { renderInApp, resetLanguage } from "../../../testing/providers";
import { refusal } from "../../../testing/refusals";

import { BlogEditorView } from "./index";

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  push: vi.fn(),
  show: vi.fn(),
}));

vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post, PUT: mocks.put },
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("@mantine/notifications", () => ({
  notifications: { show: mocks.show },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const CATALOGUE = {
  skills: ["LISTENING", "WRITING"],
  levels: ["A1"],
  certificates: ["IELTS"],
};

/** A post its viewer may edit - the default; a test that wants otherwise says so. */
const editable = (change: Partial<BlogPost> = {}) =>
  post("p1", { canEdit: true, ...change });

function backend(existing: () => unknown = () => answer(200, editable())) {
  mocks.get.mockImplementation(async (path: string) => {
    if (path === "/api/blog/tags") return answer(200, CATALOGUE);
    if (path === "/api/blog/posts/{id}") return existing();
    throw new Error(`unexpected read of ${path}`);
  });
}

const reads = (path: string) =>
  mocks.get.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();

function draw(postId?: string) {
  return renderInApp(
    <QueryClientProvider client={client}>
      <BlogEditorView postId={postId} />
    </QueryClientProvider>,
  );
}

const titleBox = () => screen.getByRole("textbox", { name: /^Tiêu đề/ });
const bodyBox = () => screen.getByRole("textbox", { name: "Nội dung" });

beforeEach(() => {
  client = createQueryClient();
  vi.clearAllMocks();
  backend();
  URL.createObjectURL = vi.fn(() => "blob:http://localhost/preview-1");
  URL.revokeObjectURL = vi.fn();
});
afterEach(() => {
  resetLanguage();
  client.clear();
});

describe("BlogEditorView: a new post", () => {
  it("reads the tag words once and no post", async () => {
    draw();

    await screen.findByRole("button", { name: "Đăng bài" });
    await waitFor(() => expect(reads("/api/blog/tags")).toHaveLength(1));
    expect(reads("/api/blog/posts/{id}")).toHaveLength(0);
  });

  it("publishes, keeps the new post for the page it opens, and opens that page", async () => {
    const user = userEvent.setup();
    mocks.post.mockResolvedValue(
      answer(201, post("new-1", { title: "Hello", body: "World" })),
    );
    draw();

    await user.type(
      await screen.findByRole("textbox", { name: /^Tiêu đề/ }),
      "Hello",
    );
    await user.type(bodyBox(), "World");
    await user.click(screen.getByRole("button", { name: "Đăng bài" }));

    await waitFor(() => expect(mocks.push).toHaveBeenCalledWith("/blog/new-1"));
    expect(mocks.post).toHaveBeenCalledWith("/api/blog/posts", {
      body: { title: "Hello", body: "World", tags: [] },
    });
    expect(client.getQueryData(blogKeys.postDetail("new-1"))).toMatchObject({
      title: "Hello",
    });
    expect(mocks.show).toHaveBeenCalledTimes(1);
  });
});

describe("BlogEditorView: editing a post", () => {
  it("reads the post once, for the editor, and opens the form on it", async () => {
    draw("p1");

    expect(await screen.findByDisplayValue("Post p1")).toBeInTheDocument();
    expect(reads("/api/blog/posts/{id}")).toHaveLength(1);
    expect(reads("/api/blog/posts/{id}")[0]?.[1].params).toEqual({
      path: { id: "p1" },
    });
  });

  it("does not start from the copy a reader left in the cache", async () => {
    client.setQueryData(
      blogKeys.postDetail("p1"),
      post("p1", { title: "Stale" }),
    );
    draw("p1");

    expect(await screen.findByDisplayValue("Post p1")).toBeInTheDocument();
    expect(screen.queryByDisplayValue("Stale")).not.toBeInTheDocument();
  });

  it("saves against the version it opened at and puts the saved post where the post page looks", async () => {
    const user = userEvent.setup();
    backend(() => answer(200, editable({ version: 4 })));
    mocks.put.mockResolvedValue(
      answer(200, post("p1", { title: "Post p1 again", version: 5 })),
    );
    draw("p1");

    const title = await screen.findByDisplayValue("Post p1");
    await user.type(title, " again");
    await user.click(screen.getByRole("button", { name: "Lưu thay đổi" }));

    await waitFor(() => expect(mocks.push).toHaveBeenCalledWith("/blog/p1"));
    expect(mocks.put).toHaveBeenCalledWith("/api/blog/posts/{id}", {
      params: { path: { id: "p1" } },
      body: { title: "Post p1 again", body: "Body", tags: [], version: 4 },
    });
    expect(client.getQueryData(blogKeys.postDetail("p1"))).toMatchObject({
      version: 5,
    });
  });

  it("says the post changed, keeps the text, and reloads it only when asked", async () => {
    const user = userEvent.setup();
    backend(() => answer(200, editable({ version: 4 })));
    mocks.put.mockRejectedValue(refusal("CONTENT_CHANGED", "CONFLICT"));
    draw("p1");

    const title = await screen.findByDisplayValue("Post p1");
    await user.type(title, " mine");
    await user.click(screen.getByRole("button", { name: "Lưu thay đổi" }));
    expect(
      await screen.findByText(/Bài đã thay đổi từ lúc bạn mở/),
    ).toBeInTheDocument();
    expect(reads("/api/blog/posts/{id}")).toHaveLength(1);
    expect(titleBox()).toHaveValue("Post p1 mine");

    backend(() =>
      answer(
        200,
        post("p1", { title: "Their title", version: 6, canEdit: true }),
      ),
    );
    await user.click(screen.getByRole("button", { name: "Tải lại bài" }));
    await user.click(
      await screen.findByRole("button", { name: "Tải lại, bỏ bản đang sửa" }),
    );

    expect(await screen.findByDisplayValue("Their title")).toBeInTheDocument();
    expect(reads("/api/blog/posts/{id}")).toHaveLength(2);
  });

  it("says a post that may not be edited cannot be, and shows no form", async () => {
    backend(() => answer(200, post("p1", { canEdit: false })));
    draw("p1");

    expect(
      await screen.findByText("Bạn không thể sửa bài này"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Lưu thay đổi" }),
    ).not.toBeInTheDocument();
  });

  it("offers a retry when the post cannot be read, and opens the form once it can", async () => {
    const user = userEvent.setup();
    backend(() => answer(503, {}));
    draw("p1");

    const retry = await screen.findByRole("button", { name: /Thử lại/ });
    backend();
    await user.click(retry);

    expect(await screen.findByDisplayValue("Post p1")).toBeInTheDocument();
  });

  it("keeps nothing of the post once the page is left", async () => {
    const view = draw("p1");
    await screen.findByDisplayValue("Post p1");
    expect(client.getQueryData(blogKeys.postForEdit("p1"))).toBeDefined();

    view.unmount();

    await waitFor(() =>
      expect(client.getQueryData(blogKeys.postForEdit("p1"))).toBeUndefined(),
    );
  });
});
