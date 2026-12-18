#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
NGINX_CONTAINER="${NGINX_CONTAINER:-demandflow-prod-nginx}"

mkdir -p "${ROOT_DIR}/logs/deployments"
LOG_FILE="${ROOT_DIR}/logs/deployments/rollback-$(date -u +%Y%m%dT%H%M%SZ).log"
exec > >(tee -a "${LOG_FILE}") 2>&1

detect_active_color() {
  if docker exec "${NGINX_CONTAINER}" grep -q "web-blue" /etc/nginx/conf.d/active-upstream.conf 2>/dev/null; then
    echo "blue"
  else
    echo "green"
  fi
}

ACTIVE_COLOR="$(detect_active_color)"
TARGET_COLOR="${1:-}"
if [[ -z "${TARGET_COLOR}" ]]; then
  if [[ "${ACTIVE_COLOR}" == "blue" ]]; then
    TARGET_COLOR="green"
  else
    TARGET_COLOR="blue"
  fi
fi

echo "[rollback] Active color: ${ACTIVE_COLOR}. Rolling back Nginx traffic to: ${TARGET_COLOR}"

"${SCRIPT_DIR}/health-check.sh" "${TARGET_COLOR}" 10 1

docker exec "${NGINX_CONTAINER}" sh -c \
  "cp /etc/nginx/upstreams/upstream-${TARGET_COLOR}.conf /etc/nginx/conf.d/active-upstream.conf && nginx -t && nginx -s reload"

"${SCRIPT_DIR}/smoke-test.sh" public ingress

echo "[rollback] SUCCESS: Production traffic restored to '${TARGET_COLOR}'."
