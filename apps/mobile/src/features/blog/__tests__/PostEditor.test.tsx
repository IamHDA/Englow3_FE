import { blogKeys, createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import EditBlogPostScreen from "@/app/(app)/blog/[postId]/edit";

import { PostEditor } from "../PostEditor";

const mockGet = jest.fn(),
  mockPost = jest.fn(),
  mockPut = jest.fn(),
  mockReplace = jest.fn(),
  mockBack = jest.fn(),
  mockPick = jest.fn(),
  mockUpload = jest.fn();
jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
    PUT: (...args: unknown[]) => mockPut(...args),
  },
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: {
    replace: (...args: unknown[]) => mockReplace(...args),
    back: () => mockBack(),
  },
  useLocalSearchParams: () => ({ postId: "p1" }),
}));
jest.mock("@/lib/pickImage", () => ({
  pickImage: (...args: unknown[]) => mockPick(...args),
}));
jest.mock("@/lib/upload", () => ({
  uploadToSignedUrl: (...args: unknown[]) => mockUpload(...args),
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const CATALOGUE = {
  skills: ["LISTENING", "READING"],
  levels: ["B1"],
  certificates: ["IELTS"],
};

const saved = (change: object = {}) => ({
  id: "p1",
  title: "Saved title",
  body: "Saved body",
  images: [],
  author: null,
  tags: [{ kind: "SKILL", value: "LISTENING" }],
  status: "PUBLISHED",
  version: 4,
  likeCount: 0,
  commentCount: 0,
  likedByMe: false,
  canEdit: true,
  canInteract: true,
  createdAt: "2026-01-01T00:00:00Z",
  editedAt: null,
  moderationNote: null,
  ...change,
});

function backend(post: () => unknown = () => answer(200, saved())) {
  mockGet.mockImplementation(async (path: string) => {
    if (path === "/api/blog/tags") return answer(200, CATALOGUE);
    if (path === "/api/blog/posts/{id}") return post();
    throw new Error(`unexpected read of ${path}`);
  });
}

const callsTo = (path: string) =>
  mockGet.mock.calls.filter(([called]) => called === path);

let client = createQueryClient();

function renderInClient(element: React.ReactElement) {
  return render(
    <QueryClientProvider client={client}>{element}</QueryClientProvider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
  client = createQueryClient();
  backend();
});

afterEach(async () => {
  await act(async () => {});
  client.clear();
});

describe("writing a post", () => {
  it("reads the tag words once and offers them as chips", async () => {
    await renderInClient(<PostEditor />);

    expect(await screen.findByText("LISTENING")).toBeTruthy();
    expect(screen.getByText("IELTS")).toBeTruthy();
    expect(callsTo("/api/blog/tags")).toHaveLength(1);
  });

  it("asks for a title and a text before it sends anything", async () => {
    await renderInClient(<PostEditor />);

    await fireEvent.press(screen.getByText("Đăng bài"));
    expect(screen.getByText("Hãy đặt tiêu đề cho bài viết.")).toBeTruthy();

    await fireEvent.changeText(screen.getByLabelText("Tiêu đề"), "Hello");
    await fireEvent.press(screen.getByText("Đăng bài"));
    expect(screen.getByText("Bài viết chưa có nội dung.")).toBeTruthy();
    expect(mockPost).not.toHaveBeenCalled();
  });

  it("publishes with the chosen tags, keeps the post for the screen it opens, and opens it", async () => {
    mockPost.mockResolvedValue(
      answer(201, saved({ id: "new-1", title: "Hello" })),
    );
    await renderInClient(<PostEditor />);

    await fireEvent.changeText(screen.getByLabelText("Tiêu đề"), "  Hello  ");
    await fireEvent.changeText(screen.getByLabelText("Nội dung"), "World");
    await fireEvent.press(await screen.findByText("READING"));
    await fireEvent.press(screen.getByText("IELTS"));
    await fireEvent.press(screen.getByText("Đăng bài"));

    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({
        pathname: "/blog/[postId]",
        params: { postId: "new-1" },
      }),
    );
    expect(mockPost).toHaveBeenCalledWith(
      "/api/blog/posts",
      expect.objectContaining({
        body: {
          title: "Hello",
          body: "World",
          tags: [
            { kind: "SKILL", value: "READING" },
            { kind: "CERTIFICATE", value: "IELTS" },
          ],
        },
      }),
    );
    // The post screen shows this copy at once and then reads the post.
    expect(client.getQueryData(blogKeys.postDetail("new-1"))).toMatchObject({
      id: "new-1",
      title: "Hello",
    });
  });

  it("says why a post was refused and stays on the form", async () => {
    mockPost.mockResolvedValue(answer(429, { code: "BLOG_RATE_LIMITED" }));
    await renderInClient(<PostEditor />);

    await fireEvent.changeText(screen.getByLabelText("Tiêu đề"), "Hello");
    await fireEvent.changeText(screen.getByLabelText("Nội dung"), "World");
    await fireEvent.press(screen.getByText("Đăng bài"));

    expect(
      await screen.findByText(
        "Bạn đăng bài hơi nhanh. Đợi một lát rồi thử lại.",
      ),
    ).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Tiêu đề").props.value).toBe("Hello");
  });

  it("uploads a picked photo and writes its reference into the text", async () => {
    mockPick.mockResolvedValue({
      uri: "file:///a.png",
      contentType: "image/png",
      bytes: new Uint8Array(12),
    });
    mockPost.mockResolvedValue(
      answer(200, {
        imageId: "11111111-1111-4111-8111-111111111111",
        uploadUrl: "https://storage.test/put",
        contentType: "image/png",
        expiresInSeconds: 60,
        reference: "blog-image:11111111-1111-4111-8111-111111111111",
      }),
    );
    mockUpload.mockResolvedValue(undefined);
    await renderInClient(<PostEditor />);
    await fireEvent.changeText(screen.getByLabelText("Nội dung"), "Intro");

    await fireEvent.press(screen.getByText("Chèn ảnh"));

    await waitFor(() => expect(mockUpload).toHaveBeenCalledTimes(1));
    expect(mockPost).toHaveBeenCalledWith(
      "/api/blog/images",
      expect.objectContaining({
        body: { contentType: "image/png", contentLength: 12 },
      }),
    );
    expect(mockUpload).toHaveBeenCalledWith(
      "https://storage.test/put",
      "image/png",
      expect.any(Uint8Array),
    );
    await waitFor(() =>
      expect(screen.getByLabelText("Nội dung").props.value).toBe(
        "Intro\n\n![ảnh](blog-image:11111111-1111-4111-8111-111111111111)\n",
      ),
    );
  });

  it("says so when the photo could not be sent for upload", async () => {
    mockPick.mockResolvedValue({
      uri: "file:///a.png",
      contentType: "image/png",
      bytes: new Uint8Array(12),
    });
    mockPost.mockResolvedValue(answer(503, {}));
    await renderInClient(<PostEditor />);

    await fireEvent.press(screen.getByText("Chèn ảnh"));

    await waitFor(() => expect(mockPost).toHaveBeenCalledTimes(1));
    expect(mockUpload).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Nội dung").props.value).toBe("");
  });
});

describe("editing a post", () => {
  const initial = {
    id: "p1",
    version: 4,
    title: "Saved title",
    body: "Saved body",
    tags: [{ kind: "SKILL" as const, value: "LISTENING" }],
  };

  it("saves against the version it was opened at, puts the saved post where the reader looks, and goes back", async () => {
    client.setQueryData(blogKeys.postDetail("p1"), saved({ title: "Old" }));
    mockPut.mockResolvedValue(
      answer(200, saved({ title: "New title", version: 5 })),
    );
    await renderInClient(<PostEditor initial={initial} />);

    await fireEvent.changeText(screen.getByLabelText("Tiêu đề"), "New title");
    await fireEvent.press(screen.getByText("Lưu thay đổi"));

    await waitFor(() => expect(mockBack).toHaveBeenCalledTimes(1));
    expect(mockPut).toHaveBeenCalledWith(
      "/api/blog/posts/{id}",
      expect.objectContaining({
        params: { path: { id: "p1" } },
        body: {
          title: "New title",
          body: "Saved body",
          tags: [{ kind: "SKILL", value: "LISTENING" }],
          version: 4,
        },
      }),
    );
    expect(client.getQueryData(blogKeys.postDetail("p1"))).toMatchObject({
      title: "New title",
      version: 5,
    });
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("tells the person when the post was changed elsewhere and does not go back", async () => {
    mockPut.mockResolvedValue(
      answer(409, { code: "BLOG_POST_VERSION_CONFLICT" }),
    );
    await renderInClient(<PostEditor initial={initial} />);

    await fireEvent.press(screen.getByText("Lưu thay đổi"));

    expect(
      await screen.findByText(
        "Bài viết vừa được sửa ở nơi khác. Hãy mở lại để sửa trên bản mới nhất.",
      ),
    ).toBeTruthy();
    expect(mockBack).not.toHaveBeenCalled();
  });
});

describe("the edit screen", () => {
  it("reads the post for its editor and hands over what it holds", async () => {
    await renderInClient(<EditBlogPostScreen />);

    expect(await screen.findByDisplayValue("Saved title")).toBeTruthy();
    expect(screen.getByDisplayValue("Saved body")).toBeTruthy();
    expect(callsTo("/api/blog/posts/{id}")).toHaveLength(1);
    expect(callsTo("/api/blog/posts/{id}")[0]?.[1]).toMatchObject({
      params: { path: { id: "p1" } },
    });
  });

  it("does not start from the copy a reader left in the cache", async () => {
    client.setQueryData(
      blogKeys.postDetail("p1"),
      saved({ title: "Stale", version: 1 }),
    );
    await renderInClient(<EditBlogPostScreen />);

    expect(await screen.findByDisplayValue("Saved title")).toBeTruthy();
    expect(screen.queryByDisplayValue("Stale")).toBeNull();
  });

  it("keeps nothing of the post once the screen is left, so the next edit starts from the server", async () => {
    const visit = await renderInClient(<EditBlogPostScreen />);
    await screen.findByDisplayValue("Saved title");
    expect(client.getQueryData(blogKeys.postForEdit("p1"))).toBeDefined();

    await visit.unmount();

    await waitFor(() =>
      expect(client.getQueryData(blogKeys.postForEdit("p1"))).toBeUndefined(),
    );
  });

  it("says a post that may not be edited cannot be", async () => {
    backend(() => answer(200, saved({ canEdit: false })));
    await renderInClient(<EditBlogPostScreen />);

    expect(await screen.findByText("Bạn không sửa được bài này")).toBeTruthy();
    expect(screen.queryByText("Lưu thay đổi")).toBeNull();
  });

  it("offers a retry when the post cannot be read, and opens the editor once it can", async () => {
    backend(() => answer(503, {}));
    await renderInClient(<EditBlogPostScreen />);

    const retry = await screen.findByText("Thử lại");
    backend();
    await fireEvent.press(retry);

    expect(await screen.findByDisplayValue("Saved title")).toBeTruthy();
  });
});
