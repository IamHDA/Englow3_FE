import { rest, RestError } from "@/lib/rest";

/** The BFF's REST routes for the account, the same ones the web calls through its proxy. */
export { RestError as AccountApiError };

export const fetchAccountExport = () =>
  rest<Record<string, unknown>>("/account/export");
export const eraseAccount = (confirmEmail: string) =>
  rest<void>("/account/erase", { method: "POST", body: { confirmEmail } });
