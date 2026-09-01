#!/bin/sh
set -eu
mkdir -p /app/data
if [ ! -f /app/data/settings.json ] && [ -d /app/data-seed ]; then
  cp -a /app/data-seed/. /app/data/
fi
exec npm start -- -p "${PORT:-3005}"
