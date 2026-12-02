import type { paths } from "../../generated/backend-openapi.js";
import type { LevelCheckStatus } from "../../generated/graphql.js";

// mirror the backend's /api/roadmap answers exactly as it sends them.
export type RoadmapResponse =
  paths["/api/roadmap"]["post"]["responses"][200]["content"]["application/json"];

export type StartedLevelCheckResponse =
  paths["/api/roadmap/level-checks"]["post"]["responses"][200]["content"]["application/json"];

// `status` is a plain `String` on the backend (the exam attempt's status name),
// so OpenAPI can only say `string`. Reasserted as the fixed set the GraphQL
// schema's LevelCheckStatus enum mirrors.
type RawLevelCheckResponse =
  paths["/api/roadmap/level-checks/latest"]["get"]["responses"][200]["content"]["application/json"];
export type LevelCheckResponse = Omit<RawLevelCheckResponse, "status"> & {
  status: LevelCheckStatus;
};
