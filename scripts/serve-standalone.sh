#!/usr/bin/env bash
# Serve the production build the way it is actually deployed.
#
# `next.config.ts` sets output:"standalone", and `next start` does not work
# with that configuration: it boots, serves HTML, and 500s on every CSS and
# JS chunk, so the site appears unstyled. Next says so in a warning that is
# easy to miss. This script assembles the two directories standalone
# deliberately omits and runs its generated server, which is the same thing
# cPanel's Passenger runs.
#
# Usage:  bash scripts/serve-standalone.sh        (PORT defaults to 3000)
#         PORT=3100 bash scripts/serve-standalone.sh

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [ ! -f .next/standalone/server.js ]; then
  echo "error: .next/standalone not found. Run 'npm run build' first." >&2
  exit 1
fi

# Both are omitted from the standalone trace on purpose; without them the
# site serves raw unstyled HTML with no images.
rm -rf .next/standalone/.next/static .next/standalone/public
cp -r .next/static .next/standalone/.next/static
[ -d public ] && cp -r public .next/standalone/public

export PORT="${PORT:-3000}"
export HOSTNAME="${HOSTNAME_BIND:-127.0.0.1}"
exec node .next/standalone/server.js
