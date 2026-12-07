// Wraps the openapi-typescript CLI so the backend URL comes from BACKEND_URL
// (the same variable the web server reads) instead of being hardcoded to
// localhost - there's a deployed backend too, not just a local one. Run it with
// `pnpm --filter @englow3/api generate`.
//
// The output path is relative to the directory it is run from. It defaults to
// this package's own file.
import { execFileSync } from "node:child_process";

// Parsed, not just read: `shell: true` below hands this string to cmd.exe/sh,
// so anything other than a well-formed URL could break out into a second
// shell command.
const specUrl = new URL(
  "/v3/api-docs",
  process.env.BACKEND_URL ?? "http://localhost:8080",
);

const output = process.argv[2] ?? "src/generated/backend.ts";
if (!/^[\w./-]+$/.test(output)) {
  throw new Error(
    `Refusing an output path with unexpected characters: ${output}`,
  );
}

// ponytail: shell: true is what lets Windows resolve the node_modules/.bin
// shim; Node warns because that generally implies string-concatenated argv,
// but the arguments above are a parsed URL and a checked path, not raw
// strings, so there is nothing left for a shell to break out through.
execFileSync("openapi-typescript", [specUrl.href, "-o", output], {
  stdio: "inherit",
  shell: true,
});
