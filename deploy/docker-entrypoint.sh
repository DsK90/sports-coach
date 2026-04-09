#!/bin/sh
set -e
echo "[sports-coach] prisma migrate deploy…"
node node_modules/prisma/build/index.js migrate deploy
echo "[sports-coach] prisma seed (Übungskatalog)…"
node prisma/seed.run.cjs
echo "[sports-coach] starte Next.js…"
exec node server.js
