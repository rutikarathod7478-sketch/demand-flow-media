FROM nginx:1.27-alpine

RUN rm -f /etc/nginx/conf.d/default.conf && mkdir -p /etc/nginx/upstreams

COPY infrastructure/nginx/nginx.conf /etc/nginx/nginx.conf
COPY infrastructure/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf
COPY infrastructure/nginx/conf.d/upstream-blue.conf /etc/nginx/upstreams/upstream-blue.conf
COPY infrastructure/nginx/conf.d/upstream-green.conf /etc/nginx/upstreams/upstream-green.conf
COPY infrastructure/nginx/conf.d/upstream-dev.conf /etc/nginx/upstreams/upstream-dev.conf
COPY infrastructure/nginx/conf.d/upstream-blue.conf /etc/nginx/conf.d/active-upstream.conf

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/nginx-health || exit 1
