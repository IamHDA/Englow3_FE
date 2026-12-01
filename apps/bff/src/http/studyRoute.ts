import express from "express";
import { createBackendClient } from "../shared/http/backendClient.js";
const uuid =
  "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";
const section = "(?:LISTENING|READING|WRITING|SPEAKING)";
const allowed: Record<string, RegExp[]> = {
  GET: [
    new RegExp(`^/exam-attempts/${uuid}/sections$`),
    /^\/admin\/gradings$/,
    /^\/admin\/gradings\/reviewers$/,
    new RegExp(`^/admin/gradings/${uuid}$`),
    /^\/account\/billing(?:\/orders)?$/,
    new RegExp(`^/account/billing/orders/${uuid}$`),
  ],
  POST: [
    new RegExp(
      `^/exam-attempts/${uuid}/sections/${section}/(?:open|submit|skip)$`,
    ),
    new RegExp(`^/exam-attempts/${uuid}/recordings$`),
    new RegExp(`^/exam-attempts/${uuid}/recordings/${uuid}/seal$`),
    new RegExp(`^/admin/gradings/${uuid}/(?:assign|review|correct)$`),
    /^\/account\/billing\/orders$/,
  ],
  PUT: [new RegExp(`^/exam-attempts/${uuid}/sections/${section}/draft$`)],
};
export function studyRoute() {
  const router = express.Router();
  router.use(express.json({ limit: "256kb" }));
  router.use(async (req, res, next) => {
    if (!allowed[req.method]?.some((r) => r.test(req.path))) return next();
    const { token, client, requestId } = createBackendClient(req.headers);
    res.set("Cache-Control", "no-store").set("x-request-id", requestId);
    if (!token) {
      res.status(401).json({ code: "UNAUTHENTICATED" });
      return;
    }
    if (
      req.body !== undefined &&
      Buffer.byteLength(JSON.stringify(req.body)) > 262144
    ) {
      res.status(413).json({ code: "REQUEST_TOO_LARGE" });
      return;
    }
    let query = "";
    if (req.path === "/admin/gradings") {
      const { status = "NEEDS_REVIEW", page = "0", size = "20" } = req.query;
      if (
        typeof status !== "string" ||
        !["NEEDS_REVIEW", "QUEUED", "COMPLETED", "FAILED"].includes(status) ||
        typeof page !== "string" ||
        !/^\d{1,7}$/.test(page) ||
        typeof size !== "string" ||
        !/^\d{1,3}$/.test(size) ||
        +size < 1 ||
        +size > 100
      ) {
        res.status(400).json({ code: "INVALID_REQUEST" });
        return;
      }
      query = "?" + new URLSearchParams({ status, page, size });
    } else if (Object.keys(req.query).length) {
      res.status(400).json({ code: "INVALID_REQUEST" });
      return;
    }
    try {
      const result = await client.send(
        req.method,
        "/api" + req.path + query,
        req.method === "GET" ? undefined : req.body,
        req.path.endsWith("/seal") ? 55000 : 30000,
      );
      if (result.status >= 500) {
        res.status(result.status).json({ code: "BACKEND_UNAVAILABLE" });
        return;
      }
      if (result.status === 204) {
        res.status(204).end();
        return;
      }
      res
        .status(result.status)
        .type("application/json")
        .send(await result.text());
    } catch {
      res.status(502).json({ code: "BACKEND_UNAVAILABLE" });
    }
  });
  return router;
}
