#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p shots
npx esbuild src/main.js --bundle --minify --format=iife --target=es2022 --legal-comments=eof --outfile=site/mv.js --log-level=warning
npx esbuild src/probe.js --bundle --format=iife --outfile=shots/probe.js --log-level=error
cp src/index.html site/index.html
printf '%s' '<!doctype html><body style="margin:0"><script src="probe.js"></script>' > shots/probe.html
