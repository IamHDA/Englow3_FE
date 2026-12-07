import type { components } from "@englow3/api";

type Schemas = components["schemas"];

/** The learner's plan, as Spring sends it. */
export type Roadmap =
  Schemas["com.englow3.roadmap.dto.response.RoadmapResponse"];
export type RoadmapStage =
  Schemas["com.englow3.roadmap.dto.response.RoadmapResponse.StageResponse"];
export type RoadmapItem =
  Schemas["com.englow3.roadmap.dto.response.RoadmapResponse.ItemResponse"];
export type RoadmapContentKind = RoadmapItem["kind"];
export type AdjustmentReason = Roadmap["pendingReason"];

/** What the level check can be, as the backend documents it; the spec types it as a plain string. */
export type LevelCheckState =
  "IN_PROGRESS" | "AWAITING_GRADES" | "SCORED" | "EXPIRED";

/** The learner's most recent level check, as Spring sends it. */
export type LevelCheck = Omit<
  Schemas["com.englow3.roadmap.dto.response.LevelCheckResponse"],
  "status"
> & { status: LevelCheckState };
