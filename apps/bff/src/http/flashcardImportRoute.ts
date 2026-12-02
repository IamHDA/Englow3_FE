import express, {
  type NextFunction,
  type Request,
  type Response,
  type Router,
} from "express";

import { createBackendClient } from "../shared/http/backendClient.js";
import { BackendError } from "../shared/http/backendError.js";
import { logServerError } from "../shared/http/logServerError.js";

const MAX_IMPORT_BYTES = 4 * 1024 * 1024;
const jsonBody = express.json({ limit: MAX_IMPORT_BYTES });
const BACKEND_REQUEST = "flashcardImportBackendRequest";

/** Learner-owned personal flashcards go through REST so large batches do not raise GraphQL's body cap. */
export function flashcardImportRoute(): Router {
  const router = express.Router();

  router.post(
    "/flashcards/my-sets",
    requireBearerToken,
    jsonBody,
    (req, res) => void forward(req, res, "/api/flashcards/my-sets"),
  );

  router.post(
    "/flashcards/my-sets/:id/cards/import",
    requireBearerToken,
    jsonBody,
    (req, res) =>
      void forward(
        req,
        res,
        `/api/flashcards/my-sets/${encodeURIComponent(req.params.id)}/cards/import`,
      ),
  );

  router.use(
    (error: unknown, _req: Request, res: Response, next: NextFunction) => {
      if (res.headersSent) return next(error);

      const parserError = error as { status?: number; type?: string };
      if (
        parserError.type === "entity.too.large" ||
        parserError.status === 413
      ) {
        res.status(413).json({ code: "REQUEST_TOO_LARGE" });
        return;
      }
      if (parserError.type === "entity.parse.failed") {
        res.status(400).json({ code: "INVALID_REQUEST" });
        return;
      }
      next(error);
    },
  );

  return router;
}

function requireBearerToken(req: Request, res: Response, next: NextFunction) {
  const backendRequest = createBackendClient(req.headers);
  res
    .set("Cache-Control", "no-store")
    .set("x-request-id", backendRequest.requestId);
  if (!backendRequest.token) {
    res.status(401).json({ code: "UNAUTHENTICATED" });
    return;
  }

  res.locals[BACKEND_REQUEST] = backendRequest;
  next();
}

/** Authentication and ownership are still decided by the backend. */
async function forward(req: Request, res: Response, path: string) {
  const { requestId, client } = res.locals[BACKEND_REQUEST] as ReturnType<
    typeof createBackendClient
  >;
  const where = `rest ${req.baseUrl}${req.path}`;

  const start = Date.now();
  try {
    const response = await client.send("POST", path, req.body);
    if (response.status >= 500) {
      const failure = await BackendError.fromResponse(
        response,
        "POST",
        path,
        Date.now() - start,
      );
      logServerError({ requestId, where, error: failure });
      res.status(response.status).json({
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred",
        traceId: failure.traceId,
      });
      return;
    }

    res
      .status(response.status)
      .type("application/json")
      .send(await response.text());
  } catch (error) {
    logServerError({ requestId, where, error });
    res.status(502).json({
      code: "BACKEND_UNREACHABLE",
      message: "Could not reach the backend service",
    });
  }
}
