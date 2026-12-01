#!/usr/bin/env bash
# Build: data bundle, esbuild IIFE bundle, standalone HTML. Usage: scripts/build.sh [stamp]
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -I scripts/bundle_data.py
mkdir -p dist
npx --yes esbuild src/main.js --bundle --format=iife --minify --target=es2020 --outfile=dist/viewer.js --legal-comments=inline
python3 -I scripts/standalone.py "${1:-}"
