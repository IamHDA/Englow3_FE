import type { NextConfig } from "next";
import path from "node:path";

import { SECURITY_HEADERS } from "./src/config/securityHeaders";

const nextConfig: NextConfig = {
  // Keep Vercel's output unchanged; Docker needs a traced monorepo server.
  ...(process.env.ENGLOW_DOCKER_BUILD === "true"
    ? {
        output: "standalone" as const,
        outputFileTracingRoot: path.join(__dirname, "../.."),
      }
    : {}),
  devIndicators: false,
  // `next dev` otherwise writes an AGENTS.md into the app folder on first run.
  agentRules: false,
  // Announcing the framework tells an attacker which CVE list to read first.
  poweredByHeader: false,
  images: {
    // The darkened landing background needs fewer bytes; other images retain 75.
    qualities: [60, 75],
  },
  async headers() {
    return [
      {
        // Every route, including API routes and static assets - a header that
        // applies to pages but not to what pages load is half a policy.
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
    ];
  },
  async redirects() {
    return [
      // Here rather than as a page calling redirect(): a page's redirect is
      // streamed into the document and followed by the client router while the
      // app is still hydrating, and the language provider - which reads the
      // learner's choice only after hydration - stayed on Vietnamese. A real
      // 307 loads the destination fresh.
      {
        source: "/study/quiz",
        destination: "/study/daily-path?tab=quizzes",
        permanent: false,
      },
      {
        source: "/dictation",
        destination: "/study/dictation",
        permanent: false,
      },
      {
        source: "/mock-test",
        destination: "/exams",
        permanent: true,
      },
      {
        source: "/mock-test/:id",
        destination: "/exams/:id",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
