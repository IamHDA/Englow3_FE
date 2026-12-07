import { QueryClient, type MutationOptions } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

import { blogKeys, blogMutations, blogQueries } from "./blog";
import { createApiClient } from "./client";

type Responder = (request: Request) => Response | Promise<Response>;

function setup(respond: Responder = () => Response.json({ ok: true })) {
  const fetchMock = vi.fn<(request: Request) => Promise<Response>>(
    async (request) => respond(request),
  );
  const api = createApiClient({ baseUrl: "http://api.test", fetch: fetchMock });
  const client = new QueryClient();
  const sent = (call = 0) => {
    const request = fetchMock.mock.calls[call]?.[0];
    if (!request) throw new Error(`no request #${call}`);
    return request;
  };
  const paths = () =>
    fetchMock.mock.calls.map(([request]) => new URL(request.url).pathname);
  const params = (call = 0) =>
    Object.fromEntries(new URL(sent(call).url).searchParams);
  const body = async (call = 0) => sent(call).clone().json();
  return { api, client, sent, paths, params, body };
}

type Context = ReturnType<typeof setup>;

/** Runs a mutation the way `useMutation` would, without React. */
function run<Data, Variables>(
  context: Context,
  options: MutationOptions<Data, Error, Variables>,
  variables: Variables,
) {
  return context.client
    .getMutationCache()
    .build(context.client, options)
    .execute(variables);
}

const refuse = (status: number, code?: string) =>
  Response.json(code ? { code } : {}, { status });

const PAGE = { items: [], page: 0, size: 20, totalItems: 0, totalPages: 0 };

describe("the feed", () => {
  it("asks for the first page of 20 and sends no filter that is not set", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(blogQueries.postList(context.api));

    expect(context.paths()).toEqual(["/api/blog/posts"]);
    expect(context.params()).toEqual({ page: "0", size: "20" });
  });

  it("sends the filters it is given, and leaves out a null one and an empty one", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.postList(context.api, {
        q: "listening",
        skill: "LISTENING",
        level: null,
        certificate: "",
        authorId: undefined,
        sort: "MOST_LIKED",
        page: 3,
        size: 10,
      }),
    );

    expect(context.params()).toEqual({
      q: "listening",
      skill: "LISTENING",
      sort: "MOST_LIKED",
      page: "3",
      size: "10",
    });
  });

  it("caps the page at the backend's 50 and keeps a smaller one", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.postList(context.api, { size: 500 }),
    );
    await context.client.fetchQuery(
      blogQueries.postList(context.api, { size: 5 }),
    );

    expect(context.params(0)).toMatchObject({ size: "50" });
    expect(context.params(1)).toMatchObject({ size: "5" });
  });

  it("treats a query left to its defaults and one that asks for them as the same query", () => {
    expect(blogKeys.postList()).toEqual(
      blogKeys.postList({ q: "", skill: null, page: 0, size: 20 }),
    );
    expect(blogKeys.postList({ size: 80 })).toEqual(
      blogKeys.postList({ size: 50 }),
    );
    expect(blogKeys.postList({ sort: "MOST_LIKED" })).not.toEqual(
      blogKeys.postList(),
    );
  });

  it("hands back the page as the backend sent it", async () => {
    const page = {
      ...PAGE,
      items: [{ id: "p1", title: "Hello", status: "PUBLISHED", tags: [] }],
      totalItems: 1,
      totalPages: 1,
    };
    const context = setup(() => Response.json(page));

    await expect(
      context.client.fetchQuery(blogQueries.postList(context.api)),
    ).resolves.toEqual(page);
  });

  it("fails with the backend's code for a tag it does not know", async () => {
    const context = setup(() => refuse(400, "BLOG_TAG_INVALID"));

    await expect(
      context.client.fetchQuery(
        blogQueries.postList(context.api, { skill: "NOPE" }),
      ),
    ).rejects.toMatchObject({
      kind: "BAD_USER_INPUT",
      code: "BLOG_TAG_INVALID",
    });
  });
});

describe("a wall's posts", () => {
  it("asks for the owner's posts, newest first", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.wallList(context.api, { userId: "u2", size: 5 }),
    );

    expect(context.paths()).toEqual(["/api/blog/posts"]);
    expect(context.params()).toEqual({
      authorId: "u2",
      sort: "NEWEST",
      page: "0",
      size: "5",
    });
  });

  it("keeps one account's wall apart from another's and from the feed", () => {
    expect(blogKeys.wallList({ userId: "u2" })).not.toEqual(
      blogKeys.wallList({ userId: "u3" }),
    );
    expect(blogKeys.wallList({ userId: "u2" })).not.toEqual(
      blogKeys.wallList({ userId: "u2", page: 1 }),
    );
    expect(blogKeys.wallList({ userId: "u2" })[1]).not.toEqual(
      blogKeys.postList()[1],
    );
  });
});

describe("the saved posts", () => {
  it("lists a page, the latest save first as the backend orders it", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.savedList(context.api, { page: 1, size: 10 }),
    );

    expect(context.paths()).toEqual(["/api/blog/saved-posts"]);
    expect(context.params()).toEqual({ page: "1", size: "10" });
  });

  it("counts them with a page of one and answers the total, not the page", async () => {
    const context = setup(() => Response.json({ ...PAGE, totalItems: 12 }));

    await expect(
      context.client.fetchQuery(blogQueries.savedCount(context.api)),
    ).resolves.toBe(12);

    expect(context.params()).toEqual({ page: "0", size: "1" });
  });
});

describe("one post", () => {
  it("reads it by id, made safe for the path", async () => {
    const context = setup(() => Response.json({ id: "a/b" }));

    await context.client.fetchQuery(blogQueries.postDetail(context.api, "a/b"));

    expect(context.sent().url).toBe("http://api.test/api/blog/posts/a%2Fb");
  });

  it("reads the post for its editor under a key of its own, so a reader's copy is never what an edit starts from", async () => {
    const context = setup(() => Response.json({ id: "p1", version: 3 }));

    await context.client.fetchQuery(blogQueries.postForEdit(context.api, "p1"));

    expect(context.paths()).toEqual(["/api/blog/posts/p1"]);
    expect(blogKeys.postForEdit("p1")).not.toEqual(blogKeys.postDetail("p1"));
    expect(context.client.getQueryData(blogKeys.postDetail("p1"))).toBe(
      undefined,
    );
  });

  it("fails with BLOG_POST_NOT_FOUND for a post that is not there or not the viewer's to see", async () => {
    const context = setup(() => refuse(404, "BLOG_POST_NOT_FOUND"));

    await expect(
      context.client.fetchQuery(blogQueries.postDetail(context.api, "p1")),
    ).rejects.toMatchObject({
      kind: "NOT_FOUND",
      code: "BLOG_POST_NOT_FOUND",
    });
  });
});

describe("the comments", () => {
  it("reads a page of a post's comments", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.commentList(context.api, { postId: "p1", page: 2, size: 20 }),
    );

    expect(context.paths()).toEqual(["/api/blog/posts/p1/comments"]);
    expect(context.params()).toEqual({ page: "2", size: "20" });
  });

  it("keeps every page of one post under the key that refreshes them together", () => {
    for (const page of [0, 1, 4]) {
      expect(
        blogKeys
          .commentList({ postId: "p1", page })
          .slice(0, blogKeys.commentLists("p1").length),
      ).toEqual(blogKeys.commentLists("p1"));
    }
    expect(blogKeys.commentList({ postId: "p2" }).slice(0, 3)).not.toEqual(
      blogKeys.commentLists("p1"),
    );
  });
});

describe("the tag catalogue", () => {
  it("reads the words a post may be tagged with", async () => {
    const catalogue = {
      skills: ["LISTENING"],
      levels: ["A1"],
      certificates: ["IELTS"],
    };
    const context = setup(() => Response.json(catalogue));

    await expect(
      context.client.fetchQuery(blogQueries.tagCatalogue(context.api)),
    ).resolves.toEqual(catalogue);
    expect(context.paths()).toEqual(["/api/blog/tags"]);
  });
});

describe("the recommendations", () => {
  const POST = { id: "p1", title: "Hello", tags: [] };

  it("asks for 3 unless told otherwise and never more than 10", async () => {
    const context = setup(() => Response.json([]));

    await context.client.fetchQuery(blogQueries.recommendations(context.api));
    await context.client.fetchQuery(
      blogQueries.recommendations(context.api, { limit: 99 }),
    );
    await context.client.fetchQuery(
      blogQueries.recommendations(context.api, { limit: 5 }),
    );

    expect(context.paths()).toEqual(Array(3).fill("/api/blog/recommendations"));
    expect(context.params(0)).toEqual({ limit: "3" });
    expect(context.params(1)).toEqual({ limit: "10" });
    expect(context.params(2)).toEqual({ limit: "5" });
  });

  it("treats the default and the same number asked for as the same query", () => {
    expect(blogKeys.recommendations()).toEqual(
      blogKeys.recommendations({ limit: 3 }),
    );
    expect(blogKeys.recommendations({ limit: 20 })).toEqual(
      blogKeys.recommendations({ limit: 10 }),
    );
  });

  it("flattens the reason that the REST answer nests", async () => {
    const tags = [{ kind: "SKILL", value: "LISTENING" }];
    const context = setup(() =>
      Response.json([
        { post: POST, reason: { kind: "PROFILE", matchedTags: tags } },
        { post: POST, reason: { kind: "LATEST", matchedTags: [] } },
      ]),
    );

    await expect(
      context.client.fetchQuery(blogQueries.recommendations(context.api)),
    ).resolves.toEqual([
      { post: POST, kind: "PROFILE", matchedTags: tags },
      { post: POST, kind: "LATEST", matchedTags: [] },
    ]);
  });
});

describe("the search suggestions", () => {
  it("asks for the newest posts that match, a page of the size the box shows", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.searchSuggestions(context.api, { q: "gram", size: 8 }),
    );

    expect(context.paths()).toEqual(["/api/blog/posts"]);
    expect(context.params()).toEqual({
      q: "gram",
      sort: "NEWEST",
      page: "0",
      size: "8",
    });
  });

  it("keeps a term apart from another and from the feed", () => {
    expect(blogKeys.searchSuggestions({ q: "gram" })).not.toEqual(
      blogKeys.searchSuggestions({ q: "grammar" }),
    );
    expect(blogKeys.searchSuggestions({ q: "gram" })[1]).not.toEqual(
      blogKeys.postList({ q: "gram" })[1],
    );
  });
});

describe("the moderators' queue", () => {
  it("leaves out a type and a sort that are not set", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.adminQueue(context.api, { type: null, sort: null }),
    );

    expect(context.paths()).toEqual(["/api/admin/blog/queue"]);
    expect(context.params()).toEqual({ page: "0", size: "20" });
  });

  it("sends the type and the sort by the enum's own name", async () => {
    const context = setup(() => Response.json(PAGE));

    await context.client.fetchQuery(
      blogQueries.adminQueue(context.api, {
        type: "COMMENT",
        sort: "MOST_REPORTED",
        page: 1,
        size: 15,
      }),
    );

    expect(context.params()).toEqual({
      type: "COMMENT",
      sort: "MOST_REPORTED",
      page: "1",
      size: "15",
    });
  });

  it("fails with FORBIDDEN for an account the backend keeps out", async () => {
    const context = setup(() => refuse(403));

    await expect(
      context.client.fetchQuery(blogQueries.adminQueue(context.api)),
    ).rejects.toMatchObject({ kind: "FORBIDDEN" });
  });
});

describe("a reported target", () => {
  it("is read with its type in lower case in the path, as the backend's own routes have it", async () => {
    const context = setup(() => Response.json({ targetType: "POST" }));

    await context.client.fetchQuery(
      blogQueries.adminTarget(context.api, "POST", "p/1"),
    );
    await context.client.fetchQuery(
      blogQueries.adminTarget(context.api, "COMMENT", "c1"),
    );

    expect(context.sent(0).url).toBe(
      "http://api.test/api/admin/blog/targets/post/p%2F1",
    );
    expect(context.sent(1).url).toBe(
      "http://api.test/api/admin/blog/targets/comment/c1",
    );
  });

  it("is kept under a key that says the type in the enum's own name", () => {
    expect(blogKeys.adminTarget("POST", "x")).not.toEqual(
      blogKeys.adminTarget("COMMENT", "x"),
    );
  });
});

describe("the keys", () => {
  it("all start with `all`, and each group under its own plural", () => {
    const groups: Array<[readonly unknown[], readonly unknown[]]> = [
      [blogKeys.postList(), blogKeys.postLists()],
      [blogKeys.wallList({ userId: "u" }), blogKeys.wallLists()],
      [blogKeys.savedList(), blogKeys.savedLists()],
      [blogKeys.postDetail("p"), blogKeys.postDetails()],
      [blogKeys.recommendations(), blogKeys.recommendationLists()],
      [blogKeys.adminQueue(), blogKeys.adminQueues()],
    ];
    for (const [key, prefix] of groups) {
      expect(key.slice(0, prefix.length)).toEqual(prefix);
      expect(prefix.slice(0, blogKeys.all.length)).toEqual(blogKeys.all);
    }
    for (const key of [
      blogKeys.savedCount(),
      blogKeys.postForEdit("p"),
      blogKeys.commentList({ postId: "p" }),
      blogKeys.tagCatalogue(),
      blogKeys.searchSuggestions({ q: "ab" }),
      blogKeys.adminTarget("POST", "p"),
    ]) {
      expect(key.slice(0, blogKeys.all.length)).toEqual(blogKeys.all);
    }
  });

  it("do not let one group's prefix match another's", () => {
    const prefixes = [
      blogKeys.postLists(),
      blogKeys.wallLists(),
      blogKeys.savedLists(),
      blogKeys.postDetails(),
      blogKeys.recommendationLists(),
      blogKeys.adminQueues(),
    ].map((prefix) => prefix[1]);
    expect(new Set(prefixes).size).toBe(prefixes.length);
  });
});

describe("saving a post", () => {
  const input = {
    title: "Hello",
    body: "Body",
    tags: [{ kind: "SKILL" as const, value: "LISTENING" }],
  };

  it("creates it with the title, the body and the tags and nothing else", async () => {
    const context = setup(() =>
      Response.json({ id: "p1", version: 0 }, { status: 201 }),
    );

    await expect(
      run(context, blogMutations.createPost(context.api), {
        ...input,
        tags: [{ ...input.tags[0]!, extra: "dropped" } as never],
      }),
    ).resolves.toEqual({ id: "p1", version: 0 });

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual(["/api/blog/posts"]);
    await expect(context.body()).resolves.toEqual(input);
  });

  it("updates it against the version it was read at", async () => {
    const context = setup(() => Response.json({ id: "p1", version: 8 }));

    await run(context, blogMutations.updatePost(context.api), {
      id: "p1",
      input,
      version: 7,
    });

    expect(context.sent().method).toBe("PUT");
    expect(context.paths()).toEqual(["/api/blog/posts/p1"]);
    await expect(context.body()).resolves.toEqual({ ...input, version: 7 });
  });

  it("fails with BLOG_POST_STALE when the post moved on", async () => {
    const context = setup(() => refuse(409, "BLOG_POST_STALE"));

    await expect(
      run(context, blogMutations.updatePost(context.api), {
        id: "p1",
        input,
        version: 7,
      }),
    ).rejects.toMatchObject({ kind: "CONFLICT", code: "BLOG_POST_STALE" });
  });

  it("deletes it and answers with nothing", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, blogMutations.deletePost(context.api), { id: "p1" }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("DELETE");
    expect(context.paths()).toEqual(["/api/blog/posts/p1"]);
  });
});

describe("liking and saving a post", () => {
  it("likes with PUT and unlikes with DELETE, each answering with the state it left", async () => {
    const context = setup(() => Response.json({ liked: true, likeCount: 4 }));

    await expect(
      run(context, blogMutations.likePost(context.api), { id: "p1" }),
    ).resolves.toEqual({ liked: true, likeCount: 4 });
    await run(context, blogMutations.unlikePost(context.api), { id: "p1" });

    expect(context.sent(0).method).toBe("PUT");
    expect(context.sent(1).method).toBe("DELETE");
    expect(context.paths()).toEqual(Array(2).fill("/api/blog/posts/p1/like"));
  });

  it("saves and unsaves, naming the post in the answer the backend leaves nameless", async () => {
    const context = setup((request) =>
      Response.json({ saved: request.method === "PUT" }),
    );

    await expect(
      run(context, blogMutations.savePost(context.api), { id: "p1" }),
    ).resolves.toEqual({ postId: "p1", saved: true });
    await expect(
      run(context, blogMutations.unsavePost(context.api), { id: "p1" }),
    ).resolves.toEqual({ postId: "p1", saved: false });

    expect(context.paths()).toEqual(Array(2).fill("/api/blog/posts/p1/save"));
  });
});

describe("the comments of a post", () => {
  it("creates one under the post", async () => {
    const context = setup(() =>
      Response.json({ id: "c1", body: "Nice" }, { status: 201 }),
    );

    await run(context, blogMutations.createComment(context.api), {
      postId: "p1",
      body: "Nice",
    });

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual(["/api/blog/posts/p1/comments"]);
    await expect(context.body()).resolves.toEqual({ body: "Nice" });
  });

  it("changes one by its own id, and answers with the comment as it is now", async () => {
    const context = setup(() => Response.json({ id: "c1", body: "Better" }));

    await expect(
      run(context, blogMutations.updateComment(context.api), {
        id: "c1",
        body: "Better",
      }),
    ).resolves.toEqual({ id: "c1", body: "Better" });

    expect(context.sent().method).toBe("PUT");
    expect(context.paths()).toEqual(["/api/blog/comments/c1"]);
    await expect(context.body()).resolves.toEqual({ body: "Better" });
  });

  it("deletes one and answers with nothing", async () => {
    const context = setup(() => new Response(null, { status: 204 }));

    await expect(
      run(context, blogMutations.deleteComment(context.api), { id: "c1" }),
    ).resolves.toBeUndefined();

    expect(context.sent().method).toBe("DELETE");
    expect(context.paths()).toEqual(["/api/blog/comments/c1"]);
  });

  it("fails with BLOG_COMMENT_INVALID for a comment the backend refuses", async () => {
    const context = setup(() => refuse(400, "BLOG_COMMENT_INVALID"));

    await expect(
      run(context, blogMutations.createComment(context.api), {
        postId: "p1",
        body: "",
      }),
    ).rejects.toMatchObject({ code: "BLOG_COMMENT_INVALID" });
  });
});

describe("an image", () => {
  it("asks for an address to PUT it to, with the type and the size to sign", async () => {
    const ticket = {
      imageId: "i1",
      uploadUrl: "https://storage.test/i1?sig=1",
      contentType: "image/png",
      expiresInSeconds: 300,
      reference: "blog-image:i1",
    };
    const context = setup(() => Response.json(ticket, { status: 201 }));

    await expect(
      run(context, blogMutations.startImageUpload(context.api), {
        contentType: "image/png",
        contentLength: 1024,
      }),
    ).resolves.toEqual(ticket);

    expect(context.paths()).toEqual(["/api/blog/images"]);
    await expect(context.body()).resolves.toEqual({
      contentType: "image/png",
      contentLength: 1024,
    });
  });
});

describe("a report", () => {
  it.each([
    ["post", "reportPost", "/api/blog/posts/x1/reports"],
    ["comment", "reportComment", "/api/blog/comments/x1/reports"],
  ] as const)(
    "of a %s sends the reason, and the note only when there is one",
    async (_, name, path) => {
      const context = setup(() => Response.json({ id: "r1" }));

      await run(context, blogMutations[name](context.api), {
        id: "x1",
        reason: "SPAM",
      });
      await run(context, blogMutations[name](context.api), {
        id: "x1",
        reason: "OTHER",
        detail: null,
      });
      await run(context, blogMutations[name](context.api), {
        id: "x1",
        reason: "HARASSMENT",
        detail: "They keep doing it",
      });

      expect(context.paths()).toEqual([path, path, path]);
      await expect(context.body(0)).resolves.toEqual({ reason: "SPAM" });
      await expect(context.body(1)).resolves.toEqual({ reason: "OTHER" });
      await expect(context.body(2)).resolves.toEqual({
        reason: "HARASSMENT",
        detail: "They keep doing it",
      });
    },
  );
});

describe("moderating", () => {
  it("acts on a target by its type in lower case, and answers with the content as it is afterwards", async () => {
    const target = {
      targetType: "POST",
      targetId: "p1",
      targetStatus: "HIDDEN",
    };
    const context = setup(() => Response.json(target));

    await expect(
      run(context, blogMutations.moderate(context.api), {
        type: "POST",
        id: "p1",
        action: "HIDE",
        reason: "Spam",
      }),
    ).resolves.toEqual(target);

    expect(context.sent().method).toBe("POST");
    expect(context.paths()).toEqual([
      "/api/admin/blog/targets/post/p1/actions",
    ]);
    await expect(context.body()).resolves.toEqual({
      action: "HIDE",
      reason: "Spam",
    });
  });

  it("fails with BLOG_MODERATION_OWN_CONTENT for content the moderator wrote", async () => {
    const context = setup(() => refuse(403, "BLOG_MODERATION_OWN_CONTENT"));

    await expect(
      run(context, blogMutations.moderate(context.api), {
        type: "COMMENT",
        id: "c1",
        action: "REMOVE",
        reason: "Rude",
      }),
    ).rejects.toMatchObject({
      kind: "FORBIDDEN",
      code: "BLOG_MODERATION_OWN_CONTENT",
    });
  });
});

describe("the mutations", () => {
  it("each have a key of their own under `all`", () => {
    const api = setup().api;
    const keys = Object.values(blogMutations).map((make) =>
      JSON.stringify(make(api).mutationKey),
    );
    expect(new Set(keys).size).toBe(keys.length);
    for (const make of Object.values(blogMutations)) {
      expect(make(api).mutationKey?.slice(0, blogKeys.all.length)).toEqual(
        blogKeys.all,
      );
    }
  });
});
