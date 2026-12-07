import { afterEach, describe, expect, it, vi } from "vitest";

import {
  StorageUploadError,
  uploadToSignedUrl,
  type StorageFetch,
} from "./storage";

const URL_ = "https://storage.test/bucket/key?signature=abc";

function setup(answer: () => { ok: boolean; status: number } | Promise<never>) {
  const fetchMock = vi.fn<StorageFetch>(async () => answer());
  const init = (call = 0) => {
    const sent = fetchMock.mock.calls[call];
    if (!sent) throw new Error(`no request #${call}`);
    return sent[1];
  };
  return { fetchMock, init };
}

const accepted = () => ({ ok: true, status: 200 });

/** The bytes of whatever body was sent, whether it is a Blob or a buffer. */
async function bytesOf(body: unknown): Promise<number[]> {
  if (body instanceof Blob)
    return [...new Uint8Array(await body.arrayBuffer())];
  if (body instanceof ArrayBuffer) return [...new Uint8Array(body)];
  if (body instanceof Uint8Array) return [...body];
  throw new Error("unexpected body");
}

afterEach(() => vi.unstubAllGlobals());

describe("uploadToSignedUrl", () => {
  it("PUTs to the signed address with the content type it was signed for, and nothing else", async () => {
    const { fetchMock, init } = setup(accepted);

    await uploadToSignedUrl(URL_, new Blob(["x"]), "audio/wav", {
      fetch: fetchMock,
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe(URL_);
    expect(init().method).toBe("PUT");
    // Exactly one header: no Authorization, no cookie, no CSRF header.
    expect(init().headers).toEqual({ "Content-Type": "audio/wav" });
  });

  it("sends no credentials to storage", async () => {
    const { fetchMock, init } = setup(accepted);

    await uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
      fetch: fetchMock,
    });

    expect(init().credentials).toBe("omit");
  });

  it("hands a Blob or File over as it is", async () => {
    const { fetchMock, init } = setup(accepted);
    const file = new File([new Uint8Array([1, 2, 3])], "shot.png", {
      type: "image/png",
    });

    await uploadToSignedUrl(URL_, file, "image/png", { fetch: fetchMock });

    expect(init().body).toBe(file);
    expect(await bytesOf(init().body)).toEqual([1, 2, 3]);
  });

  it("hands an ArrayBuffer over as it is", async () => {
    const { fetchMock, init } = setup(accepted);
    const buffer = new Uint8Array([4, 5, 6]).buffer;

    await uploadToSignedUrl(URL_, buffer, "audio/wav", { fetch: fetchMock });

    expect(init().body).toBe(buffer);
  });

  it("sends exactly the bytes of a view that sits inside a larger buffer", async () => {
    const { fetchMock, init } = setup(accepted);
    const whole = new Uint8Array([9, 9, 1, 2, 3, 9]);
    const view = whole.subarray(2, 5);

    await uploadToSignedUrl(URL_, view, "audio/wav", { fetch: fetchMock });

    const body = init().body;
    expect(await bytesOf(body)).toEqual([1, 2, 3]);
    // A copy of the view, not the larger buffer the view looks into.
    expect(body).not.toBe(view);
    expect((body as Uint8Array).buffer).not.toBe(whole.buffer);
    expect((body as Uint8Array).buffer.byteLength).toBe(3);
  });

  it("passes the abort signal to fetch, and leaves it out when there is none", async () => {
    const first = setup(accepted);
    const signal = new AbortController().signal;

    await uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
      fetch: first.fetchMock,
      signal,
    });
    expect(first.init().signal).toBe(signal);

    const second = setup(accepted);
    await uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
      fetch: second.fetchMock,
    });
    expect(second.init().signal).toBeUndefined();
  });

  it("uses the global fetch as it is when the call is made, unless given one", async () => {
    const { fetchMock } = setup(accepted);
    vi.stubGlobal("fetch", fetchMock);

    await uploadToSignedUrl(URL_, new Blob(["x"]), "image/png");

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe(URL_);
  });

  it("prefers the fetch it was given to the global one", async () => {
    const global = setup(accepted);
    const given = setup(accepted);
    vi.stubGlobal("fetch", global.fetchMock);

    await uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
      fetch: given.fetchMock,
    });

    expect(given.fetchMock).toHaveBeenCalledOnce();
    expect(global.fetchMock).not.toHaveBeenCalled();
  });

  it("accepts any 2xx", async () => {
    const { fetchMock } = setup(() => ({ ok: true, status: 204 }));

    await expect(
      uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
        fetch: fetchMock,
      }),
    ).resolves.toBeUndefined();
  });

  it("rejects with a StorageUploadError carrying the status when storage refuses", async () => {
    const { fetchMock } = setup(() => ({ ok: false, status: 403 }));

    const failure = await uploadToSignedUrl(
      URL_,
      new Blob(["x"]),
      "image/png",
      {
        fetch: fetchMock,
      },
    ).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(StorageUploadError);
    expect(failure).toMatchObject({
      name: "StorageUploadError",
      status: 403,
      message: "Upload failed with 403",
    });
    // Storage's answer is not Spring's: nothing a screen would read as a backend code.
    expect(failure).not.toHaveProperty("code");
    expect(failure).not.toHaveProperty("kind");
  });

  it("does not retry a refused upload", async () => {
    const { fetchMock } = setup(() => ({ ok: false, status: 503 }));

    await expect(
      uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
        fetch: fetchMock,
      }),
    ).rejects.toBeInstanceOf(StorageUploadError);

    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("throws the fetch error as it came when storage cannot be reached", async () => {
    const offline = new TypeError("Failed to fetch");
    const { fetchMock } = setup(() => Promise.reject(offline));

    await expect(
      uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
        fetch: fetchMock,
      }),
    ).rejects.toBe(offline);
  });

  it("rejects with the abort reason when the signal fires during the upload", async () => {
    const controller = new AbortController();
    const fetchMock = vi.fn<StorageFetch>(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () =>
            reject(init.signal?.reason),
          );
        }),
    );

    const upload = uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
      fetch: fetchMock,
      signal: controller.signal,
    });
    controller.abort(
      new DOMException("The operation was aborted.", "AbortError"),
    );

    await expect(upload).rejects.toMatchObject({ name: "AbortError" });
  });

  it("rejects with a TimeoutError when a deadline signal runs out", async () => {
    const fetchMock = vi.fn<StorageFetch>(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () =>
            reject(init.signal?.reason),
          );
        }),
    );

    await expect(
      uploadToSignedUrl(URL_, new Blob(["x"]), "image/png", {
        fetch: fetchMock,
        signal: AbortSignal.timeout(10),
      }),
    ).rejects.toMatchObject({ name: "TimeoutError" });
  });
});
