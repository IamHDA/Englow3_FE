import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useDeviceDraft } from "../useDeviceDraft";
const initial = { title: "" };
const valid = (v: unknown) =>
  !!v &&
  typeof v === "object" &&
  typeof (v as typeof initial).title === "string";
beforeEach(async () => {
  await AsyncStorage.clear();
});
it("flushes edits when the screen closes before the debounce", async () => {
  const first = await renderHook(() =>
    useDeviceDraft("owner", "form", initial, valid),
  );
  await waitFor(() => expect(first.result.current.ready).toBe(true));
  await act(async () => first.result.current.setValue({ title: "unfinished" }));
  await first.unmount();
  const second = await renderHook(() =>
    useDeviceDraft("owner", "form", initial, valid),
  );
  await waitFor(() => expect(second.result.current.ready).toBe(true));
  expect(second.result.current.value.title).toBe("unfinished");
});
it("does not recreate a saved draft on unmount", async () => {
  const first = await renderHook(() =>
    useDeviceDraft("owner", "form", initial, valid),
  );
  await waitFor(() => expect(first.result.current.ready).toBe(true));
  await act(async () => first.result.current.setValue({ title: "saved" }));
  await act(async () => first.result.current.markSaved());
  await first.unmount();
  expect(await AsyncStorage.getItem("englow3:draft:owner:form")).toBeNull();
});

it("waits for a slow older write before removing a saved draft", async () => {
  let finish!: () => void;
  jest.mocked(AsyncStorage.setItem).mockImplementationOnce(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
  );
  const { result, unmount } = await renderHook(() =>
    useDeviceDraft("owner", "form", initial, valid),
  );
  await waitFor(() => expect(result.current.ready).toBe(true));
  jest.useFakeTimers();
  try {
    await act(async () => result.current.setValue({ title: "saved" }));
    await act(async () => jest.advanceTimersByTimeAsync(400));
    jest.mocked(AsyncStorage.removeItem).mockClear();
    await act(async () => result.current.markSaved());
    expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
    await act(async () => finish());
    expect(AsyncStorage.removeItem).toHaveBeenCalledWith(
      "englow3:draft:owner:form",
    );
    await unmount();
  } finally {
    jest.useRealTimers();
  }
});
