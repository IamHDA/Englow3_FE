/** Only fixed route families are recorded: never a URL, query string or learner id. */
const families = new Set([
  "/",
  "/auth",
  "/pricing",
  "/terms",
  "/privacy",
  "/welcome",
  "/profile",
  "/exams",
  "/exams/full-tests",
  "/study/daily-path",
  "/study/roadmap",
  "/study/level-check",
  "/study/quiz",
  "/study/flashcards",
  "/study/dictation",
  "/study/pronunciation",
  "/study/translation",
  "/study/writing",
  "/study/speaking",
  "/study/assessments",
  "/ai-tutor",
  "/friends",
  "/people",
  "/chat",
  "/blog",
  "/admin",
]);
export function performanceRoute(pathname: string): string {
  const parts = pathname.split("?")[0].split("/").filter(Boolean);
  const pair = "/" + parts.slice(0, 2).join("/");
  const single = "/" + (parts[0] ?? "");
  return families.has(pair) ? pair : families.has(single) ? single : "other";
}
const names = new Set(["CLS", "LCP", "INP", "FCP", "TTFB"]);
export function performanceMetric(
  input: unknown,
): { name: string; value: number; route: string } | null {
  if (!input || typeof input !== "object") return null;
  const item = input as Record<string, unknown>;
  if (
    typeof item.name !== "string" ||
    !names.has(item.name) ||
    typeof item.value !== "number" ||
    !Number.isFinite(item.value) ||
    item.value < 0 ||
    item.value > (item.name === "CLS" ? 100 : 1800000) ||
    typeof item.route !== "string" ||
    !(families.has(item.route) || item.route === "other")
  )
    return null;
  return {
    name: item.name,
    value: Math.round(item.value * 1000) / 1000,
    route: item.route,
  };
}
