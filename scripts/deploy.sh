#!/usr/bin/env bash
# Usage: ./scripts/deploy.sh <image> <environment>
#
# Workshop version: "deploys" by running the container on the CI runner and
# verifying it with a smoke test. This proves the full pipeline end to end
# without needing a server.
#
# For a real deployment, replace the "Start the new version" section with your
# target, for example: ssh + docker run, kubectl set image, or a PaaS CLI.
set -euo pipefail

IMAGE="${1:?image is required}"
ENVIRONMENT="${2:?environment is required}"
PORT=8080

echo "Deploying ${IMAGE} to ${ENVIRONMENT}"

# Secrets: only report whether it is set. Never print its value.
if [ "${ENVIRONMENT}" = "production" ]; then
  if [ -z "${DEPLOY_API_KEY:-}" ]; then
    echo "ERROR: DEPLOY_API_KEY is not set for production" >&2
    exit 1
  fi
  echo "DEPLOY_API_KEY is present (value hidden)"
fi

# ---- Start the new version -------------------------------------------------
docker pull "${IMAGE}"
docker rm -f workshop-app >/dev/null 2>&1 || true
docker run -d --name workshop-app -p "${PORT}:3000" \
  -e APP_ENV="${ENVIRONMENT}" "${IMAGE}"
# ----------------------------------------------------------------------------

bash ./scripts/smoke-test.sh "http://localhost:${PORT}"

echo "Deployment of ${IMAGE} to ${ENVIRONMENT} succeeded"
docker rm -f workshop-app >/dev/null 2>&1 || true  # workshop only: runner is thrown away anyway
