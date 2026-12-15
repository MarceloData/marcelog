# syntax=docker/dockerfile:1.7@sha256:a57df69d0ea827fb7266491f2813635de6f17269be881f696fbfdf2d83dda33e
#
# Static build of marcelog served by an unprivileged nginx. Build context: repository root.
#   docker build -f deploy/Dockerfile -t marcelog .
# Base images are pinned by digest (the same ones the Amilion web image uses).

# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
FROM node:24-alpine@sha256:06d7adf3e0ef61a13f1d28682726366f97a15aa1888c934d3ecec86c33918b53 AS build
WORKDIR /src
ENV ASTRO_TELEMETRY_DISABLED=1
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/
RUN pnpm install --frozen-lockfile --filter web...

COPY apps/web ./apps/web
COPY content ./content
RUN pnpm --filter web build

# ---------------------------------------------------------------------------
# Runtime
# ---------------------------------------------------------------------------
# Official nginx made unprivileged the way nginxinc/nginx-unprivileged does it (see the Amilion
# web.Dockerfile for why not that image). The upgrades below fix HIGH advisories not yet in the
# base image; drop each once the base image carries it (the CI image scan shows it).
FROM nginx:1.30.7-alpine@sha256:caf4e1e032a20f9c3c5e28fc7f25ffd768ad8677b4975c54193075997b3a97e3 AS runtime

RUN apk upgrade --no-cache libxml2 libcrypto3 libssl3 busybox busybox-binsh ssl_client \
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
