#!/usr/bin/env bash
# Run a Playwright script from tools/pw inside the official image (no system libraries needed on the host).
# Usage: tools/pw/run.sh icons.mjs | tools/pw/run.sh test.mjs
set -e; ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$ROOT:/app" -w /app/tools/pw mcr.microsoft.com/playwright:v1.62.1-noble \
  bash -c "[ -d node_modules/playwright ] || npm i --silent --no-audit --no-fund playwright@1.62.1 >/dev/null; node $1"
