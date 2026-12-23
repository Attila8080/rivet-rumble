#!/bin/sh
# Rebuilds the web app at the top of this repository from the files in source/.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
cat game/head.html game/sim.js game/gfx.js game/ui.js > "$tmp/game.html"
python3 build.py "$tmp/game.html" assets "$tmp/web"
cp -R "$tmp/web/." ..
rm -rf "$tmp"
