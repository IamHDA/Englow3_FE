import { describe, expect, it, vi } from "vitest";

import { flashcardResolvers } from "./flashcard.resolvers.js";
import { makeContext } from "../../test/makeContext.js";

describe("Query.flashcardSets", () => {
  it("fails before calling the backend when there is no token", () => {
    const searchFlashcardSets = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { flashcardApi: { searchFlashcardSets } },
    });

    expect(() =>
      flashcardResolvers.Query.flashcardSets(
        {},
        { scope: "CATALOGUE", page: 0, size: 20, sortBy: "due" },
        ctx,
      ),
    ).toThrow("Missing or invalid access token");
    expect(searchFlashcardSets).not.toHaveBeenCalled();
  });

  it("caps the page size so a client cannot ask for the whole table", async () => {
    const searchFlashcardSets = vi.fn().mockResolvedValue({ items: [] });
    const ctx = makeContext({
      apis: { flashcardApi: { searchFlashcardSets } },
    });

    await flashcardResolvers.Query.flashcardSets(
      {},
      { scope: "CATALOGUE", page: 0, size: 5000, sortBy: "due" },
      ctx,
    );

    expect(searchFlashcardSets).toHaveBeenCalledWith({
      scope: "CATALOGUE",
      page: 0,
      size: 100,
      sortBy: "due",
    });
  });

  it("forwards the filters as given", async () => {
    const searchFlashcardSets = vi.fn().mockResolvedValue({ items: [] });
    const ctx = makeContext({
      apis: { flashcardApi: { searchFlashcardSets } },
    });

    await flashcardResolvers.Query.flashcardSets(
      {},
      {
        scope: "CATALOGUE",
        topic: "TOEIC",
        title: "unit 1",
        page: 2,
        size: 10,
        sortBy: "progress",
      },
      ctx,
    );

    expect(searchFlashcardSets).toHaveBeenCalledWith({
      scope: "CATALOGUE",
      topic: "TOEIC",
      title: "unit 1",
      page: 2,
      size: 10,
      sortBy: "progress",
    });
  });
});

describe("Query.flashcardStudyQueue", () => {
  it("forwards the card page and caps its size", async () => {
    const getFlashcardSet = vi.fn().mockResolvedValue({});
    const ctx = makeContext({ apis: { flashcardApi: { getFlashcardSet } } });
    await flashcardResolvers.Query.flashcardSet(
      {},
      { id: "deck", page: 2, size: 5000 },
      ctx,
    );
    expect(getFlashcardSet).toHaveBeenCalledWith("deck", 2, 100);
  });
  it("caps the queue length", async () => {
    const getStudyQueue = vi.fn().mockResolvedValue([]);
    const ctx = makeContext({ apis: { flashcardApi: { getStudyQueue } } });

    await flashcardResolvers.Query.flashcardStudyQueue(
      {},
      { setId: "set-1", limit: 5000 },
      ctx,
    );

    expect(getStudyQueue).toHaveBeenCalledWith("set-1", 100);
  });

  /** The order is the schedule. Re-sorting here would quietly undo spaced repetition. */
  it("passes the backend's ordering through untouched", async () => {
    const queue = [{ id: "due-card" }, { id: "unseen-card" }];
    const getStudyQueue = vi.fn().mockResolvedValue(queue);
    const ctx = makeContext({ apis: { flashcardApi: { getStudyQueue } } });

    const result = await flashcardResolvers.Query.flashcardStudyQueue(
      {},
      { setId: "set-1", limit: 20 },
      ctx,
    );

    expect(result).toEqual(queue);
  });
});

describe("Mutation.rateFlashcard", () => {
  it("fails before calling the backend when there is no token", () => {
    const rateFlashcard = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { flashcardApi: { rateFlashcard } },
    });

    expect(() =>
      flashcardResolvers.Mutation.rateFlashcard(
        {},
        { flashcardId: "card-1", rating: "GOOD", timeSpentSeconds: 4 },
        ctx,
      ),
    ).toThrow("Missing or invalid access token");
    expect(rateFlashcard).not.toHaveBeenCalled();
  });

  it("splits the card id from the body the backend expects", async () => {
    const rateFlashcard = vi
      .fn()
      .mockResolvedValue({ flashcardId: "card-1", status: "LEARNING" });
    const ctx = makeContext({ apis: { flashcardApi: { rateFlashcard } } });

    const result = await flashcardResolvers.Mutation.rateFlashcard(
      {},
      { flashcardId: "card-1", rating: "GOOD", timeSpentSeconds: 4 },
      ctx,
    );

    expect(rateFlashcard).toHaveBeenCalledWith("card-1", {
      rating: "GOOD",
      timeSpentSeconds: 4,
    });
    expect(result).toEqual({ flashcardId: "card-1", status: "LEARNING" });
  });
});

describe("learner-authored sets", () => {
  it("drops null optional fields and sends an empty friend list by default", async () => {
    const createMySet = vi.fn().mockResolvedValue({ id: "s1" });
    const ctx = makeContext({ apis: { flashcardApi: { createMySet } } });

    await flashcardResolvers.Mutation.createMyFlashcardSet(
      {},
      {
        input: {
          name: "Travel",
          description: null,
          topic: "travel",
          targetLevel: null,
          visibility: "PRIVATE",
          friendIds: null,
          cards: [{ lemma: "ticket", definitionVi: "vé", partOfSpeech: null }],
          version: null,
        },
      },
      ctx,
    );

    expect(createMySet).toHaveBeenCalledWith({
      name: "Travel",
      description: undefined,
      topic: "travel",
      targetLevel: undefined,
      visibility: "PRIVATE",
      friendIds: [],
      cards: [
        {
          lemma: "ticket",
          definitionVi: "vé",
          partOfSpeech: undefined,
          ipaUs: undefined,
          definitionEn: undefined,
          exampleSentence: undefined,
          exampleTranslationVi: undefined,
          mnemonicTipVi: undefined,
        },
      ],
      version: undefined,
    });
  });

  it("forwards the chosen friends and the version on an edit", async () => {
    const updateMySet = vi.fn().mockResolvedValue({ id: "s1" });
    const ctx = makeContext({ apis: { flashcardApi: { updateMySet } } });

    await flashcardResolvers.Mutation.updateMyFlashcardSet(
      {},
      {
        id: "s1",
        input: {
          name: "Travel",
          topic: "travel",
          visibility: "SELECTED_FRIENDS",
          friendIds: ["u2", "u3"],
          version: 4,
        },
      },
      ctx,
    );

    expect(updateMySet).toHaveBeenCalledWith(
      "s1",
      expect.objectContaining({
        visibility: "SELECTED_FRIENDS",
        friendIds: ["u2", "u3"],
        version: 4,
      }),
    );
  });

  it("answers true once the backend has deleted a set or a card", async () => {
    const deleteMySet = vi.fn().mockResolvedValue(undefined);
    const deleteMyCard = vi.fn().mockResolvedValue(undefined);
    const ctx = makeContext({
      apis: { flashcardApi: { deleteMySet, deleteMyCard } },
    });

    await expect(
      flashcardResolvers.Mutation.deleteMyFlashcardSet({}, { id: "s1" }, ctx),
    ).resolves.toBe(true);
    await expect(
      flashcardResolvers.Mutation.deleteMyFlashcard(
        {},
        { setId: "s1", cardId: "c1" },
        ctx,
      ),
    ).resolves.toBe(true);
    expect(deleteMyCard).toHaveBeenCalledWith("s1", "c1");
  });

  it("refuses an editor call without a token", () => {
    const getMySet = vi.fn();
    const ctx = makeContext({
      token: null,
      apis: { flashcardApi: { getMySet } },
    });

    expect(() =>
      flashcardResolvers.Query.myFlashcardSet({}, { id: "s1" }, ctx),
    ).toThrow("Missing or invalid access token");
    expect(getMySet).not.toHaveBeenCalled();
  });
});
