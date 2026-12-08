// Härtetest 118: MORGENRUNDE-KACHELN AUF DER ÜBERSICHT
// (Roll-out 92, Roberto 02.12.: "Der Betriebsleiter klickt sich immer durchs Cockpit, bis er
//  die Störberichte der letzten Schichten offen hat - das muss vereinfacht, minimalistisch,
//  mit Kacheln auf der Übersicht geregelt sein"; nach drei Vorlage-Runden: "Die Kacheln dürfen
//  nicht so viel Input enthalten / sichtbar klickbar / minimalistisch", "Kacheln etwas schmaler")
//
// Uhr: Mittwoch, 02.12.2026, 06:55. Die Frühschicht läuft, die letzten drei ABGESCHLOSSENEN
// Schichten sind Früh, Spät und Nacht vom Dienstag, 01.12.
//
//  (M1)  Ein Rechner ohne die neue Darstellung zeigt den Baustein NICHT (neu heißt aus) -
//        auch nicht ein Rechner mit einer eigenen Anordnung von vor dem Update.
//  (M2)  ⚙ → Personalisieren kennt die Layout-Vorlage "Morgenrunde – Kacheln".
//  (M3)  Gewählt: die Übersicht zeigt NUR diesen Baustein.
//  (M4)  Sechs kleine Kacheln in fester Folge, jede mit EINER Überschrift und EINEM Wert:
//        OEE gestern –, PitStop heute VSM1, Nächster PitStop TS480 · Fr (der erledigte am
//        Donnerstag zählt nicht), Unfälle 2026 1, Meiste Störungen VSM2 (30 Tage - die drei
//        alten TS480-Berichte vom Oktober zählen nicht), Werkstatt heute 2 · 1 · 0.
//  (M5)  Zwei große Kacheln, jede nur Überschrift + Zahl + Pfeil: Störungen offen 2,
//        Störungen · letzte 3 Schichten 4 (der Bericht der LAUFENDEN Frühschicht fehlt,
//        der Nacht-Bericht von 02:45 zählt zur Nacht vom 01.12.).
//  (M6)  Sichtbar klickbar: Was ein Ziel hat, ist ein Knopf mit Pfeil und Schatten und hebt
//        sich unter der Maus (Rand blau). Die OEE-Kachel ohne eingerichtete Tabelle hat kein
//        Ziel - kein Knopf, kein Pfeil.
//  (M7)  Schmaler: der Block ist bei 1600 px Fensterbreite höchstens 1040 px breit.
//  (M8)  Klick "letzte 3 Schichten" öffnet das bekannte Blatt "Schichtbericht Störungen" in
//        einem eigenen Fenster (Roberto 08.12., Bild des Blatts: "er muss unsere bekannte
//        Übersicht sehen"); die Übersicht dahinter bleibt bei den Kacheln.
//  (M9)  Ausweichweg ohne Recht auf den Schichtbericht (Bearbeiter, SCHICHTBERICHT aus): kein
//        Fenster, sondern die Liste im Baustein - je Schicht eine Gruppe in zeitlicher Folge,
//        je Bericht EINE Zeile, offene zuerst, Summe 170 min; Ursache und "Getan" erst nach
//        dem Klick auf die Zeile; "Zurück zur Übersicht" führt zu den Kacheln.
//  (M10) "Störungen offen" bleibt die Liste im Baustein: zwei Zeilen mit "seit gestern" /
//        "seit 4 Tagen", "Noch zu tun" nach dem Klick.
//  (M11) Kleine Kacheln springen: Werkstatt heute → Schichtplan, Meiste Störungen →
//        Störberichte mit "VSM2" im Suchfeld, Unfälle → ⚙ Sicherheit.
//  (M12) Für EINE Person: der Verwalter legt für "Leiter" die Morgenrunde an (Benutzer …);
//        Leiter sieht sie an einem anderen Rechner, Berta (dieselbe Gruppe) nicht.
//  (M13) Ohne Recht auf Störungen (Leser, STOERUNGEN aus): keine großen Kacheln, keine
//        "Meiste Störungen" - die übrigen kleinen bleiben; Unfälle ist für Leser kein Knopf.
//  (E)   Keine Skriptfehler.
//
// NICHT gemessen: die OEE-Kachel MIT Tabelle (braucht die Excel-Datei im Datenordner).
//
// Rot-Nachweis: APP_PFAD=<Bau vom 02.12. vor Roll-out 92> -> M2 rot (keine Vorlage), Abbruch.
// Rot-Nachweis für den Schichtbericht-Klick (08.12.): APP_PFAD=<Bau vom 02.12., 1.280.276 Bytes>
// -> drei M8-Prüfungen rot (kein Fenster, die Liste geht auf), dann Abbruch.
const UMG = require("../umgebung"); // Repo-Ort, App-Datei, Browser (Roll-out 73)
const { chromium } = require("playwright-core");
const APP = UMG.APP;
let pass = 0, fail = 0;
const ok = (n, c, zusatz) => { console.log((c ? "PASS" : "FAIL") + " | " + n + (zusatz ? "   (" + zusatz + ")" : "")); c ? pass++ : fail++; };
// Zeiten als ORTSZEIT bauen (Node und Chromium teilen die Zeitzone).
const iso = (ort) => new Date(ort).toISOString();
const UHR = "2026-12-02T06:55:00";
const BENUTZER = [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }, { name: "Leiter", rolle: "bearbeiter", kennwortHash: "" }, { name: "Berta", rolle: "bearbeiter", kennwortHash: "" }, { name: "Lea", rolle: "leser", kennwortHash: "" }];
const config = {
  tpmAnlagen: [{ id: "a1", name: "VSM1", role: "takt" }, { id: "a2", name: "TS480", role: "takt" }], riItems: [],
  team: [{ name: "T Bauer", rolle: "mech" }, { name: "L Becker", rolle: "elek" }, { name: "J Otto", rolle: "mech" }],
  benutzer: BENUTZER,
  regeln: { sicherheit: { unfaelle: [{ datum: "2025-03-01", text: "alt" }, { datum: "2026-05-03", text: "Schnitt" }] } },
  rechte: { leser: { STOERUNGEN: "aus" }, bearbeiter: { SCHICHTBERICHT: "aus" } },
};
const entries = [
  { id: "t1", date: "2026-12-02", category: "TPM", name: "VSM1", status: "open" },
  { id: "t2", date: "2026-12-03", category: "TPM", name: "KUKA I", status: "done" }, // erledigt: nicht "der nächste"
  { id: "t3", date: "2026-12-04", category: "TPM", name: "TS480", status: "open" },
  { id: "t4", date: "2026-12-11", category: "TPM", name: "VSM2", status: "open" },
  // J Otto hat heute Spät - die anderen zwei zählen ohne Eintrag zur Tagschicht (Früh).
  { id: "sch1", category: "SCHICHT", scope: "tag", name: "J Otto", date: "2026-12-02", wert: "Spät" },
];
const st = (id, nr, date, schicht, anlage, stoerung, min, offen, um, mehr) => ({ id, nr: "2026-" + nr, date, schicht, anlage, stoerung, ausfallzeit: min, offen, melder: "TB", gemeldetAt: iso(um), updatedAt: iso(um), ...(mehr || {}) });
const stoerungen = [
  st("a1", "0412", "2026-12-01", "Früh", "VSM2", "Greifer verliert Töpfe an der Übergabe", 25, false, "2026-12-01T07:40:00", { ursache: "Saugnapf verschlissen", getan: "Saugnäpfe getauscht" }),
  st("a2", "0414", "2026-12-01", "Früh", "LTA2", "Kette springt am Umlenker", 15, true, "2026-12-01T11:05:00", { getan: "Kette nachgespannt", nochZuTun: "Kettenrad prüfen" }),
  st("a3", "0416", "2026-12-01", "Spät", "TS480", "Presse steht, Hydraulikdruck fällt ab", 95, false, "2026-12-01T18:10:00", { ursache: "Schlauch an Zylinder 2 undicht", getan: "Schlauch erneuert", melder: "JO" }),
  // Nach Mitternacht erfasst, trägt das Kalenderdatum: gehört zur Nacht vom 01.12. (harte-111)
  st("a4", "0418", "2026-12-02", "Nacht", "B2 Beschichtungsanlage", "Lackpumpe fördert nicht", 35, false, "2026-12-02T02:45:00", { ursache: "Filter zugesetzt" }),
  st("a5", "0398", "2026-11-28", "Früh", "VSM2", "Sensor Station 5 meldet sporadisch", 0, true, "2026-11-28T09:00:00", { nochZuTun: "Teil ist bestellt" }),
  // LAUFENDE Frühschicht: gehört nicht in "letzte 3 Schichten"
  st("a6", "0419", "2026-12-02", "Früh", "TS480", "Lichtschranke Einlauf", 5, false, "2026-12-02T06:30:00"),
  st("a7", "0380", "2026-11-20", "Spät", "VSM2", "Band läuft schief", 10, false, "2026-11-20T15:00:00"),
  // Älter als 30 Tage: zählen für "Meiste Störungen" nicht - sonst läge TS480 vorn
  st("b1", "0301", "2026-10-05", "Früh", "TS480", "alt 1", 5, false, "2026-10-05T08:00:00"),
  st("b2", "0302", "2026-10-06", "Früh", "TS480", "alt 2", 5, false, "2026-10-06T08:00:00"),
  st("b3", "0303", "2026-10-07", "Früh", "TS480", "alt 3", 5, false, "2026-10-07T08:00:00"),
];
// Eine eigene Anordnung von VOR dem Update: kennt weder den Block noch den Baustein.
const ALTE_ANORDNUNG = JSON.stringify({ bloecke: { neuigkeiten: true, zahlen: true, stoerungen: true, tagesliste: true, pinnwand: true }, reihenfolge: ["kennzahlen", "stoerungen", "hauptzeile", "heuteDa"],
  bausteine: [{ id: "kennzahlen", breite: 12 }, { id: "stoerungen", breite: 12 }, { id: "tagesliste", breite: 6 }, { id: "pinnwand", breite: 6 }], vorlage: "eigene" });

(async () => {
  const browser = await chromium.launch({ executablePath: UMG.CHROMIUM, headless: true, args: ["--no-sandbox"] });
  const fehler = [];
  const rechner = async (name, einstellungen, eigeneAnordnung) => {
    const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => { fehler.push(name + ": " + e.message); console.log("PAGEERROR (" + name + "):", e.message); });
    await p.clock.setFixedTime(new Date(UHR));
    await p.addInitScript(([wer, cfg, e, s, eigen]) => {
      delete window.showOpenFilePicker; delete window.showSaveFilePicker;
      localStorage.setItem("bta-standort", "scheurich");
      if (!localStorage.getItem("werkstatt-kalender-config")) localStorage.setItem("werkstatt-kalender-config", cfg);
      localStorage.setItem("werkstatt-kalender-entries", e);
      localStorage.setItem("werkstatt-stoerungen-entries", s);
      if (eigen && !localStorage.getItem("wk-uebersicht-layout")) localStorage.setItem("wk-uebersicht-layout", eigen);
      localStorage.setItem("werkstatt-kalender-benutzer", wer);
      localStorage.setItem("werkstatt-kalender-name", wer);
      const oeffne = window.open.bind(window);
      window.open = (...a) => { const w = oeffne(...a); if (w) { try { w.print = () => {}; } catch (e) { /* egal */ } } return w; };
    }, [name, einstellungen || JSON.stringify(config), JSON.stringify(entries), JSON.stringify(stoerungen), eigeneAnordnung || ""]);
    await p.goto(APP);
    await p.waitForTimeout(1100);
    return { ctx, p };
  };
  const personalisierenAuf = async (p) => { await p.locator('button[aria-label="Verwalten"]').click(); await p.waitForTimeout(400); await p.getByRole("button", { name: "Personalisieren", exact: true }).click(); await p.waitForTimeout(300); };
  const zahnradZu = async (p) => { await p.locator('button[aria-label="Schließen"]').last().click({ timeout: 3000 }).catch(() => p.keyboard.press("Escape")); await p.waitForTimeout(400); };
  const zurUebersicht = async (p) => { await p.locator('button[data-hauptbereich="COCKPIT"]').click().catch(() => {}); await p.waitForTimeout(300); await p.getByRole("button", { name: /^Übersicht\s*\d*$/i }).first().click(); await p.waitForTimeout(500); };
  const mr = (p) => p.locator("[data-morgenrunde]");
  const kleine = (p) => p.locator("[data-m-klein]").evaluateAll((els) => els.map((el) => ({
    id: el.getAttribute("data-m-klein"), knopf: el.tagName === "BUTTON", pfeil: !!el.querySelector(".wk-mr-pfeil"),
    oben: el.children[0].innerText.trim(), wert: el.querySelector("[data-m-wert]").innerText.trim(),
    // Inhalt = alles außer dem Pfeil: genau zwei Teile, Überschrift und Wert
    teile: [...el.children].filter((c) => !c.classList.contains("wk-mr-pfeil")).length,
  })));
  const zeilenText = (p) => p.locator("[data-m-zeile]").evaluateAll((els) => els.map((el) => el.innerText.replace(/\s+/g, " ").trim()));

  /* (M1) */
  const alt = await rechner("Chef", null, ALTE_ANORDNUNG);
  const altBausteine = await alt.p.locator("[data-baustein]").evaluateAll((els) => els.map((e) => e.getAttribute("data-baustein")));
  await alt.ctx.close();
  const chef = await rechner("Chef", null);
  const p = chef.p;
  ok("(M1) Neu heißt aus: weder der frische Rechner noch einer mit eigener Anordnung von vor dem Update zeigt den Baustein", (await mr(p).count()) === 0 && altBausteine.length > 0 && !altBausteine.includes("morgenrunde") && (await p.locator("[data-baustein]").count()) > 0, "alte Anordnung zeigt: " + altBausteine.join(","));

  /* (M2) */
  await personalisierenAuf(p);
  const vorlage = p.locator('button[aria-label="Vorlage Morgenrunde – Kacheln"]');
  const vorlageDa = (await vorlage.count()) === 1;
  ok("(M2) Personalisieren kennt die Layout-Vorlage „Morgenrunde – Kacheln“ (die ältere „Morgenrunde“ bleibt daneben)", vorlageDa && (await p.locator('button[aria-label="Vorlage Morgenrunde"]').count()) === 1, vorlageDa ? "" : "keine Vorlage „Morgenrunde – Kacheln“");
  if (!vorlageDa) { console.log(`\n${pass} PASS, ${fail} FAIL`); await browser.close(); process.exit(1); }

  /* (M3) */
  await vorlage.click();
  await p.waitForTimeout(300);
  await zahnradZu(p);
  const bausteine = await p.locator("[data-baustein]").evaluateAll((els) => els.map((e) => e.getAttribute("data-baustein")));
  ok("(M3) Gewählt: die Übersicht zeigt nur den Baustein „morgenrunde“, Überschrift „Morgenrunde“ mit dem Tag", bausteine.join() === "morgenrunde" && (await mr(p).getAttribute("data-m-ansicht")) === "start" && /Morgenrunde\s*Mittwoch, 02\.12\.2026/.test((await mr(p).innerText()).replace(/\s+/g, " ")), bausteine.join() + " · " + (await mr(p).innerText()).replace(/\s+/g, " ").slice(0, 60));

  /* (M4) */
  const k = await kleine(p);
  const soll = [["oee", "OEE GESTERN", "–"], ["tpmHeute", "PITSTOP HEUTE", "VSM1"], ["tpmNaechster", "NÄCHSTER PITSTOP", "TS480 · Fr"], ["unfall", "UNFÄLLE 2026", "1"], ["sorgenkind", "MEISTE STÖRUNGEN", "VSM2"], ["da", "WERKSTATT HEUTE", "2 · 1 · 0"]];
  const ist = k.map((x) => [x.id, x.oben.toUpperCase(), x.wert]);
  ok("(M4) Sechs kleine Kacheln in fester Folge mit den erwarteten Werten", JSON.stringify(ist) === JSON.stringify(soll), ist.map((x) => x[0] + "=" + x[2]).join(" | "));
  ok("(M4) Jede kleine Kachel trägt genau zwei Teile: eine Überschrift und einen Wert", k.length === 6 && k.every((x) => x.teile === 2), k.map((x) => x.teile).join(","));

  /* (M5) */
  const gross = await p.locator("[data-m-gross]").evaluateAll((els) => els.map((el) => ({ id: el.getAttribute("data-m-gross"), zahl: el.querySelector("[data-m-zahl]").innerText.trim(), kinder: el.children.length, text: el.innerText.replace(/\s+/g, " ").trim(), knopf: el.tagName === "BUTTON", pfeil: !!el.querySelector(".wk-mr-pfeil") })));
  ok("(M5) Zwei große Kacheln: Störungen offen 2 · letzte 3 Schichten 4 (laufende Frühschicht zählt nicht, 02:45 zählt zur Nacht vom 01.12.)", gross.map((g) => g.id + "=" + g.zahl).join() === "offen=2,schichten=4", gross.map((g) => g.id + "=" + g.zahl).join());
  ok("(M5) Jede große Kachel: nur Überschrift, Zahl und Pfeil", gross.length === 2 && gross.every((g) => g.kinder === 3 && g.knopf && g.pfeil) && gross[0].text.toUpperCase() === "STÖRUNGEN OFFEN 2 →" && gross[1].text.toUpperCase() === "STÖRUNGEN · LETZTE 3 SCHICHTEN 4 →", gross.map((g) => g.text).join(" | "));

  /* (M6) */
  const ohneZiel = k.filter((x) => !x.knopf).map((x) => x.id);
  const stilVon = (sel) => p.locator(sel).evaluate((el) => { const s = getComputedStyle(el); return { rand: s.borderRightColor, hebt: s.transform !== "none", schatten: s.boxShadow !== "none", zeiger: s.cursor }; });
  await p.mouse.move(5, 5);
  const ruhe = await stilVon('[data-m-gross="schichten"]');
  await p.locator('[data-m-gross="schichten"]').hover();
  await p.waitForTimeout(250);
  const maus = await stilVon('[data-m-gross="schichten"]');
  await p.mouse.move(5, 5);
  ok("(M6) Mit Ziel = Knopf mit Pfeil; ohne Ziel (OEE nicht eingerichtet) kein Knopf und kein Pfeil", ohneZiel.join() === "oee" && k.every((x) => x.knopf === x.pfeil), "ohne Ziel: " + ohneZiel.join());
  ok("(M6) Große Kachel: Schatten und Zeiger in Ruhe; unter der Maus hebt sie sich und der Rand wird blau", ruhe.schatten && ruhe.zeiger === "pointer" && !ruhe.hebt && maus.hebt && maus.rand === "rgb(30, 39, 97)" && ruhe.rand !== maus.rand, `Ruhe ${ruhe.rand} / Maus ${maus.rand}`);

  /* (M7) */
  const breite = await p.evaluate(() => { const r = (s) => Math.round(document.querySelector(s).getBoundingClientRect().width); return { block: r("[data-morgenrunde]"), gross: r('[data-m-gross="offen"]'), klein: r('[data-m-klein="da"]'), fenster: window.innerWidth }; });
  ok("(M7) Schmaler: bei 1600 px Fenster ist der Block höchstens 1040 px breit (große Kachel ≤ 520, kleine ≤ 170)", breite.block <= 1040 && breite.block >= 900 && breite.gross <= 520 && breite.klein <= 170, `Block ${breite.block}, groß ${breite.gross}, klein ${breite.klein} px`);

  /* (M8) Roberto 08.12.: „er muss unsere bekannte Übersicht sehen“ - der Klick öffnet das Schichtbericht-Blatt */
  const blatt = await Promise.all([p.waitForEvent("popup", { timeout: 6000 }), p.locator('[data-m-gross="schichten"]').click()]).then((r) => r[0]).catch(() => null);
  let bText = "";
  if (blatt) { await blatt.waitForTimeout(700); bText = (await blatt.locator("body").innerText()).replace(/\s+/g, " "); await blatt.close(); }
  await p.waitForTimeout(300);
  ok("(M8) Klick auf „letzte 3 Schichten“ öffnet das bekannte Blatt „Schichtbericht Störungen“ in einem eigenen Fenster", !!blatt && /Schichtbericht Störungen/.test(bText), blatt ? bText.slice(0, 80) : "kein Fenster – die Kachel öffnet etwas anderes");
  ok("(M8) Im Blatt stehen die vier Berichte der drei Schichten (auch der von 02:45), nicht der der laufenden Frühschicht", /Kette springt/.test(bText) && /Greifer verliert/.test(bText) && /Presse steht/.test(bText) && /Lackpumpe/.test(bText) && !/Lichtschranke/.test(bText));
  ok("(M8) Die Übersicht dahinter bleibt bei den Kacheln (keine Liste im Baustein)", (await mr(p).getAttribute("data-m-ansicht")) === "start" && (await p.locator("[data-m-klein]").count()) === 6 && (await p.locator("[data-m-zurueck]").count()) === 0);
  ok("(M8) Die Kachel sagt, was sie öffnet (aria-label „… Schichtbericht öffnen“)", /Schichtbericht öffnen$/.test(await p.locator('[data-m-gross="schichten"]').getAttribute("aria-label")), await p.locator('[data-m-gross="schichten"]').getAttribute("aria-label"));

  /* (M9) Ausweichweg: Wer das Blatt nicht sehen darf (Bearbeiter, Schichtbericht aus), bekommt die Liste im Baustein */
  {
    const NUR_MORGENRUNDE = JSON.stringify({ bloecke: { neuigkeiten: false, rueckblick: false, geburtstag: false, zahlen: false, quote: false, oee: false, uhr: false, heuteDa: false, stoerungen: false, tagesliste: false, pinnwand: false, links: false, einkauf: false, morgenrunde: true }, bausteine: [{ id: "morgenrunde", breite: 12 }], vorlage: "morgenkacheln" });
    const berta = await rechner("Berta", null, NUR_MORGENRUNDE);
    const pb = berta.p;
    let fenster = 0; pb.on("popup", () => { fenster++; });
    await pb.locator('[data-m-gross="schichten"]').click();
    await pb.waitForTimeout(500);
    const ansichtText = (await mr(pb).innerText()).replace(/\s+/g, " ");
    const gruppen = await pb.locator("[data-m-gruppe]").evaluateAll((els) => els.map((el) => el.children[0].innerText.replace(/\s+/g, " ").trim().toUpperCase() + " #" + el.querySelectorAll("[data-m-zeile]").length));
    const z8 = await zeilenText(pb);
    ok("(M9) Ohne Recht auf den Schichtbericht: kein Fenster, sondern die Liste mit „Zurück“, Kopf „4 · 170 min Ausfall“", fenster === 0 && (await mr(pb).getAttribute("data-m-ansicht")) === "schichten" && (await pb.locator("[data-m-zurueck]").count()) === 1 && /letzte 3 Schichten\s*4 · 170 min Ausfall/.test(ansichtText) && (await pb.locator("[data-m-gross], [data-m-klein]").count()) === 0, ansichtText.slice(0, 90));
    ok("(M9) Drei Gruppen in zeitlicher Folge: Früh (2) · Spät (1) · Nacht (1), alle Di., 01.12.", gruppen.join(" | ") === "FRÜH · DI., 01.12. · 2 · 40 MIN #2 | SPÄT · DI., 01.12. · 1 · 95 MIN #1 | NACHT · DI., 01.12. · 1 · 35 MIN #1", gruppen.join(" | "));
    ok("(M9) Je Bericht eine Zeile, offene zuerst; die laufende Frühschicht (Lichtschranke) fehlt", z8.length === 4 && /^LTA2\s*gemeldet 11:05 Kette springt am Umlenker offen ›$/.test(z8[0]) && /^VSM2\s*gemeldet 07:40 .* 25 min ›$/.test(z8[1]) && /^B2 Beschichtungsanlage\s*gemeldet 02:45 .* 35 min ›$/.test(z8[3]) && !z8.join().includes("Lichtschranke"), z8.join(" | ").slice(0, 200));
    const vorKlick = ansichtText.includes("Schlauch an Zylinder 2 undicht");
    await pb.locator('[data-m-zeile="a3"]').click();
    await pb.waitForTimeout(200);
    const mehr = (await pb.locator('[data-m-mehr="a3"]').innerText()).replace(/\s+/g, " ");
    const aufgeklappt = await pb.locator('[data-m-zeile="a3"]').getAttribute("aria-expanded");
    await pb.locator('[data-m-zeile="a3"]').click();
    await pb.waitForTimeout(200);
    ok("(M9) Ursache/Getan erst nach dem Klick auf die Zeile; zweiter Klick klappt zu", !vorKlick && aufgeklappt === "true" && /Ursache Schlauch an Zylinder 2 undicht Getan Schlauch erneuert Ausfall 95 min Bericht Nr\. 0416 · JO/.test(mehr) && (await pb.locator("[data-m-mehr]").count()) === 0, mehr);
    await pb.locator("[data-m-zurueck]").click();
    await pb.waitForTimeout(200);
    ok("(M9) „Zurück zur Übersicht“ führt zu den Kacheln", (await mr(pb).getAttribute("data-m-ansicht")) === "start" && (await pb.locator("[data-m-klein]").count()) === 6);
    await berta.ctx.close();
  }

  /* (M10) */
  const wiederStart = (await mr(p).getAttribute("data-m-ansicht")) === "start" && (await p.locator("[data-m-klein]").count()) === 6;
  await p.locator('[data-m-gross="offen"]').click();
  await p.waitForTimeout(300);
  const z10 = await zeilenText(p);
  await p.locator('[data-m-zeile="a5"]').click();
  await p.waitForTimeout(200);
  const tun = await p.locator('[data-m-mehr="a5"]').evaluate((el) => { const dd = [...el.querySelectorAll("dd")].find((d) => d.innerText.includes("Teil ist bestellt")); return dd ? getComputedStyle(dd).color : ""; });
  ok("(M10) „Störungen offen“ bleibt die Liste im Baustein: zwei Zeilen, jüngste zuerst, mit „seit gestern“ und „seit 4 Tagen“", wiederStart && z10.length === 2 && /^LTA2\s*seit gestern .* offen ›$/.test(z10[0]) && /^VSM2\s*seit 4 Tagen .* offen ›$/.test(z10[1]), z10.join(" | "));
  ok("(M10) „Noch zu tun“ steht nach dem Klick da, in Rot", tun === "rgb(178, 58, 52)", tun);
  await p.locator("[data-m-zurueck]").click();
  await p.waitForTimeout(200);

  /* (M11) */
  await p.locator('[data-m-klein="da"]').click();
  await p.waitForTimeout(500);
  const imSchichtplan = (await p.locator("[data-schichtplan-jahr]").count()) > 0 && (await mr(p).count()) === 0;
  await zurUebersicht(p);
  const zurueckDa = (await mr(p).count()) === 1;
  await p.locator('[data-m-klein="sorgenkind"]').click();
  await p.waitForTimeout(600);
  const suche = await p.getByLabel("Störberichte durchsuchen").inputValue().catch(() => "(kein Suchfeld)");
  await zurUebersicht(p);
  await p.locator('[data-m-klein="unfall"]').click();
  await p.waitForTimeout(600);
  const imZahnrad = (await p.locator("#regeln-sicherheit").count()) === 1;
  await zahnradZu(p);
  ok("(M11) Werkstatt heute → Schichtplan; zurück auf der Übersicht steht die Morgenrunde wieder", imSchichtplan && zurueckDa);
  ok("(M11) Meiste Störungen → Störberichte mit „VSM2“ im Suchfeld; Unfälle → ⚙ Sicherheit", suche === "VSM2" && imZahnrad, "Suchfeld: " + suche);

  /* (M12) Für eine Person */
  await personalisierenAuf(p);
  await p.getByLabel("Kacheln für einen Benutzer").selectOption("Leiter");
  await p.getByLabel("Benutzer-Übersicht Morgenrunde-Kacheln anlegen").click();
  await p.waitForFunction(() => { const v = JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").uebersichtVorlagen; return !!(v && v.benutzer && v.benutzer.Leiter && v.benutzer.Leiter.bloecke.morgenrunde === true); }, null, { timeout: 10000 });
  await p.getByLabel("Kacheln für einen Benutzer").selectOption("Lea");
  await p.getByLabel("Benutzer-Übersicht Morgenrunde-Kacheln anlegen").click();
  await p.waitForFunction(() => { const v = JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").uebersichtVorlagen; return !!(v && v.benutzer && v.benutzer.Lea); }, null, { timeout: 10000 });
  // Benutzerliste, Rechte und Regeln schreibt persistConfig im reinen Browser-Speicher nur mit,
  // wenn sie sich ändern (siehe harte-116/117; in der gemeinsamen Datei bleiben sie stehen) -
  // für die anderen Rechner werden sie wieder dazugelegt.
  const einstellungen = await p.evaluate((c0) => { const c = JSON.parse(localStorage.getItem("werkstatt-kalender-config")); c.benutzer = c0.benutzer; c.rechte = c0.rechte; c.regeln = c0.regeln; return JSON.stringify(c); }, config);
  const gespeichert = JSON.parse(einstellungen).uebersichtVorlagen.benutzer.Leiter;
  await chef.ctx.close();
  const leiter = await rechner("Leiter", einstellungen);
  const leiterGross = await leiter.p.locator("[data-m-gross]").evaluateAll((els) => els.map((el) => el.getAttribute("data-m-gross") + "=" + el.querySelector("[data-m-zahl]").innerText.trim()));
  const leiterBausteine = await leiter.p.locator("[data-baustein]").evaluateAll((els) => els.map((e) => e.getAttribute("data-baustein")));
  const leiterUnfall = (await kleine(leiter.p)).find((x) => x.id === "unfall");
  await leiter.ctx.close();
  const berta = await rechner("Berta", einstellungen);
  const bertaOhne = (await mr(berta.p).count()) === 0 && (await berta.p.locator("[data-baustein]").count()) > 0;
  await berta.ctx.close();
  ok("(M12) In den Einstellungen steht für Leiter die Vorlage „morgenkacheln“ mit dem Baustein an erster Stelle", gespeichert.vorlage === "morgenkacheln" && gespeichert.bausteine[0].id === "morgenrunde" && gespeichert.bloecke.morgenrunde === true && gespeichert.bloecke.tagesliste === false);
  ok("(M12) Leiter sieht an einem anderen Rechner nur die Morgenrunde (2 offen, 4 in den Schichten); Berta nicht", leiterBausteine.join() === "morgenrunde" && leiterGross.join() === "offen=2,schichten=4" && bertaOhne, leiterBausteine.join() + " · " + leiterGross.join());
  ok("(M12) Für den Bearbeiter ist „Unfälle“ kein Knopf (das ⚙ gehört dem Verwalter)", !!leiterUnfall && !leiterUnfall.knopf && !leiterUnfall.pfeil && leiterUnfall.wert === "1", JSON.stringify(leiterUnfall));

  /* (M13) Ohne Recht auf Störungen */
  const lea = await rechner("Lea", einstellungen);
  const leaKlein = await kleine(lea.p);
  ok("(M13) Leser ohne Störungs-Recht: keine großen Kacheln, keine „Meiste Störungen“ - fünf kleine bleiben", (await mr(lea.p).count()) === 1 && (await lea.p.locator("[data-m-gross]").count()) === 0 && leaKlein.map((x) => x.id).join() === "oee,tpmHeute,tpmNaechster,unfall,da", leaKlein.map((x) => x.id).join());
  await lea.ctx.close();

  ok("(E) Keine Skriptfehler", fehler.length === 0, fehler.join("; "));
  await browser.close();
  console.log(`\n${pass} PASS, ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("FAIL | Abbruch: " + (e && e.stack || e)); process.exit(1); });
