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
