import type { paths } from "../../generated/support-openapi.js";
export type SupportTicketPageResponse =
  paths["/api/support/tickets"]["get"]["responses"][200]["content"]["application/json"];
export type SupportTicketResponse = SupportTicketPageResponse["items"][number];
export type CreateSupportTicketRequest =
  paths["/api/support/tickets"]["post"]["requestBody"]["content"]["application/json"];
export type HandleSupportTicketRequest =
  paths["/api/admin/support/tickets/{id}"]["put"]["requestBody"]["content"]["application/json"];
export type SupportImageUploadRequest =
  paths["/api/support/tickets/image-uploads"]["post"]["requestBody"]["content"]["application/json"];
export type SupportImageUploadResponse =
  paths["/api/support/tickets/image-uploads"]["post"]["responses"][200]["content"]["application/json"];
