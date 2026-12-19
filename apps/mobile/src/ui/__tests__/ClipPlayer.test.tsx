import { fireEvent, render, screen } from "@testing-library/react-native";

import { ClipPlayer } from "../audio";

// The jest.setup mock hands every screen the same player object.
const { useAudioPlayer: playerOf } = jest.requireMock("expo-audio") as {
  useAudioPlayer: (source: null) => { replace: jest.Mock };
};
const player = playerOf(null);

const signed = (recording: string, signature: string) =>
  `https://files.example/${recording}.wav?X-Signature=${signature}`;
const FRESH_AFTER_MS = 8 * 60 * 1000;

describe("ClipPlayer", () => {
  beforeEach(() => {
    player.replace.mockClear();
    jest.useFakeTimers({ now: new Date("2026-12-03T10:00:00Z") });
  });
  afterEach(() => jest.useRealTimers());

  async function press() {
    await fireEvent.press(screen.getByLabelText("Phát"));
  }

  it("keeps the player's source when a poll signs the same recording again", async () => {
    const { rerender } = await render(<ClipPlayer url={signed("q1", "a")} />);
    await press();
    await rerender(<ClipPlayer url={signed("q1", "b")} />);
    await press();
    expect(player.replace).toHaveBeenCalledTimes(1);
    expect(player.replace).toHaveBeenCalledWith(signed("q1", "a"));
  });

  it("switches to a different recording at once", async () => {
    const { rerender } = await render(<ClipPlayer url={signed("q1", "a")} />);
    await press();
    await rerender(<ClipPlayer url={signed("q1-retake", "a")} />);
    await press();
    expect(player.replace).toHaveBeenLastCalledWith(signed("q1-retake", "a"));
  });

  it("takes the fresh link once the held one is about to expire", async () => {
    const { rerender } = await render(<ClipPlayer url={signed("q1", "a")} />);
    await press();
    jest.setSystemTime(Date.now() + FRESH_AFTER_MS);
    await rerender(<ClipPlayer url={signed("q1", "b")} />);
    await press();
    expect(player.replace).toHaveBeenLastCalledWith(signed("q1", "b"));
  });
});
