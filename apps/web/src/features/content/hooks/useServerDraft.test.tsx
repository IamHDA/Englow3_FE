import {
  createQueryClient,
  newAuthoringDocument,
  toSaveAuthoring,
  type AuthoringDocument,
} from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthContext } from "@/features/auth/context";
import { useServerDraft } from "./useServerDraft";

const mocks = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn() }));
vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, PUT: mocks.put },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const saved = (version: number) =>
  answer(200, { version, savedAt: "2026-12-09T10:00:00Z" });
const changed = () => answer(409, { code: "CONTENT_CHANGED" });

const DEVICE_COPY = "englow3-form:staff:autosave:FLASHCARD_SET:new";
const DELAY = 1500;
const RETRY = 30_000;

/** A new flashcard set the author has given a name. */
const named = (name: string): AuthoringDocument => {
  const set = newAuthoringDocument("FLASHCARD_SET");
  return { ...set, metadata: { ...set.metadata, name } };
};
/** What a save sends for it, and what a request carries of it. */
const bodyOf = (name: string) => toSaveAuthoring(named(name));
/** What the nth write sent, as the client was handed it. */
const sent = (call = 0) => mocks.put.mock.calls[call]?.[1].body;

let client = createQueryClient();
const wrapper = ({ children }: { children: ReactNode }) => (
  <AuthContext.Provider
    value={{
      isSigningOut: false,
      session: { userId: "staff", email: null, role: "STAFF" },
      signOut: async () => {},
    }}
  >
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  </AuthContext.Provider>
);

const onReload = vi.fn();
/** The editor holds `value`; the server holds the new set, as when there is no autosave. */
function renderDraft(enabled = true) {
  return renderHook(
    ({ value }: { value: AuthoringDocument }) =>
      useServerDraft({
        kind: "FLASHCARD_SET",
        contentId: null,
        value,
        server: { version: null, document: bodyOf("") },
        enabled,
        onReload,
      }),
    { wrapper, initialProps: { value: named("") } },
  );
}
const type = (hook: ReturnType<typeof renderDraft>, name: string) =>
  hook.rerender({ value: named(name) });
/** Lets the clock run, and the requests that settle on the way. */
const elapse = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  mocks.get.mockReset();
  mocks.put.mockReset();
  onReload.mockReset();
  client = createQueryClient();
});
afterEach(() => {
  vi.useRealTimers();
  client.clear();
});

describe("autosaving to the server", () => {
  it("sends the document once the author has stopped typing for a second and a half", async () => {
    mocks.put.mockResolvedValue(saved(0));
    const hook = renderDraft();

    type(hook, "Foo");
    await elapse(DELAY - 1);
    expect(mocks.put).not.toHaveBeenCalled();
    type(hook, "Food");
    await elapse(DELAY - 1);
    expect(mocks.put).not.toHaveBeenCalled();
    await elapse(1);

    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(mocks.put).toHaveBeenCalledWith(
      "/api/admin/authoring-drafts/{type}/{contentId}",
      expect.objectContaining({
        params: { path: { type: "FLASHCARD_SET", contentId: "new" } },
      }),
    );
    expect(sent()).toEqual({ version: undefined, document: bodyOf("Food") });
    expect(hook.result.current.status).toBe("saved");
    expect(hook.result.current.savedAt).toEqual(
      new Date("2026-12-09T10:00:00Z"),
    );
    expect(hook.result.current.unsynced).toBe(false);
  });

  it("sends nothing for a document the server already holds", async () => {
    const hook = renderDraft();

    type(hook, "Food");
    type(hook, "");
    await elapse(DELAY * 2);

    expect(mocks.put).not.toHaveBeenCalled();
    expect(hook.result.current.unsynced).toBe(false);
  });

  it("does not send a second request while one is in flight, and quotes the version the first returned", async () => {
    let finish!: (value: unknown) => void;
    mocks.put
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = resolve;
          }),
      )
      .mockResolvedValueOnce(saved(2));
    const hook = renderDraft();

    type(hook, "First");
    await elapse(DELAY);
    type(hook, "Second");
    await elapse(DELAY * 2);
    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(hook.result.current.status).toBe("saving");

    await act(async () => finish(saved(1)));
    await elapse(0);

    expect(mocks.put).toHaveBeenCalledTimes(2);
    expect(sent(1)).toEqual({ version: 1, document: bodyOf("Second") });
    expect(hook.result.current.status).toBe("saved");
  });

  it("sends what is left when asked to flush, waiting for the request in flight", async () => {
    let finish!: (value: unknown) => void;
    mocks.put
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = resolve;
          }),
      )
      .mockResolvedValueOnce(saved(2));
    const hook = renderDraft();
    type(hook, "First");
    await elapse(DELAY);
    type(hook, "Second");

    let flushed!: Promise<boolean>;
    act(() => {
      flushed = hook.result.current.flush();
    });
    await act(async () => finish(saved(1)));

    await expect(flushed).resolves.toBe(true);
    expect(mocks.put).toHaveBeenCalledTimes(2);
    expect(sent(1).document).toEqual(bodyOf("Second"));
  });

  it("sends nothing while the editor is read-only", async () => {
    const hook = renderDraft(false);

    type(hook, "Food");
    await elapse(DELAY * 2);

    expect(mocks.put).not.toHaveBeenCalled();
  });

  it("forgets the autosave after the draft was saved, so that no stale write follows it", async () => {
    mocks.put.mockResolvedValue(saved(5));
    const hook = renderDraft();
    type(hook, "Food");
    await elapse(DELAY);
    type(hook, "Food again");

    act(() => hook.result.current.reset());
    await elapse(DELAY * 2);

    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(hook.result.current.unsynced).toBe(false);
    type(hook, "Another");
    await elapse(DELAY);
    expect(sent(1).version).toBeUndefined();
  });
});

describe("another tab writes first", () => {
  it("stops sending when the server says the autosave changed", async () => {
    mocks.put.mockResolvedValue(changed());
    const hook = renderDraft();

    type(hook, "Food");
    await elapse(DELAY);
    expect(hook.result.current.status).toBe("conflict");

    type(hook, "Food and drink");
    await elapse(DELAY * 3);
    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(hook.result.current.unsynced).toBe(true);
  });

  it("overwrites by reading the version the other tab left and writing over it", async () => {
    mocks.put.mockResolvedValueOnce(changed()).mockResolvedValueOnce(saved(8));
    mocks.get.mockResolvedValue(
      answer(200, {
        version: 7,
        savedAt: "2026-12-09T09:00:00Z",
        document: {},
      }),
    );
    const hook = renderDraft();
    type(hook, "Food");
    await elapse(DELAY);

    await act(() => hook.result.current.resolveConflict("overwrite"));

    expect(mocks.get).toHaveBeenCalledTimes(1);
    expect(sent(1)).toEqual({ version: 7, document: bodyOf("Food") });
    expect(hook.result.current.status).toBe("saved");
    expect(onReload).not.toHaveBeenCalled();
  });

  it("leaves the conflict standing when the other tab's version cannot be read", async () => {
    mocks.put.mockResolvedValue(changed());
    mocks.get.mockRejectedValue(new TypeError("Failed to fetch"));
    const hook = renderDraft();
    type(hook, "Food");
    await elapse(DELAY);

    await act(async () => {
      await expect(
        hook.result.current.resolveConflict("overwrite"),
      ).rejects.toThrow();
    });

    expect(hook.result.current.status).toBe("conflict");
    expect(mocks.put).toHaveBeenCalledTimes(1);
  });

  it("hands the choice to reload on to the editor", async () => {
    const hook = renderDraft();

    await act(() => hook.result.current.resolveConflict("reload"));

    expect(onReload).toHaveBeenCalledTimes(1);
    expect(mocks.put).not.toHaveBeenCalled();
  });
});

describe("the server cannot be reached", () => {
  it("keeps a copy on this device and sends the document again later, then drops the copy", async () => {
    mocks.put
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(saved(0));
    const hook = renderDraft();

    type(hook, "Food");
    await elapse(DELAY);

    expect(hook.result.current.status).toBe("error");
    expect(JSON.parse(localStorage.getItem(DEVICE_COPY) ?? "null")).toEqual({
      at: expect.any(Number),
      document: bodyOf("Food"),
    });

    await elapse(RETRY);

    expect(mocks.put).toHaveBeenCalledTimes(2);
    expect(sent(1)).toEqual(sent(0));
    expect(hook.result.current.status).toBe("saved");
    expect(localStorage.getItem(DEVICE_COPY)).toBeNull();
  });

  it("keeps trying for as long as it stays out of reach", async () => {
    mocks.put.mockRejectedValue(new TypeError("Failed to fetch"));
    const hook = renderDraft();
    type(hook, "Food");

    await elapse(DELAY);
    await elapse(RETRY);
    await elapse(RETRY);

    expect(mocks.put).toHaveBeenCalledTimes(3);
    expect(hook.result.current.status).toBe("error");
  });

  it("does not keep trying on its own when the server refused the document", async () => {
    mocks.put.mockResolvedValue(
      answer(400, { code: "AUTHORING_DRAFT_TOO_LARGE" }),
    );
    const hook = renderDraft();
    type(hook, "Food");

    await elapse(DELAY);
    await elapse(RETRY * 2);

    expect(mocks.put).toHaveBeenCalledTimes(1);
    expect(hook.result.current.status).toBe("error");
    expect(localStorage.getItem(DEVICE_COPY)).toBeNull();
  });
});

describe("leaving the page", () => {
  const leave = () => {
    const event = new Event("beforeunload", { cancelable: true });
    window.dispatchEvent(event);
    return event.defaultPrevented;
  };

  it("asks only while the server lacks changes", async () => {
    mocks.put.mockResolvedValue(saved(0));
    const hook = renderDraft();
    expect(leave()).toBe(false);

    type(hook, "Food");
    expect(leave()).toBe(true);

    await elapse(DELAY);
    expect(leave()).toBe(false);
  });

  it("asks before a way out that is not a link, and not when there is nothing to lose", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const close = vi.fn();
    const hook = renderDraft();

    act(() => hook.result.current.confirmClose(close));
    expect(confirm).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalledTimes(1);

    type(hook, "Food");
    act(() => hook.result.current.confirmClose(close));
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(close).toHaveBeenCalledTimes(1);

    confirm.mockReturnValue(true);
    act(() => hook.result.current.confirmClose(close));
    expect(close).toHaveBeenCalledTimes(2);
  });
});
