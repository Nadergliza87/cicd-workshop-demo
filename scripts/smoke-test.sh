#!/usr/bin/env bash
# Usage: ./scripts/smoke-test.sh <base-url>
#
# Waits for /health to answer, then calls every path in SMOKE_PATHS
# (space separated, default "/") and prints each answer. In the live demo this
# lets the Sprint Review read the result of each user story straight from the log.
set -euo pipefail

BASE_URL="${1:?base url is required}"
read -r -a SMOKE_LIST <<< "${SMOKE_PATHS:-/}"

for i in $(seq 1 15); do
  if curl -fsS "${BASE_URL}/health" >/dev/null 2>&1; then
    echo "Health check passed after ${i} attempt(s)"
    for p in "${SMOKE_LIST[@]}"; do
      echo "GET ${p} -> $(curl -sS "${BASE_URL}${p}")"
    done
    exit 0
  fi
  sleep 2
done

echo "ERROR: ${BASE_URL}/health did not become healthy" >&2
exit 1
