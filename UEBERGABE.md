=====================================================================
ÜBERGABE-DOKUMENT: AXOLOTL DEFENSE
Stand: 08.12.2026 — Vollständige Zusammenfassung für neue Agenten
=====================================================================

1) PROJEKT
----------
Browser-Tower-Defense-Spiel "Axolotl Defense".
Das komplette Spiel steckt in EINER HTML-Datei (Canvas-Grafik,
Wellen-/Turm-System, Upgrades, Namenseingabe und globale Online-
Bestenliste). Sprache im Spiel: Deutsch.

2) AKTIVE ADRESSEN
------------------
- HAUPTADRESSE (Cloudflare Pages):
    https://axolotl-defense.pages.dev
- Alte Adresse läuft noch parallel als Backup (alter Stand):
    https://axolotl-defense.netlify.app

3) ZUGANGSDATEN
---------------
AUFGRUND VON AGENTS.md §13.4 LIEGEN DIE WERTE AUSSERHALB DES WORKSPACE:
`/opt/data/secrets/axolotl-defense.md` (persistent, außerhalb des
Workspace). Kurzreferenz:
- GitHub: Benutzer DannyK2204 (E-Mail + Passwort: Secrets-Datei).
- Cloudflare (https://dash.cloudflare.com): Login via "Continue with
  GitHub" — gleiche Daten wie GitHub. Das Cloudflare-Konto wurde per
  GitHub autorisiert.
- Admin-Key zum Löschen von Highscore-Einträgen: Cloudflare-Secret
  "SCORES_ADMIN_KEY" (Wert: Secrets-Datei).
- Git-Push-Auth: Classic-PAT (Scope repo, läuft ab 07.01.2027) in
  /opt/data/secrets/git-credentials — das Übergabe-Passwort*** von
  GitHub abgelehnt (Details: DECISIONS.md D6). Ein SSH-Key bleibt als
  Alternative generiert (ungentzt).
- Hinweis 08.12: Das vollständige Übergabe-Protokoll (ALLE Credentials incl.
  Cloudflare-API-Token + Account-/KV-IDs und Netlify-Token + Site-ID) liegt
  in /opt/data/workspace/axolotl-defense-uebergabe.txt — vom User in die
  Workspace-Wurzel gelegt (unversioniert; Kanon für Zugriffe:
  /opt/data/secrets/axolotl-defense.md, DECISIONS.md D7).
- Passwort-Status (Protokoll, 08.12 bestätigt): das Übergabe-Passwort*** NUR
  für den Web-Login auf github.com gültig (2FA ist AUS); GitHub-API und Git
  verlangen den ghp_-Token.

4) INFRASTRUKTUR (alles kostenlos, provider-unabhängig)
-------------------------------------------------------
a) GitHub-Repository:
     github.com/DannyK2204/axolotl-defense
   Enthält:
     - index.html                -> das komplette Spiel
     - functions/api/scores.js   -> Cloudflare-Function (Highscore-API)

b) Cloudflare Pages:
     Projekt "axolotl-defense", verbunden mit dem Repo via GitHub.
     DEPLOY-WORKFLOW: Commit ins Repo -> Cloudflare baut automatisch.
     Manuell möglich: Cloudflare-Dashboard -> Pages ->
     axolotl-defense -> "Retry deployment".

c) Cloudflare KV (Datenspeicher):
     Namespace "axolotl-scores", gebunden an das Pages-Projekt
     als Binding "SCORES".

d) Cloudflare Pages Function:
     Endpunkt /api/scores (aus functions/api/scores.js gebaut).

5) HIGHSCORE-API
----------------
Basis-URL: https://axolotl-defense.pages.dev/api/scores

- GET    -> Liste aller Einträge (name, level, date)
- POST   -> neuen Eintrag einfügen, Body: {"name":"...","level":X}
- DELETE -> einen Eintrag löschen: ?name=X
            ohne ?name wird die KOMPLETTE Liste geleert.
            Benötigt Header:
            Authorization: Bearer <ADMIN_KEY>   (Secrets-Datei)

Aktueller Datenstand (08.12.2026): "Danny" (Level 22),
"void6" (Level 4) — die Liste ist NICHT mehr leer.

Beispiel (PowerShell):
  Invoke-RestMethod https://axolotl-defense.pages.dev/api/scores
  Invoke-RestMethod -Method Delete `
    "https://axolotl-defense.pages.dev/api/scores?name=void6" `
    -Headers @{Authorization="Bearer <ADMIN_KEY>"}

6) LOKALE DATEIEN
-----------------
Der lokale Workspace-Ordner "axolotl-td\" wurde gelöscht.
Die EINZIGE WAHRHEIT ist jetzt das GitHub-Repo.
Für lokale Arbeit: Repo klonen und z.B. mit einem einfachen
Static-Server serving betreiben (Spiel-Optik funktioniert offline;
die Highscore-API braucht lokal Cloudflare/wrangler oder sie
fehlend einfach gegen die Live-API testen).
(Nachtrag 08.12: genau das ist erledigt — Abschnitt 10.)

7) AKTUELLER SPIEL-STAND (zuletzt gebaute Optik)
-------------------------------------------------
- Fahrbahn:  Sandbahn mit dunklem Rand, Schattenwurf, heller
             Mittelspur, Sandkörner + animierte Strömung
             (wandernde Lichtpakete als Fließrichtung).
- Start:     Höhleneingang (Felsenummung mit Lichtreflexen,
             dunkle Öffnung, blauer Schimmer, aufsteigende Blasen).
- Ziel:      Korallenriff (verzweigte rosa/lila/orange Korallen,
             Waaierkoralle, leuchtende Anemonen, pulsierender
             Leuchtschein, Blasen).
- UI:        Namenseingabe + Bestenliste (🏆), holt und postet
             /api/scores.

8) ARBEITSREGELN / STOLPERSTEINE
--------------------------------
- Browser-Automation: MIT MENSCHLICHER GESCHWINDIGKEIT surfen
  (Pausen zwischen Aktionen), sonst blockiert GitHub mit 403.
- Bei Änderungen IMMER beide Dateien betrachten:
  index.html UND functions/api/scores.js. Danach committen —
  der Deploy läuft automatisch an.
- Die alte Netlify-Function (netlify/functions/scores.js) existiert
  nur noch historisch (alter Weg, nicht mehr im Repo). Netlify-
  Blobs war eventuell-konsistent (GET konnte sekundenlang
  veraltete Daten liefern) — bei Cloudflare KV entfällt das weitgehend.
- Vor echten Updates kurz prüfen, ob die Live-Seite und die API
  erreichbar sind (GET /api/scores).

9) OFFENE ZUKUNFTSAUFGABEN (Ideenspeicher)
------------------------------------------
- Ggf. Netlify-Adresse abschalten, sobald niemand sie mehr braucht.
- Ggf. eigene Domain (z.B. axolotl-defense.de, ~10 €/Jahr) auf
  Cloudflare zeigen lassen — die Adresse bleibt dann auch bei
  Hoster-Wechsel stabil.

10) NACHTRAG 08.12 (Hermes-Setup im Workspace)
----------------------------------------------
- /opt/data/workspace/axolotldefense ist JETZT ein git-Klon des Repos
  (Branch main, tracking origin/main). Die früheren lokalen Kopien:
  index.html war identisch zum Repo-HEAD; functions/api/scores.js war
  eine ÄLTERE Kopie (01:25, `if (want || true) ...`) und wurde durch
  die Repo-Version (HEAD 444dcbe, 01:47) ersetzt — siehe DECISIONS.md D4.
- Zugangsdaten (Abschnitt 3) liegen wegen AGENTS.md §13.4 in
  /opt/data/secrets/axolotl-defense.md; Git-Auth in ~/.git-credentials.
- Legacy-Dateien (netlify/, netlify.toml, server.ps1) bleiben lokal
  und stehen per .gitignore bewusst außerhalb des Repos.
- serve.py (neu): lokaler Static-Server; proxyt /api/* zur Live-API,
  damit das Highscore-System lokal gegen das Cloudflare-KV getestet
  werden kann (HS_API ist relativ '/api/scores').
- Projekt-Doku nach AGENTS.md §6 angelegt: .hermes.md,
  PROJECT_STATE.md, TODO.md, DECISIONS.md.
- Deploy-Workflow unverändert: commit + push -> Cloudflare baut
  automatisch. Vor echten Updates: Live-Site + GET /api/scores prüfen.

=====================================================================
Ende der Übergabe.
