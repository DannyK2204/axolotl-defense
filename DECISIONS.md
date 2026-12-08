# DECISIONS — Axolotl Defense

**D1 (08.12, User-Übergabe):** Das GitHub-Repo
github.com/DannyK2204/axolotl-defense ist die EINZIGE WAHRHEIT; der
Workspace-Ordner axolotldefense/ ist ein Klon davon.

**D2 (08.12):** Zugangsdaten (GitHub, Cloudflare) und der Admin-Key liegen
außerhalb des Workspace (AGENTS.md §13.4): /opt/data/secrets/axolotl-defense.md;
Git-HTTPS-Auth in ~/.git-credentials. UEBERGABE.md §3 verweist nur darauf.

**D3 (08.12):** Legacy-Dateien (netlify/, netlify.toml, server.ps1) bleiben
lokal und stehen über .gitignore bewusst außerhalb des Repos — die Übergabe
nennt die Netlify-Function «nur noch historisch, nicht mehr im Repo».

**D4 (08.12):** Die beim Setup vorhandene lokale Kopie von
functions/api/scores.js (mtime 01:25, `if (want || true) await kv.put(...)`,
ohne trailing newline) war ÄLTER als Repo-HEAD 444dcbe (Commit 01:47,
bereinigt). Repo-Version gewinnt; lokale Kopie per checkout ersetzt.
Beleg: diff + mtime, 08.12.

**D5 (08.12):** serve.py proxyt /api/* zur Live-API (pages.dev), weil
HS_API in index.html relativ ('/api/scores') ist und die Highscore-API ohne
Cloudflare/wrangler lokal nicht existiert — entspricht der Übergabe-Empfehlung
«gegen die Live-API testen». Der Proxy sendet einen eigenen browserähnlichen
User-Agent, weil Cloudflare den Default-UA «Python-urllib» mit 403 abweist
(gemessen 08.12: Python-urllib → 403, curl/Mozilla → 200).

**D6 (08.12):** GitHub lehnt Passwort-Auth für Git-Operationen ab
(Push-Versuch von 0cf1d1e: «Password authentication is not supported»), und
auch die REST-API antwortete 401 auf Passwort-Basic-Auth — der Abgang des
git-credentials-Store-Helpers nach dem Fehlschlag (leere Datei) ist git-
Verhalten, kein Datei-Fehler; das Passwort bleibt in
/opt/data/secrets/axolotl-defense.md notiert. Weg: SSH-Key
(ed25519, /opt/data/home/.ssh/id_ed25519_axolotl) ist generiert; der User
hinterlegt entweder den Public Key auf github.com (Dann remote auf SSH
umstellen + pushen) oder liefert ein PAT (dann in
/opt/data/secrets/git-credentials als https://DannyK2204:<PAT>@github.com).
Bis dahin: Commits lokal, Push ausstehend.
