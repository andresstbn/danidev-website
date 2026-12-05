#!/usr/bin/env bash
# Regenerates the files that are derived from the site itself:
#   public/og.png            from scripts/og.html
#   public/cv/*.pdf          from the /cv and /es/cv pages
# Run after changing the CV content or the share image, then commit the output.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT=4173
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=8000 "$@" 2>/dev/null; }

shot --window-size=1200,630 --screenshot=public/og.png "file://$PWD/scripts/og.html"

pnpm build
PORT=$PORT node .output/server/index.mjs &
server=$!
trap 'kill $server' EXIT
until curl -sf "http://localhost:$PORT/cv" >/dev/null; do sleep 0.3; done

shot --no-pdf-header-footer --print-to-pdf=public/cv/daniel-esteban-cv-en.pdf "http://localhost:$PORT/cv"
shot --no-pdf-header-footer --print-to-pdf=public/cv/daniel-esteban-cv-es.pdf "http://localhost:$PORT/es/cv"
