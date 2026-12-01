#!/bin/bash
# Harness build (pengganti Vite karena sandbox tanpa jaringan): bundle src/ dengan esbuild.
set -e
SRC=${1:-/home/claude/proj2/valentine-book}
OUT=${2:-/home/claude/harness2/dist}
MODE=${3:-development}
rm -rf "$OUT" /home/claude/harness2/tmp && mkdir -p "$OUT" /home/claude/harness2/tmp
cp -r "$SRC/src" /home/claude/harness2/tmp/src
sed -i 's#@import "tailwindcss";#@import "tailwindcss/preflight.css";#' /home/claude/harness2/tmp/src/styles/base.css
cd /home/claude/harness2/tmp
NODE_PATH=/opt/npm-tools/node_modules /opt/npm-tools/node_modules/.bin/esbuild src/main.jsx \
  --bundle --jsx=automatic --outdir="$OUT" --loader:.jpg=file --loader:.png=file --loader:.webp=file --loader:.woff=file \
  --asset-names='assets/[name]-[hash]' --define:process.env.NODE_ENV="\"$MODE\"" --log-level=warning \
  --alias:react=/opt/npm-tools/node_modules/react --alias:react-dom=/opt/npm-tools/node_modules/react-dom \
  --alias:tailwindcss=/opt/npm-tools/node_modules/tailwindcss
cat > "$OUT/index.html" <<HTML
<!doctype html><html lang="id"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'" />
<title>Pages of us</title><link rel="icon" href="data:," /><link rel="stylesheet" href="/main.css" /></head><body><div id="root"></div><script type="module" src="/main.js"></script></body></html>
HTML
echo BUILD_OK
