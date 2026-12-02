import type { ExamPaperPart } from "./types";

export type ListeningClip = { id: string; answerPauseMs: number };

/** Each set is one listening unit; options never create additional breaks. */
export function listeningClips(
  part: ExamPaperPart,
  certificateType: string | null | undefined,
  sectionType: string,
): ListeningClip[] {
  const answerTime = certificateType === "TOEIC" && sectionType === "LISTENING";
  return [
    // Part-level audio (directions or an already assembled track) is intact.
    ...(part.audioUrl ? [{ id: `part-${part.id}`, answerPauseMs: 0 }] : []),
    ...part.questionSets
      .filter((set) => set.audioUrl)
      .map((set) => ({
        id: `set-${set.id}`,
        // One break per recording, never per question or answer option.
        answerPauseMs: answerTime ? (part.orderNo === 2 ? 2000 : 5000) : 0,
      })),
  ];
}
