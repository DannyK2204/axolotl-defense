# TODO — Axolotl Defense

## NOW
- (keine Blocker — Feature-Stand 08.12 live: Skins/Angry/Auto-Welle +
  5. Runde: Gift/Prisma-Axolotls, Sonar-Ring, God-Rays, neue Musik,
  Info-Modal, Mobile-Bottom-Sheet; Deploy ausstehend → siehe NEXT)

## NEXT
- Deploy der 5. Runde: commit + push → CF-Deployment abwarten und
  Live-Marker prüfen (autoWave-Unlock, drawRangeRing, infoModal).
- PAT für GitHub läuft am **07.01.2027** ab — dann neues Token erstellen
  (github.com/settings/tokens, Scope repo) und
  /opt/data/secrets/git-credentials ersetzen (danach `grep ghp_` asserten, D6).
- Netlify-API-Token läuft am **~08.03.2027** ab — erneuern und in
  /opt/data/secrets/axolotl-defense.md nachtragen.
- Ggf. Netlify-Adresse abschalten, sobald niemand sie mehr braucht.
- Ggf. eigene Domain (z.B. axolotl-defense.de, ~10 €/Jahr) auf
  Cloudflare zeigen lassen — Adresse bleibt bei Hoster-Wechsel stabil.

## DONE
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
