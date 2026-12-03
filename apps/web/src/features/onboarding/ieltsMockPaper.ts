import type { PlacementIeltsPapersQuery } from "@/lib/graphql/generated/documents";

type Paper = PlacementIeltsPapersQuery["exams"]["items"][number];

/**
 * The IELTS mock test onboarding sends a learner to, out of the catalogue's
 * four-section IELTS papers (newest first). A paper the learner has not sat
 * comes before one they have; within that, Academic comes first (D-IELTS-2),
 * and the catalogue's order - newest first - settles the rest.
 */
export function pickIeltsMockPaper<T extends Paper>(
  papers: readonly T[],
): T | undefined {
  const unsat = papers.filter((paper) => paper.attemptStatus === "NOT_STARTED");
  const pool = unsat.length > 0 ? unsat : papers;
  return (
    pool.find((paper) => paper.certificateVariant === "ACADEMIC") ?? pool[0]
  );
}
