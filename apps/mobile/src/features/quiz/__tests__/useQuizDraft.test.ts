import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useQuizDraft } from "../useQuizDraft";

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

it("restores answers and the expiry lock after leaving the screen", async () => {
  const first = await renderHook(() => useQuizDraft("me", "attempt"));
  await waitFor(() => expect(first.result.current.ready).toBe(true));
  await act(async () => first.result.current.answer("q", ["a", "b"]));
  await act(async () => {
    expect(first.result.current.lock()).toEqual({ q: ["a", "b"] });
  });
  await first.unmount();
  const second = await renderHook(() => useQuizDraft("me", "attempt"));
  await waitFor(() => expect(second.result.current.ready).toBe(true));
  expect(second.result.current.answers).toEqual({ q: ["a", "b"] });
  expect(second.result.current.locked).toBe(true);
  await act(async () => second.result.current.answer("q", "late"));
  expect(second.result.current.answers).toEqual({ q: ["a", "b"] });
});

it("isolates users and attempts and removes a submitted draft after queued writes", async () => {
  const first = await renderHook(() => useQuizDraft("me", "a"));
  await waitFor(() => expect(first.result.current.ready).toBe(true));
  await act(async () => {
    first.result.current.answer("q", "answer");
    first.result.current.lock();
    await first.result.current.clear();
  });
  expect(await AsyncStorage.getItem("englow3:quiz:me:a")).toBeNull();
  await AsyncStorage.setItem(
    "englow3:quiz:me:a",
    JSON.stringify({ answers: { q: "private" }, locked: false }),
  );
  const other = await renderHook(() => useQuizDraft("other", "a"));
  await waitFor(() => expect(other.result.current.ready).toBe(true));
  expect(other.result.current.answers).toEqual({});
});

it("keeps answers usable and reports storage failure", async () => {
  jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error("full"));
  const { result } = await renderHook(() => useQuizDraft("me", "a"));
  await waitFor(() => expect(result.current.ready).toBe(true));
  await act(async () => result.current.answer("q", "a"));
  await waitFor(() => expect(result.current.storageError).toBe(true));
  expect(result.current.answers).toEqual({ q: "a" });
});

it("drops the previous account's answers when the owner changes without remounting", async () => {
  const { result, rerender } = await renderHook(
    ({ owner }: { owner: string }) => useQuizDraft(owner, "same-attempt"),
    { initialProps: { owner: "me" } },
  );
  await waitFor(() => expect(result.current.ready).toBe(true));
  await act(async () => result.current.answer("q", "private"));
  await rerender({ owner: "other" });
  await waitFor(() => expect(result.current.ready).toBe(true));
  expect(result.current.answers).toEqual({});
  await act(async () => result.current.answer("q", "other answer"));
  expect(
    JSON.parse((await AsyncStorage.getItem("englow3:quiz:me:same-attempt"))!),
  ).toEqual({ answers: { q: "private" }, locked: false });
});
