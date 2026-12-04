#!/usr/bin/env bash
# Build daisyUI from this commit, compile the test pages with Tailwind and screenshot them.
set -euo pipefail
out=${1:?output dir}; mkdir -p "$out"; out=$(cd "$out" && pwd)
here=$(cd "$(dirname "$0")" && pwd); root=$(cd "$here/.." && pwd)
(cd "$root" && bun install --frozen-lockfile && cd packages/daisyui && bun run --bun build)
(cd "$here" && npm ci --no-audit --no-fund && npx playwright install --with-deps chromium >/dev/null)
(cd "$here" && npx @tailwindcss/cli -i in.css -o out.css)
(cd "$here" && node shoot.mjs "$out")
