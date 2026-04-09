# Sports Coach und MailSortDaemon auf demselben Server

MailSortDaemon nutzt mit `docker-compose.ssl.yml` einen **Edge-Container** auf **Host-Port 80 und 443**. Die App-Services (API, Web, ML) haben **keine** Host-Ports — sie sind nur im Compose-Netz `mailbox_daemon_net` erreichbar.

Sports Coach (`docker-compose.deploy.yml`) published **nur** `SPORTS_COACH_HTTP_PORT` (Standard **13087**) auf den Container-Port 3000. Das kollidiert **nicht** mit 80/443 der MailSort-Edge, solange du Sports Coach **nicht** auf 80/443 mapst.

## Öffentlich nur über die Edge (empfohlen, eine IP)

1. **Sports Coach an Loopback binden** (nicht weltweit auf :13087):

   In `.env`:

   ```env
   SPORTS_COACH_HOST_BIND=127.0.0.1
   SPORTS_COACH_HTTP_PORT=13087
   ```

2. **AUTH_URL / NEXTAUTH_URL** auf die **öffentliche HTTPS-URL** der Trainings-App setzen (Hostname ohne Port), z. B. `https://sportstrainer.example.com` — nicht `http://<IP>:13087`.

3. **MailSortDaemon-Edge** muss zu diesem Hostnamen terminieren und an `host.docker.internal:13087` proxen. Dazu im MailSortDaemon-Repo auf dem Server:

   - `extra_hosts: host.docker.internal:host-gateway` und Volume `./nginx/conf.d` sind in `docker-compose.ssl.yml` für den Edge-Service gesetzt.
   - Beispiel-Vhost: `nginx/sports-coach-vhost.example.conf` nach `nginx/conf.d/01-sportstrainer.conf` (o. ä.) kopieren, Domains und Zertifikatspfade anpassen. Dateien unter `nginx/conf.d/01-…` bis `09-…` werden vom MailSortDaemon-Deploy per `rsync --delete` **nicht** gelöscht (Schutz in den GitHub-Workflows).
   - Hostname in `SSL_EXTRA_DOMAINS` in der MailSortDaemon-`.env` eintragen und Zertifikat erneuern/ausstellen, damit TLS für die zweite Domain passt.
   - Edge neu laden: `docker exec inboxdaemon_edge nginx -s reload` (oder Stack neu starten).

4. Edge-Image **neu bauen**, wenn sich `Dockerfile.edge` oder `edge.conf.template` geändert haben; reine Änderungen unter `nginx/conf.d/` auf dem Server reichen nach Schritt 3 mit `nginx -s reload`.

## Direkt :13087 ohne Edge (einfacher, zweiter „Eingang“)

`SPORTS_COACH_HOST_BIND` weglassen oder `0.0.0.0` — dann bleibt die App unter `http://<Server-IP>:13087` erreichbar. `AUTH_URL` muss genau dieser Origin entsprechen. MailSortDaemon bleibt davon unabhängig auf 80/443.

## Dev-Ports von MailSortDaemon

`docker-compose.dev-ports.yml` mappt u. a. API **3001**, Web **8080**, ML **8010** auf den Host. Sports Coach **13087** kollidiert damit nicht; vermeide nur, dieselbe Host-Portnummer zweimal zu belegen.
