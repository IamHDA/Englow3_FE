import type { BackendClient } from "../../shared/http/backendClient.js";
import { toQueryString } from "../../shared/http/queryParams.js";
import type { SupportTicketStatus } from "../../generated/graphql.js";
import type {
  CreateSupportTicketRequest,
  HandleSupportTicketRequest,
  SupportImageUploadRequest,
  SupportImageUploadResponse,
  SupportTicketPageResponse,
  SupportTicketResponse,
} from "./support.types.js";
const BASE = "/api/support/tickets";
const ADMIN = "/api/admin/support/tickets";
type Page = { page: number; size: number };
export class SupportApi {
  constructor(private readonly client: BackendClient) {}
  mine(params: Page): Promise<SupportTicketPageResponse> {
    return this.client.get(`${BASE}?${toQueryString(params)}`);
  }
  queue(
    params: Page & { status?: SupportTicketStatus | null },
  ): Promise<SupportTicketPageResponse> {
    return this.client.get(`${ADMIN}?${toQueryString(params)}`);
  }
  create(body: CreateSupportTicketRequest): Promise<SupportTicketResponse> {
    return this.client.post(BASE, body);
  }
  upload(body: SupportImageUploadRequest): Promise<SupportImageUploadResponse> {
    return this.client.post(`${BASE}/image-uploads`, body);
  }
  handle(
    id: string,
    body: HandleSupportTicketRequest,
  ): Promise<SupportTicketResponse> {
    return this.client.put(`${ADMIN}/${encodeURIComponent(id)}`, body);
  }
}
