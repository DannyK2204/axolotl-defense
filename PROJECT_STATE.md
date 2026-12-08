# PROJECT_STATE — Axolotl Defense

Stand: 08.12.2026 (alle Fakten mit Messzeitraum; Meinen-Angaben sind als
«geschätzt» markiert). Wahrheit über den Stand: dieses Dokument + git log.

## Verifiziert (08.12, curl aus dem Container)
- Live-Site https://axolotl-defense.pages.dev → HTTP 200 (03:30).
- Highscore-API GET …/api/scores → `Danny` (Level 22), `void6` (Level 4) —
  stimmt exakt mit dem Übergabe-Dokument überein.
- Backup-Adresse https://axolotl-defense.netlify.app → HTTP 200 (alter Stand).
- GitHub-Repo: Clone + **Push funktionieren** (PAT — D6; verifiziert 08.12:
  444dcbe..0460eeb gepusht, Remote main = 0460eeb, API mit PAT = 200).
  Repo-HEAD bei Setup: 444dcbe ("Implement API for managing high scores",
  08.12 01:47); Setup-Commits 0cf1d1e + 0460eeb liegen auf GitHub.
- Repo-Inhalt = index.html + functions/api/scores.js (alles andere ist
  lokal/Legacy → .gitignore, DECISIONS.md D3).
- index.html ruft die API relativ auf: `const HS_API='/api/scores'`
  (Zeile 565) → serve.py proxyt /api/* zur Live-API (D5).

## Verifiziert 08.12 (2. Runde — nach Eingang des Übergabe-Protokolls)
- Cloudflare-API-Token („Hermes Agent axolotl-defense (Pages+KV)"):
  /user/tokens/verify → **active** ✓ (08.12 ~05:00).
- Pages-Deployments (CF-API): die beiden Pushes von 08.12 haben Deployments
  ausgelöst — e0808f2d (03:08:28Z) und cc22942a (03:18:43Z), beide
  production/**success**. Deploy-Kette damit Ende-zu-Ende verifiziert.
  (GitHub-Commit-Statuses: keine — Cloudflare postet keine; Nachweis nur
  über die CF-API.)
- KV „axolotl-scores" per API lesbar. **Aktueller Datenstand 08.12 ~05:00Z:
  DNY Level 40 (03:54Z), Danny Level 22, void6 Level 4 — DREI Einträge.**
  Die Übergabe-Angabe (zwei Einträge) war innerhalb Stunden stale.
- Netlify-API-Token: Site 6edd7b28-8ec5… abrufbar (name axolotl-defense) ✓;
  Token läuft ab ~08.03.2027 (TODO).
- Account-ID / KV-Namespace-ID / alle Token: /opt/data/secrets/axolotl-defense.md.

## Infrastruktur (Details: UEBERGABE.md)
GitHub-Repo (einzige Wahrheit) → Cloudflare Pages (Auto-Build bei Push) →
KV-Namespace "axolotl-scores" (Binding "SCORES") → Pages-Function
/api/scores (gebaut aus functions/api/scores.js).

## API-Vertrag
- GET /api/scores → Liste aller Einträge
- POST /api/scores, Body {"name":"...","level":X} → einfügen
- DELETE /api/scores?name=X → ein Eintrag; ohne ?name → Liste komplett leer
- DELETE braucht Header `Authorization: Bearer *** ADMIN_KEY>`
  (Wert: /opt/data/secrets/axolotl-defense.md)

## Lokal arbeiten
- `git status`/`git log` im Ordner; Änderungen → commit → push →
  Cloudflare baut automatisch (UEBERGABE §4b/§8).
- Lokaler Server: `/opt/data/workspace/.venv/bin/python serve.py [port]`
  (Standard: erster freier Port ab 8000); /api/* geht zur Live-API.
- Browser-Automation: menschliche Geschwindigkeit (UEBERGABE §8),
  sonst GitHub-403.

## Token-Ledger
Hinweis: Kompression verliert den exakten Zähler; Werte sind Schätzungen.

Datum | Meilenstein/Commit | Session-Stand (ca.) | Kumuliert (ca.)
08.12 | Setup: Klon, Projekt-Doku, serve.py, Live-Verifikation | ~250 K (geschätzt) | ~250 K (geschätzt)
