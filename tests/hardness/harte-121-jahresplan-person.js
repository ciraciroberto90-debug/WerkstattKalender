// Härtetest: PERSONALISIERTER JAHRES-SCHICHTPLAN (Roll-out 96, Roberto 15.12.: „ich benötige
// für jeden MA einzeln einen Schichtplan zum Ausdrucken (Jahresplan) im Querformat, so dass
// jeder seine Schichten farblich sieht und die Schichten anderer grau" und „Das Ganze muss es
// als Button für Verwalter geben … der sich nennt personalisierten Plan drucken. Ich wähle
// dann den Mitarbeiter aus und dann wird dieser Plan erstellt in der App").
//
// Aufbau: Bayern (Standort Scheurich). Team: M Eins, M Zwei, M Drei, Max Edel (Mechaniker),
// E Eins, E Zwei (Elektriker), Xaver und Azubi Eins (Azubi), Leiter (ohne Gewerk).
// Im Plan 2027:
//   KW 1  04.-08.01. (06.01. Feiertag): M Eins + E Eins Früh, E Zwei Spät mit B, M Drei + Xaver Spät,
//         M Zwei Nacht; Sa/So 09./10.01. M Eins Bereitschaft
//   KW 2  11.-15.01.: M Eins URLAUB (von Hand), M Zwei Früh, E Eins Spät
//   KW 3  18.-22.01.: M Eins Nacht als WOCHEN-Eintrag, am 20.01. Tages-Ausnahme „-"
//   KW 4  25.-29.01.: M Zwei, M Drei, E Zwei Früh (drei in einer Schicht), Xaver + Max Edel Nacht
// Im Plan 2028: Leiter Früh in KW 1 (03.-07.01.2028).
//
//  (K1) Knopf „Personalisierten Plan drucken" im Schichtplan; der Dialog bietet genau die Leute an,
//       die 2027 Mechaniker/Elektriker sind oder eine Schicht im Plan haben, dazu „Alle"; ohne Wahl
//       keine Vorschau und kein Drucken.
//  (K2) Blatt M Eins: A4 quer, ein Blatt, 12 Monate, 365 Tage; eigene Schicht färbt die ganze
//       Kachel (Früh gelb, Bereitschaft orange, Nacht blau); Wochen-Eintrag gilt Mo-Fr, die
//       Ausnahme „-" bleibt leer; Kollegen als Kürzel im richtigen Feld; Zählung im Kopf.
//  (K3) Urlaub steht NICHT auf dem Blatt (Roberto: „Urlaub wird in diesem Plan gar nicht erfasst") -
//       weder beim Urlauber noch als Kürzel bei den Kollegen; die Legende heißt „Kürzel:".
//  (K4) Alle 13 bayerischen Feiertage stehen mit Namen in ihrer Kachel.
//  (K5) Kürzel: Anfangsbuchstaben; doppelt vergeben → Ausweich-Kürzel; ein Wort → zwei Buchstaben.
//  (K6) Gemessen: nichts ist abgeschnitten, der Kalender endet über der Legende, die Legende
//       passt in die Breite, die PDF hat genau eine Seite - auch mit drei Kollegen in einer Schicht.
//  (K7) „Alle": je Mitarbeiter ein Blatt, PDF mit genau so vielen Seiten.
//  (K8) „Am Bildschirm zeigen" und „Drucken" geben genau das Blatt der Vorschau aus; gedruckt
//       wird nur bei „Drucken"; der Dialog bleibt danach offen.
//  (K9) Anderes Jahr: 2028 (Schaltjahr) → 366 Tage, eine Seite, der Leiter steht in der Auswahl.
//  (K10) Nichts wird gespeichert: die Einträge sind danach unverändert.
//  (K11) Ein Bearbeiter sieht den Knopf nicht.
//  (E)  Keine Skriptfehler.
//
// Rot-Nachweis: Gegen den Bau davor (C:\Users\rciraci\BTA-Werkzeuge\rot-nachweis\
// app-vor-rollout-96.html, 1.302.834 Bytes) fehlt der Knopf - K1 und alles danach ist rot.
const UMG = require("../umgebung"); // Repo-Ort, App-Datei, Browser (Roll-out 73)
const { chromium } = require("playwright-core");
const APP = UMG.APP;
let pass = 0, fail = 0;
const ok = (n, c, zusatz) => { console.log((c ? "PASS" : "FAIL") + " | " + n + (zusatz ? "   (" + zusatz + ")" : "")); c ? pass++ : fail++; };

// Läuft in der Seite (addInitScript): Team, Benutzer und der Plan.
const aufbau = ({ wer }) => {
  delete window.showOpenFilePicker; delete window.showSaveFilePicker;
  localStorage.setItem("bta-standort", "scheurich");
  const M1 = "M Eins", M2 = "M Zwei", M3 = "M Drei", ME = "Max Edel", E1 = "E Eins", E2 = "E Zwei", XA = "Xaver";
  localStorage.setItem("werkstatt-kalender-config", JSON.stringify({ tpmAnlagen: [], riItems: [],
    team: [{ name: M1, rolle: "mech" }, { name: M2, rolle: "mech" }, { name: M3, rolle: "mech" }, { name: ME, rolle: "mech" }, { name: E1, rolle: "elek" }, { name: E2, rolle: "elek" },
           { name: XA, rolle: "azubi" }, { name: "Azubi Eins", rolle: "azubi" }, { name: "Leiter", rolle: "" }],
    benutzer: [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }, { name: "Berta", rolle: "bearbeiter", kennwortHash: "" }] }));
  const pad = (n) => String(n).padStart(2, "0");
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const entries = [];
  const woche = (montagIso, name, wert, tage) => (tage || [0, 1, 2, 3, 4]).forEach((i) => {
    const d = new Date(montagIso + "T00:00:00"); d.setDate(d.getDate() + i);
    const k = key(d);
    if (k === "2027-01-06") return; // Heilige Drei Könige - Feiertage bleiben frei
    entries.push({ id: `schicht-t|${name}|${k}`, date: k, category: "SCHICHT", name, scope: "tag", wert });
  });
  const F = "Früh", S = "Spät", B = "Spät mit B", N = "Nacht";
  woche("2027-01-04", M1, F); woche("2027-01-04", E1, F); woche("2027-01-04", E2, B); woche("2027-01-04", M3, S); woche("2027-01-04", XA, S); woche("2027-01-04", M2, N);
  woche("2027-01-04", M1, "Bereits.", [5, 6]);
  woche("2027-01-11", M1, "Urlaub"); woche("2027-01-11", M2, F); woche("2027-01-11", E1, S);
  entries.push({ id: `schicht-w|${M1}|2027-W03`, date: "2027-01-18", category: "SCHICHT", name: M1, scope: "woche", woche: "2027-W03", wert: N });
  entries.push({ id: `schicht-t|${M1}|2027-01-20`, date: "2027-01-20", category: "SCHICHT", name: M1, scope: "tag", wert: "-" });
  woche("2027-01-25", M2, F); woche("2027-01-25", M3, F); woche("2027-01-25", E2, F); woche("2027-01-25", XA, N); woche("2027-01-25", ME, N);
  woche("2028-01-03", "Leiter", F);
  localStorage.setItem("werkstatt-kalender-entries", JSON.stringify(entries));
  localStorage.setItem("werkstatt-kalender-benutzer", wer);
  localStorage.setItem("werkstatt-kalender-name", wer);
  // Druckfenster abfangen: was hineingeschrieben und ob gedruckt wird (wie harte-105).
  window.__blatt = []; window.__gedruckt = 0;
  window.open = function () { const i = window.__blatt.push("") - 1; return { document: { open() {}, write(h) { window.__blatt[i] += h; }, close() {} }, focus() {}, print() { window.__gedruckt++; } }; };
};

async function start(browser, wer) {
  const ctx = await browser.newContext({ viewport: { width: 1700, height: 1100 } });
  const p = await ctx.newPage();
  const fehler = [];
  p.on("pageerror", (e) => { fehler.push(e.message); console.log("PAGEERROR:", e.message); });
  p.on("dialog", (d) => d.accept());
  p.setDefaultTimeout(4000); // fehlt der Knopf (alter Bau), soll der Test in Sekunden rot sein
  await p.clock.setFixedTime(new Date("2026-12-15T10:00:00"));
  await p.addInitScript(aufbau, { wer });
  await p.goto(APP);
  await p.waitForTimeout(900);
  await p.locator('button[data-hauptbereich="COCKPIT"]').click().catch(() => {});
  await p.waitForTimeout(300);
  await p.getByRole("button", { name: "Schichtplan", exact: true }).first().click();
  await p.waitForTimeout(500);
  await p.locator('[data-schichtplan-jahr="2027"]').click();
  await p.waitForTimeout(500);
  return { p, ctx, fehler };
}

// Das Blatt aus der Vorschau in einer eigenen Seite messen: Aufbau, abgeschnittene Felder, Seitenzahl der PDF.
async function blattMessen(browser, html) {
  const ctx = await browser.newContext({ viewport: { width: 1123, height: 794 } });
  const s = await ctx.newPage();
  await s.setContent(html || "<html><body></body></html>");
  const m = await s.evaluate(() => {
    const blaetter = [...document.querySelectorAll(".blatt")];
    const b = blaetter[0];
    if (!b) return { blaetter: 0 };
    const r = b.getBoundingClientRect();
    let unten = 0, rechts = 0;
    b.querySelectorAll(".kopf,.jw").forEach((e) => { const q = e.getBoundingClientRect(); unten = Math.max(unten, q.bottom - r.top); rechts = Math.max(rechts, q.right - r.left); });
    const leg = b.querySelector(".leg");
    const tag = (k) => { const e = b.querySelector(`.tg[data-tag="${k}"]`); if (!e) return null; const ko = e.querySelector(".ko");
      return { schicht: e.getAttribute("data-schicht") || "", farbe: getComputedStyle(e).backgroundColor, eigen: e.hasAttribute("style"), buchstabe: e.querySelector("strong").textContent,
               frei: e.classList.contains("ft"), text: ko.textContent.replace(/\s+/g, " ").trim(), felder: [...ko.querySelectorAll("p")].map((x) => x.textContent.replace(/\u00a0/g, " ").trim()), dicht: ko.classList.contains("kd") }; };
    // abgeschnitten: Text breiter oder höher als sein Feld - über ALLE Blätter
    const geklemmt = [...document.querySelectorAll(".jw .tt,.jw .ko")].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).length
      + [...document.querySelectorAll(".jw .ko p")].filter((q) => q.scrollWidth > q.clientWidth + 1).length;
    return { blaetter: blaetter.length, titel: document.title, quer: /@page\{size:A4 landscape/.test(document.querySelector("style").textContent),
      monate: b.querySelectorAll(".mo").length, tage: b.querySelectorAll(".tg").length, kw: [...b.querySelectorAll('.mo[data-monat="1"] .kw')].map((e) => e.textContent),
      zahl: b.querySelector(".zahl").textContent.replace(/\s+/g, " ").trim(), kopf: b.querySelector("h1").textContent.replace(/\s+/g, " ").trim(),
      legende: leg.textContent.replace(/\s+/g, " ").trim(), ganzerText: document.body.textContent,
      inhaltUnten: Math.round(unten), inhaltRechts: Math.round(rechts), breit: Math.round(r.width), legendeOben: Math.round(leg.getBoundingClientRect().top - r.top), legendeBreit: leg.scrollWidth, geklemmt,
      namen: blaetter.map((x) => x.getAttribute("data-jahresplan")),
      t: Object.fromEntries(["2027-01-04", "2027-01-06", "2027-01-09", "2027-01-11", "2027-01-18", "2027-01-20", "2027-01-23", "2027-01-25", "2027-01-27"].map((k) => [k, tag(k)])),
      feiertage: [...b.querySelectorAll(".tg.ft")].map((e) => e.getAttribute("data-tag") + " " + e.querySelector(".ko").textContent.replace(/\s+/g, " ").trim()) };
  });
  const pdf = await s.pdf({ format: "A4", landscape: true, printBackground: true, preferCSSPageSize: true });
  m.seiten = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  await ctx.close();
  return m;
}
const passt = (m) => m.inhaltUnten <= m.legendeOben && m.inhaltRechts <= m.breit && m.legendeBreit <= m.breit + 1 && m.geklemmt === 0;
const mass = (m) => `Inhalt bis ${m.inhaltRechts}×${m.inhaltUnten}, Legende ab ${m.legendeOben}, Legende breit ${m.legendeBreit} von ${m.breit}, abgeschnitten ${m.geklemmt}, Seiten ${m.seiten}`;

(async () => {
  const browser = await chromium.launch({ executablePath: UMG.CHROMIUM, headless: true, args: ["--no-sandbox"] });
  const { p, ctx, fehler } = await start(browser, "Chef");
  const eintraege = async () => p.evaluate(() => localStorage.getItem("werkstatt-kalender-entries"));
  const vorher = await eintraege();
  const vorschau = async () => p.locator('iframe[aria-label="Vorschau Jahresplan"]').getAttribute("srcdoc", { timeout: 2500 }).catch(() => null);
  const waehle = async (wert) => { await p.locator("[data-personenplan-person]").selectOption(wert).catch(() => {}); await p.waitForTimeout(300); };

  /* (K1) Knopf, Dialog, Auswahl */
  const knopf = p.locator("[data-personenplan-knopf]");
  ok("K1: Knopf „Personalisierten Plan drucken“ steht im Schichtplan", (await knopf.count()) === 1 && /Personalisierten Plan drucken/.test(await knopf.textContent().catch(() => "")));
  await knopf.click().catch(() => {});
  await p.waitForTimeout(400);
  ok("K1: Klick öffnet den Dialog", (await p.locator('[role="dialog"][aria-label="Personalisierten Plan drucken"]').count()) === 1);
  const wahl = await p.locator("[data-personenplan-person] option").allTextContents().catch(() => []);
  ok("K1: Auswahl = Mechaniker, Elektriker und wer 2027 eine Schicht hat (Xaver), dazu „Alle“; kein Azubi ohne Schicht, kein Leiter",
    JSON.stringify(wahl) === JSON.stringify(["– bitte wählen –", "M Eins", "M Zwei", "M Drei", "Max Edel", "E Eins", "E Zwei", "Xaver", "Alle – je Mitarbeiter ein Blatt (7)"]), JSON.stringify(wahl));
  ok("K1: ohne Wahl keine Vorschau, Drucken und Zeigen gesperrt",
    (await vorschau()) === null && (await p.locator("[data-personenplan-drucken]").isDisabled().catch(() => false)) && (await p.locator("[data-personenplan-zeigen]").isDisabled().catch(() => false)));

  /* (K2) bis (K6): Blatt M Eins */
  await waehle("M Eins");
  const htmlM1 = await vorschau();
  const a = await blattMessen(browser, htmlM1);
  const t = a.t || {};
  const T = (k) => t[k] || { felder: [], text: "" };
  ok("K2: ein Blatt, A4 quer, Titel und Kopf mit Jahr und Name", a.blaetter === 1 && a.quer && a.titel === "Schichtplan 2027 M Eins" && /Schichtplan 2027 · M Eins/.test(a.kopf || ""), `${a.titel} | ${a.kopf}`);
  ok("K2: 12 Monate, 365 Tage; der Januar beginnt in KW 53 und läuft bis KW 4", a.monate === 12 && a.tage === 365 && JSON.stringify(a.kw) === JSON.stringify(["53", "1", "2", "3", "4"]), `${a.monate} Monate, ${a.tage} Tage, KW ${JSON.stringify(a.kw)}`);
  ok("K2: Mo 04.01. Früh - die ganze Kachel gelb, Buchstabe F", T("2027-01-04").schicht === "Früh" && T("2027-01-04").farbe === "rgb(240, 194, 48)" && T("2027-01-04").buchstabe === "F", JSON.stringify(T("2027-01-04")));
  ok("K2: Sa 09.01. Bereitschaft - Kachel orange, Buchstabe B", T("2027-01-09").schicht === "Bereits." && T("2027-01-09").farbe === "rgb(217, 115, 13)" && T("2027-01-09").buchstabe === "B", JSON.stringify(T("2027-01-09")));
  ok("K2: Wochen-Eintrag gilt Mo-Fr (18.01. Nacht blau), die Ausnahme „-“ am 20.01. bleibt leer, der Samstag 23.01. auch",
    T("2027-01-18").schicht === "Nacht" && T("2027-01-18").farbe === "rgb(47, 102, 144)" && T("2027-01-20").schicht === "" && !T("2027-01-20").eigen && T("2027-01-23").schicht === "",
    JSON.stringify([T("2027-01-18").schicht, T("2027-01-20").schicht, T("2027-01-23").schicht]));
  ok("K2: Kollegen am 04.01. als Kürzel im richtigen Feld (Früh EE · Spät mit B EZ · Spät MD Xa · Nacht MZ)",
    JSON.stringify(T("2027-01-04").felder) === JSON.stringify(["FEE", "SBEZ", "SMD Xa", "NMZ"]), JSON.stringify(T("2027-01-04").felder));
  ok("K2: Zählung im Kopf - 1 Früh, 0 Spät mit B, 0 Spät, 1 Nacht, 1 Wochenende Bereitschaft",
    /^1 Früh 0 Spät mit B 0 Spät 1 Nacht 1 Wochenenden Bereitschaft/.test(a.zahl || "") && /Stand 15\.12\.2026/.test(a.zahl || ""), a.zahl);

  ok("K3: Urlaubswoche (11.01.) ist auf dem Blatt des Urlaubers leer wie Tagschicht", T("2027-01-11").schicht === "" && !T("2027-01-11").eigen && T("2027-01-11").buchstabe === "", JSON.stringify(T("2027-01-11")));
  ok("K3: das Wort „Urlaub“ steht nirgends auf dem Blatt; die Legende heißt „Kürzel:“ und nennt erst die Schichtkürzel, dann die Namenskürzel",
    !!a.ganzerText && !/Urlaub/.test(a.ganzerText) && !/Kollegen \(/.test(a.legende) && /Kürzel: F Früh · SB Spät mit Bereitschaft · S Spät · N Nacht · B Bereitschaft Sa\/So · MZ M Zwei/.test(a.legende), a.legende);

  const FEIERTAGE = ["2027-01-01 Neujahr", "2027-01-06 Heilige Drei Könige", "2027-03-26 Karfreitag", "2027-03-29 Ostermontag", "2027-05-01 Tag der Arbeit", "2027-05-06 Christi Himmelfahrt", "2027-05-17 Pfingstmontag",
    "2027-05-27 Fronleichnam", "2027-08-15 Mariä Himmelfahrt", "2027-10-03 Tag der Deutschen Einheit", "2027-11-01 Allerheiligen", "2027-12-25 1. Weihnachtstag", "2027-12-26 2. Weihnachtstag"];
  ok("K4: alle 13 bayerischen Feiertage stehen mit Namen in ihrer Kachel", JSON.stringify(a.feiertage) === JSON.stringify(FEIERTAGE), JSON.stringify(a.feiertage));
  ok("K4: der Feiertag ist rot hinterlegt und ohne Schicht", T("2027-01-06").frei && T("2027-01-06").schicht === "" && T("2027-01-06").farbe === "rgb(251, 233, 231)", JSON.stringify(T("2027-01-06")));

  ok("K5: Kürzel - Anfangsbuchstaben, doppeltes „ME“ weicht aus (Ede), ein Wort gibt zwei Buchstaben (Xa)",
    /MZ M Zwei · MD M Drei · Ede Max Edel · EE E Eins · EZ E Zwei · Xa Xaver$/.test(a.legende || ""), a.legende);
  ok("K6: M Eins - nichts abgeschnitten, Kalender endet über der Legende, eine PDF-Seite", passt(a) && a.seiten === 1, mass(a));

  /* (K3)/(K6) aus Sicht eines Kollegen: E Eins */
  await waehle("E Eins");
  const b = await blattMessen(browser, await vorschau());
  const U = (k) => (b.t && b.t[k]) || { felder: [], text: "" };
  ok("K3: beim Kollegen steht der Urlauber in der Urlaubswoche nicht als Kürzel (11.01.: nur MZ auf Früh)", JSON.stringify(U("2027-01-11").felder) === JSON.stringify(["FMZ", "", "", ""]) && U("2027-01-11").schicht === "Spät", JSON.stringify(U("2027-01-11")));
  ok("K6: drei Kollegen in einer Schicht (25.01.) - alle drei stehen da, im dichten Feld", U("2027-01-25").dicht && /F MZ MD EZ/.test(U("2027-01-25").felder.join(" ")) && /N Ede Xa/.test(U("2027-01-25").felder.join(" ")), JSON.stringify(U("2027-01-25")));
  ok("K6: E Eins - nichts abgeschnitten, eine PDF-Seite", b.blaetter === 1 && passt(b) && b.seiten === 1, mass(b));

  /* (K8) Zeigen und Drucken */
  const htmlE1 = await vorschau();
  await p.locator("[data-personenplan-zeigen]").click().catch(() => {});
  await p.waitForTimeout(600);
  const z1 = await p.evaluate(() => ({ blatt: window.__blatt.slice(), gedruckt: window.__gedruckt }));
  ok("K8: „Am Bildschirm zeigen“ gibt genau das Blatt der Vorschau aus, ohne zu drucken", z1.blatt.length === 1 && !!htmlE1 && z1.blatt[0] === htmlE1 && z1.gedruckt === 0, `${z1.blatt.length} Fenster, gedruckt ${z1.gedruckt}`);
  await p.locator("[data-personenplan-drucken]").click().catch(() => {});
  await p.waitForTimeout(800);
  const z2 = await p.evaluate(() => ({ blatt: window.__blatt.slice(), gedruckt: window.__gedruckt }));
  ok("K8: „Drucken“ gibt dasselbe Blatt aus und druckt genau einmal", z2.blatt.length === 2 && !!htmlE1 && z2.blatt[1] === htmlE1 && z2.gedruckt === 1, `${z2.blatt.length} Fenster, gedruckt ${z2.gedruckt}`);
  ok("K8: der Dialog bleibt nach dem Drucken offen (nächster Mitarbeiter ohne neuen Anlauf)", (await p.locator("[data-personenplan-dialog]").count()) === 1);

  /* (K7) Alle */
  await waehle("*");
  const c = await blattMessen(browser, await vorschau());
  ok("K7: „Alle“ - sieben Blätter in der Reihenfolge des Teams", c.blaetter === 7 && JSON.stringify(c.namen) === JSON.stringify(["M Eins", "M Zwei", "M Drei", "Max Edel", "E Eins", "E Zwei", "Xaver"]), JSON.stringify(c.namen));
  ok("K7: „Alle“ - PDF mit genau sieben Seiten, auf keinem Blatt etwas abgeschnitten", c.seiten === 7 && c.geklemmt === 0, `Seiten ${c.seiten}, abgeschnitten ${c.geklemmt}`);
  ok("K7: die Vorschau sagt „Blatt 1 von 7“", /Blatt 1 von 7/.test(await p.locator("[data-personenplan-dialog]").textContent().catch(() => "")));

  /* (K9) anderes Jahr */
  await p.locator("[data-personenplan-jahr]").selectOption("2028").catch(() => {});
  await p.waitForTimeout(300);
  const wahl28 = await p.locator("[data-personenplan-person] option").allTextContents().catch(() => []);
  ok("K9: 2028 steht der Leiter in der Auswahl (er hat dort eine Schicht), Xaver nicht mehr", wahl28.includes("Leiter") && !wahl28.includes("Xaver"), JSON.stringify(wahl28));
  await waehle("Leiter");
  const d = await blattMessen(browser, await vorschau());
  ok("K9: 2028 - 366 Tage, Früh am 03.01.2028 gezählt, eine Seite, nichts abgeschnitten", d.tage === 366 && /^1 Früh/.test(d.zahl || "") && /Schichtplan 2028 · Leiter/.test(d.kopf || "") && passt(d) && d.seiten === 1, `${d.tage} Tage · ${d.zahl} · ${mass(d)}`);

  /* (K10) nichts gespeichert */
  await p.locator('[data-personenplan-dialog] button[aria-label="Schließen"]').click().catch(() => {});
  await p.waitForTimeout(300);
  ok("K10: Dialog zu, die Einträge sind unverändert (das Blatt speichert nichts)", (await p.locator("[data-personenplan-dialog]").count()) === 0 && (await eintraege()) === vorher);
  ok("E: keine Skriptfehler (Verwalter)", fehler.length === 0, fehler.join(" | "));
  await ctx.close();

  /* (K11) Bearbeiter */
  const w = await start(browser, "Berta");
  ok("K11: ein Bearbeiter sieht den Schichtplan, aber nicht den Knopf", (await w.p.locator('[data-schichtplan-jahr="2027"]').count()) === 1 && (await w.p.locator("[data-personenplan-knopf]").count()) === 0);
  ok("E: keine Skriptfehler (Bearbeiter)", w.fehler.length === 0, w.fehler.join(" | "));
  await w.ctx.close();

  await browser.close();
  console.log(`\n${pass} PASS / ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("CRASH:", e.message); process.exit(1); });
