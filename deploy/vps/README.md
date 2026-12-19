# Testing on VPS

Only `testing` moves to the VPS. `dev` and `main` keep the existing Vercel and
Render workflows. Supabase continues to provide Auth, PostgreSQL and Storage.
No database, MinIO or local AI model runs on the VPS.

## Layout and resource limits

| Service    | RAM limit | CPU limit | Host port        |
| ---------- | --------- | --------- | ---------------- |
| web        | 768 MiB   | 0.75      | `127.0.0.1:3200` |
| backend    | 1,280 MiB | 1.25      | none             |
| AI service | 512 MiB   | 0.5       | none             |

The combined memory limits are 2.5 GiB. Every container has an init process,
a PID limit and rotating logs. Caddy on the host continues to own ports 80/443.

The two repositories deploy separate Compose projects over the shared
`englow3-testing` Docker network. A server-side lock serializes deployments from
both repos. A frontend push updates the web container; a backend push updates
backend/AI.
Push compatible API changes to both `testing` branches when needed.

## One-time server configuration

Use a dedicated testing Supabase project if possible. The backend must connect
to the same Supabase database that owns its Auth users: migrations use
`auth.users` triggers for profiles and role claims. Do not point this deployment
at production accidentally; Flyway runs automatically on backend startup.

Create `/opt/englow3-testing` with mode `750`, then copy the templates from the
two repos to the following paths and fill them in privately on the server:

| Template                            | Server destination                 |
| ----------------------------------- | ---------------------------------- |
| FE `deploy/vps/web.env.example`     | `/opt/englow3-testing/web.env`     |
| BE `deploy/vps/backend.env.example` | `/opt/englow3-testing/backend.env` |
| BE `deploy/vps/ai.env.example`      | `/opt/englow3-testing/ai.env`      |

Make the env files readable only by the deploy user (`chmod 600`). Use one random
`AI_SERVICE_INTERNAL_API_KEY` in backend/AI (`openssl rand -hex 32`). Never
commit the populated files.
Supabase S3 credentials are server credentials, not the public publishable key.
Copy the S3 endpoint and project region from the Supabase dashboard. The web
public URL/key must match the values used to build the web image.
Compose reads these files with `format: raw` (Compose 2.30+), so write values
literally without surrounding shell quotes. Dollar signs in passwords stay literal.

The web container reaches Spring and the AI service itself: it serves
`/api/backend` and probes readiness for `/api/system/status`. `compose.yaml`
already sets `BACKEND_URL` and `AI_HEALTH_URL` for it, so neither belongs in
`web.env`; change them in `compose.yaml` if a service moves.

The deploy user needs write access to `/opt/englow3-testing` and access to Docker.
Docker access is effectively root access; use a dedicated CI SSH key rather than
your personal SSH key. No Git checkout, build tools or long-lived GHCR token is
needed on the server: the workflows supply their short-lived `GITHUB_TOKEN`
through SSH and remove the registry credential file after deployment.

The testing hostname is `englow3.duckdns.org`, pointing to `103.161.16.116`.
Add FE's `deploy/vps/Caddyfile.example` site to the existing Caddy configuration.
The env templates already use this hostname. Caddy manages HTTPS for it; no
certificate for the bare IP address is needed.
Validate before reloading:

```sh
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
```

In Supabase Auth URL Configuration, add `https://englow3.duckdns.org/auth/callback` and
`https://englow3.duckdns.org/auth/reset` to the redirect allow list. Keep the existing dev/main URLs. HTTPS is needed
for microphone recording and secure cookies. Every request goes to the web
container; nothing is routed straight to Spring Boot.

Use the deployed site as Supabase's Site URL rather than localhost when this
project's default environment is testing. OAuth uses an exact `/auth/callback`
redirect and a short-lived HttpOnly cookie for the post-login page. The callback
uses Caddy's forwarded host/protocol so redirects never name the container.

## GitHub configuration

In **both repositories**, open Settings → Secrets and variables → Actions and
add these **Repository secrets**. No GitHub environment is required:

| Secret                | Value                                                          |
| --------------------- | -------------------------------------------------------------- |
| `VPS_HOST`            | `103.161.16.116`                                               |
| `VPS_USER`            | SSH deploy user                                                |
| `VPS_SSH_KEY`         | dedicated CI private key; public key goes in `authorized_keys` |
| `VPS_SSH_KNOWN_HOSTS` | verified SSH host key line for `[103.161.16.116]:26266`        |

Verify the host key fingerprint using an already trusted SSH session before
storing the `ssh-keyscan -p 26266 103.161.16.116` result. The workflow enforces
`StrictHostKeyChecking=yes`; it never trusts an unverified scan during deploy.

Set these **Repository variables** in FE (the two Supabase values also work as
Repository secrets; variables take precedence when both are set):

| Variable                           | Example                                        |
| ---------------------------------- | ---------------------------------------------- |
| `TESTING_SUPABASE_URL`             | `https://PROJECT.supabase.co`                  |
| `TESTING_SUPABASE_PUBLISHABLE_KEY` | public publishable key, never service-role key |
| `TESTING_SITE_URL`                 | `https://englow3.duckdns.org`                  |
| `TESTING_OPERATOR_NAME`            | optional, defaults to `Englow3`                |
| `TESTING_CONTACT_EMAIL`            | optional                                       |

`TESTING_SITE_URL` defaults to `https://englow3.duckdns.org`; set it only when
overriding this hostname. `TESTING_CHAT_WS_URL` is no longer read and can be
deleted.

Both repos can override the port with variable `VPS_PORT` (default `26266`).

## Automatic deployment and first cutover

1. Configure the server env files, hostname, Caddy and Repository secrets/variables above.
2. Push the backend changes to BE's `testing`. CI must pass; both Linux images
   build on GitHub Actions and are pushed to GHCR with the full commit SHA.
3. Push the frontend changes to FE's `testing`. CI must pass; the web image
   builds on GitHub Actions. Public web configuration is baked in at this point.
4. Each workflow uploads its Compose bundle, pulls its images before replacing
   any container, then waits for service health. The shared network and distinct
   project names keep existing Zalo/Facebook containers outside these updates.
5. Check login, a learning page, upload/download and one AI task
   if enabled. Readiness checks do not spend money on inference calls.
6. Disable the old testing Render/Vercel auto-deploy integrations and stop the
   old testing worker after cutover. Removing the hooks from these workflows
   does not disable provider-side Git integrations or stop old running services.

AI features default to disabled in the templates. To retain the demo's current
features, configure the provider keys and enable the corresponding backend and
AI flags before the first deployment. Runtime env changes require container
recreation. Changing `NEXT_PUBLIC_*` values requires rebuilding the web image.

### Removing the old BFF

The BFF is gone: the web container talks to Spring directly. The first frontend
deploy after this change recreates web and, because `deploy.sh` runs
`docker compose up --remove-orphans`, also removes the stale
`englow3-testing-frontend-bff-1` container of the old release. Only this
component's own Compose project is touched. Once that deploy is healthy, delete
the leftovers on the server:

```sh
rm /opt/englow3-testing/bff.env
docker image ls | grep -- '-bff' # old BFF images; remove with `docker image rm` if wanted
```

Keep `bff.env` until then: a failed first deploy rolls back to the previous
release, whose Compose file still defines the BFF and reads that file. On the
GitHub side, the Vercel BFF project and its `VERCEL_PROJECT_ID_BFF` secret are no
longer used and can be deleted.

## Failed releases and rollback

Releases live below `/opt/englow3-testing/{frontend,backend}/releases`. The `current`
file records the last healthy bundle's directory; `previous` records its predecessor. A failed
readiness check attempts to restore the previous component's images and keeps
the GitHub job failed. On a first deployment there is no previous release; inspect
the failed containers. No other Compose projects are stopped or removed.

Application rollback does **not** reverse Flyway migrations or database writes.
Use backward-compatible migrations and a database backup before schema changes.
For manual rollback, run the following for the component being reverted:

```sh
component=frontend # or backend
export ENGLOW_ENV_DIR=/opt/englow3-testing
cd "$(cat "$ENGLOW_ENV_DIR/$component/previous")"
flock "$ENGLOW_ENV_DIR/deploy.lock" docker compose --env-file images.env -f compose.yaml up -d --wait --wait-timeout 240
```

The rollback images are retained locally. Old releases/images are not pruned
automatically; monitor disk use and keep the current and previous releases.

## Checks

```sh
for script in deploy/vps/*.sh; do bash -n "$script"; done
bash deploy/vps/deploy.test.sh
```

The deployment tests use a fake Docker command and no credentials. Real readiness
and the full login/upload/AI flow must also be checked after the first deploy.
