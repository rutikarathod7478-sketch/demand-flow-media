#!/usr/bin/env bash
set -euo pipefail

MODE="${1:?Usage: smoke-test.sh <internal|public> <blue|green|ingress> [expected_version]}"
TARGET="${2:?Target color or ingress required}"
EXPECTED_VERSION="${3:-}"
NGINX_CONTAINER="${NGINX_CONTAINER:-demandflow-prod-nginx}"
PUBLIC_BASE_URL="${PUBLIC_BASE_URL:-http://127.0.0.1}"

if [[ "${MODE}" == "internal" ]]; then
  API_BASE="http://api-${TARGET}:4000"
  WEB_BASE="http://web-${TARGET}:3000"
  FETCH_CMD="docker exec ${NGINX_CONTAINER} wget -q -O -"
else
  API_BASE="${PUBLIC_BASE_URL}"
  WEB_BASE="${PUBLIC_BASE_URL}"
  FETCH_CMD="curl -fsS"
fi

echo "[smoke-test] Running ${MODE} smoke suite against '${TARGET}'..."

# 1. Verify API liveness and version tag
LIVE_JSON="$(${FETCH_CMD} "${API_BASE}/api/v1/health/live")"
echo "${LIVE_JSON}" | grep -q '"success":true'
if [[ -n "${EXPECTED_VERSION}" ]]; then
  echo "${LIVE_JSON}" | grep -q "\"version\":\"${EXPECTED_VERSION}\""
fi

# 2. Verify API + PostgreSQL readiness & pool telemetry
READY_JSON="$(${FETCH_CMD} "${API_BASE}/api/v1/health/ready")"
echo "${READY_JSON}" | grep -q '"status":"ok"'

# 3. Verify API -> PostgreSQL parameterized SQL query roundtrip
PING_JSON="$(${FETCH_CMD} "${API_BASE}/api/v1/health/ping?echo=smoke-${TARGET}")"
echo "${PING_JSON}" | grep -q "\"echo\":\"smoke-${TARGET}\""

# 4. Verify Next.js health and SSR page rendering
WEB_HEALTH_JSON="$(${FETCH_CMD} "${WEB_BASE}/api/health")"
echo "${WEB_HEALTH_JSON}" | grep -q '"service":"demandflow-web"'
if [[ -n "${EXPECTED_VERSION}" ]]; then
  echo "${WEB_HEALTH_JSON}" | grep -q "\"version\":\"${EXPECTED_VERSION}\""
fi

HTML_OUT="$(${FETCH_CMD} "${WEB_BASE}/")"
echo "${HTML_OUT}" | grep -q 'DemandFlow Media'

echo "[smoke-test] All ${MODE} smoke checks passed for '${TARGET}'."
