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

**D12 (08.12): Axo-Lautstaerke-Skalierung, Riff waechst aus der Bahn,
Musik ohne Pfeifen, weisser Rand um Tintenfleck.** User-Feedback
08.12 (vier Punkte).
1) TINTEN-ZU-LAUT-bei-Mehrfachtreffern: SFX.pop() hat jetzt einen
   Voice-Limiter — kills within 130ms dämpfen sich
   (vol *= 1/(1+n*0.85)); ein Splash der 5 Fische tötet nicht mehr
   mit 5 uebereinandergestapelten Pops.
2) TINTenfLECK-SICHTBARKEIT: Projektil-Color #5c4a78 (zu dunkel,
   verschmolz mit Hintergrund) -> #9d7ee8 (helles Lila) + weisser
   2px-Rand + Glanzpunkt (nasser Tintentropfen); Boom-Fill
   saettiger (rgba(108,78,158)) + weisser Ring. Pixel-verifiziert
   (Vision-Modell unzuverlaessig bei 2px-Details — Pixel-Scan ist
   die Wahrheit: 548 helle-lila + 24 weisse Pixels am Blob).
3) RIFF: die alteinsel (drawReefGoal bei 930,500) ist GELÖSCHT.
   Neu: PATH_CORALS — 26 deterministische Bewuchs-Bueschel entlang
   der GESAMTEN Bahn (an Bahnraendern, 30% durchbrechen die Bahn
   selbst; dichter zum Ziel) + 10-Bueschel-Zielgarten am Pfadende.
   Jeder Bewuchs: Sandhuelle (+2.ueberlagerte Ellipse = unregermaessig)
   + Korallenbrocken + ganz-Bueschel-Sway (sin, ~0.04 rad) wie
   Wasserpflanzen. Ziel: unregmaessiger Riff-Boden (mehrere
   ueberlagerte, rotierte Ellipsen, zur Bahn verschoben fy=gy-8)
   deckt die harte Pfadkante + Rund-Kappe ab — die Bahn endet IM
   Riff, keine Insel mehr, nothing dangling below the path edge.
   Vision-Iterationen: 5/10 (Insel) -> 6/10 (Apron zu glow-artig)
   -> 7/10 (unregmaessig + verankert + verschmelzend).
4) MUSIK: das "Pfeifen" came vom Pitch-Gleiten (freq -> 0.72x über
   die Note) + Zufalls-Bubbeln. Neu: feststehende Töne (kein
   Glide), komponierte 32-Schritt-Pentatonik-Melodie (A-Moll,
   Am/F/G/Em, Achtel-Paare für Bewegung), Melodie-Bus mit
   Unterwasser-Echo (Delay 0.31s, FB 0.22, LP 1300), Bass-Fundament
   pro Akkord, Pads bleiben. KEIN Math.random() mehr in der Musik.
   Verifikation: Scheduler läuft (musicStep 9->17 in 2s), AC running.

   **D13 (09.12): 9. Runde — Nutzer-Aufgabenliste (10 Punkte).**
   Nutzer legte 'Aufgaben fuer Axolotl Defense.txt' in den Workspace; alle
   10 Punkte umgesetzt:
   1) PRISMA-CYAN: Farbe #9fe8ff (zu aehnlich Eis) -> #3fe8d8 + eigenes
   AXOLOTL_MORPHS.prisma (cyan Kiemen).
   2) START-FELSEN: drawCaveStart neu — EIN einfarbiger massiver Felsen
   (eine Silhouette, Flat-Fill; Gradient erzeugte "separate Bloecke"),
   randverankert (x<0), mit Sandsockel; dunkles Hoehlen-Maul am
   RECHTEN Felsensaum genau wo die Bahn muendet. Felsen + Flagge
   kommen in einen neuen Vordergrund-Pass (drawForeground NACH den
   Gegnern) — Fische schwimmen hinter dem Felsen aus der Hoehle hervor.
   3) RIFF-WEG, ZIELFLAGGE: kompletter Korallen-Code geloescht
   (PATH_CORALS/drawCoralClump/reefStaghorn/SeaFan/Brain/Anemone/
   drawReefGarden, ~274 Zeilen). Ziel = normale Zielflagge:
   Schachbrett-Ziellinie + 2 Maste mit wehenden Wimpeln (pink/gruen);
   wird nach den Gegnern gezeichnet — Fische schwimmen bei der
   Ankunft unter der Flagge durch.
   4) NACHT-Schwachung: (a) clampToPath(x,y,26) klemmt den Sog auf den
   Bahn-Korridor — Fische werden nicht mehr ueber den Bahnrand
   hinaus gesogen. (b) Blackhole-Animation lokal: Radius <= 84
   (vorher = Turm-Range bis 175), gedaempfte Deckkraft — blendet
   nicht mehr die ganze Oberflaeche.
   5) MEERESBODEN: Kausalken-Licht-/Schattenkreise entfernt (Relikt der
   Lichtboegen). Neu: CRITTERS — 4 Krabben (Bewegungs-Buerste,
   Beine), 3 Garnelen (Gehbeine, segmentiertes Abdomen, Schwanz-
   fächer, Rostrum, Antennen, Auge), 1 Schildkroete (Panzer-
   Muster, Flossen) — dezent, aber belebt.
   6) MUSIK-WEG: kompletter Musik-Block (CHORDS/MELODY/pads/bass/
   pluck/melBus) -> Unterwasser-AMBIENT: zufällige Blubbel-Gruppen,
   ferne Klick-Laute, Stromraeuschen, WAL-Stoehner (leise,
   zufaellige Abstaende 0.9-3.1s). startMusic-Name bleibt (ac()-
   Aufrufer), Musik-Variablen geloescht.
   7) EINHEITS-MUENDER: alle Projektil-Axolotls haben jetzt denselben
   wuetenden "O"-Mund (typ-spezifische Mäuler entfernt); Nacht
   behält seinen eigenen Look (verschiessst keine Projektile).
   8) MAX-BUTTON: Turm-Panel bekommt "⚡ MAX" — kauft ALLE offenen
   Upgrades (beide Pfade bis Stufe 3) mit einem Klick; disabled wenn
   Perlen nicht reichen; nach Maxierung unsichtbar. Verifiziert:
   0->3/0->3 in einem Klick, spent 1470, dmg 10.
   9) HUD: Hinweis-Text (#hint) entfernt; .stat-Fenster vergraessert
   (padding 9x16, font 16px; mobil 7x11/13.5px) — fuellen den
   freigewordenen Raum.
   10) AUTO-AUS-bei-Neustart: reset() setzt autoWave=false + persistiert
   '0' + refreshAutoBtn(). Cloud-Fortsetzung bleibt (restoreState
   stellt die gespeicherte Einstellung wieder her). Verifiziert:
   nach Welle-Ende bleibt Auto aus.

   **D14 (09.12): 10. Runde — Nutzer-Aufgabenliste (Aufgaben 12-20).**
   Nutzer ueberschrieb die Aufgabendatei (jetzt 20 Punkte; 1-11 waren
   schon in Runde 8/9 erledigt). Aufgaben 12-19 in Commit 15d97ed:
   12) MAX-Button-Bug: `money<total+c` zaehlte doppelt (money sinkt bei
   jedem Kauf, total nennt dieselbe Summe erneut) -> pro Stufe nur
   `money<c`. Test exakt-genug: 1500 Perlen -> 3/3 Stufen + 30 Rest.
   13) Start-Felsen neu: drawCaveStart — eckiger facettierter Felsen
   (Polygon-Pfade + Flat-Fill-Facetten), Höhlen-Maul mit Ueberhang-
   Lippe + Randlicht, Geroell, Blasen. Vision-Check 9/10.
   14) Ziellinie: GOAL_X=934 (12px vor dem Canvas-Rand) + GOAL_DIST
   (2364 = vorschnell berechnete Distanz bis zur Linie); Leak-Event
   feuert bei traveled>=GOAL_DIST statt wp>=PATH.length — Fische
   leaken exakt beim Ueberqueren der Ziellinie.
   15) Gift 260 -> 370 (zwischen Tinte 330 und Prisma 420).
   16) Unlocks NACH der Stufe: isLocked sperrt zusaetzlich
   `waveActive && round===u` — Nacht ist z.B. WHREND Welle 100 noch
   gesperrt, ab Build-Phase/Welle 101 frei.
   17) Nacht: Kauf 500 -> 5000; Upgrades A[1000,2500,4500] +
   B[1000,2200,3800] = 15000 gesamt (vorher 6450).
   18) Nacht-Max-Radius: Stufe 3 range+=60 -> range+=2 (Max 232,
   -20%; Stufen 1-2 unveraendert).
   19) Nacht-Aggo-Gesicht wie andere: runde Augen + weisse Glanz-
   punkte, schraege Augenbrauen, O-Mund dunkel + Leuchtrand.
   20) Backup + Balance (siehe unten).

   **D14b (09.12): Aufgabe 20 — Balancing per Headless-Simulation.**
   Sicherungskopie: index_backup_r9.html (99385 B) + Git-Tag
   r9-stand auf c193ee6 (Runde-9-Stand, wiederherstellbar).
   Simulations-Harness: window.simStep treibt Spawn/Updates manuell
   (rAF pausiert im hidden Tab); Build-KI = 30 Coverage-Slots,
   Quotas bubble8/ice2/spark6/ink7/gift2/prisma3/nacht2, Teil-
   Upgrades (eine Stufe) + MAX wenn alles bezahlbar.
   FINALE Werte: Bubble A-Max-Dmg 10 -> 17 (95 DPS, staerkster
   Einzelzielschaden); Tinte A-Max 70 -> 58 (64 DPS + Splash 150 —
   Nutzer-Vorgabe: Tinte/Gift "etwas weniger" als Bubble, weil
   Flaechenschaden); Puffer-HP (r-1)*6 -> *5; Minnow-Anzahl
   10+r*2 -> 10+floor(r*1.5); waveHpMul zusaetzlich +0.05/Welle
   ab 120 ("sehr zaehe" Endphase); Haifisch-Boss: Wachstum
   1.65 -> 1.42, Schaden 15 -> 12, Anzahl 1+floor(r/25) ->
   1+floor(r/30). WICHTIG: Bosse bekommen KEINEN waveHpMul
   (spawnEnemy: d.boss?1:waveHpMul) und werden vom Targeting
   ignoriert, solange Fische vorn schwimmen -> effektive HP ~=
   2-3x nominal; deshalb blieb die Kurve flacher.
   SIM-ERGEBNIS (30 Tuerm, alle maxed): Wellen 1-141 OHNE Leaks,
   142-145 hart (-3/-6/-33/-39), Tod bei Welle 146 — "steigende
   Schwierigkeit, ab 120 sehr zaehe, aber nicht unmoeglich"; ein
   guter Build erreicht ~150+. Iterationslog: 1.48 starb noch bei
   144 (Welle 140: -63, alle 5 Haie leakten); 1.42 -> Welle 140
   clean. Fruehere Iterationen (26 Slots, aeltere Werte) starben
   bei 100/110/120 — die 30-Slot-Erweiterung war der Brocken.

   **D15 (09.12): Cloud-Uploads bekommen eine Retry-Queue statt
   stiller Verluste.** Nach der KV-Quota-Inzident (1000 Writes/Tag
   morgens erreicht; 503 fuer alle weiteren Writes) war
   die Grundursache fuer „Handy-Spielstand fehlt in der Besten-
   liste": der Client war fire-and-forget, jeder 503/Netzwerk-
   Fehler verschwand unbemerkt. Entscheidung: (1) Score-Queue in
   localStorage — Eintraege ueberleben bis zur Server-Bestaeti-
   gung, Dedupe pro Name (nur hoeheres Level), Cap 10; (2)
   Reconcile per Gratis-Read (GET /api/scores?name=) bei Boot /
   Sichtbarkeit / pagehide / Wellenende — lokale Rekorde werden
   gegen die Cloud geprueft und nachgereicht; dadurch werden
   auch vor dem Fix verlorene Staende nachgetragen (kein manuelles
   Retrigger noetig); (3) pendingClear fuer fehlgeschlagene
   Cloud-Loeschungen (Game Over/Neustart), damit ein alter Stand
   danach nicht zurueckkehrt. Kosten: ~1 Gratis-Read pro Flush;
   POST nur bei tatsaechlich hoeherem lokalen Stand. Alternative
   (serverseitiges Queueing in KV) verworfen: haeette das knappe
   Write-Kontingent verdoppelt. Nebeneffekt dokumentiert: das
   Board zeigt das Allzeithoch pro Name — ein Run unter 199
   ändert nichts, auch wenn er hochlaeuft.

   **D16 (10.12): Mobile-Overlay-Fixes — drei Nutzer-Reports
   vom iPhone** (Screenshot 09.12 17:00, Welle 31; im Repo als
   screenshot_2026-12-09_mobile-welle31-tinten-axo.jpg
   abgelegt). (1) Der Titel ueber dem Spiel stand hinter dem
   Frosted-Band der iOS-Statusleiste ("weisser Blur") — die h1
   ist rein dekorativ und wird auf Smartphones (max-width:
   700px) entfernt; zusaetzlich body padding-top:calc(4px+env
   (safe-area-inset-top)), damit der Inhalt im Fullscreen-/
   Home-Bildschirm-Betrieb unter der Statusleiste startet.
   (2) Das Upgrade-Panel (Mobile-Bottom-Sheet) stand mit seinen
   beiden unteren Ecken am/unter dem Bildschirmrand — bottom
   6px -> calc(16px+env(safe-area-inset-bottom)); Hoehersetzen
   war der Wunsch des Nutzers ("leicht hoeher setzen ist
   wahrscheinlich am einfachsten"). (3) Der Neu-Start-Button
   (🔄, 2-Klick-Armierung aus D11) wechselte im Arm-Zustand zu
   ❓ — auf dem Handy las sich das als ZWEITES rotes Frage-
   zeichen direkt neben dem ❓ des Info-Buttons ("es stehen dann
   2 rote fragezeichen da"). Entscheidung: Glyph bleibt 🔄,
   stattdessen rote Puls-Klasse .armed (CSS armedPulse) +
   Hinweis-Float "Erneut antippen = Spiel neu starten"; reset()
   raeumt den Arm-Zustand auf JEDEM Restart-Pfad auf; der
   2.6-s-Timeout hebelt weiter automatich aus. Alle drei Fixes
   in der Browser-Emulation (390x844) verifiziert — Details:
   PROJECT_STATE "11. Runde".

   **D17 (10.12): Aufgaben 22-24 — Start-Felsen, Zieltor,
   Leak-Verhalten.** (22) Start-Felsen weiter ausserhalb des
   linken Bildschirmrands (ROCK-Konstante, x 26->0) — mehr
   Spielfeld. Der Hoehleneingang ist jetzt zweiteilig:
   drawCaveMouth() zeichnet das dunkle Loch im HINTERGRUND-Pass
   (vor den Gegnern), drawCaveStart() den Felsenkoerper im
   VORDERGRUND-Pass mit AUSGESCHNITTENEM Eingang (evenodd-Clip)
   — Fische sind beim Rauschwimmen IM Maul sichtbar (vorher
   kamen sie erst "unter dem Felsen" heraus). canPlace() bekommt
   eine elliptische Bausperre um den Felsen (rx100/ry94).
   (23) Das Ziel ist ein TOR: zwei Fahnenstangen an den
   Fahrbahnraendern (x-versetzt ±16px, damit sie als zwei
   getrennte Stangen lesen; Basen gy-42/gy+42, 85px hoch,
   goldene Kugelspitzen) und eine wellige Schachbrett-Fahne mit
   pinker Umrandung, die zwischen ihren Spitzen UBER der
   Fahrbahn schwebt — Fische schwimmen drunter durch; die
   Schachbrett-Bodenlinie (Schadenslinie, D14) bleibt.
   (24) Fische despawnen nicht mehr an der Ziellinie: der
   Schaden feuert einmalig an der Linie (e.leaked-Flag), danach
   schwimmt der Fisch in Richtung des letzten Segments weiter
   und laeuft aus dem Bildschirm (x>W+70), wo er still
   verschwindet. Nebeneffekt (akzeptiert): das Wellenende
   (keine Gegner mehr) verzögert sich ~1-2 s, bis der letzte
   geleakte Fisch rausgeschwommen ist. Verifiziert: canPlace-
   Proben, Leak-Sampling (Leben 100->99 einmalig, Fisch
   908->935(leaked)->962->990->1017->despawn), Pixel-Scan Ziel-
   tor (Stangen 79/79, Fahne 10/10), Vision-Reads (Fisch im
   Maul, Tor als zwei Stangen + schwebende Fahne), Live-Welle 1
   (5 Fische aus der Hoehle, 0 JS-Fehler). Details: PROJECT_STATE
   "12. Runde".
