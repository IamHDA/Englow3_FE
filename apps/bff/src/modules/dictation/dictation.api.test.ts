import { describe, expect, it, vi } from "vitest";

import { BackendClient } from "../../shared/http/backendClient.js";
import { DictationApi } from "./dictation.api.js";

function setup() {
  const client = new BackendClient("http://backend.test", 1000);
  const post = vi.spyOn(client, "post").mockResolvedValue({} as never);
  return { api: new DictationApi(client), post };
}

describe("DictationApi.submitDictation", () => {
  it("forwards a UUID idempotency key to the backend request", async () => {
    const { api, post } = setup();
    const submissionId = "4b12c2f8-3c8d-4c69-b830-7cc7b9c08f4d";

    await api.submitDictation("sentence-1", "the cat sat", submissionId);

    expect(post).toHaveBeenCalledExactlyOnceWith(
      "/api/dictation/sentences/sentence-1/attempts",
      { response: "the cat sat", submissionId },
    );
  });

  it("omits the idempotency key for legacy callers", async () => {
    const { api, post } = setup();

    await api.submitDictation("sentence-1", "the cat sat");

    expect(post).toHaveBeenCalledExactlyOnceWith(
      "/api/dictation/sentences/sentence-1/attempts",
      { response: "the cat sat" },
    );
  });
});
