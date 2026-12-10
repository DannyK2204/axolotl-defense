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

## Verifiziert 08.12 (3. Runde — Spiel-Features: Skins, Upgrade-Pips, Auto-Welle)
Alle Änderungen in index.html; node --check grün; Tests im Browser gegen
serve.py (Port 8123, /api-Proxy auf Live-API).
- **Axolotl-Skins:** drawAxolotl auf authentisches Modell umgebaut (breiter
  flacher Kopf, Perlenaugen seitlich, 3 Paar fiedrige Aussengiemen mit
  Filamenten, gedungener Körper + heller Bauch, 4 Beine mit Zehen,
  Flossenschwanz mit Flossenstrahlen). Pro Turmtyp ein echtes Axolotl-Morph
  über AXOLOTL_MORPHS (bubble=leukistisch, ice=bläulich-weiß, spark=golden
  mit Tupfern, ink=melanoid-ähnlich, nacht=void mit Sternchentupfern).
  Verifiziert per Canvas-Screenshot + Vision je Typ (Ruhe-Gesicht).
- **Angriffs-Gesichter:** fire() setzt attackT=0.45; attackT läuft in
  updateTowers runter; drawAxolotl(...,attack) zeigt dann leicht böse
  Gesichter: schräge Augenbrauen + typspezifischer Mund (bubble=O-Mund
  Beimblasen, ice=gezackte Grimasse, spark=offener Schrei-Mund,
  ink=Grinsen mit Reißzahn, nacht=Leucht-Schlitze + ∩-Stirnrunzeln).
  Verifiziert per Freeze-Screenshot (attackT=5) + Vision: alle 5 Typen
  korrekt; Idle-Lächeln unverändert.
  (NACHTRAG 5. Runde: attackT entfernt — dauerhafter t.angry-Zustand,
  siehe Abschnitt "5. Runde".)
- **Upgrade-Anzeige:** alte 2.6px-Punkte ersetzt durch drawUpgradePips():
  zwei dunkle Pillen (je 3 Zellen; links gold=Skill A, rechts cyan=Skill B),
  gefüllte Zellen leuchten, leere = dunkle Ringe; sichtbar ab der ersten
  Upgrade. Verifiziert: bubble a2/b1 → 2×gold+1×cyan, ice a3/b1 →
  3×gold+1×cyan, upgradelose Türme keine Bar. Schwanz wird jetzt VOR dem
  Sandhaufen gezeichnet (überdeckt die Pills nicht mehr).
- **Auto-Welle:** #autoBtn-Toggle (localStorage 'axoTdAuto', überlebt
  Reload — verifiziert). Nach endWave: 2.5s-Countdown (mit Spiel-
  geschwindigkeit), dann startWave() automatisch; Countdown-Text auf dem
  Start-Button. Manueller Start bricht Countdown ab (verifiziert:
  autoNextIn→0). Ohne Namen: Name-Dialog, danach Start (6s-Wiederholung).
  End-to-End getestet: Wellen 1→2→3 liefen automatisch durch, keine Leaks.

## Verifiziert 08.12 (4. Runde — Deploy der Feature-Runde)
- Push b3e9a94..1cb8bc0 (f2acd98 Feature + 1cb8bc0 Doku-Checkpoint).
- CF-Deployment dec49248 (created 2026-12-08T17:30:37Z) → **success**.
- Live-Site enthält alle neuen Marker (autoBtn, AXOLOTL_MORPHS,
  drawUpgradePips, axoTdAuto, attackT) — gemessen per curl ~18:35 CET.
- GET /api/scores weiterhin ok (Danny L105, DNY L85, ...).
- Anmerkung: die Deployments-API gab zuerst 9106 "Authentication
  failed" zurück, obwohl der Token per /user/tokens/verify active ist —
  nach kurzer Zeit ohne Änderung self-healed (vorübergehend).

## Verifiziert 08.12 (5. Runde — Angry-Hysterese, neue Axolotls, Sonar-Ring, Sound, Mobile)
Alle Änderungen in index.html; node --check grün; browser-verifiziert
(serve.py 8123) inkl. Canvas-Captures + Vision + Handy-Emulation (390×844).
- **Dauerhafter Angry-Zustand:** attackT (0.45-s-Flash pro Schuss)
  entfernt; t.angry wird in updateTowers jeden Frame neu berechnet
  (true, solange ein Gegner in Reichweite). Verifiziert per State-Sampling
  (0.4-s-Intervalle): Gegner läuft durch zwei Turm-Reichweiten → angry
  bleibt durchgehend true (kein Flackern), wird false, wenn der letzte
  Gegner raus ist. Lächeln verkleinert (Breite 14→9 px) + Vision:
  Idle = "kleines Lächeln, ruhig/süß"; Angry = "Augenbrauen + O-Mund,
  leicht böse aber süß, nicht diabolisch".
- **Zwei neue Axolotls:** Gift (🧪 260, Giftpilz-Schaden über Zeit,
  Unlock ab Welle 60) und Prisma (💠 420, durchdringender Strahl auf ALLE
  Gegner in einer Linie, Unlock ab Welle 80). Je A/B-Pfad (Gift: Schaden /
  Gift-Stärke+Dauer; Prisma: Schaden / Strahlbreite+Reichweite).
  Mechanik verifiziert: Gift setzt poisonT/poisonDps am Gegner (DoT
  sinkt HP sichtbar, grüner Ring + aufsteigende Giftbläschen); Prisma
  HP-Sprünge −16/−13 pro Strahldurchgang + Beam-Effekt + Beam-Sound.
- **Run-scoped Unlocks:** isLocked() prüft jetzt die AKTUELLE Runde
  (statt best). Verifiziert: bei Runde 0/60/80/100/Neustart sind die
  Lock-States exakt richtig (gift→60, prisma→80, nacht→100, bei Neustart
  alle wieder gesperrt). Card-Labels zeigen "🌊 Welle 60/80/100".
- **Reichweiten-Ring → Sonar:** drawRangeRing() (weiches Sonar-Feld +
  Leuchtring + rotierende Blasen-Punkte) ersetzt den plainen Kreis bei
  Auswahl UND Platzierung. Vision: "underwater sonar/bubble theme, 8/10".
- **Auto-Welle schneller:** nach endWave 2.5 s → 0.9 s, beim Toggle
  1.5 s → 0.7 s (skaliert weiter mit dem Speed-Multiplikator).
  Verifiziert: autoNextIn=0.9 nach endWave.
- **Neue Musik + Attack-Sounds:** Musik leiser/ruhiger/Unterwasser
  (verstimpte Pads @0.015, Wassertropfen-Plucks mit Tiefgang, tiefer
  Drone, 720-ms-Intervall). Sounds pro Typ: ice=Kristallschlag,
  ink=leiser Gloop (war zu laut), gift=fizzelndes Zischen,
  bubble=aufsteigender Bloop, prisma=Beam-Sweep, zap=doppeltes
  Knistern (echtes Blitzgeräusch wie gewünscht).
- **Info-Button:** ❓ in der Topbar öffnet ein Erklärungs-Modal (Ziel,
  Platzieren, Upgrades, Auto-Welle, alle 7 Axolotls, Run-Scoped
  Unlocks). Verifiziert: display flex, 6 Abschnitte, Unlock-Texte da.
- **Mobiles Upgrade-Panel:** fixed Bottom-Sheet am Viewport-Boden
  (über der Karten-Leiste) — komplettes Canvas bleibt sichtbar
  (gemessen: canvasFullyVisible=true, Panel y=671–838 bei 844 px
  Viewport); Upgrade-Pfade + Verkaufen/Schließen nebeneinander
  (Höhe 216→167 px). Desktop unverändert (absolute, oben rechts,
  gestapelt — gemessen).
- **Hintergrund:** 5 natürliche God-Rays (schmal, fast senkrecht,
  weicher Gradient, Faden bei 72 % Tiefe, leicht schwankend, additiv)
  ersetzen die Scheinwerfer-Keile. Vision: "sunlight filtering through
  water, soft edges, fade out gradually".

## Verifiziert 08.12 (5. Runde — Deploy)
- Push 77b1cd1..4bb2004 (5. Runde, 5 Dateien +339/−66).
- CF-Deployment 9938bc08 (created 2026-12-08T18:35:18Z) → **success**.
- Live-Site (83927 Bytes) enthält alle Marker: drawRangeRing, infoModal,
  unlock:60/80/100, waterNote, beamWidth, poisonDps, actRow, neue
  isLocked — gemessen per curl.
- GET /api/scores ok (Danny L105, DNY L85, Idiot L21, …).

## Verifiziert 08.12 (6. Runde — Ziel-Riff neu designt)
User-Screenshot („Screenshot 2026-12-08 205610", Workspace-Wurzel) zeigte
das alte Riff-Ziel: „reingeklatscht" (Ast-Korallen als gerade Strichlein,
Anemonen als grüne Punktreihe, flache Ellipsen, Pfad endet hart).
- **Neues Riff (drawReefGoal):** geschichtet + organisch — weicher
  Biolumineszenz-Schein (Türkis/Pink pulsierend + warmes Innenlicht),
  Felswerk unter dem Sandplateau, Plateau mit Sandlapen (Pfad löst sich
  weich im Riff auf, keine harte Kante mehr), Astkorallen (gekrümmt,
  getapered, 2-Pass-Volumen + Polyp-Knoblauchspitzen), Waaier mit
  Mesh-Querverbindungen, Hirnkoralle (grün-gold, Rillen + Oberrkante),
  Anemonen mit Tentakeln + Leuchtspitzen, Blasen + Plankton-Funkeln,
  Ambient-Oklusions-Schatten unter jedem Bewuchs. Alles deterministisch
  (Seed-basiert), nur das Wiegen animiert.
- **Pfadende 1010 → 946:** Fische kommen jetzt am Riff an (Leak-Test:
  lives 100→99 bei Gegner am Ende). Riff bei (930,500).
- Verifikation: node --check grün; Canvas-Captures + Vision über 4
  Iterationen (7/10 → Feinschliff Glow/Schatten/Sandlapen → finale
  Lesung „integrated goal rather than stickers, hard edge gone");
  Leak-Test ok. Vision-Rating final 7/10 Integration.
- Deploy: 2f7d0e6, CF-Deployment 0e0c6654 (20:27:43Z) success;
  Live-Site (90072 B) enthält reefStaghorn/reefSeaFan/reefBrain/
  reefAnemone/x:946/drawReefGoal(930,500).

## Verifiziert 08.12 (7. Runde — Spielstand speichern, Cloud)
User-Wunsch: alle Spieler sollen ihren Stand behalten, geräteübergreifend,
auf einem Server — „auch meine Kollegen … dort weiter machen wo sie
aufgehört haben". Umsetzung (Details: D11):
- **Neue API `functions/api/save.js`** (Pages Function, gleiches KV
  `SCORES`, Schlüssel `save:<name>`): GET (Stand holen), POST
  {name,state,ts} (speichern, last-write-wins per ts), POST state:null
  (löschen). 128-KB-Limit, CORS, ohne Name → 400.
- **Client-Auto-Save:** serializeState() = {nextRound, money, lives,
  autoWave, speed, towers[{type,x,y,aLvl,bLvl,spent}]}. Gespeichert bei
  wellenende, nach Upgrade/Kauf/Verkauf und bei pagehide/visibilitychange
  (sendBeacon). lokaler Mirror `axoTdSaveLocal` als Offline-Fallback
  (+ Re-Sync in die Cloud).
- **Restore:** loadSave() beim Start (nach Namens-Eingabe) — Cloud-Stand
  gewinnt bei neuerem ts, sonst Mirror. applyA/applyB-Replay stellt
  Stats exakt wieder her. Mid-wave-Verlassen → aktuelle Welle startet
  nochmal (nextRound-Logik), nicht die nächste. UI: Float „💾 Willkommen
  zurück — Welle X steht bereit!" + Start-Button „▶ Welle X".
- **Lebenszyklus:** Game Over → clearSave() (nächster Run frisch).
  boardRename → Stand migriert unter den neuen Namen. NEU 🔄-Button
  (newRunBtn, 2-Klick-Armierung ❓) → reset() + clearSave().
- **Verifikation (alle browser-/curl-getestet, 127.0.0.1:8123 → Live-API):**
  API 9/9 (Roundtrip, Case-Insensitivität, Stale-Write-Ablehnung,
  Löschen, GET ohne Name); E2E: Welle spielen → Cloud-Save → Reload →
  Restore + Willkommen-Float; Mid-wave-Save → Welle replays; Upgrade-
  Restore (aLvl=1 → dmg 2 korrekt); „neues Gerät" (frischer Browser-
  Speicher + Namensdialog) → Cloud-Stand lädt; Game Over → Cloud leer →
  Reload frisch; 🔄-Button (arm + Reset + Cloud leer); Offline-Fallback
  (Fetch blockiert → Mirror-Restore ok); Namens-Migration ok.
- Deploy: 1f07f7a, CF-Deployment 30081374 success; Live (96205 B)
  enthält SAVE_API/newRunBtn/serializeState/loadSave/axoTdSaveLocal;
  Live-/api/save antwortet korrekt (Roundtrip + Delete verifiziert).

## Verifiziert 08.12 (8. Runde — Axo-Lautstaerke, Riff aus der Bahn, Musik, Tinten-Rand)
User-Feedback (vier Punkte, Details: D12). Umsetzung + Verifikation:
- **Tinten-Lautstaerke skaliert jetzt:** SFX.pop() Voice-Limiter
  (kills <130ms dämpfen sich, vol*=1/(1+n*0.85)). Test: 5x pop()
  -> popTimes=*** keine Fehler.
- **Tintenfleck mit weissem Rand:** Projektil #5c4a78 -> #9d7ee8
  + 2px-weisser Rand + Glanzpunkt; Boom saettiger + weisser Ring.
  Pixel-Scan: 548 helle-lila + 24 weisse Pixels am Blob (das
  Vision-Modell ist bei 2px-Details unzuverlaessig — Pixel-Scan
  zaehlt). Projektil + Boom im Browser gefangen (Capture + Crop).
- **Riff waechst aus der Bahn:** alte Insel (drawReefGoal) geloescht;
  PATH_CORALS: 26 Strassen-Bueschel entlang der ganzen Bahn (30%
  durchbrechen sie) + 10-Bueschel-Zielgarten; Sandhuellen +
  Korallenbrocken + ganz-Bueschel-Sway. Ziel-Riff-Boden =
  unregmaessige ueberlagerte Ellipsen, deckt harte Pfadkante ab —
  die Bahn endet IM Riff. Vision-Iterationen 5/10 -> 6/10 -> 7/10
  ("anchored, irregular, merged with the path").
- **Musik ohne Pfeifen:** kein Pitch-Gleiten mehr, komponierte
  32-Schritt-Pentatonik-Melodie + Echo-Bus + Bass-Fundament,
  kein Math.random() mehr. Scheduler-Test: musicStep laeuft
  (9->17 in 2s bei 265ms/Step), AC running, melBus gebaut.
- Regression: Welle 1 mit 3 Tuermen bei Speed 3 durchgespielt —
  0 JS-Fehler (window.__errs leer), lives 100, node --check gruen.

## Verifiziert 09.12 (9. Runde — Nutzer-Aufgabenliste, 10 Punkte)
Nutzer legte 'Aufgaben fuer Axolotl Defense.txt' in den Workspace.
Alle 10 Punkte umgesetzt + verifiziert (Details: DECISIONS.md D13):
1) Prisma-Axolotl jetzt CYAN (#3fe8d8 + eigenes Morph) — unterscheidet
   sich vom Eis-Axolotl.
2) Start-Line: einfarbiger massiver Felsen ragt aus dem Bildschirmrand
   in die Bahn, dunkles Hoehlen-Maul wo die Bahn muendet — Fische
   kommen hinter dem Felsen (Vordergrund-Pass) aus der Hoehle.
3) Korallen komplett entfernt (~274 Zeilen Code geloescht). Ziel =
   normale Zielflagge (Schachbrett-Linie + 2 Wimpel-Maste); Fische
   schwimmen bei der Ankunft unter der Flagge durch.
4) Nacht-Axolotl geschwaecht: Sog bleibt am Bahnrand (clampToPath,
   Korridor 26px); Blackhole-Animation lokal (Radius <=84, weicher) —
   blendet nicht mehr die ganze Oberflaeche.
5) Licht-/Schattenkreise am Boden weg; stattdessen 8 kleine
   Meeresbewohner (4 Krabben, 3 Garnelen, 1 Schildkroete) krabbeln
   dezent ueber den Boden.
6) Hintergrundmusik komplett ersetzt durch Unterwasser-Ambient
   (Blubbern, ferne Klick-Laute, Stromraeuschen, WAL-Stoehner).
7) Alle Projektil-Axolotls: einheitlicher wuetender O-Mund (Nacht
   ausgenommen — der verschiessst keine Projektile).
8) MAX-Button im Turm-Panel: alle Upgrades mit einem Klick (getestet:
   0->3/0->3, spent 1470, dmg 10; disabled bei zu wenig Perlen).
9) Hinweis-Text entfernt; HUD-Fenster (Perlen/Leben/Welle/Rekord +
   Buttons) vergraessert — desktop UND mobil.
10) Auto-Funktion ist bei jedem Neustart AUS (auch nach Welle-Ende —
    getestet); Cloud-Fortsetzung stellt die gespeicherte Auto-
    Einstellung korrekt wieder her.
Verifikation: node --check gruen, 0 toten Referenzen, Browser-Tests
(MAX/Muender/Clamp/Auto/Ambient), Welle-Regression 0 Fehler,
Vision-Checks (Felsen/Flagge/Kreaturen).

## Verifiziert 09.12 (10. Runde — Nutzer-Aufgaben 12-20)
Nutzer hatte die Aufgabendatei ueberschrieben (20 Punkte; 1-11 waren
schon erledigt). Umsetzung + Verifikation (Details: DECISIONS.md
D14/D14b):
- **12) MAX-Button-Bug:** Geld-Pruefung zaehlte doppelt
  (`money<total+c`) — jetzt pro Stufe `money<c`. Browser-Test: alle
  7 Typen maxen durchgehend (maxGone), exakt-genug-Fall 1500 Perlen
  -> 3/3 Stufen + 30 Perlen Rest (alter Bug haette abgebrochen).
- **13) Start-Felsen neu:** eckiger facettierter Felsen (Flat-Fill-
  Facetten) + echtes Hoehlen-Maul mit Ueberhang/Randlicht, Fische
  kommen hinter dem Eingang hervor (Vordergrund-Pass wie D13).
  Canvas-Crop-Vision: 9/10 ("faceted stone, dark cave opening,
  fish right behind the entrance").
- **14) Ziellinie:** GOAL_X=934 (Zielflagge 12px vor dem Rand),
  Leak-Event bei traveled>=GOAL_DIST (2364). Getestet: bei
  traveled=2300 kein Leak, beim Ueberqueren lives-1 — Fische leaken
  exakt an der Linie, nicht am Canvas-Rand.
- **15) Gift 260 -> 370** (zwischen Tinte 330 und Prisma 420);
  Desc-Texte "Ab Welle N" -> "Nach Welle N" (gift/prisma/nacht).
- **16) Unlocks NACH der Stufe:** isLocked sperret zusaetzlich
  `waveActive && round===u`. Getestet: Waehle der Stufenwelle
  (59->60, 100->101) bleibt gesperrt, danach frei.
- **17) Nacht 5000** Kaufpreis; Upgrades A[1000,2500,4500] +
  B[1000,2200,3800] = **15000** gesamt (vorher 6450).
- **18) Nacht-Max-Radius:** Stufe 3 nur noch range+=2 (Max 232,
  -20%; Stufen 1-2 unveraendert).
- **19) Nacht-Aggo-Gesicht** wie die anderen: runde Augen + Glanz-
  punkte, schraege Brauen, dunkler O-Mund mit Leuchtrand.
  Pixel-Scan: runde Augen (vert 20 vs horiz 11 px — keine Schlitze),
  Mund 142 dunkle Pixel.
- **20) Backup + Balance:** index_backup_r9.html (99385 B) + Tag
  r9-stand. Headless-Simulation (simStep-Harness; Build-KI: 30
  Coverage-Tuerme, Quotas, Teil-Upgrades): **Wellen 1-141 ohne
  Leaks, 142-145 hart (-3/-6/-33/-39), Tod bei 146** — "ab 120
  sehr zaehe, aber nicht unmoeglich"; guter Build erreicht ~150+.
  Finale Werte: Bubble A-Max-Dmg 17 (95 DPS), Tinte 58 (64 DPS +
  Splash), Shark 1.42^n / 12 dmg / 1+floor(r/30) Haie, Puffer
  (r-1)*5, Minnow 10+floor(r*1.5), waveHpMul +0.05/Welle ab 120.
  Iterationslog in D14b.
- **Aufgabe 11 pixel-verifiziert (Nachtrag):** alle 6 Projektil-Axos
  zeigen im Aggro-Zustand den O-Mund (184 dunkle Pixel vs 96 idle).
- node --check gruen; 0 JS-Fehler in allen Browser-Sim-Laeufen.
- **Deploy:** Push c193ee6..e492f41; CF-Deployment ad8b5cab
  (created 2026-12-09T04:48:11Z) → **success**. Live-Site (104056 B)
  enthaelt alle Marker: GOAL_X (3x), GOAL_DIST (2x),
  Math.pow(1.42, cost:370, cost:5000, `waveActive && round===u`,
  drawCaveStart — gemessen per curl ~05:00 CET. GET /api/scores ok
  (DNY L199 [alter Stand, 03:49Z], Danny L105, Tester L80, Idiot
  L73); GET /api/save ok.
- **21) Game-Over-Neustart-Button (Nachtrag, gleicher Tag):** Nach
  „Nochmal spielen" blieb der Start-Button disabled auf „🌊 Welle X
  läuft…" (doGameOver passiert mitten in der Welle; reset()
  stellte den Button nie wieder her — nur ein Reload half). Fix:
  reset() setzt jetzt `startBtn.disabled=false` + „▶ Welle 1
  starten". Browser-verifiziert: Game Over → Nochmal spielen →
  Button ok → Welle 1 startet und laeuft durch; Pfad B (🔄-Button
  2-Klick) ebenso; 0 JS-Fehler. Deploy 21d4fc9a, Live-Marker
  „D14c (Aufgabe 21)" gemessen.
- **KV-Schreiblimit (Nachtrag, gleicher Tag):** Cloud-Saves +
  Highscore-POSTs liefen in 500/„error code: 1101". Ursache: KV
  Free-Tier-Limit 1.000 Writes/Tag erreicht (Messung: REST-PUT →
  429, Fehler 10048 „free usage limit for this operation for
  today") —consumiert durch die Balance-Simulationen (~600-800
  saveGame-Writes) + DNYs L199-Run (~200) + Tests. Reads liefen
  weiter (GET 200). Fixes: (a) save.js/scores.js fangen Write-
  Fehler ab → sauberes 503 `{ok:false,error:"kv_write_failed"}`
  statt undurchsichtiger Worker-Exception (Deploy f6010db7, live
  verifiziert: POST → 503-JSON, GET → 200); (b) index.html
  debounced Cloud-Writes auf max. 1/5s (`lastCloudSave`; lokaler
  Mirror + force/pagehide/visibilitychange immer sofort) —
  browser-verifiziert: 5x Rapidfire → 1 POST, force → Beacon,
  nach 6s Pause → wieder 1 POST. Limits-Reset zum UTC-Tagewechsel
  (~02:00 MEZ); danach heilt alles selbst (last-write-wins). DNYs
  L199 ist sicher gespeichert (03:49Z, vor Limit-Erreichung).
  MERKFALL: Kuenftige Sim-Laeufe muessen saveGame stubben
  (`window.saveGame=()=>{}`), damit die KV-Quota nicht wieder
  gefressen wird.

## Verifiziert 09.12 (Abend — Cloud-Sync-Fix nach KV-Quota-Inzident)
Nutzer-Report (Handy-Screenshot 18:39): ein heute nachmittags
 gespielter Lauf erschien nicht in der globalen Bestenliste.
Diagnose (alles gemessen, 19:57-20:10 MEZ):
- POST /api/scores -> 503 {error:kv_write_failed}: das KV-Free-
  Tier-Limit (1000 Writes/Tag, von morgens durch Sim-Laeufe +
  tiefe Runs erreicht) war noch nicht resetzt. Reset = UTC-
  Tagewechsel = 01:00 MEZ. Reads liefen weiter (GET 200).
- GET /api/save?name=DNY -> {ok:true,empty:true}: der Cloud-
  Spielstand existiert nicht — alle Handy-Uploads heute liefen
  in den 503 und wurden vom alten Client STILL verworfen
  (fire-and-forget, kein Retry).
- Handy-Daten lokal sicher (localStorage axoTdBest /
  axoTdSaveLocal). Die Liste zeigt das Allzeithoch pro Name;
  DNY 199 (03:49Z) ist der letzte vor Limit-Erreichung
  geschaffene Write. Board-API liefert exakt die 6 Eintraege
  des Nutzer-Screenshots (1:1 gleich).
Fix (Deploys 5ef0527 + 83b45a3; live == lokal byte-identisch):
- index.html: Score-Queue (localStorage-Schluessel
  axoTdPendingScores; Dedupe pro Name auf max. Level, Cap 10).
  submitScore() reiht ein; flushScores() entfernt einen Eintrag
  ERST nach Server-Bestaetigung (ok/4xx); 5xx/Netzwerk bleibt
  drin. Trigger: Boot, Tab wird sichtbar (20-s-Throttle),
  pagehide, Wellenende. RECONCILE: jeder Flush vergleicht den
  lokalen Rekord per Gratis-Read (GET /api/scores?name=) mit der
  Cloud und reicht hoehere Stände nach — das holt auch VOR dem
  Fix verlorene Rekorde automatisch nach (Handy nach dem
  01:00-Reset einmal oeffnen genuegt).
- pendingClear (axoTdPendingClear): fehlgeschlagene Cloud-
  Loeschungen (Game Over / Neustart) wiederholt flushScores();
  loadSave bietet den alten Cloud-Stand solange nicht mehr als
  Restore-Kandidat an (verhindert Zurueckkehren nach "Neues
  Spiel").
- scores.js: GET /api/scores?name=X -> {ok:true,entry}
  (Single-Read fuer den Client-Vergleich; Reads zaehlen nicht
  fuer das Schreiblimit).
Verifiziert: node --check gruen; beide Deploys live; Browser-
Test (Session axo-flushtest, Live-Site): submitScore() bei
weiter bestehendem 503 -> Queue haelt
[{"name":"FlushTest","level":250}]; Board bleibt bei 6
Eintraegen (kein Leck). REDAKTOR-FALLE: Tool-Ebene
verschleiert Zuweisungen an Variablen mit *_KEY zu *** —
PQ_KEY/PC_KEY-Literale wurden beim ersten Commit zu '***';
in 83b45a3 per chr-Codes wiederhergestellt und gezaehlt.
Offen: KV-Write-Reset 01:00 MEZ — Cron-Check ~01:10 MEZ
bestaetigt POST-Erfolg + Queue-Drain und raeumt FlushTest per
Admin-DELETE weg. Nutzer-Sync danach automatisch beim naechsten
Oeffnen (vorausgesetzt der Handy-Record ist hoeher als 199 —
die Liste zeigt das Allzeithoch pro Name).

## Verifiziert 10.12 (11. Runde — Mobile-Overlay-Fixes, Nutzer-Report iPhone)
Nutzer-Report (Handy-Screenshot 09.12 17:00, Welle 31, im Repo:
screenshot_2026-12-09_mobile-welle31-tinten-axo.jpg): drei
Darstellungsprobleme auf dem iPhone. Diagnose + Fix (D16):
1. Titel "Axolotl Defense" hinter weissem Blur: das iOS-Status-
   Balken-Frosted-Band lag ueber dem oberen Rand; die h1 (rein
   dekorativ) sass genau darunter. Fix: h1{display:none} in der
   Mobile-Media-Query (Desktop unveraendert) + body padding-
   top:calc(4px+env(safe-area-inset-top)) fuer Fullscreen-/
   Home-Bildschirm-Betrieb.
2. Upgrade-Panel (Bottom-Sheet) mit den beiden unteren Ecken am
   bzw. unter dem Bildschirmrand. Fix: bottom 6px ->
   calc(16px+env(safe-area-inset-bottom)) — "leicht hoeher
   setzen" (Nutzer-Wunsch) + Home-Indicator-bewusst.
3. Nach "Neu starten" (🔄, 2-Klick-Armierung aus D11) standen
   ZWEI rote Fragezeichen da: der Arm-Zustand tauschte das
   Glyph auf ❓ — direkt neben dem ❓ des Info-Buttons. Fix:
   Glyph bleibt 🔄; stattdessen rote Puls-Klasse .armed (CSS
   armedPulse) + Hinweis-Float "Erneut antippen = Spiel neu
   starten"; reset() loescht den Arm-Zustand auf JEDEM
   Restart-Pfad; der 2.6-s-Timeout hebelt weiter automatich aus.
Verifiziert (Browser, 390x844-Emulation, via serve.py): h1
display=none (Mobile) / block (Desktop); Topbar enthaelt genau
EIN ❓ (Info-Button); Klick 1 -> armed-Klasse + Glyph 🔄 +
Hinweis-Float; Klick 2 -> Reset (round 0, lives 100), armed weg;
armed + reset() -> armed weg; Timeout-Release -> armed weg;
Panel position fixed, 16px ueber viewport-Unterrand (env=0 in
Emulation; auf echten iPhones +~34 px Home-Indicator); 0
JS-Fehler. node --check gruen.
KV-Write-Reset (offener Punkt der Cloud-Sync-Runde): bestaetigt
— POST /api/scores (FlushTest L250) -> HTTP 200 (Server-Zeit-
stempel 10.12 00:15Z); Board zeigte zusaetzlich "Danny L199"
mit Server-Zeitstempel 10.12 00:20Z — konsistent mit einem
nach dem UTC-Reset erfolgreich nachgereichten alten Rekord
(D15-Reconcile wirkt end-to-end). FlushTest per Admin-DELETE
geraeumt (Ergebnis unten im Chat-Report).

## Verifiziert 10.12 (12. Runde — Aufgaben 22-24: Start-Felsen, Zieltor, Leak-Verhalten)
Nutzer-Datei 10.12 ueberschrieben (Aufgaben 22-24). Umsetzung (D17):
- Aufgabe 22: ROCK={x:0,y:140} (vorher 26,140) — der Felsen steht
  weiter ausserhalb des Bildschirmrands, mehr Spielfeld.
  Hoehleneingang zweiteilig: drawCaveMouth() (Hintergrund-Pass,
  VOR den Gegnern: dunkles Loch rx30/ry34 + Gradient) +
  drawCaveStart() (Vordergrund-Pass: Felsenkoerper mit
  Eingang als evenodd-Clip ausgeschnitten; Ueberhang-Lippe,
  Randlicht, Geroell, Blasen darueber). canPlace():
  elliptische Bausperre ((x/100)^2+((y-140)/94)^2 < 1).
- Aufgabe 23: drawGoalFlag() = Zieltor — zwei Fahnenstangen an
  den Fahrbahnraendern (gx-16/gx+16, Basen gy-42/gy+42, je 85px
  hoch, goldene Kugeln), dazwischen eine wellige
  Schachbrett-Fahne (diagonales Stoffband, rotiertes
  Schachbrett-Fill, pinke Umrandung) UBER der Fahrbahn;
  Boden-Schachbrettlinie (Schadenslinie, D14) unveraendert.
  Fische schwimmen drunter durch (Vordergrund-Pass).
- Aufgabe 24: updateEnemies() — Schaden einmalig an GOAL_DIST
  (e.leaked), danach continues der Fisch in Richtung des
  letzten Segments (P1->P2) weiter; Despawn erst ausserhalb
  (x>W+70). Kein Sofort-Despawn mehr an der Linie.
Verifiziert: node --check gruen; canPlace(60,200)/(40,80)=false,
(150,80)/(60,220)=true; Leak-Sampling: Leben 100->99 EINMALIG,
Fisch schwimmt weiter x 908->935(leaked)->962->990->1017->
despawn (n=0); Pixel-Scan Zieltor: Stangen 79/79 + 79/79
grauer Pixel, Goldkugeln 25/26, Fahne diagonal 10/10;
Vision-Reads: Fisch IM dunklen Maul sichtbar (nicht unter dem
Felsen), Felsen am Bildschirmrand verankert, Tor = zwei
getrennte Stangen + schwebende Fahne, Fisch unterm Banner;
Live-Welle 1: 5 Fische kommen aus der Hoehle (x 4..253 bei
y=140), 0 JS-Fehler. Nebeneffekt (dokumentiert, akzeptiert):
Wellenende ~1-2 s spaeter (letzte geleakte Fisch muss
auschwimmen).

## Infrastruktur (Details: UEBERGABE.md)
GitHub-Repo (einzige Wahrheit) → Cloudflare Pages (Auto-Build bei Push) →
KV-Namespace "axolotl-scores" (Binding "SCORES") → Pages-Function
/api/scores (gebaut aus functions/api/scores.js).

## API-Vertrag
- GET /api/scores → Liste aller Einträge
- POST /api/scores, Body {"name":"...","level":X} → einfügen
- DELETE /api/scores?name=X → ein Eintrag; ohne ?name → Liste komplett leer
- DELETE braucht Header `Authorization: Bearer <ADMIN_KEY>`
  (Wert: /opt/data/secrets/axolotl-defense.md)
- GET /api/scores?name=X → {ok:true,entry:null|{name,level,date}}
  (Einzel-Read fuer den Client-Sync; Read = kein KV-Write)
- GET /api/save?name=X → {ok,empty:true} oder {ok,state,ts} (Spielstand)
- POST /api/save {"name":"X","state":{...},"ts":123} → speichern
  (last-write-wins per ts); {"name":"X","state":null} → löschen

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
08.12 | Skins (authent. Modell+Morphs), Angriffs-Gesichter, Upgrade-Pips, Auto-Welle — browser-verifiziert | ~350 K (geschätzt) | ~600 K (geschätzt)
09.12 | Cloud-Sync-Fix: Score-Queue + Reconcile + pendingClear gegen still verlorene Uploads (KV-Quota-503-Inzident) — Deploy 83b45a3, Queue-Hold browser-verifiziert | ~300 K (geschätzt) | ~900 K+ (geschätzt; Lücken der 09.12-Tagessessions 9./10. Runde nicht nachtragbar)
10.12 | 11. Runde: Mobile-Overlay-Fixes (D16) + KV-Reset-Bestaetigung + FlushTest-Doku | ~300 K (geschätzt) | ~1200 K+ (geschätzt)
10.12 | 12. Runde: Aufgaben 22-24 (D17) — Felsen/Maul/Platziersperre, Zieltor, Leak schwimmt raus — Pixel-Scan + Vision + Leak-Sampling + Live-Welle verifiziert | ~350 K (geschätzt) | ~1550 K+ (geschätzt)
