import { AUDIO_URL_REFRESH_AFTER_MS } from "@englow3/contracts";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { StableAudio } from "./index";

const url = (path: string, signature: string) =>
  `https://files.example/${path}.wav?X-Signature=${signature}`;
const player = () =>
  screen.getByLabelText("Your recording") as HTMLAudioElement;

describe("StableAudio", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-03T10:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("plays the first link", () => {
    render(<StableAudio src={url("q1", "a")} label="Your recording" />);
    expect(player().getAttribute("src")).toBe(url("q1", "a"));
  });

  it("keeps the source when a poll re-signs the same recording", () => {
    const { rerender } = render(
      <StableAudio src={url("q1", "a")} label="Your recording" />,
    );
    const element = player();
    rerender(<StableAudio src={url("q1", "b")} label="Your recording" />);
    rerender(<StableAudio src={url("q1", "c")} label="Your recording" />);
    expect(player()).toBe(element);
    expect(element.getAttribute("src")).toBe(url("q1", "a"));
  });

  it("switches at once to a different recording", () => {
    const { rerender } = render(
      <StableAudio src={url("q1", "a")} label="Your recording" />,
    );
    rerender(
      <StableAudio src={url("q1-retake", "a")} label="Your recording" />,
    );
    expect(player().getAttribute("src")).toBe(url("q1-retake", "a"));
  });

  it("takes the fresh link once the held one is old and nothing is playing", () => {
    const { rerender } = render(
      <StableAudio src={url("q1", "a")} label="Your recording" />,
    );
    vi.setSystemTime(Date.now() + AUDIO_URL_REFRESH_AFTER_MS);
    rerender(<StableAudio src={url("q1", "b")} label="Your recording" />);
    expect(player().getAttribute("src")).toBe(url("q1", "b"));
  });

  it("does not swap an old link out from under a clip that is playing", () => {
    const { rerender } = render(
      <StableAudio src={url("q1", "a")} label="Your recording" />,
    );
    Object.defineProperty(player(), "paused", { value: false });
    vi.setSystemTime(Date.now() + AUDIO_URL_REFRESH_AFTER_MS);
    rerender(<StableAudio src={url("q1", "b")} label="Your recording" />);
    expect(player().getAttribute("src")).toBe(url("q1", "a"));
  });

  it("drops the source when the recording disappears", () => {
    const { rerender } = render(
      <StableAudio src={url("q1", "a")} label="Your recording" />,
    );
    rerender(<StableAudio src={null} label="Your recording" />);
    expect(player().hasAttribute("src")).toBe(false);
  });
});
