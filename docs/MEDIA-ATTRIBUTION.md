# Medien, Lizenzen und Attribution (Katalog-Übungen)

**Ziel:** **Rechtssichere Nutzung** fremder und eigener Medien in der App — technische Regeln (`MediaLicense`, Pflichtfelder, keine Anzeige bei Unklarheit) unterstützen genau das; sie ersetzen aber **keine** Prüfung, ob die gewählte Lizenz euren **konkreten Anwendungsfall** (öffentliche App, ggf. kommerziell, Bearbeitung, Weitergabe) abdeckt. **Keine Grauzonen:** Was nicht **eindeutig** erlaubt und dokumentiert ist, gehört **nicht** in die App (`UNCLEAR_DO_NOT_USE` / kein Medium) — **nicht** „irgendwie freigeben“. **Lieber KI-Bild als unsichere Fremdlizenz:** Wenn ein Stock-Motiv **keine** saubere Lizenz hat, **nicht** mit `CLEARED_*` retten — stattdessen (wenn möglich) ein **KI-generiertes** Motiv unter **nachweisbaren** Tool-Bedingungen einpflegen (siehe **I) Schritt 4**); KI ist **kein** Freifahrtschein, aber oft die **klarere** Alternative zu Grauzone-Stock. **Nachvollziehbarkeit:** Das System soll **transparent** sein — **welches** Medium warum angezeigt wird, leitet sich aus **DB-Feldern** und der **dokumentierten** Logik in **E)** ab (keine versteckten Sonderfälle); Pflege und Prüfung sollen anhand von Daten, UI und diesem Dokument **nachvollziehbar** bleiben.

## Selbst gehostete Demonstrationsbilder

Ein Teil der Katalog-Übungen hat ein Standbild oder ein Start-/Endpaar unter `public/exercise-frames/<slug>/`. Die Zuordnung steht in `data/exercise-image-map.json` und wird nur bei hoher Übereinstimmung von Bewegung und Gerät angezeigt. Lizenzen, Autoren und die vollständige Liste stehen in `THIRD_PARTY.md`. Diese Dateien laufen nicht über `ExerciseMedia`.

## Regeln

1. **Lizenz unklar**  
   Kein externes Bild/Video/GIF in der App verwenden. In der Datenbank bleibt der Eintrag optional mit `license = UNCLEAR_DO_NOT_USE` (Standard) — die **URL wird nie gerendert** (`exerciseMediaMayDisplay` = false). **Keine Grauzone:** Unsicherheit = **keine** Freigabe mit `CLEARED_*` und **keine** Anzeige. **Strategie:** Unsichere Fremdlizenz **nicht** ausgleichen — **lieber** ein unter klaren KI-Tool-Regeln erzeugtes Bild nutzen (siehe **I)**), sofern sich das für euren Fall eignet.

2. **Lizenz geklärt, Attribution erforderlich** (z. B. CC BY)  
   - `license = CLEARED_ATTRIBUTION_REQUIRED`  
   - **`attributionText` muss gespeichert sein** (sichtbare Credit-Zeile, z. B. „Foto: Max Mustermann, CC BY 4.0“).  
   - Optional: **`attributionAuthor`** — strukturierter Name Fotograf:in / Autor:in (wird in der UI oberhalb der Credit-Zeile angezeigt).  
   - Optional: **`attributionSource`** — Bezeichnung der Plattform/Quelle (z. B. „Unsplash“, „Pexels“).  
   - Optional: **`attributionLicenseType`** — Lizenzbezeichnung (z. B. „CC BY 4.0“, „CC0“), falls bekannt.  
   - Optional: **`attributionUsageHint`** — vorgeschriebener oder empfohlener Nutzungshinweis (z. B. „Photo by Jane Doe on Unsplash“).  
   - Optional: **`attributionOriginalUrl`** — URL zur Original-Seite des Werks (z. B. Fotoseite auf Unsplash).  
   - Optional: `attributionUrl` (z. B. Lizenz-Deed CC oder weitere Credit-URL; in der UI „Quelle/Lizenz“).

3. **Lizenz geklärt, keine Namensnennung nötig** (z. B. CC0, eigenes Werk ohne Dritt-Rechte)  
   - `license = CLEARED_NO_ATTRIBUTION_NEEDED`  
   - `attributionText` kann leer sein; **kein** vollständiger Credit-Block nötig.  
   - **`attributionSource` (Quelle) optional, aber empfohlen** — z. B. „Unsplash“, „Pexels“ oder „Eigenes Foto“ zur Dokumentation. Wenn gesetzt, erscheint in der App eine kurze Zeile **„Quelle: …“** (Workout, Übungs-Modal), keine Pflicht-Credits.

## Technik

**Nachvollziehbarkeit:** Anzeige und Credits hängen an **gespeicherten Werten** und **festen Regeln** (gleiche Funktionen überall: Workout, Modal, `/credits`). Änderungen am Katalog sollten in **Migration/Seed/Import** nachverfolgbar sein; die **Warum-Logik** steht hier und in **`exercise-media.ts`**.

- Modell: `ExerciseMedia` mit `license`, `origin` (`MediaOrigin`: `STOCK_OR_EXTERNAL` \| `AI_GENERATED` \| `OWN_OR_LICENSE_FREE`), optional `provenanceRecordedAt`, optional `internalProvenanceNote` (nur Betrieb), `attributionText`, optional `attributionAuthor`, `attributionSource`, `attributionLicenseType`, `attributionUsageHint`, `attributionOriginalUrl`, `attributionUrl`.  
- Anzeige nur über `pickFirstDisplayableMedia()` / `exerciseMediaMayDisplay()` in `src/lib/exercise-media.ts`.  
- Beim Import neuer Medien: Zod-Schema `exerciseMediaCreateSchema` (`src/lib/validations/exercise-media.ts`).

### C) Attribution / Credits in der UI

Die UI spiegelt die **DB** und die Regeln aus **E)** — Nutzer sehen **sichtbare** Credits/Herkunft dort, wo die Logik sie vorsieht; **kein** separates „Schatten-System“ neben den gespeicherten Feldern.

- **Komponenten:** `src/components/ExerciseMediaDisplay.tsx` — `ExerciseMediaDisplay` (Bild oder Video-Link) und `ExerciseMediaAttribution` (Credit-Zeile + optionaler Link „Quelle/Lizenz“).  
  - **Optionale Felder** (Autor, Quelle, Lizenz, Nutzungshinweis, URLs): werden **nur gerendert, wenn in der DB ein Wert steht**.  
  - Prop **`showOptionalAttributionFields`** (Standard: `true`): bei `false` bleiben nur die Hauptzeile `attributionText` und die Link-Zeile („Original“ / „Quelle/Lizenz“) sichtbar — für kompakte Darstellung.  
- **Workout-Lauf (`/workout/session/[id]`):** `displayMedia` kommt aus `pickFirstDisplayableMedia()` (`src/app/.../page.tsx`); siehe **E) Auswahl-Logik**. `ExerciseMediaDisplay` zeigt Medium plus `ExerciseMediaAttribution` (bei `CLEARED_NO_ATTRIBUTION_NEEDED`: „Quelle: …“ und/oder `attributionText`; bei **`origin === AI_GENERATED`** zusätzlich Zeile **„Herkunft: KI-generiert“**).  
- **Übungs-Detail-Modal:** Abschnitt **„Attribution / Credits“** bzw. **„Herkunft“** (`ExerciseDetailModal`) — nur **Text** (und optional Links), **kein** Bild/Video im Modal. Bei **`CLEARED_ATTRIBUTION_REQUIRED`**: Credits (bei KI ggf. „Herkunft: KI-generiert“); bei **`CLEARED_NO_ATTRIBUTION_NEEDED`**: wenn **`attributionSource`** und/oder **`attributionText`** gesetzt (siehe **E)**).
- **Zentrale Credits-Seite:** `/credits` — listet alle Katalog-Übungen mit mindestens einem Medium, das **`CLEARED_ATTRIBUTION_REQUIRED`** erfüllt und angezeigt werden darf (`exerciseMediaForCreditsRollup` in `src/lib/exercise-media.ts`). Navigation: Hauptmenü „Credits“. **Am Ende der Seite:** deduplizierte Liste **verwendeter Bildquellen** (`attributionSource` / `imageSourceName`) sowie **Überblick, wo Attribution nötig ist** (Zähler `CLEARED_ATTRIBUTION_REQUIRED` / `CLEARED_NO_ATTRIBUTION_NEEDED`, Übungen mit `imageAttributionRequired`).

### E) Auswahl-Logik

**Referenz für Nachvollziehbarkeit:** Diese Regeln sind die **einzige** Entscheidungsbasis dafür, ob ein Medium angezeigt wird und was auf `/credits` erscheint — bei Abweichungen zwischen Erwartung und Anzeige zuerst **DB-Inhalt** und diese Liste prüfen.

Implementierung: `src/lib/exercise-media.ts`; Workout: `src/app/(main)/workout/session/[id]/page.tsx`; Credits: `src/app/(main)/credits/page.tsx`.

1. **`exerciseMediaMayDisplay(m)` — darf dieses Medium gerendert werden?**  
   - `license === UNCLEAR_DO_NOT_USE` → **nein** (keine URL in der UI).  
   - `license === CLEARED_ATTRIBUTION_REQUIRED` → **nur ja**, wenn `attributionText` nicht leer (trim).  
   - `license === CLEARED_NO_ATTRIBUTION_NEEDED` **und** `origin === AI_GENERATED` → **nur ja**, wenn `attributionText` **oder** `attributionSource` nicht leer (Nachvollziehbarkeit KI).  
   - `license === CLEARED_NO_ATTRIBUTION_NEEDED` (sonst) → **ja** (Medien-URL; Credit-Zeilen siehe `ExerciseMediaAttribution`).

2. **`pickFirstDisplayableMedia(media[])` — welches Medium im Workout / Modal?**  
   - Liste nach `sortOrder` **aufsteigend** sortieren.  
   - Das **erste** Element verwenden, das `exerciseMediaMayDisplay` erfüllt.  
   - Kein Treffer → `displayMedia = null` (kein Katalog-Medium unter der Übung).

3. **`exerciseMediaForCreditsRollup(m)` — was landet auf `/credits`?**  
   - Nur Medien mit **Namensnennung**: `exerciseMediaMayDisplay(m)` **und** `m.license === CLEARED_ATTRIBUTION_REQUIRED`.  
   - Übungen alphabetisch nach Name; Medien innerhalb der Übung nach `sortOrder`.

4. **`Exercise` — Felder `imageAttributionRequired`, `imageAuthor`, `imageSourceName`, `imageSourceUrl`, `imageLicense`, `imageAttributionText`:**  
   - Aktuell **ohne** Auswahl- oder Merge-Logik im Workout/Modal; dienen als **Metadaten** auf Übungsebene (z. B. Policy, spätere UI oder Validierung).

### F) Script-Anpassung (Katalog in die DB)

Änderungen an **`Exercise`** / **`ExerciseMedia`** gehören mit in die gleichen Stellen wie andere Schema-Updates:

| Was | Wo |
|-----|-----|
| Schema & SQL | `prisma/schema.prisma` → Migration (`npm run db:migrate` lokal, `db:migrate:deploy` in Produktion). |
| Katalog-Übungen (Seed) | `prisma/seed.ts` — **Pre-Generation**: `exerciseSeedPayload()` setzt `Exercise`-Felder inkl. `imageAttributionRequired` / `imageAuthor` / `imageSourceName` / … (optional pro Eintrag im `exercises`-Array). **`ExerciseMedia`** weiterhin separat per `create`/`upsert` an `exerciseId` anhängen, wenn ihr Katalog-Bilder seeden wollt. |
| Validierung beim Import | `exerciseMediaCreateSchema` (`src/lib/validations/exercise-media.ts`) für neue Medien nutzen — gleiche Regeln wie in der UI-Doku (Abschnitte Regeln + **I) Workflow**). |
| Eigene Import-Skripte | z. B. `scripts/*.ts` mit `tsx` ausführen; Prisma-Client importieren, keine Roh-URLs ohne Lizenz-Freigabe in `CLEARED_*` schreiben. |
| E2E / Testdaten | `scripts/e2e-seed.ts` — Katalog getrennt halten; Seed nicht blind mit Produktions-DB verwechseln. |

**Hinweis:** Die App enthält **kein** automatisches Stock- oder KI-Download-Skript — Medien-URLs und Attribution bleiben **manuelle oder eigene Pipeline**-Entscheidung (siehe **I) Workflow**).

### G) Manuelle Info für mich

Persönlicher **Merkzettel** (nicht technische Spezifikation — Details unter **I) Workflow** und **E)**):

| Schritt | Kurz |
|--------|------|
| 1 | Freies Bild suchen (Stock o. Ä.), Lizenztext auf der Quelle lesen. |
| 2 | Lizenz prüfen → `MediaLicense` + Pflichtfelder zuordnen. |
| 3 | **Gültig:** `ExerciseMedia` speichern inkl. **Attribution** (nicht nur URL). |
|  | **Sonst:** KI nutzen → dann wieder wie Schritt 2–3. |
| 4 | Nichts Passendes / Lizenz unsicher: **lieber KI-Bild** (klare Tool-AGB) als unsichere Fremdlizenz; sonst ohne Bild, eigenes Foto oder erneut suchen. |
| 5 | `sortOrder` setzen, falls mehrere Medien. |

**Wo du die Credits in der App findest:** nach Login in der Kopfzeile **„Credits“** → Seite **`/credits`** (gesammelte Bildnachweise, Quellen-Überblick, wo Attribution nötig ist). Zusätzlich unter jedem Medium im **Workout** und im **Übungs-Detail** (Modal „Attribution / Credits“ bzw. „Herkunft“).

**Ob du rechtlich etwas beachten musst (Kurzüberblick — keine Rechtsberatung):**  
- **Keine Grauzonen:** Lieber **ein Medium weniger** als eine Freigabe „auf gut Glück“. Nur **klar** erlaubte Nutzung — sonst nicht einbinden.  
- **Lizenz = Erlaubnis:** Nur Medien verwenden, deren Lizenz **deine Nutzung** abdeckt (öffentliche App, ggf. kommerziell, Bearbeitung — je nach Lizenz unterschiedlich). Einschränkungen wie **„non-commercial“ (NC)** oder **nur mit gleicher Lizenz (SA)** ernst nehmen.  
- **Namensnennung:** Wenn die Lizenz oder die Plattform (Unsplash, Pexels, …) eine **Credit-Zeile** vorschreibt, muss sie **vollständig und korrekt** in der DB stehen und in der App auswertbar sein — siehe Schritt 2–3.  
- **Plattform-AGB:** Stock-Anbieter haben oft **zusätzliche** Regeln (Hotlinking, API, Markenführung) — deren Bedingungen gelten **neben** der eigentlichen Bildlizenz.  
- **KI-Bilder:** **Nutzungsbedingungen des KI-Tools** (Kommerz, Weitergabe, Kennzeichnung) und ggf. **rechtliche Entwicklungen** zu KI-Werken im Blick behalten.  
- **Unklar oder riskant:** Lieber **nicht** einbinden (`UNCLEAR_DO_NOT_USE` / kein Medium), bis die Rechtslage geklärt ist.  
- **Bei Unsicherheit:** Rechtsberatung einholen — dieses Dokument und die App ersetzen **keine** juristische Prüfung.

**Wie du Bilder austauschen kannst (falls nötig):**  
- **Gleiche `ExerciseMedia`-Zeile:** In der Datenbank **`url`** (und bei Bedarf `kind`) auf die neue Medien-URL setzen — **danach Lizenz & Attribution wie in Schritt 2–3 neu prüfen** und alle betroffenen Felder (`license`, `attributionText`, Links, `attributionSource`, …) **anpassen**; alte Credit-Daten von der Vorgänger-Quelle entfernen oder überschreiben.  
- **Neues Medium zusätzlich / stattdessen:** Neues **`ExerciseMedia`** zur gleichen `exerciseId` anlegen oder altes **löschen** (`onDelete: Cascade` zur Übung) — je nachdem, ob du Historie brauchst. **`sortOrder`** setzen, damit `pickFirstDisplayableMedia` das gewünschte Motiv zuerst wählt.  
- **Übungsebene:** Optional **`Exercise.image…`**-Felder mitziehen, wenn sich Autor/Quelle/Lizenztext auf Übungs-Ebene geändert haben.  
- **Werkzeuge:** `npx prisma studio`, SQL, eigenes Skript mit Prisma, oder Admin-Prozess — die App hat **keine** eingebaute Medien-Verwaltungs-UI für den Katalog.  
- **Nach dem Wechsel:** kurz im Workout und auf **`/credits`** prüfen, ob Anzeige und Texte stimmen.

**DB:** `ExerciseMedia` = Anzeige im Workout; `Exercise.image…` = optionale Metadaten auf Übungsebene. **Deploy:** nach Schema-Änderungen `prisma migrate deploy`; Seed: `prisma/seed.ts` + `exerciseSeedPayload`.

### H) Wichtig

**Fokus: rechtssichere Nutzung** — zuerst klären, **dann** in die DB schreiben und anzeigen.

- **Keine Grauzonen:** **Zweifel = nicht freigeben.** Kein Motiv mit `CLEARED_*` einstufen, solange Lizenz, Anwendungsfall oder Namensnennung **nicht eindeutig** stehen — dann `UNCLEAR_DO_NOT_USE` oder kein Eintrag (siehe **G)**).  
- **Lieber KI-Bild als unsichere Lizenz:** Ein zweifelhaftes Stock-Foto **nicht** „retten“ — **lieber** Wechsel zu **KI-Generierung** mit dokumentierter Tool-Erlaubnis (Kommerz, App-Nutzung, Kennzeichnung) und sauberem Eintrag in **Schritt 3**; **nicht** KI wählen, um **bewusst** Lizenzpflichten zu umgehen, sondern um **keine** unsichere Fremdquelle zu verwenden.  
- **Keine Nutzung ohne abgedeckten Anwendungsfall:** Lizenz/AGB müssen **eure** Nutzung erlauben (z. B. öffentliche Web-App, ggf. Umsatz, Bearbeitung, Namensnennung). Bei **Zweifel** → **nicht** mit `CLEARED_*` freigeben; lieber `UNCLEAR_DO_NOT_USE` oder Medium weglassen (siehe **G)** rechtlicher Kurzüberblick).  
- **`UNCLEAR_DO_NOT_USE`:** Keine Medien-URL in der App — **bis** Nutzung und Namensnennung nachweisbar sind: **nicht anzeigen**.  
- **`CLEARED_ATTRIBUTION_REQUIRED`:** Namensnennung muss **vollständig und korrekt** in der DB stehen — ohne **`attributionText`** rendert die App das Medium **nicht** (technischer Schutz vor unvollständigen Credits).  
- **Verantwortung:** Katalog-Pflege legt fest, **welches** Medium mit **welcher** Erlaubnis eingebunden wird; die App **validiert keine** Rechtslage und **lädt keine** Medien automatisch herunter.  
- **Nachvollziehbarkeit:** Freigaben müssen in der **DB** lesbar sein (`license`, Attribution-Felder, ggf. `Exercise.image…`); **keine** „stillen“ Produktions-Änderungen ohne Datenstand — sonst ist weder Audit noch Support möglich. UI und **E)** erklären das **Soll-Verhalten** aus dem Ist-Stand der Daten.  
- **Betrieb:** Nach Schema-Änderungen **`prisma migrate deploy`** überall gleich halten, sonst riskieren Daten und Anzeige-Logik auseinanderzulaufen.

### I) Workflow: Medien pro Übung (manuell, Katalog)

Die App **sucht keine Bilder automatisch** — Auswahl und Import erfolgen außerhalb der App (Stock-Websites, eigene Aufnahmen). **Reihenfolge mit Blick auf rechtssichere Nutzung:**

1. **Schritt 1: Motiv wählen** — nur Quellen, bei denen ihr **Lizenz + Plattformregeln** für euren Einsatz verstanden habt (z. B. Unsplash, Pexels, Wikimedia Commons); **Lizenztext, NC/SA/ND, Namensnennung und ggf. AGB** lesen, **bevor** die URL in den Katalog kommt.  
2. **Schritt 2: Prüfe Lizenz** — Zuordnung zu `MediaLicense` und Pflichtfeldern **vor** dem DB-Import:  
   - **Unklar / nicht nachweisbar** → **kein** `CLEARED_*` für diese Fremd-URL. Entweder `UNCLEAR_DO_NOT_USE` (oder Medium weglassen) — **oder**, wenn ihr ein Motiv braucht: **lieber KI-Fallback (Schritt 4)** mit klaren Tool-Bedingungen als eine unsichere Fremdlizenz zu „begründen“. Die URL wird bei `UNCLEAR` in der App **nicht** angezeigt.  
   - **Nutzung erlaubt, Namensnennung nötig** (z. B. CC BY) → `license = CLEARED_ATTRIBUTION_REQUIRED`; **`attributionText`** und ggf. `attributionAuthor`, `attributionSource`, `attributionLicenseType`, Links (`attributionOriginalUrl`, `attributionUrl`) sowie `image*` auf `Exercise` nach Vorgabe der Lizenz füllen.  
   - **Nutzung erlaubt, keine Namensnennung nötig** (z. B. CC0, eigene Aufnahme) → `license = CLEARED_NO_ATTRIBUTION_NEEDED`; `attributionSource` o. Ä. **empfohlen** zur Dokumentation.  
3. **Schritt 3: Trage Medium ein** — nur wenn die Lizenz **geklärt** ist (`CLEARED_ATTRIBUTION_REQUIRED` oder `CLEARED_NO_ATTRIBUTION_NEEDED`) und das Motiv in der App **erscheinen** soll:  
   - **Wenn gültig** → **speichern** und **Attribution speichern** in einem Schritt: **`ExerciseMedia`** mit **direkter Medien-URL** (`url`), `kind` (`IMAGE`, `GIF`, `VIDEO_LINK`), `sortOrder`, `license` **und** allen vereinbarten Attribution-Feldern (mindestens `attributionText` bei `CLEARED_ATTRIBUTION_REQUIRED`; optional Autor, Quelle, Lizenztyp, Links, Nutzungshinweis gemäß Schritt 2) — nicht nur die URL ohne Credit-Daten.  
   - **Sonst** (kein brauchbares Fremdbild aus Schritt 1/2) → **KI nutzen**: Ablauf **Schritt 4** — danach gültiges Motiv wie hier in **Schritt 3** eintragen.  
   - Optional **`Exercise.image…`** (`imageAuthor`, `imageSourceName`, `imageAttributionText`, …) für Metadaten auf Übungsebene setzen.  
4. **Schritt 4: Wenn nicht gefunden oder ungeeignet** — kein brauchbares Stock-Bild, Lizenz unklar, oder Vorgaben (z. B. Attribution) nicht erfüllbar:  
   - **Priorität:** Steht die Wahl zwischen **unsicherer** Fremdlizenz und **KI mit nachweislich** passenden Tool-Bedingungen — **lieber KI** (siehe **KI nutzen** unten) als ein Grauzonen-Stock-Bild.  
   - **Kein Katalog-Medium in der App** — `ExerciseMedia` für diese Übung **weglassen** oder nur mit `license = UNCLEAR_DO_NOT_USE` dokumentieren (ohne nutzbare `url` für die Anzeige); die Übung läuft **ohne** Bild im Workout (`pickFirstDisplayableMedia` → `null`).  
   - Alternativen: später passendes Medium nachziehen; **eigenes Foto** erstellen und mit klarer Lizenz einpflegen; bei Stock-Seiten erneut suchen.  
   - **KI nutzen** (**Fallback KI-Generierung**): Motiv mit einem **KI-Bild-Tool** erzeugen — **Nutzungs- und Kommerzbedingungen** des Tools (und ggf. des Modells) **vorher** prüfen (mindestens so sorgfältig wie bei einer Stock-Lizenz); erzeugte Datei unter einer **stabilen, in der App erlaubten URL** ablegen und wie in Schritt 2–3 dokumentieren. In `attributionText` / `attributionSource` oder `Exercise.image…` z. B. **„KI-generiert (Tool: …)“** vermerken, wenn ihr das intern vorschreibt.  
   - **Nicht** unsichere URLs mit `CLEARED_*` faken — sonst falsche Compliance.  
5. **Schritt 5: `sortOrder`** so setzen, dass das bevorzugte Medium zuerst von `pickFirstDisplayableMedia` gewählt wird (nur relevant, wenn mindestens ein **anzeigbares** `ExerciseMedia` existiert).

## Nutzer-Uploads (Equipment-Fotos)

Liegen in `EquipmentPhoto` und sind **eigene Aufnahmen** des Nutzers; separates Lizenzmodell ist bei Bedarf später ergänzbar.
