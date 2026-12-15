# syntax=docker/dockerfile:1.7@sha256:a57df69d0ea827fb7266491f2813635de6f17269be881f696fbfdf2d83dda33e
#
# Static build of marcelog served by an unprivileged nginx. Build context: repository root.
#   docker build -f deploy/Dockerfile -t marcelog .
# Base images are pinned by digest (the same ones the Amilion web image uses).

# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
FROM node:26-alpine@sha256:86e5f875d14818ce8131f24a3e8936c20694140045b8f03b645e60534852424e AS build
WORKDIR /src
ENV ASTRO_TELEMETRY_DISABLED=1

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Node 25+ images no longer ship corepack: install the exact pnpm pinned in packageManager.
RUN npm install -g --no-fund --no-audit \
      "pnpm@$(node -p "require('./package.json').packageManager.split('@')[1]")"
COPY apps/web/package.json ./apps/web/
RUN pnpm install --frozen-lockfile --filter web...

COPY apps/web ./apps/web
COPY content ./content
RUN pnpm --filter web build

# ---------------------------------------------------------------------------
# Runtime
# ---------------------------------------------------------------------------
# Official nginx made unprivileged the way nginxinc/nginx-unprivileged does it (see the Amilion
# web.Dockerfile for why not that image). `apk upgrade` pulls Alpine security fixes that the base
# image does not carry yet; the CI image scan (CRITICAL/HIGH with a fix) gates the result.
FROM nginx:1.31.0-alpine@sha256:2f07d83bf561b506400dc183b1b2003803e39efbd22451f848adaba14d28c7c7 AS runtime

RUN apk upgrade --no-cache \
 && rm -f /etc/nginx/conf.d/default.conf \
 && chown -R 101:0 /var/cache/nginx \
 && chmod -R g+w /var/cache/nginx

COPY deploy/nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /src/apps/web/build/nginx-csp.conf /etc/nginx/csp.conf
COPY --from=build /src/apps/web/dist /usr/share/nginx/html

# Runs as uid 101 (nginx) and listens on 8080; stated explicitly (trivy DS-0002).
USER 101
EXPOSE 8080

HEALTHCHECK --interval=15s --timeout=3s --retries=3 \
  CMD wget --quiet --spider http://localhost:8080/healthz || exit 1
