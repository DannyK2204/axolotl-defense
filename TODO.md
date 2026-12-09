# TODO — Axolotl Defense

## NOW
- (keine Blocker — 10. Runde + Cloud-Sync-Fix live. CRON-CHECK
  ~01:10 MEZ: KV-Write-Reset bestaetigen, Queue-Drain pruefen,
  FlushTest per Admin-DELETE raeumen — Details PROJECT_STATE
  „Cloud-Sync-Fix". Danach: Nutzer-Sync automatisch beim
  naechsten Oeffnen des Spiels.)

## NEXT
- PAT für GitHub läuft am **07.01.2027** ab — dann neues Token erstellen
  (github.com/settings/tokens, Scope repo) und
  /opt/data/secrets/git-credentials ersetzen (danach `grep ghp_` asserten, D6).
- Netlify-API-Token läuft am **~08.03.2027** ab — erneuern und in
  /opt/data/secrets/axolotl-defense.md nachtragen.
- Ggf. Netlify-Adresse abschalten, sobald niemand sie mehr braucht.
- Ggf. eigene Domain (z.B. axolotl-defense.de, ~10 €/Jahr) auf
  Cloudflare zeigen lassen — Adresse bleibt bei Hoster-Wechsel stabil.

## DONE
- 09.12 (Abend): Cloud-Sync-Fix — Score-Queue + Reconcile +
  pendingClear gegen still verlorene Uploads (Ursache: KV-Quota-
  503 morgens; Handy-Run erreichen die Bestenliste nicht mehr).
  Deploys 5ef0527+83b45a3; Queue-Hold browser-verifiziert;
  End-to-End-Check per Cron ~01:10 MEZ. Details: PROJECT_STATE
  „Cloud-Sync-Fix", DECISIONS D15.
- 09.12 (9. Runde): Alle 10 Punkte aus der Nutzer-Aufgabenliste
  umgesetzt: Prisma cyan, Start-Felsen mit Hoehle (Fische kommen
  hervor), Korallen weg + Zielflagge, Nacht-Sog am Bahnrand geklemmt
  + lokale Animation, Meeresboden-Bewohner (Krabben/Garnelen/
  Schildkroete), Musik -> Unterwasser-Ambient, einheitlicher O-Mund,
  MAX-Upgrade-Button, HUD aufgeraeumt + vergraessert, Auto bei
  Neustart aus. Details: PROJECT_STATE.md 9. Runde, DECISIONS.md D13.
- 08.12 (8. Runde): Tinten-Pop-Lautstaerke skaliert mit Treffer-Menge
  (Voice-Limiter); Tintenfleck mit weissem Rand + heller Farbe
  (#9d7ee8) statt dunklem Lila; Riff komplett neu — Korallen-Büschel
  wachsen aus der ganzen Bahn + Ziel-Riff-Boden deckt die harte
  Pfadkante (Bahn endet im Riff, Vision 7/10); Musik ohne Pfeifen
  (komponierte Pentatonik-Melodie + Echo + Bass, kein Glide, kein
  Zufalls-Rauschen). Alle verifiziert. Details: PROJECT_STATE.md
  8. Runde, DECISIONS.md D12.
- 08.12 (7. Runde): Spielstand-Speicherung in der Cloud pro Spielername
  (neue API /api/save + Auto-Save bei wellenende/Upgrades/Verlassen +
  Restore mit Willkommen-zurück + Offline-Mirror + Namens-Migration +
  🔄-Neustart-Button; Game Over löscht den Stand). Alle browser-/
  curl-verifiziert. Details: PROJECT_STATE.md 7. Runde, DECISIONS.md D11.
- 08.12 (6. Runde): Ziel-Riff neu designt (organisch, integrig, mit
  Biolumineszenz) + Pfadende ans Riff verlegt — nach User-Screenshot.
  Details: PROJECT_STATE.md 6. Runde, D10.
- 08.12 (5. Runde): Dauerhafter Angry-Zustand (statt 0.45-s-Flash),
  kleineres Lächeln; Gift- (W60) + Prisma-Axolotl (W80) mit Run-Scoped
  Unlocks (auch Nacht umgestellt); Sonar-Reichweiten-Ring; God-Rays statt
  Scheinwerfer; schnellere Auto-Wellen (0.9 s); neue ruhige
  Unterwasser-Musik + typspezifische Attack-Sounds (Blitz = Knistern,
  Tinte leiser); ❓-Info-Modal; Mobiles Upgrade-Panel als Bottom-Sheet
  (Canvas bleibt komplett sichtbar). Alle browser-verifiziert.
  Details: PROJECT_STATE.md 5. Runde, DECISIONS.md D9.
- 08.12: Axolotl-Skins auf authentisches Modell umgebaut + Morph-Farbschema
  pro Turmtyp; Angriffs-Gesichter (leicht böse, typspezifisch); Upgrade-
  Anzeige als Pill-Badges statt Punkte; Auto-Wellen-Button (persistiert,
  Countdown, Manueller-Override). Alle browser-verifiziert (Screenshots +
  Vision + 3 automatische Wellen). Details: PROJECT_STATE.md 3. Runde.
- 08.12: Übergabe-Dokument angenommen und in den Workspace übernommen.
- 08.12: Workspace-Setup — Ordner axolotldefense/ ist git-Klon des Repos
  (main + upstream); Git-Zugriff über ~/.git-credentials; Secrets nach
  /opt/data/secrets/axolotl-defense.md ausgelagert (AGENTS.md §13.4).
- 08.12: Projekt-Doku angelegt (.hermes.md, PROJECT_STATE.md, TODO.md,
  DECISIONS.md, UEBERGABE.md); serve.py (Static + /api-Proxy) erstellt.
- 08.12: Live-Site + API verifiziert (200; Scores Danny L22 + void6 L4);
  lokale scores.js-Kopie war älter als Repo-HEAD → ersetzt (D4).
