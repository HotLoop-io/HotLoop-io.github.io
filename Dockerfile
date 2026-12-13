# syntax=docker/dockerfile:1

# hotloop.io, served by nginx on the mothership.
#
# The site is built outside the image (the release workflow runs the build and its audits), then staged:
#
#   npm ci && npm run build
#   VERSION=1.0.0 REVISION=$(git rev-parse HEAD) node scripts/stage-image.mjs dist stage
#   docker build -t hotloop-io-site .          (podman build works the same)
# ─── the GeoIP2 module for nginx ─────────────────────────────────────────────
# /_geo tells the page which country a visitor is in, so the cookie bar shows only where the law asks for it
# (Eric's plan, Dec 13 2026). The module is built against the same nginx the site runs on, with --with-compat,
# and loaded as a dynamic module. The GeoLite2 database is not in the image: geoipupdate keeps it in the pod.
FROM nginxinc/nginx-unprivileged:alpine AS geoip
USER root
RUN apk add --no-cache build-base pcre2-dev zlib-dev openssl-dev libmaxminddb-dev curl git linux-headers \
 && NGX="$(nginx -v 2>&1 | sed 's#.*/##')" \
 && curl -fsSL "https://nginx.org/download/nginx-${NGX}.tar.gz" | tar xz \
 && git clone --depth 1 --branch 3.4 https://github.com/leev/ngx_http_geoip2_module.git \
 && cd "nginx-${NGX}" \
 && ./configure --with-compat --add-dynamic-module=../ngx_http_geoip2_module \
 && make modules \
 && cp objs/ngx_http_geoip2_module.so /ngx_http_geoip2_module.so

# ─── serve ───────────────────────────────────────────────────────────────────
FROM nginxinc/nginx-unprivileged:alpine

LABEL org.opencontainers.image.title="HotLoop website" \
      org.opencontainers.image.description="The hotloop.io website" \
      org.opencontainers.image.vendor="HotLoop" \
      org.opencontainers.image.source="https://github.com/HotLoop-io/HotLoop-io.github.io"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/security-headers.conf
COPY --chmod=755 docker/30-resolver.sh /docker-entrypoint.d/30-resolver.sh
COPY stage/redirects.conf /etc/nginx/conf.d/00-redirects.conf
COPY stage/site /usr/share/nginx/html

# The GeoIP2 module and the start script that writes $geo_cc (docker/25-geoip.sh).
USER root
RUN apk add --no-cache libmaxminddb
COPY --from=geoip /ngx_http_geoip2_module.so /usr/lib/nginx/modules/ngx_http_geoip2_module.so
RUN sed -i '1i load_module modules/ngx_http_geoip2_module.so;' /etc/nginx/nginx.conf
COPY --chmod=755 docker/25-geoip.sh /docker-entrypoint.d/25-geoip.sh
USER 101

# A config nginx would refuse fails the build here instead of the rollout.
RUN /docker-entrypoint.d/25-geoip.sh && printf 'resolver 127.0.0.1;\n' > /tmp/resolver.conf && nginx -t && rm -f /tmp/resolver.conf

# nginx-unprivileged already runs as uid 101 (nginx).
EXPOSE 3000
