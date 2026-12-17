# Sports Coach

Produktionsnahe Next.js-Web-App für persönliches Training: Onboarding, regelbasierte Tagespläne (optional KI), Workout-Modus mit Web-Audio-Countdown, Logging, Historie, Equipment inkl. optionalem Foto-Upload mit KI-Vorschlag (Bestätigungspflicht).

## Tech-Stack

- **Next.js 16** (App Router), TypeScript, Tailwind CSS  
- **PostgreSQL** + **Prisma 5**  
- **Auth.js / next-auth v5** (Credentials, Datenbank-Sessions)  
- **Brevo** per Transactional API (`BREVO_API_KEY`), SMTP optional als Fallback  
- **Zod** + Server Actions  
- **Docker Compose** nur für Postgres (Port **5547**, nicht 5432)

## Ports (Vorgabe)

| Dienst        | Port |
| ------------- | ---- |
| Next.js (`npm run dev` / `start`) | **3087** |
| PostgreSQL (Docker)             | **5547** |

Keine Nutzung von 3000 oder 3001.

## Lokales Setup

1. **Abhängigkeiten**

   ```bash
   cd sports-coach
   npm install
   ```

2. **Umgebung**

   ```bash
   cp .env.example .env
   ```

   `DATABASE_URL` und `AUTH_SECRET` setzen (siehe `.env.example`).

3. **Datenbank**

   ```bash
   docker compose up -d
   npm run db:migrate:deploy
   npm run db:seed
   ```

   Schema-Änderungen in der Entwicklung: `npm run db:migrate` (erstellt eine neue Migration aus `schema.prisma` und wendet sie an). Für schnelles Prototyping ohne Migration bleibt `npx prisma db push` möglich — **in Produktion nur Migrationen** (`db:migrate:deploy`).

   **Bestehende lokale DB war bisher nur mit `db push` aufgebaut?** Einmalig aus dem Projektroot:

   ```bash
   npx prisma migrate resolve --applied 20260409120000_init
   ```

   …damit Prisma die Initialmigration als bereits angewendet markiert (Schema muss zum aktuellen Stand passen). Oder Datenbank leeren: `docker compose down -v`, danach `docker compose up -d` und erneut `db:migrate:deploy` + `db:seed`.

4. **Entwicklung**

   ```bash
   npm run dev
   ```

   App: `http://localhost:3087`

   Unter **Windows** kann `next dev --turbopack` mit einem Turbopack-Panic abbrechen (Exit `3221226505`). Standard ist daher **Webpack** (`npm run dev`). Turbopack optional: `npm run dev:turbo`.

   **Netzwerk / zweites Gerät:** `npm run dev` bindet an `0.0.0.0` — im Browser z. B. `http://192.168.x.x:3087` (Windows: `ipconfig`, IPv4-Adresse). Ggf. **Firewall**-Regel für Port 3087. Wenn du Login/Links vom Handy testest, setze in `.env` **`AUTH_URL`** und **`NEXTAUTH_URL`** auf dieselbe Basis-URL (`http://192.168.x.x:3087`). Nur localhost: `npm run dev:localhost`.

   **React-Hydration (#425):** Die Session wird im Root-Layout an `SessionProvider` übergeben. Tritt die Warnung weiter auf: Ordner `.next` löschen, `npm run dev` neu starten, im **Inkognito** testen (Erweiterungen können das DOM verändern).

Ohne konfiguriertes Brevo werden Mails in der **Entwicklung nur geloggt**; der Bestätigungslink erscheint in der Konsole.

Nach Klick auf den Bestätigungslink wirst du zur **Anmeldung** mit Hinweis weitergeleitet (JWT-Session wird verworfen). Auf `/verify-email` ohne Token (aber eingeloggt, noch nicht verifiziert) kannst du den **Link erneut senden**.

## Betrieb & Qualität (P0)

- **Sentry:** `SENTRY_DSN` und `NEXT_PUBLIC_SENTRY_DSN` (gleiche DSN) in `.env` — Fehler Client/Server, optional Traces. Ohne DSN bleibt das SDK inaktiv.  
- **Rate-Limiting:** Mit `UPSTASH_REDIS_REST_URL` und `UPSTASH_REDIS_REST_TOKEN` (Upstash Redis) verteilt — gilt für **Auth**, **CSV-Export**, **Equipment-Upload** und **Equipment-Dateiauslieferung**; sonst In-Memory (nur ein Node-Prozess).  
- **Security-Überblick:** **`docs/SECURITY.md`**. Header inkl. **CSP** in `next.config.ts`; optional **`ENABLE_HSTS=true`** nur mit HTTPS.  
- **Health-Check:** `GET /api/health` — JSON `{ ok, db, time }` für Monitoring (öffentlich, ohne Login).  
- **Datenbank-Backups:** siehe **`docs/BACKUP-POSTGRES.md`** — in Produktion z. B. täglicher `pg_dump` per Cron oder Backup-Feature des Hosters.  
- **E2E-Tests (Playwright):** `npm run test:e2e` — erwartet laufende DB und `.env`; legt einen Testnutzer per `e2e:seed` an (`E2E_USER_EMAIL` / `E2E_USER_PASSWORD`). CI: Workflow `.github/workflows/e2e.yml`.

**Session:** Auth.js mit **Credentials** nutzt **JWT-Sessions** (Vorgabe von Auth.js v5). Die Tabelle `Session` wird dafür nicht genutzt; Nutzerdaten bleiben in `User`.

## Cloudflare / Reverse Proxy

- `AUTH_TRUST_HOST=true` und `AUTH_URL` / `NEXTAUTH_URL` auf die öffentliche HTTPS-URL setzen.  
- Security-Header sind in `next.config.ts` gesetzt.  
- Sessions funktionieren hinter einem Proxy, wenn Host/Proto korrekt durchgereicht werden.

## Gamification

Nach jedem abgeschlossenen Training: **XP** (Basis + Bonus pro geloggtem Satz), **Level** (alle 250 XP eine Stufe), **Abzeichen** (z. B. erste Session, Streaks, 10/50 Trainings). Anzeige auf dem Dashboard. Logik: `src/lib/gamification.ts`, `src/lib/gamification-award.ts`.

## Arbeitsraum (`/workspace`)

Eigener Bereich mit **Editor** (Notizen werden pro Nutzer in `WorkspaceScratchpad` gespeichert) und **KI-Assistent**: optional Kontext aus den Notizen, Aufruf über `src/lib/ai/workspace-assistant.ts`, Logging wie andere KI-Nutzung. Ohne `AI_ENABLED` / API-Key bleibt nur der Editor nutzbar.

## KI (optional, kostenbewusst)

- `AI_ENABLED=false` ist Standard — die App plant **regelbasiert**.  
- Text- und Vision-Pfade liegen unter `src/lib/ai/` (`text-planner.ts`, `vision-equipment.ts`, `provider.ts`).  
- Jeder Aufruf wird in `AIPlanGenerationLog` protokolliert.

## Equipment-Fotos

- Uploads landen unter `storage/equipment/<userId>/…` (nicht versionieren; `.gitignore`).  
- Auslieferung nur über `GET /api/equipment-file?key=…` mit Session-Check.  
- Erkannte Geräte sind **PENDING**, bis du sie im Profil bestätigst — manuelle Auswahl hat Vorrang.

## Übungs-Medien (Lizenzen & Credits)

Katalog-Bilder/GIFs/Videos: **`docs/MEDIA-ATTRIBUTION.md`**. Kurz: bei unklarer Lizenz **keine Anzeige**; wenn Namensnennung nötig ist, **`attributionText` in der DB pflicht** — die App rendert sonst kein Medium. Credits unter dem Medium im **Workout**, im **Detail-Modal** („Attribution / Credits“ / „Herkunft“, nur Text) und gesammelt unter **Navigation → Credits** (`/credits`).

Demonstrationsbilder liegen nur dann unter `public/exercise-frames/<slug>/`, wenn die Bewegung sicher zu einer freigegebenen Quelle passt. [Everkinetic](https://github.com/everkinetic/data) liefert Start- und Endposition (CC BY-SA 4.0, zwei Einzelbilder, weiche Überblendung). [wger](https://wger.de) liefert ein Standbild, und nur wenn die Bildlizenz CC BY-SA, CC BY oder CC0 ist. Unter dem Bild steht Autor, Lizenz und Quelllink. Ohne sicheren Treffer bleibt der feste Platzhalter „Keine Abbildung“. Fotos aus [free-exercise-db](https://github.com/yuhonas/free-exercise-db) werden nicht ausgeliefert. Zuordnung: **`data/exercise-image-map.json`**. Vollständige Namensnennung: **`THIRD_PARTY.md`**.

## Deployment auf eigenem Server (Kurz)

- Node 22 LTS, `npm ci`, `npm run db:migrate:deploy` (Produktion: **kein** `db push`), `npm run build`, `npm run start` (Port 3087).  
- Postgres separat oder Docker-Volume.  
- Persistentes Volume für `storage/`.  
- **`AUTH_SECRET`** mindestens 32 Zeichen zufällig; **`AUTH_URL`** / **`NEXTAUTH_URL`** auf die öffentliche HTTPS-URL setzen.  
- Optional: `ENABLE_HSTS=true` setzen, sobald TLS am Proxy aktiv ist.  
- Optional: `systemd` oder PM2, davor Nginx/Caddy mit TLS und Proxy auf `127.0.0.1:3087`; Load-Balancer kann `GET /api/health` prüfen.

## Projektstruktur (Auszug)

- `prisma/` — Schema, `migrations/` (versioniertes SQL), Seed-Übungen  
- `src/auth.ts` — Auth.js-Konfiguration  
- `src/lib/planning/` — Tagesplan (`generate-daily-plan.ts`)  
- `src/lib/ai/` — KI-Schicht, austauschbar  
- `src/app/(main)/` — geschützte App mit Navigation (`/progress`, `/history`, `/programs`, …)  
- `src/actions/` — Server Actions (Auth, Onboarding, Workout, Fotos)

## Nächste sinnvolle Erweiterungen

- E2E: kompletter Flow Registrierung → Onboarding → Workout (mit Test-Mail oder Stub)  
- OAuth-Provider (Google) neben E-Mail/Passwort  
- PRs für Zeit-Übungen (längste Dauer) und geschätztes 1-RM  
- DSGVO: Konto löschen / erweiterter Datenexport  
