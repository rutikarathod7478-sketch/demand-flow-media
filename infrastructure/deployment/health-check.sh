#!/usr/bin/env bash
set -euo pipefail

TARGET_COLOR="${1:?Usage: health-check.sh <blue|green> [max_attempts] [sleep_seconds]}"
MAX_ATTEMPTS="${2:-30}"
SLEEP_SECONDS="${3:-2}"
NGINX_CONTAINER="${NGINX_CONTAINER:-demandflow-prod-nginx}"

API_URL="http://api-${TARGET_COLOR}:4000/api/v1/health/ready"
WEB_URL="http://web-${TARGET_COLOR}:3000/api/health"

echo "[health-check] Verifying internal health for '${TARGET_COLOR}' (max ${MAX_ATTEMPTS} attempts)..."

for attempt in $(seq 1 "${MAX_ATTEMPTS}"); do
  API_OK=0
  WEB_OK=0

  if docker exec "${NGINX_CONTAINER}" wget -q -O - "${API_URL}" | grep -q '"status":"ok"'; then
    API_OK=1
  fi

  if docker exec "${NGINX_CONTAINER}" wget -q -O - "${WEB_URL}" | grep -q '"status":"ok"'; then
    WEB_OK=1
  fi

  if [[ "${API_OK}" -eq 1 && "${WEB_OK}" -eq 1 ]]; then
    echo "[health-check] '${TARGET_COLOR}' API + DB readiness and Web liveness passed (attempt ${attempt})."
    exit 0
  fi

  echo "[health-check] Waiting for '${TARGET_COLOR}' (attempt ${attempt}/${MAX_ATTEMPTS}, api=${API_OK}, web=${WEB_OK})..."
  sleep "${SLEEP_SECONDS}"
done

echo "[health-check] ERROR: '${TARGET_COLOR}' failed health verification within timeout." >&2
exit 1
