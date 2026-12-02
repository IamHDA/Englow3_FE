# syntax=docker/dockerfile:1
FROM node:22-bookworm-slim AS workspace
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN npm install --global pnpm@11.18.0
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/package.json
COPY apps/bff/package.json ./apps/bff/package.json
COPY apps/mobile/package.json ./apps/mobile/package.json
COPY packages/contracts/package.json ./packages/contracts/package.json
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile --filter web... --filter bff... --store-dir /pnpm/store
COPY packages/contracts ./packages/contracts

FROM workspace AS web-build
COPY apps/web ./apps/web
# Only public browser configuration belongs in build arguments. Runtime secrets
# (including BFF_PROXY_SECRET) are supplied by Compose's env_file on the VPS.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CHAT_WS_URL
ARG NEXT_PUBLIC_OPERATOR_NAME=Englow3
ARG NEXT_PUBLIC_CONTACT_EMAIL=""
ENV NEXT_TELEMETRY_DISABLED=1 ENGLOW_DOCKER_BUILD=true
RUN test -n "$NEXT_PUBLIC_SUPABASE_URL" && \
    test -n "$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" && \
    test -n "$NEXT_PUBLIC_SITE_URL" && \
    pnpm --filter web build

FROM node:22-bookworm-slim AS web
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
COPY --from=web-build --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=web-build --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=web-build --chown=node:node /app/apps/web/public ./apps/web/public
USER node
EXPOSE 3000
CMD ["node", "apps/web/server.js"]

FROM workspace AS bff-build
COPY apps/bff ./apps/bff
RUN pnpm --filter bff build && pnpm --filter bff deploy --prod --legacy /out/bff

FROM node:22-bookworm-slim AS bff
ENV NODE_ENV=production PORT=4000
WORKDIR /app
COPY --from=bff-build --chown=node:node /out/bff/package.json ./package.json
COPY --from=bff-build --chown=node:node /out/bff/node_modules ./node_modules
COPY --from=bff-build --chown=node:node /app/apps/bff/dist ./dist
USER node
EXPOSE 4000
CMD ["node", "dist/src/index.js"]
