import { act, renderHook } from "@testing-library/react";
import { FlashcardReviewStatus, ReviewRating } from "@/lib/graphql/generated";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FlashcardItem, FlashcardReviewReceipt } from "../types";
import { useFlashcardStudy } from "./useFlashcardStudy";

/** Shaped like the fragment the BFF returns, so the hook is tested against the real card. */
function card(
  id: string,
  lemma: string,
  status: FlashcardReviewStatus,
  audioUsUrl: string | null = null,
  audioUkUrl: string | null = null,
): FlashcardItem {
  return {
    id,
    orderNo: 1,
    lemma,
    partOfSpeech: "adjective",
    senseLabel: `${lemma} (sense 1)`,
    ipaUs: "/test/",
    ipaUk: null,
    audioUsUrl,
    audioUkUrl,
    definitionEn: "Complete",
    definitionVi: "Toan dien",
    exampleSentence: `A ${lemma} review.`,
    exampleTranslationVi: null,
    mnemonicTipVi: null,
    cefrLevel: "B2",
    status,
    dueAt: null,
    lapseCount: 0,
  };
}

function savedReview(
  flashcardId: string,
  overrides: Partial<FlashcardReviewReceipt> = {},
): FlashcardReviewReceipt {
  return {
    flashcardId,
    status: FlashcardReviewStatus.REVIEW,
    repetitions: 1,
    intervalDays: 1,
    dueAt: "2026-09-27T10:00:00.000Z",
    lapseCount: 0,
    xpAwarded: 2,
    ...overrides,
  };
}

function successfulSave(xpAwarded = 2) {
  return vi.fn((flashcardId: string) =>
    Promise.resolve(savedReview(flashcardId, { xpAwarded })),
  );
}

type AudioInstance = {
  src: string;
  onended: ((event: Event) => void) | null;
  onerror: ((event: Event) => void) | null;
  play: () => Promise<void>;
  pause: () => void;
  removeAttribute: (name: string) => void;
};

function stubAudio(playback: () => Promise<void>) {
  const instances: AudioInstance[] = [];
  class AudioMock implements AudioInstance {
    onended: AudioInstance["onended"] = null;
    onerror: AudioInstance["onerror"] = null;
    pause = vi.fn();
    removeAttribute = vi.fn();

    constructor(public src: string) {
      instances.push(this);
    }

    play = playback;
  }
  vi.stubGlobal("Audio", AudioMock);
  return instances;
}

function stubSpeech() {
  let utterance: SpeechSynthesisUtterance | null = null;
  class UtteranceMock {
    lang = "";
    rate = 1;
    onend: ((event: Event) => void) | null = null;
    onerror: ((event: SpeechSynthesisErrorEvent) => void) | null = null;

    constructor(readonly text: string) {
      utterance = this as unknown as SpeechSynthesisUtterance;
    }
  }
  const speechSynthesis = { cancel: vi.fn(), speak: vi.fn() };
  vi.stubGlobal("SpeechSynthesisUtterance", UtteranceMock);
  vi.stubGlobal("speechSynthesis", speechSynthesis);
  return { speechSynthesis, utterance: () => utterance };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

const mockCards: FlashcardItem[] = [
  card("c1", "comprehensive", FlashcardReviewStatus.REVIEW),
  card("c2", "substantiate", FlashcardReviewStatus.LEARNING),
];

describe("useFlashcardStudy", () => {
  it("keeps a card when saving fails and advances only after a successful retry", async () => {
    const onRate = vi.fn((cardId: string) =>
      Promise.resolve(savedReview(cardId)),
    );
    onRate.mockRejectedValueOnce(new Error("offline"));
    const { result } = renderHook(() =>
      useFlashcardStudy({ cards: mockCards, setName: "Test", onRate }),
    );
    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });
    expect(result.current.currentIndex).toBe(0);
    expect(result.current.saveError).toBe(true);
    expect(result.current.summaryData.breakdown.good).toBe(0);
    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });
    expect(result.current.currentIndex).toBe(1);
    expect(result.current.saveError).toBe(false);
  });

  it("ignores duplicate ratings while the request is pending", async () => {
    let finish!: () => void;
    const onRate = vi.fn(
      (cardId: string) =>
        new Promise<FlashcardReviewReceipt>((resolve) => {
          finish = () => resolve(savedReview(cardId));
        }),
    );
    const { result } = renderHook(() =>
      useFlashcardStudy({ cards: mockCards, setName: "Test", onRate }),
    );
    let request!: Promise<void>;
    act(() => {
      request = result.current.rateCard(ReviewRating.GOOD);
    });
    await act(async () => {
      await result.current.rateCard(ReviewRating.EASY);
    });
    expect(onRate).toHaveBeenCalledTimes(1);
    expect(result.current.currentIndex).toBe(0);
    await act(async () => {
      finish();
      await request;
    });
    expect(result.current.currentIndex).toBe(1);
  });
  it("initializes with first card and unflipped state", () => {
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: mockCards,
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.totalCards).toBe(2);
    expect(result.current.currentCard?.lemma).toBe("comprehensive");
    expect(result.current.isFlipped).toBe(false);
    expect(result.current.isCompleted).toBe(false);
  });

  it("flips card when flipCard is called", () => {
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: mockCards,
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    act(() => {
      result.current.flipCard();
    });

    expect(result.current.isFlipped).toBe(true);

    act(() => {
      result.current.flipCard();
    });

    expect(result.current.isFlipped).toBe(false);
  });

  it("advances card upon rating and triggers onComplete on last card", async () => {
    const onComplete = vi.fn();
    const onRate = vi.fn((cardId: string) =>
      Promise.resolve(
        savedReview(cardId, {
          xpAwarded: cardId === "c1" ? 3 : 7,
          intervalDays: cardId === "c1" ? 2 : 4,
        }),
      ),
    );
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: mockCards,
        setName: "Test Set",
        onComplete,
        onRate,
      }),
    );

    // Rate first card
    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });

    expect(result.current.currentIndex).toBe(1);
    expect(result.current.currentCard?.lemma).toBe("substantiate");
    expect(result.current.isFlipped).toBe(false);

    // Rate second (last) card
    await act(async () => {
      await result.current.rateCard(ReviewRating.EASY);
    });

    expect(result.current.isCompleted).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        setName: "Test Set",
        totalReviewed: 2,
        selfAssessedRecallPercent: 100,
        totalXpAwarded: 10,
        lastSavedSchedule: {
          dueAt: "2026-09-27T10:00:00.000Z",
          cardLemma: "substantiate",
        },
        breakdown: { again: 0, hard: 0, good: 1, easy: 1 },
      }),
    );
  });

  it("does not count XP or complete a session for an invalid save receipt", async () => {
    const onComplete = vi.fn();
    const onRate = vi.fn(() =>
      Promise.resolve(savedReview("unexpected-card", { xpAwarded: 50 })),
    );
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: mockCards,
        setName: "Test Set",
        onComplete,
        onRate,
      }),
    );

    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.saveError).toBe(true);
    expect(result.current.isCompleted).toBe(false);
    expect(result.current.summaryData.totalXpAwarded).toBe(0);
    expect(result.current.summaryData.breakdown.good).toBe(0);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("counts Hard as self-assessed recall", async () => {
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: [mockCards[0]],
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    await act(async () => {
      await result.current.rateCard(ReviewRating.HARD);
    });

    expect(result.current.summaryData.selfAssessedRecallPercent).toBe(100);
  });

  it("uses saved audio first and cancels it on card change and unmount", async () => {
    const audio = stubAudio(() => Promise.resolve());
    const { speechSynthesis } = stubSpeech();
    const audioCards = [
      card("c1", "agenda", FlashcardReviewStatus.NEW, null, "agenda-uk.mp3"),
      card("c2", "briefing", FlashcardReviewStatus.NEW, "briefing-us.mp3"),
    ];
    const { result, unmount } = renderHook(() =>
      useFlashcardStudy({
        cards: audioCards,
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    await act(async () => {
      result.current.speakCard();
      await Promise.resolve();
    });
    expect(audio[0].src).toBe("agenda-uk.mp3");
    expect(result.current.pronunciationMode).toBe("recorded");
    expect(speechSynthesis.speak).not.toHaveBeenCalled();

    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });
    expect(audio[0].pause).toHaveBeenCalled();
    expect(audio[0].removeAttribute).toHaveBeenCalledWith("src");

    await act(async () => {
      result.current.speakCard();
      await Promise.resolve();
    });
    expect(audio[1].src).toBe("briefing-us.mp3");
    unmount();
    expect(audio[1].pause).toHaveBeenCalled();
    expect(audio[1].removeAttribute).toHaveBeenCalledWith("src");
  });

  it("falls back to synthesized speech when saved audio fails", async () => {
    const audio = stubAudio(() => Promise.reject(new Error("expired URL")));
    const { speechSynthesis } = stubSpeech();
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: [
          card("c1", "agenda", FlashcardReviewStatus.NEW, "expired-audio.mp3"),
        ],
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    await act(async () => {
      result.current.speakCard();
      await Promise.resolve();
    });

    expect(audio[0].pause).toHaveBeenCalled();
    expect(speechSynthesis.speak).toHaveBeenCalledTimes(1);
    expect(result.current.pronunciationMode).toBe("synthesized");
  });

  it("reports asynchronous synthesized-speech failures and ignores cancellations", async () => {
    const { speechSynthesis, utterance } = stubSpeech();
    const { result, unmount } = renderHook(() =>
      useFlashcardStudy({
        cards: mockCards,
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    await act(async () => {
      result.current.speakCard();
    });
    expect(result.current.pronunciationMode).toBe("synthesized");

    act(() => {
      utterance()?.onerror?.({ error: "network" } as SpeechSynthesisErrorEvent);
    });
    expect(result.current.pronunciationMode).toBe("unavailable");

    await act(async () => {
      result.current.speakCard();
    });
    const canceledUtterance = utterance();
    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });
    act(() => {
      canceledUtterance?.onerror?.({
        error: "interrupted",
      } as SpeechSynthesisErrorEvent);
    });
    expect(result.current.pronunciationMode).toBeNull();

    unmount();
    expect(speechSynthesis.cancel).toHaveBeenCalled();
  });

  it("restarts study successfully", async () => {
    const { result } = renderHook(() =>
      useFlashcardStudy({
        cards: mockCards,
        setName: "Test Set",
        onRate: successfulSave(),
      }),
    );

    await act(async () => {
      await result.current.rateCard(ReviewRating.AGAIN);
    });
    await act(async () => {
      await result.current.rateCard(ReviewRating.GOOD);
    });

    expect(result.current.isCompleted).toBe(true);

    act(() => {
      result.current.restartStudy();
    });

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.isCompleted).toBe(false);
    expect(result.current.isFlipped).toBe(false);
  });
});
