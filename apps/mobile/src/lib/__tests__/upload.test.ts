import { StorageUploadError } from "@englow3/api";

import { uploadToSignedUrl } from "../upload";

const mockFetch = jest.fn();
jest.mock("expo/fetch", () => ({
  fetch: (...args: unknown[]) => mockFetch(...args),
}));

beforeEach(() => {
  mockFetch.mockReset().mockResolvedValue({ ok: true, status: 200 });
});

it("PUTs the bytes to the signed address with expo's fetch, the signed type and no credentials", async () => {
  const bytes = new Uint8Array([1, 2, 3]);

  await uploadToSignedUrl("https://storage.test/put", bytes, "audio/wav");

  expect(mockFetch).toHaveBeenCalledTimes(1);
  const [url, init] = mockFetch.mock.calls[0];
  expect(url).toBe("https://storage.test/put");
  expect(init.method).toBe("PUT");
  expect(init.headers).toEqual({ "Content-Type": "audio/wav" });
  expect(init.credentials).toBe("omit");
  expect([...new Uint8Array(init.body)]).toEqual([1, 2, 3]);
});

it("sends only the bytes of a view that sits inside a larger buffer", async () => {
  const view = new Uint8Array([9, 9, 1, 2, 3, 9]).subarray(2, 5);

  await uploadToSignedUrl("https://storage.test/put", view, "image/png");

  expect([...new Uint8Array(mockFetch.mock.calls[0][1].body)]).toEqual([
    1, 2, 3,
  ]);
});

it("hands the abort signal on to expo's fetch", async () => {
  const signal = new AbortController().signal;

  await uploadToSignedUrl("https://storage.test/put", new Uint8Array(1), "x", {
    signal,
  });

  expect(mockFetch.mock.calls[0][1].signal).toBe(signal);
});

it("rejects with a StorageUploadError when storage refuses", async () => {
  mockFetch.mockResolvedValue({ ok: false, status: 403 });

  await expect(
    uploadToSignedUrl("https://storage.test/put", new Uint8Array(1), "x"),
  ).rejects.toMatchObject({
    status: 403,
    message: "Upload failed with 403",
  });
  await expect(
    uploadToSignedUrl("https://storage.test/put", new Uint8Array(1), "x"),
  ).rejects.toBeInstanceOf(StorageUploadError);
});
