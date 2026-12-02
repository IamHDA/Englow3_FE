import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { resolve, join, relative, dirname } from "node:path";
import { runInNewContext } from "node:vm";
import { gzipSync } from "node:zlib";

const root = resolve(import.meta.dirname, "..");
const app = join(root, "apps/web/src/app"),
  build = join(root, "apps/web/.next");
function walk(path) {
  return readdirSync(path, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(path, e.name)) : [join(path, e.name)],
  );
}
const routes = walk(app)
  .filter((p) => p.endsWith("page.tsx"))
  .map((path) => {
    let parent = dirname(path),
      boundary = null;
    while (parent.startsWith(app)) {
      if (existsSync(join(parent, "loading.tsx"))) {
        boundary = relative(app, join(parent, "loading.tsx")).replaceAll(
          "\\",
          "/",
        );
        break;
      }
      if (parent === app) break;
      parent = dirname(parent);
    }
    return {
      route:
        "/" +
        relative(app, dirname(path))
          .split(/[\\/]/)
          .filter((x) => x && !x.startsWith("("))
          .join("/"),
      loadingBoundary: boundary,
    };
  });
const bytes = new Map();
const bundles = [];
if (existsSync(join(build, "server/app")))
  for (const file of walk(join(build, "server/app")).filter((p) =>
    p.endsWith("_client-reference-manifest.js"),
  )) {
    const context = {};
    runInNewContext(readFileSync(file, "utf8"), context, { timeout: 1000 });
    for (const [route, manifest] of Object.entries(
      context.__RSC_MANIFEST ?? {},
    )) {
      const chunks = [
        ...new Set(
          Object.values(manifest.clientModules ?? {})
            .flatMap((m) => m.chunks ?? [])
            .filter((p) => typeof p === "string" && p.endsWith(".js")),
        ),
      ];
      let raw = 0,
        gzip = 0;
      for (const chunk of chunks) {
        const path = join(build, chunk.replace(/^\/_next\//, ""));
        if (!existsSync(path)) continue;
        if (!bytes.has(path)) {
          const content = readFileSync(path);
          bytes.set(path, {
            raw: content.length,
            gzip: gzipSync(content).length,
          });
        }
        raw += bytes.get(path).raw;
        gzip += bytes.get(path).gzip;
      }
      bundles.push({
        route,
        referencedJsBytes: raw,
        referencedJsGzipBytes: gzip,
        chunks: chunks.length,
      });
    }
  }
const report = {
  kind: "build inventory, not browser transfer timing",
  routeCount: routes.length,
  routes,
  bundles: bundles.sort(
    (a, b) => b.referencedJsGzipBytes - a.referencedJsGzipBytes,
  ),
};
if (process.argv.includes("--check")) {
  if (!bundles.length)
    throw new Error(
      "Build the production web app before checking bundle budgets",
    );
  const budgets = JSON.parse(
    readFileSync(join(root, "scripts/performance-budgets.json"), "utf8"),
  );
  for (const row of bundles) {
    const budget =
      budgets.routes[row.route] ?? budgets.defaultReferencedJsGzipBytes;
    if (row.referencedJsGzipBytes > budget) {
      console.error(
        `${row.route}: ${row.referencedJsGzipBytes} exceeds ${budget} gzipped bytes`,
      );
      process.exitCode = 1;
    }
  }
}
if (process.argv.includes("--summary")) {
  console.log(
    `### Web build performance inventory\n\n${routes.length} page routes; ${bundles.length} route manifests. Referenced gzip JS dependencies, including shared chunks; these are not measured initial transfers.\n`,
  );
  for (const row of report.bundles.slice(0, 10))
    console.log(
      `- ${row.route}: ${(row.referencedJsGzipBytes / 1024).toFixed(1)} KiB`,
    );
} else console.log(JSON.stringify(report, null, 2));
