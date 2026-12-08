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

**D6 (08.12, GELÖST — PAT):** GitHub lehnt Passwort-Auth für Git-Operationen ab
(«Password authentication is not supported»; auch API-401 mit dem
Übergabe-Passwort). Der User stellte am 08.12 einen Classic-PAT bereit
(Scope `repo`, **läuft ab 07.01.2027**) → /opt/data/secrets/git-credentials
(`https://DannyK2204:<PAT>@github.com`, chmod 600), Helper:
`credential.helper store --file=/opt/data/secrets/git-credentials`.
Verifiziert 08.12: API 200, Push 444dcbe..0460eeb, danach
«Everything up-to-date». **Falle:** eine falsch transkribierte
Credentials-Zeile (`gpe_` statt `ghp_`) erzeugt dieselbe generische
Fehlermeldung — nach jedem Schreibvorgang `grep ghp_AQWonp` asserten.
Der generierte SSH-Key (/opt/data/home/.ssh/id_ed25519_axolotl) bleibt
ungenutzt als Alternative vorhanden.

**D7 (08.12): Übergabe-Protokoll in der Workspace-Wurzel.** Der User hat
/opt/data/workspace/axolotl-defense-uebergabe.txt (komplettes Protokoll mit
ALLEN Credentials: GitHub-Passwort/-Token, Admin-Key, Cloudflare-API-Token +
Account-/KV-IDs, Netlify-Token + Site-ID) bewusst dort abgelegt. Die
Workspace-Wurzel ist unversioniert (AGENTS.md §6), die Datei landet also nie
in git; für SIE gilt die §13.4-Ausnahme «User-Wort vor Regel». Kanon für
Agent-Zugriffe bleibt /opt/data/secrets/axolotl-defense.md — dort sind jetzt
auch die CF-/Netlify-Token und IDs vermerkt (geprüft 08.12).

**D8 (08.12): Skin-Modell + Morph-Zuordnung + Auto-Wellen-Design.** Die
Axolotl-Türme tragen ein authentisch angelehntes Canvas-Modell (breiter
flacher Kopf, seitliche Perlenaugen, 3 Paar fiedrige Aussengiemen,
Flossenschwanz); jeder Turmtyp entspricht einem echten Axolotl-Morph
(AXOLOTL_MORPHS in index.html: bubble=leukistisch, ice=bläulich-weiß,
spark=golden, ink=melanoid-ähnlich, nacht=void). Beim Schießen
(attackT=0.45 s) wechselt das Gesicht auf "leicht böse": schräge
Augenbrauen + typspezifischer Mund (Blasen-Axo formt einen O-Mund wie
beim Beuteangriff/Blasen). Upgrade-Stufen als zwei Pill-Badges unter dem
Turm (gold=A, cyan=B) statt der alten Punkte. Auto-Welle: Toggle-Button,
persistiert in localStorage ('axoTdAuto'), 2.5 s Countdown nach
Wellenende (skaliert mit Spielgeschwindigkeit), manueller Start bricht
ab; ohne Namen erfragt er ihn. Begründung: User-Request 08.12
(Sichtbarkeit + "von alleine weitermachen").

**D9 (08.12): Dauerhafter Angry-Zustand + Run-Scopes Unlocks + Sonar-Ring.**
Der 0.45-s-attackT-Flash (D8) wurde durch einen zustandsbasierten
`t.angry` ersetzt, der in updateTowers jede Frame neu berechnet: solang
IRGENDEIN Gegner in Reichweite ist, bleibt das böse Gesicht stehen
(User-Report: mehrmaliges Flackern pro Sekunde war störend). Unlocks
(gift Welle 60, prisma Welle 80, nacht Welle 100) sind jetzt RUN-SCOPED:
isLocked() prüft die AKTUELLE Runde, nicht den Rekord — bei Run-Neustart
sperren sie wieder zu (User-Wunsch: "nur für den aktiven Run").
Reichweiten-Anzeige als drawRangeRing(): weiches Sonar-Feld + Leuchtring +
rotierende Blasen-Punkte (statt plainem Kreis; User: "die sieht
scheiße aus"). Mobile: Upgrade-Panel wird ein fixed Bottom-Sheet am
Viewport-Boden (über der Leiste) — das komplette Canvas bleibt sichtbar
(gemessen); Desktop bleibt oben rechts. Hintergrund: 5 natürliche
God-Rays (schmal, fast senkrecht, weiches Ausfaden bei 72 % Tiefe) statt
Scheinwerfer-Keulen. Auto-Wellen-Pause 2.5 s → 0.9 s. Begründung:
User-Request 08.12 (diese Runde, sämtliche Punkte im Wortlaut).

**D10 (08.12): Ziel-Riff organisch statt „reingeklatscht".** Der
User-Screenshot (20:56) zeigte das alte Riff als gerade Strichlein-Ästchen
+ Punktreihe + flache Ellipsen. Neu: geschichtetes, deterministisch
(Seed-)gezeichnetes Riff — Felswerk, Sandplateau mit Sandlapen (Pfad löst
sich weich auf), Astkorallen mit 2-Pass-Volumen + Polypspitzen, Waaier-
Mesh, Hirnkoralle, Tentakel-Anemonen, Biolumineszenz-Glow, AO-Schatten
pro Bewuchs. Pfadende 1010→946: Fische kommen am Riff an (das Riff ist
jetzt wirklich das Ziel, nicht Deko vor dem Bildrand). Iterativ per
Canvas-Capture + Vision verfeinert (4 Runden, finales Rating 7/10
„integrated, hard edge gone").

**D11 (08.12): Spielstand in der Cloud, pro Spielername.** User-Wunsch:
„alle Spieler … ihren Stand behalten … Geräte-spezifisch auf einem Server
… auch meine Kollegen … dort weiter machen wo sie aufgehört haben".
Umsetzung: NEUER Pages-Function-Endpoint `functions/api/save.js`
(GET/POST, nutzt dasselbe KV-Namespace `SCORES` wie der Score-Endpoint,
Schlüssel `save:<name>`, last-write-wins per `ts`, 128-KB-Limit,
CORS wie scores.js). Client: `serializeState()` speichert
{nextRound, money, lives, autoWave, speed, towers[{type,x,y,aLvl,bLvl,
spent}]}; `saveGame()` bei wellenende, nach Upgrades/Käufen/Verkäufen
und bei pagehide/visibilitychange (sendBeacon); `loadSave()` beim Start
(nach Namens-Eingabe) holt den Cloud-Stand, vergleicht ts gegen lokalen
Mirror (`axoTdSaveLocal`, offline-Fallback + Re-Sync), stellt wieder her
(applyA/applyB-Replay für korrekte Stats). Mid-wave-Verlassen →
`nextRound`=aktuelle Welle → die startet beim nächsten Mal nochmal
(nicht überspringen). Restore-UI: „💾 Willkommen zurück — Welle X steht
bereit!"-Float + Start-Button „▶ Welle X". Namens-Änderung (boardRename)
migriert den Stand unter den neuen Namen (saveGame vor loadSave).
Game Over → `clearSave()` (nächster Run frisch). NEU: 🔄-Button
(newRunBtn) mit 2-Klick-Armierung (❓) → reset()+clearSave().
BEGRÜNDUNG: Name ist das einzige vorhandene geräteübergreifende
Identitätssystem (Highscores); keine Accounts nötig. KV-Free-Tier
(1000 Writes/Tag) reicht bei weitem. Verworfen: reines localStorage
(kollegen-getrennt), Separater-Save-Endpoint-mit-eigener-KV (unnötig).
