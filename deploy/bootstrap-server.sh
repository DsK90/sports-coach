#!/usr/bin/env bash
# Auf dem Server ausführen: bash deploy/bootstrap-server.sh
set -eu
cd "$(dirname "$0")/.."
PG_PASS=$(openssl rand -hex 24)
AUTH_SEC=$(openssl rand -hex 32)
cat > .env <<EOF
SPORTS_COACH_HTTP_PORT=13087
POSTGRES_USER=sports_coach
POSTGRES_PASSWORD=${PG_PASS}
POSTGRES_DB=sports_coach
DATABASE_URL=postgresql://sports_coach:${PG_PASS}@db:5432/sports_coach?schema=public
AUTH_SECRET=${AUTH_SEC}
AUTH_URL=http://46.62.221.157:13087
NEXTAUTH_URL=http://46.62.221.157:13087
AUTH_TRUST_HOST=true
ENABLE_HSTS=false
# Brevo (bevorzugt API-Key, SMTP nur optional)
BREVO_API_KEY=
BREVO_SMTP_PORT=587
AI_ENABLED=false
EOF
docker compose -p sports-coach -f docker-compose.deploy.yml build
docker compose -p sports-coach -f docker-compose.deploy.yml up -d
echo "OK — Sports Coach läuft (Port 13087)."
