# Sicherheit — Sports Coach (Überblick)

## Angriffsflächen (kurz)

| Bereich | Risiko / Schutz |
|--------|------------------|
| **Öffentliche Seiten** | Login, Registrierung, Passwort-Reset — **Rate-Limits** (Auth + Upstash optional), Server Actions mit Zod. |
| **Geschützte App** | `src/proxy.ts`: Session + E-Mail-Verifikation; keine Secrets im Client. |
| **Server Actions** | Nur nach Auth in den Actions; Validierung mit Zod wo vorhanden. |
| **`/api/auth/*`** | Auth.js, CSRF über Framework. |
| **`GET /api/export/workouts`** | Nur eingeloggt; **Rate-Limit** pro Nutzer; CSV enthält Trainingsdaten — nicht öffentlich teilen. |
| **`GET /api/equipment-file`** | Nur eigene Pfade `equipment/<userId>/…`; **Rate-Limit**; MIME nur aus Dateiendung. |
| **Equipment-Upload** | Max. 4 MB, MIME-Whitelist (JPEG/PNG/WebP); **Rate-Limit** pro Nutzer. |
| **Datenbank** | Prisma (parametrisierte Queries), kein Raw-SQL aus Nutzereingaben. |
| **Static / `_next`** | Auslieferung durch Next.js; keine Nutzerdaten in Bundles für geschützte Routen ohne Auth. |

## Maßnahmen in der App

- Security-Header in `next.config.ts` (u. a. **CSP**, Frame-Options, Referrer-Policy). Bei Problemen mit Drittanbietern CSP anpassen (`connect-src` / `img-src`).
- Optional **`ENABLE_HSTS=true`** nur hinter HTTPS (Reverse Proxy).
- **Sentry:** `beforeSend` entfernt E-Mail, Nutzernamen, Cookies und IP aus Events (IDs können bleiben).
- **Backups:** siehe `docs/BACKUP-POSTGRES.md`.

## Nicht abgedeckt (Betrieb)

- DDoS/WAF: typischerweise **Cloudflare** oder Firewall vor dem Server.
- Geheimnisse: `.env` nie committen; starke `AUTH_SECRET`.
- TLS-Terminierung am Reverse Proxy (Caddy/Nginx).
