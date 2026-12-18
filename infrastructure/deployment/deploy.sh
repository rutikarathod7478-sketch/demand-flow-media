#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
NGINX_CONTAINER="${NGINX_CONTAINER:-demandflow-prod-nginx}"

export APP_VERSION="${1:?Usage: deploy.sh <app_version> [--allow-breaking-ddl]}"
ALLOW_BREAKING_FLAG="${2:-}"

mkdir -p "${ROOT_DIR}/logs/deployments"
LOG_FILE="${ROOT_DIR}/logs/deployments/deploy-${APP_VERSION}-$(date -u +%Y%m%dT%H%M%SZ).log"
exec > >(tee -a "${LOG_FILE}") 2>&1

echo "[deploy] Starting zero-downtime Blue-Green deployment for version ${APP_VERSION}"

if [[ ! -f "${ROOT_DIR}/.env" ]]; then
  echo "[deploy] ERROR: ${ROOT_DIR}/.env not found." >&2
  exit 1
fi

set -a
# shellcheck disable=SC1091
source "${ROOT_DIR}/.env"
set +a

detect_active_color() {
  if docker exec "${NGINX_CONTAINER}" grep -q "web-blue" /etc/nginx/conf.d/active-upstream.conf 2>/dev/null; then
    echo "blue"
  else
    echo "green"
  fi
}

PREVIOUS_COLOR="$(detect_active_color)"
if [[ "${PREVIOUS_COLOR}" == "blue" ]]; then
  TARGET_COLOR="green"
else
  TARGET_COLOR="blue"
fi

TRAFFIC_SWITCHED=0

cleanup_on_failure() {
  local exit_code=$?
  if [[ "${exit_code}" -ne 0 ]]; then
    echo "[deploy] FAILURE detected (exit=${exit_code}). Initiating automated recovery..."
    if [[ "${TRAFFIC_SWITCHED}" -eq 1 ]]; then
      echo "[deploy] Reverting Nginx upstream back to ${PREVIOUS_COLOR}..."
      docker exec "${NGINX_CONTAINER}" sh -c \
        "cp /etc/nginx/upstreams/upstream-${PREVIOUS_COLOR}.conf /etc/nginx/conf.d/active-upstream.conf && nginx -t && nginx -s reload" || true
    fi
    echo "[deploy] Preserving active '${PREVIOUS_COLOR}' stack; stopping failed '${TARGET_COLOR}' stack..."
    DEPLOY_COLOR="${TARGET_COLOR}" docker-compose -p "demandflow-${TARGET_COLOR}" -f "${ROOT_DIR}/docker-compose.app.yml" stop || true
  fi
}
trap cleanup_on_failure EXIT

echo "[deploy] Active color: ${PREVIOUS_COLOR} | Target inactive color: ${TARGET_COLOR}"

echo "[deploy] Step 1/7: Checking SQL migration compatibility..."
if [[ "${ALLOW_BREAKING_FLAG}" == "--allow-breaking-ddl" ]]; then
  node "${ROOT_DIR}/infrastructure/scripts/check-migration-safety.mjs" --allow-breaking
else
  node "${ROOT_DIR}/infrastructure/scripts/check-migration-safety.mjs"
fi

echo "[deploy] Step 2/7: Building version ${APP_VERSION} images (active '${PREVIOUS_COLOR}' remains untouched)..."
DEPLOY_COLOR="${TARGET_COLOR}" docker-compose -p "demandflow-${TARGET_COLOR}" -f "${ROOT_DIR}/docker-compose.app.yml" build

echo "[deploy] Step 3/7: Applying backward-compatible SQL migrations via demandflow_migrator..."
docker-compose -p demandflow-migrate -f "${ROOT_DIR}/docker-compose.migrate.yml" run --rm migrator

echo "[deploy] Step 4/7: Starting inactive '${TARGET_COLOR}' containers..."
DEPLOY_COLOR="${TARGET_COLOR}" docker-compose -p "demandflow-${TARGET_COLOR}" -f "${ROOT_DIR}/docker-compose.app.yml" up -d --no-deps

echo "[deploy] Step 5/7: Verifying '${TARGET_COLOR}' health and DB connectivity..."
"${SCRIPT_DIR}/health-check.sh" "${TARGET_COLOR}" 30 2

echo "[deploy] Step 6/7: Running internal smoke tests on '${TARGET_COLOR}'..."
"${SCRIPT_DIR}/smoke-test.sh" internal "${TARGET_COLOR}" "${APP_VERSION}"

echo "[deploy] Step 7/7: Switching Nginx traffic to '${TARGET_COLOR}' and verifying ingress..."
docker exec "${NGINX_CONTAINER}" sh -c \
  "cp /etc/nginx/upstreams/upstream-${TARGET_COLOR}.conf /etc/nginx/conf.d/active-upstream.conf && nginx -t && nginx -s reload"
TRAFFIC_SWITCHED=1

"${SCRIPT_DIR}/smoke-test.sh" public ingress "${APP_VERSION}"

echo "[deploy] SUCCESS: Version ${APP_VERSION} is LIVE on '${TARGET_COLOR}'."
echo "[deploy] '${PREVIOUS_COLOR}' remains running warm for instant rollback (run ./infrastructure/deployment/rollback.sh if needed)."
