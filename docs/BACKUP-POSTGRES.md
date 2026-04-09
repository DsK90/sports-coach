# PostgreSQL: Backup & Restore (Sports Coach)

## Voraussetzungen

- `pg_dump` / `psql` im PATH (PostgreSQL-Client-Tools), oder Docker-Exec in den DB-Container.
- `DATABASE_URL` wie in `.env` (lokal z. B. Port **5547**).

## Backup (Dump)

```bash
pg_dump --no-owner --format=custom --file=sports_coach_backup.dump "$DATABASE_URL"
```

Alternativ Plain-SQL:

```bash
pg_dump --no-owner --file=sports_coach_backup.sql "$DATABASE_URL"
```

Bei Docker (Compose-Service `db`):

```bash
docker compose exec -T db pg_dump -U postgres -d sports_coach --no-owner -F c -f /tmp/backup.dump
docker compose cp db:/tmp/backup.dump ./sports_coach_backup.dump
```

## Restore (auf leere oder Ziel-DB)

**Custom format:**

```bash
pg_restore --clean --if-exists --no-owner -d "$DATABASE_URL" sports_coach_backup.dump
```

**Plain SQL:**

```bash
psql "$DATABASE_URL" -f sports_coach_backup.sql
```

Vorher Ziel-DB anlegen, falls nötig: `createdb` oder entsprechendes Hosting-Panel.

## Restore-Übung (empfohlen)

1. Test-Instanz oder Wegwerf-Volume verwenden.
2. Dump einspielen, App mit `npm run db:migrate:deploy` prüfen (Schema muss zu den Migrationen passen).
3. Stichprobe: Login, Dashboard, ein Workout-Flow.

## Hinweis

Backups enthalten Nutzerdaten inkl. Passwort-Hashes — verschlüsselt speichern und Zugriff beschränken.
