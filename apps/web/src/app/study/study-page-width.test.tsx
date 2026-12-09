import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { MantineProvider } from "@mantine/core";
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import { theme } from "@/lib/mantine/theme";

// Every screen under /study sits in the `wide` frame, the frame of the header
// and of the study libraries. The flashcard session, dictation practice and
// review and the level test were drawn in the narrow `focus` frame (880px), so
// on a desktop window they were pulled in 160px a side from the header and
// from the library one click before them, and the deck page's loading state
// was narrower than the deck page itself.

const SRC = join(__dirname, "..", "..");

/** The features whose screens are the pages under /study. */
const STUDY_FEATURES = ["flashcard", "dictation", "roadmap", "daily-path"];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx$/.test(name) && !/\.test\.tsx$/.test(name) ? [path] : [];
  });
}

const loadingStates = import.meta.glob<{ default: ComponentType }>(
  "./**/loading.tsx",
  { eager: true },
);

describe("the study pages' frame", () => {
  it.each(Object.entries(loadingStates))(
    "%s renders in the wide frame",
    (_path, module) => {
      const Loading = module.default;
      const { container } = render(
        <MantineProvider theme={theme}>
          <Loading />
        </MantineProvider>,
      );
      const frames = container.querySelectorAll("[data-width]");
      expect(frames.length).toBeGreaterThan(0);
      frames.forEach((frame) =>
        expect(frame).toHaveAttribute("data-width", "wide"),
      );
    },
  );

  it("covers every loading state under /study", () => {
    // A route that gains a loading.tsx is picked up by the glob above; this
    // only guards against the glob silently matching nothing.
    expect(Object.keys(loadingStates).length).toBeGreaterThanOrEqual(7);
  });

  it("no study screen asks for a narrower frame than wide", () => {
    const offenders = STUDY_FEATURES.flatMap((feature) =>
      sourceFiles(join(SRC, "features", feature)),
    ).flatMap((file) => {
      const source = readFileSync(file, "utf8");
      return [...source.matchAll(/<Page\b[^>]*\bwidth=\{?["']?(\w+)/g)]
        .filter((match) => match[1] !== "wide")
        .map((match) => `${relative(SRC, file)}: width="${match[1]}"`);
    });
    expect(offenders).toEqual([]);
  });
});
