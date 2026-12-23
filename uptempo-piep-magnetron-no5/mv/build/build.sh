#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npx esbuild src/main.js --bundle --format=esm --minify --target=es2022 --outfile=site/app.js --log-level=warning
