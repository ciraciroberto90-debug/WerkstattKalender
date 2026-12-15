// Härtetest: SCHICHTEN NACH VORLAGE (Roll-out 95, Roberto 09.12.: "die fortgeschriebenen
// schichten stimmen teilweise nicht .. z.b kein elektriker ‚Früh' oder es fehlen
// schichten"). Der Plan folgt einer Vorlage, die der Werkstattleiter festlegt
// (Raster Mitarbeiter × Wochen des Takts, Start-Woche). Regel je Woche: Früh mit
// einem Elektriker und einem Mechaniker, eine Nacht, Spät aus demselben Gewerk wie
// die Nacht, Spät mit B aus dem anderen; alle anderen Tagschicht.
//
// Aufbau: 3 Mechaniker (M Eins/Zwei/Drei), 2 Elektriker (E Eins/Zwei), ein Azubi,
// ein Leiter ohne Gewerk. Vorlage im Test: 4-Wochen-Takt ab Montag 04.01.2027 mit
// einer dritten Elektriker-Zeile OHNE Mitarbeiter (Robertos „fünfter Elektriker"):
//                 W1  W2  W3  W4
//   M Eins        F   B   S   T
//   M Zwei        N   FW  F   B
//   M Drei        S   T   N   F
//   E Eins        F   N   B   FW
//   E Zwei        B   S   F   N
//   (Elektriker)  T   F   T   S      ← Zeile ohne Mitarbeiter
// Im Plan stehen schon (Marke 06.11. = altes Fortschreiben, sonst von Hand):
//   KW1 04.01. M Eins Nacht (Marke), M Drei Spät (Marke, passt), E Eins Urlaub von Hand,
//              E Zwei Früh (Marke) = Urlaubsvertretung für E Eins; 06.01. Feiertag
//   KW2 11.01. leer
//   KW3 18.01. genau nach Vorlage (Marke), aber M Zwei mit Bereitschaft Sa/So (Marke) zu viel;
//              außerdem der Leiter mit Früh (Marke) - er steht NICHT in der Vorlage
//   KW4 25.01. M Zwei Früh von Hand, M Drei ein Urlaubstag von Hand, M Eins Spät (Marke)
//   KW5 01.02. leer  (wird im Test ABGEWÄHLT)
//
//  (B1) Knopf „Schichten nach Vorlage …"; der alte Knopf „fortschreiben" ist weg;
//       Wochenkopf markiert KW 1 und KW 4 (KW 2 und 5 sind noch gar nicht geplant).
//  (B2) Ohne gespeicherte Vorlage: Ausgangs-Vorschlag, 10 Wochen, je 5 Zeilen.
//  (B3) Text einfügen → 6 Zeilen, 4 Wochen, Prüfzeile viermal „passt"; eine Zelle
//       ändern macht die Woche rot, zurückstellen wieder grün.
//  (B4) Vorschau KW1: M Eins Nacht → Früh, M Zwei Tag → Nacht; E Eins bleibt von Hand;
//       E Zwei bleibt als Vertretung; danach „Spät mit B fehlt".
//  (B5) Vorschau KW2: vier Änderungen, „offen: Früh (Elektriker)"; KW3: nur das
//       Wochenende von M Zwei; KW4: Hand bleibt (M Zwei, M Drei), M Eins Spät → Tag.
//  (B6) Summe 15 Änderungen in 5 Wochen, 2 Schichten offen; KW5 abwählen →
//       „10 Änderungen in 4 Wochen eintragen"; Fertig-Meldung.
//  (B7) Gespeichert: Vorlage als Eintrag; M Eins KW1 Früh (Feiertag frei), M Zwei
//       KW2 Früh + Bereitschaft Sa/So, KW3-Wochenende gelöscht, M Eins KW4 gelöscht,
//       E Eins KW4 Früh + Bereitschaft; KW5 unberührt.
//  (B8) Von Hand Geplantes und die Vertretung unverändert; keine doppelten Ids.
//  (B9) Danach markiert der Wochenkopf KW 1, 2 und 4; der Dialog zeigt
//       „gespeicherte Vorlage"; die Vorlage taucht in keinem anderen Bereich auf.
//  (R)  Rechenlogik: alles anwenden und noch einmal rechnen → 0 Änderungen;
//       Text hin und zurück ergibt dieselbe Vorlage; der bestätigte 10-Wochen-Takt
//       mit je 5 Leuten erfüllt die Regel in allen zehn Wochen.
//  (D)  Mit gemeinsamer Datei: Vorlage und neue Einträge stehen in der Datei,
//       Gelöschtes ist weg und trägt einen Lösch-Vermerk.
//  (X)  Roberto 15.12.: „Ich möchte, dass Xaver ab März mit einfließt in den Schichtplan
//       für den Elektriker" (Xaver ist im Team noch Azubi) und „zeigen, wie der Schichtplan
//       aussieht, ohne mich" (das alte Fortschreiben hatte ihn selbst eingetragen):
//       - ein Azubi lässt sich in die Elektriker-Zeile wählen und zählt dann als Elektriker
//         (die offene Früh in KW2 ist besetzt, „Früh: kein Elektriker" verschwindet);
//       - wer nicht in der Vorlage steht, verliert seine fortgeschriebenen Schichten
//         (Leiter KW3: Früh → Tag, „nicht in der Vorlage").
//       Rot-Nachweis dafür: gegen app-vor-rollout-95-xaver.html (Stand a8c82ef, 1.299.860 Bytes).
//  (Y)  Roberto 15.12.: „wie ist es, wenn man mich mit reinberechnet? Wie 26 schon" →
//       „mit mir, Nacht auch erstmal bei mir belassen". Mit ihm sind es sechs Mechaniker
//       im 12-Wochen-Ring, die fünf Elektriker bleiben im 10-Wochen-Ring:
//       - Takt je Gewerk einzeln stellbar; Mechaniker-Zeilen 12 Felder, Elektriker 10;
//         statt der Prüfzeile je Spalte eine Prüfung über den Umlauf (60 Wochen);
//       - Rechenlogik: 12er- und 10er-Ring zusammen erfüllen die Regel in allen 60 Wochen,
//         Text hin und zurück gleich, jede Zeile läuft in ihrem eigenen Takt weiter;
//         eine alte Vorlage ohne Takt-Angabe gilt für beide Gewerke gleich.
//       Rot-Nachweis dafür: gegen app-vor-rollout-95-takt.html (Stand nach dem Nachtrag „Xaver").
//  (E)  Keine Skriptfehler.
//
// Rot-Nachweis: Gegen den Bau davor (C:\Users\rciraci\BTA-Werkzeuge\rot-nachweis\
// app-vor-rollout-95.html, 1.283.527 Bytes) ist B1 rot, weil der Knopf fehlt.
// Zweiter Rot-Nachweis an den echten Daten (09.12., nur gelesen): Ohne den Schutz
// der Urlaubsvertretung in schichtvorlage.js nahm die Vorschau T Kranich die Früh
// in KW 1/2027 weg, und die Woche hatte danach keinen Elektriker auf Früh.
const UMG = require("../umgebung"); // Repo-Ort, App-Datei, Browser (Roll-out 73)
const { chromium } = require("playwright-core");
const APP = UMG.APP;
let pass = 0, fail = 0;
const ok = (n, c, zusatz) => { console.log((c ? "PASS" : "FAIL") + " | " + n + (zusatz ? "   (" + zusatz + ")" : "")); c ? pass++ : fail++; };

const VORLAGE_TEXT = [
  "Schichtplan-Vorlage, Takt 4 Wochen, Woche 1 ab 2027-01-04",
  "M Eins (Mechaniker): F B S T",
  "M Zwei (Mechaniker): N FW F B",
  "M Drei (Mechaniker): S T N F",
  "E Eins (Elektriker): F N B FW",
  "E Zwei (Elektriker): B S F N",
  "Elektriker 3 (Elektriker): T F T S",
].join("\n");

// Läuft in der Seite (addInitScript): Team und der schon vorhandene Plan.
const aufbau = ({ mitDatei }) => {
  delete window.showOpenFilePicker; delete window.showSaveFilePicker;
  localStorage.setItem("bta-standort", "scheurich");
  const E1 = "E Eins", E2 = "E Zwei", M1 = "M Eins", M2 = "M Zwei", M3 = "M Drei";
  localStorage.setItem("werkstatt-kalender-config", JSON.stringify({ tpmAnlagen: [], riItems: [],
    team: [{ name: M1, rolle: "mech" }, { name: M2, rolle: "mech" }, { name: M3, rolle: "mech" }, { name: E1, rolle: "elek" }, { name: E2, rolle: "elek" }, { name: "Azubi Eins", rolle: "azubi" }, { name: "Leiter", rolle: "" }],
    benutzer: [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }] }));
  const pad = (n) => String(n).padStart(2, "0");
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const entries = [];
  const woche = (montagIso, name, wert, marke, tage) => (tage || [0, 1, 2, 3, 4]).forEach((i) => {
    const d = new Date(montagIso + "T00:00:00"); d.setDate(d.getDate() + i);
    const k = key(d);
    if (k === "2027-01-06") return; // Heilige Drei Könige - Feiertage bleiben frei
    entries.push({ id: `schicht-t|${name}|${k}`, date: k, category: "SCHICHT", name, scope: "tag", wert, ...(marke ? { fortgeschrieben: "2026-11-06" } : {}) });
  });
  const F = "Früh", S = "Spät", B = "Spät mit B", N = "Nacht";
  // KW1: falsch fortgeschrieben, E Eins im Urlaub, E Zwei vertritt ihn auf Früh
  woche("2027-01-04", M1, N, true); woche("2027-01-04", M3, S, true); woche("2027-01-04", E1, "Urlaub", false); woche("2027-01-04", E2, F, true);
  // KW3: genau nach Vorlage, nur das Wochenende von M Zwei ist zu viel
  woche("2027-01-18", M1, S, true); woche("2027-01-18", M2, F, true); woche("2027-01-18", M3, N, true); woche("2027-01-18", E1, B, true); woche("2027-01-18", E2, F, true);
  woche("2027-01-18", M2, "Bereits.", true, [5, 6]);
  woche("2027-01-18", "Leiter", F, true); // steht nicht in der Vorlage - seine fortgeschriebene Früh muss weg
  // KW4: von Hand Geplantes und ein fortgeschriebener Rest
  woche("2027-01-25", M2, F, false); woche("2027-01-25", M3, "Urlaub", false, [2]); woche("2027-01-25", M1, S, true);
  localStorage.setItem("werkstatt-kalender-benutzer", "Chef");
  localStorage.setItem("werkstatt-kalender-name", "Chef");
  if (!mitDatei) { localStorage.setItem("werkstatt-kalender-entries", JSON.stringify(entries)); return; }
  // Gemeinsame Datei im Speicher (wie harte-16): der Plan steht in der Datei, der
  // Rechner selbst ist leer und öffnet sie über „Vorhandene Datei öffnen …".
  localStorage.setItem("werkstatt-kalender-entries", "[]");
  const alt = "2026-11-06T08:21:00.000Z";
  window.__ordner = { "werkstatt-kalender-daten.json": JSON.stringify({ format: "werkstatt-kalender-v1", savedAt: alt,
    entries: entries.map((e) => ({ ...e, updatedAt: alt })), deleted: {},
    config: { ...JSON.parse(localStorage.getItem("werkstatt-kalender-config")), updatedAt: alt } }) };
  const dateiHandle = (name) => ({
    name, kind: "file",
    async getFile() { return new File([window.__ordner[name] ?? ""], name, { type: "application/json" }); },
    async createWritable() { let b = ""; return { async write(c) { b += c; }, async close() { window.__ordner[name] = b; } }; },
    async queryPermission() { return "granted"; },
    async requestPermission() { return "granted"; },
  });
  window.showOpenFilePicker = async () => [dateiHandle("werkstatt-kalender-daten.json")];
};

async function start(browser, mitDatei) {
  const ctx = await browser.newContext({ viewport: { width: 1700, height: 1100 } });
  const p = await ctx.newPage();
  const fehler = [];
  p.on("pageerror", (e) => { fehler.push(e.message); console.log("PAGEERROR:", e.message); });
  p.on("dialog", (d) => d.accept());
  p.setDefaultTimeout(5000); // fehlt der Knopf (alter Bau), soll der Test in Sekunden rot sein, nicht in Minuten
  await p.clock.setFixedTime(new Date("2026-12-09T10:00:00")); // Mittwoch, KW 50
  await p.addInitScript(aufbau, { mitDatei });
  await p.goto(APP);
  await p.waitForTimeout(900);
  if (mitDatei) {
    await p.locator('button[aria-label="Gemeinsame Datei"]').click();
    await p.getByText("Vorhandene Datei öffnen …").click();
    await p.waitForTimeout(1200);
    await p.locator('button[aria-label="Schließen"]').last().click({ timeout: 3000 }).catch(() => {});
    await p.waitForTimeout(300);
  }
  await p.locator('button[data-hauptbereich="COCKPIT"]').click().catch(() => {});
  await p.waitForTimeout(300);
  await p.getByRole("button", { name: "Schichtplan", exact: true }).first().click();
  await p.waitForTimeout(500);
  await p.locator('[data-schichtplan-jahr="2027"]').click();
  await p.waitForTimeout(500);
  return { p, ctx, fehler };
}
// Dialog öffnen, Vorlage als Text einfügen, Zeitraum bis 05.02.2027 setzen
async function vorlageEinfuegen(p) {
  await p.locator("[data-schichtplan-vorlage]").click().catch(() => {});
  await p.waitForTimeout(500);
  await p.locator("[data-vorlage-text-knopf]").click().catch(() => {});
  await p.locator("[data-vorlage-text]").fill(VORLAGE_TEXT).catch(() => {});
  await p.locator("[data-vorlage-text-nehmen]").click().catch(() => {});
  await p.locator("#vorlage-bis").fill("2027-02-05").catch(() => {});
  await p.waitForTimeout(400);
}
const von = (liste, name, tage) => tage.map((k) => { const e = liste.find((x) => x.name === name && x.date === k); return e ? e.wert + (e.fortgeschrieben === "2026-12-09" && e.vorlage === "2026-12-09" ? "*" : "") : "-"; }).join(",");
const tageAb = (montag, n) => Array.from({ length: n }, (_, i) => { const d = new Date(montag + "T00:00:00"); d.setDate(d.getDate() + i); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); });

(async () => {
  const browser = await chromium.launch({ executablePath: UMG.CHROMIUM, headless: true, args: ["--no-sandbox"] });

  /* ---------- (A) ohne gemeinsame Datei: Oberfläche und Gespeichertes ---------- */
  const { p, ctx, fehler } = await start(browser, false);
  const alle = async () => p.evaluate(() => JSON.parse(localStorage.getItem("werkstatt-kalender-entries") || "[]"));
  const vorher = (await alle()).filter((e) => e.category === "SCHICHT");
  const handBild = (liste) => JSON.stringify(liste.filter((e) => !e.fortgeschrieben).map((e) => [e.id, e.name, e.date, e.wert]).sort());
  const marken = async () => p.locator("th[data-besetzung-luecke]").evaluateAll((els) => els.map((e) => [e.textContent, e.getAttribute("data-besetzung-luecke")]));

  const m1 = await marken();
  ok("(B1) Knopf ‚Schichten nach Vorlage …' steht im Schichtplan, der alte ‚fortschreiben'-Knopf ist weg",
    (await p.locator("[data-schichtplan-vorlage]").count()) === 1 && (await p.locator("[data-schichtplan-fortschreiben]").count()) === 0);
  ok("(B1) Wochenkopf markiert KW 1 und KW 4 (KW 3 passt, KW 2 und 5 sind noch nicht geplant); Beschriftung bleibt genau ‚KW 1'",
    m1.map((x) => x[0]).join(",") === "KW 1,KW 4" && /Früh: kein Mechaniker/.test(m1[0][1]) && /Spät mit B fehlt/.test(m1[0][1]), JSON.stringify(m1));

  await p.locator("[data-schichtplan-vorlage]").click().catch(() => {});
  await p.waitForTimeout(500);
  const stand0 = (await p.locator("[data-vorlage-stand]").innerText().catch(() => "")).trim();
  const zeilen0 = await p.locator("[data-vorlage-zeile]").evaluateAll((els) => els.map((e) => e.getAttribute("data-vorlage-zeile")));
  ok("(B2) Ohne gespeicherte Vorlage: Ausgangs-Vorschlag, 10 Wochen, je 5 Zeilen (Mechaniker: 3 Namen + 2 leer, Elektriker: 2 Namen + 3 leer), Start 04.01.2027",
    /Ausgangs-Vorschlag/.test(stand0) && /10 Wochen/.test(await p.locator('[data-vorlage-wochen="mech"]').innerText().catch(() => "")) && /10 Wochen/.test(await p.locator('[data-vorlage-wochen="elek"]').innerText().catch(() => "")) && zeilen0.join(",") === "M Eins,M Zwei,M Drei,leer-mech,leer-mech,E Eins,E Zwei,leer-elek,leer-elek,leer-elek"
    && (await p.locator("#vorlage-start").inputValue().catch(() => "")) === "2027-01-04", stand0 + " · " + zeilen0.join(","));
  // (Y) Takt je Gewerk: Mechaniker auf 12 Wochen stellen, Elektriker bleiben bei 10
  const spaltenVorher = await p.locator("[data-vorlage-pruefung] td[data-vorlage-woche-ok]").count();
  await p.locator('[data-vorlage-wochen-plus="mech"]').click().catch(() => {});
  await p.locator('[data-vorlage-wochen-plus="mech"]').click().catch(() => {});
  await p.waitForTimeout(300);
  const taktBild = await p.evaluate(() => {
    const zeilen = [...document.querySelectorAll("[data-vorlage-raster] tbody tr[data-vorlage-zeile]")].map((tr) => tr.querySelectorAll("select[data-vorlage-zelle]").length);
    const um = document.querySelector("[data-vorlage-umlauf]");
    const t = (g) => { const e = document.querySelector(`[data-vorlage-wochen="${g}"]`); return e ? e.textContent.trim() : ""; };
    return { mech: t("mech"), elek: t("elek"), zeilen: zeilen.join(","), umlauf: um ? um.getAttribute("data-vorlage-umlauf") + ":" + um.textContent.replace(/\s+/g, " ").trim() : "", spalten: document.querySelectorAll("[data-vorlage-pruefung] td[data-vorlage-woche-ok]").length };
  });
  ok("(Y) Takt je Gewerk: Mechaniker auf 12 Wochen gestellt, Elektriker bleiben bei 10; Mechaniker-Zeilen haben 12 Felder, Elektriker-Zeilen 10; statt der Prüfung je Spalte steht eine Prüfung über den Umlauf von 60 Wochen",
    spaltenVorher === 10 && taktBild.mech === "12 Wochen" && taktBild.elek === "10 Wochen" && taktBild.zeilen === "12,12,12,12,12,10,10,10,10,10" && /^[01]:.*60 Wochen/.test(taktBild.umlauf) && taktBild.spalten === 0, JSON.stringify(taktBild).slice(0, 300));
  await p.locator('[data-vorlage-dialog] button[aria-label="Schließen"]').click().catch(() => {});

  await vorlageEinfuegen(p);
  if (process.env.BILD_ORDNER) await p.locator("[data-vorlage-dialog] [role=dialog]").screenshot({ path: process.env.BILD_ORDNER + "/schicht-vorlage-1.png" }).catch(() => {});
  const zeilen1 = await p.locator("[data-vorlage-zeile]").evaluateAll((els) => els.map((e) => e.getAttribute("data-vorlage-zeile")));
  const pruef = async () => p.locator("[data-vorlage-pruefung] td[data-vorlage-woche-ok]").evaluateAll((els) => els.map((e) => e.getAttribute("data-vorlage-woche-ok") + ":" + e.innerText.trim()));
  const pruef1 = await pruef();
  await p.locator('[data-vorlage-zelle="0-0"]').selectOption("T").catch(() => {});
  const pruef2 = await pruef();
  await p.locator('[data-vorlage-zelle="0-0"]').selectOption("F").catch(() => {});
  const pruef3 = await pruef();
  ok("(B3) Text eingefügt: 6 Zeilen (dritte Elektriker-Zeile ohne Mitarbeiter), 4 Wochen, Prüfzeile viermal ‚passt'",
    zeilen1.join(",") === "M Eins,M Zwei,M Drei,E Eins,E Zwei,leer-elek" && pruef1.join("|") === "1:passt|1:passt|1:passt|1:passt", zeilen1.join(",") + " · " + pruef1.join("|"));
  ok("(B3) Zelle ändern (M Eins, Woche 1 → Tag) macht Woche 1 rot ‚Früh: kein Mechaniker', zurückstellen wieder grün",
    /^0:.*Früh: kein Mechaniker/.test(pruef2[0] || "") && pruef3.join("|") === pruef1.join("|"), (pruef2[0] || "") + " → " + (pruef3[0] || ""));

  const leerZeile = p.locator("[data-vorlage-raster] tbody tr").nth(5).locator("select").first();
  const wahl = await leerZeile.locator("option").evaluateAll((els) => els.map((e) => e.value)).catch(() => []);
  await leerZeile.selectOption("Azubi Eins").catch(() => {});
  await p.waitForTimeout(300);
  const mitAzubi = await p.evaluate(() => {
    const tr = document.querySelector('[data-vorlage-plan-woche="2027-01-11"]');
    return { zeile: [...document.querySelectorAll("[data-vorlage-zeile]")].map((e) => e.getAttribute("data-vorlage-zeile"))[5],
      aend: tr ? [...tr.querySelectorAll("[data-vorlage-aenderung]")].map((a) => a.getAttribute("data-vorlage-aenderung")).join(";") : "",
      text: tr ? tr.innerText.replace(/\s+/g, " ") : "",
      pruef: [...document.querySelectorAll("[data-vorlage-pruefung] td[data-vorlage-woche-ok]")].map((e) => e.getAttribute("data-vorlage-woche-ok")).join("") };
  });
  await leerZeile.selectOption("").catch(() => {});
  await p.waitForTimeout(300);
  ok("(X) Die Elektriker-Zeile ohne Mitarbeiter bietet Azubi und Leiter an (nicht die Mechaniker); mit ‚Azubi Eins' gewählt: KW2 bekommt ‚Azubi Eins Tag → Früh', nichts mehr offen, ‚Früh: kein Elektriker' ist weg, Prüfzeile bleibt viermal grün",
    wahl.includes("Azubi Eins") && wahl.includes("Leiter") && !wahl.includes("M Eins") && !wahl.includes("E Eins") && mitAzubi.zeile === "Azubi Eins" && /Azubi Eins\|Tagschicht\|F/.test(mitAzubi.aend) && !/offen:/.test(mitAzubi.text) && !/kein Elektriker/.test(mitAzubi.text) && mitAzubi.pruef === "1111",
    JSON.stringify(wahl) + " · " + JSON.stringify(mitAzubi).slice(0, 260));

  const planZeilen = async () => p.locator("[data-vorlage-plan-woche]").evaluateAll((els) => els.map((e) => ({
    montag: e.getAttribute("data-vorlage-plan-woche"), aktiv: e.getAttribute("data-vorlage-aktiv"),
    aend: [...e.querySelectorAll("[data-vorlage-aenderung]")].map((a) => a.getAttribute("data-vorlage-aenderung")),
    hand: [...e.querySelectorAll("[data-vorlage-hand]")].map((a) => a.getAttribute("data-vorlage-hand")),
    vertr: [...e.querySelectorAll("[data-vorlage-vertretung]")].map((a) => a.getAttribute("data-vorlage-vertretung")),
    text: e.innerText.replace(/\s+/g, " ").trim(),
  })));
  const z = await planZeilen();
  const zw = (montag) => z.find((x) => x.montag === montag) || { aend: [], hand: [], vertr: [], text: "" };
  ok("(B4) KW1: M Eins Nacht → Früh, M Zwei Tag → Nacht; E Eins bleibt von Hand (Urlaub); E Zwei bleibt als Vertretung auf Früh; danach ‚Spät mit B fehlt'",
    zw("2027-01-04").aend.join(";") === "M Eins|Nacht|F;M Zwei|Tagschicht|N" && zw("2027-01-04").hand.join() === "E Eins" && zw("2027-01-04").vertr.join() === "E Zwei"
    && /E Zwei Früh als Vertretung für E Eins/.test(zw("2027-01-04").text) && /Spät mit B fehlt$/.test(zw("2027-01-04").text), JSON.stringify(zw("2027-01-04")).slice(0, 330));
  ok("(B5) KW2: vier Änderungen und ‚offen: Früh (Elektriker)'; KW3: M Zwei (Wochenende) und (X) Leiter Früh → Tag ‚nicht in der Vorlage'; KW4: M Eins Spät → Tag, E Eins → Früh + WE, E Zwei → Nacht, von Hand bleiben M Zwei und M Drei",
    zw("2027-01-11").aend.join(";") === "M Eins|Tagschicht|B;M Zwei|Tagschicht|FW;E Eins|Tagschicht|N;E Zwei|Tagschicht|S" && /offen: Früh \(Elektriker\)/.test(zw("2027-01-11").text) && /Früh: kein Elektriker/.test(zw("2027-01-11").text)
    && zw("2027-01-18").aend.join(";") === "M Zwei|Früh|F;Leiter|Früh|T" && /einzelne Tage angeglichen/.test(zw("2027-01-18").text) && /Leiter Früh → Tag nicht in der Vorlage/.test(zw("2027-01-18").text)
    && zw("2027-01-25").aend.join(";") === "M Eins|Spät|T;E Eins|Tagschicht|FW;E Zwei|Tagschicht|N" && zw("2027-01-25").hand.join() === "M Zwei,M Drei" && /offen: Spät \(Elektriker\)/.test(zw("2027-01-25").text),
    JSON.stringify(z.map((x) => [x.montag, x.aend, x.hand])).slice(0, 420));
  const summe = (await p.locator("[data-vorlage-summe]").innerText().catch(() => "")).replace(/\s+/g, " ");
  await p.locator('[data-vorlage-plan-woche="2027-02-01"] input[type=checkbox]').uncheck().catch(() => {});
  await p.waitForTimeout(300);
  const knopfText = (await p.locator("[data-vorlage-eintragen]").innerText().catch(() => "")).replace(/\s+/g, " ").trim();
  if (process.env.BILD_ORDNER) await p.locator("[data-vorlage-dialog] [role=dialog]").screenshot({ path: process.env.BILD_ORDNER + "/schicht-vorlage-2.png" }).catch(() => {});
  await p.locator("[data-vorlage-eintragen]").click().catch(() => {});
  await p.waitForTimeout(900);
  const fertig = (await p.locator("[data-vorlage-fertig]").innerText().catch(() => "")).replace(/\s+/g, " ");
  ok("(B6) Summe: 5 Wochen, 16 Änderungen in 5 Wochen, 2 Schichten offen; KW5 abgewählt → ‚11 Änderungen in 4 Wochen eintragen'; Fertig-Meldung",
    /5 Wochen: 16 Änderungen in 5 Wochen/.test(summe) && /2 Schichten offen/.test(summe) && z.length === 5 && knopfText === "11 Änderungen in 4 Wochen eintragen" && /11 Änderungen in 4 Wochen eingetragen/.test(fertig), summe + " · " + knopfText);

  const danachAlle = await alle();
  const nachher = danachAlle.filter((e) => e.category === "SCHICHT");
  const vEintrag = danachAlle.find((e) => e.category === "SCHICHTVORLAGE");
  ok("(B7) Vorlage liegt als Eintrag in den Daten: Start 04.01.2027, 4 Wochen, 6 Zeilen, letzte Zeile Elektriker ohne Namen",
    !!vEintrag && vEintrag.start === "2027-01-04" && vEintrag.date === "2027-01-04" && vEintrag.wochen === 4 && vEintrag.zeilen.length === 6 && vEintrag.zeilen[0].name === "M Eins" && vEintrag.zeilen[0].werte.join("") === "FBST" && vEintrag.zeilen[5].name === "" && vEintrag.zeilen[5].gewerk === "elek",
    vEintrag ? JSON.stringify(vEintrag.zeilen.map((x) => (x.name || "-") + ":" + x.werte.join(""))) : "kein Eintrag");
  const kw1 = tageAb("2027-01-04", 5), kw2 = tageAb("2027-01-11", 7), kw3 = tageAb("2027-01-18", 7), kw4 = tageAb("2027-01-25", 7), kw5 = tageAb("2027-02-01", 5);
  ok("(B7) KW1: M Eins Früh statt Nacht, Feiertag 06.01. frei; M Zwei Nacht; KW2: M Zwei Früh + Bereitschaft Sa/So",
    von(nachher, "M Eins", kw1) === "Früh*,Früh*,-,Früh*,Früh*" && von(nachher, "M Zwei", kw1) === "Nacht*,Nacht*,-,Nacht*,Nacht*" && von(nachher, "M Zwei", kw2) === "Früh*,Früh*,Früh*,Früh*,Früh*,Bereits.*,Bereits.*",
    [von(nachher, "M Eins", kw1), von(nachher, "M Zwei", kw2)].join(" | "));
  ok("(B7) KW3: Bereitschaft Sa/So von M Zwei gelöscht, Früh bleibt; KW4: M Eins ohne Eintrag, E Eins Früh + Bereitschaft; abgewählte KW5 unberührt",
    von(nachher, "M Zwei", kw3) === "Früh,Früh,Früh,Früh,Früh,-,-" && von(nachher, "M Eins", kw4) === "-,-,-,-,-,-,-" && von(nachher, "E Eins", kw4) === "Früh*,Früh*,Früh*,Früh*,Früh*,Bereits.*,Bereits.*" && von(nachher, "M Eins", kw5) === "-,-,-,-,-",
    [von(nachher, "M Zwei", kw3), von(nachher, "M Eins", kw4), von(nachher, "E Eins", kw4)].join(" | "));
  ok("(X) Gespeichert: die fortgeschriebene Früh des Leiters in KW3 ist gelöscht (er steht nicht in der Vorlage); der Azubi hat keinen Eintrag bekommen (Zeile wieder ohne Mitarbeiter)",
    von(vorher, "Leiter", kw3.slice(0, 5)) === "Früh,Früh,Früh,Früh,Früh" && von(nachher, "Leiter", kw3.slice(0, 5)) === "-,-,-,-,-" && !nachher.some((e) => e.name === "Azubi Eins"), von(nachher, "Leiter", kw3.slice(0, 5)));
  const ids = danachAlle.map((e) => e.id);
  ok("(B8) Von Hand Geplantes unverändert (E Eins Urlaub, M Zwei Früh KW4, M Drei Urlaubstag); Vertretung E Zwei KW1 Früh steht noch; keine doppelten Ids",
    handBild(nachher.filter((e) => !e.vorlage)) === handBild(vorher) && von(nachher, "E Zwei", kw1) === "Früh,Früh,-,Früh,Früh" && von(nachher, "E Eins", kw1) === "Urlaub,Urlaub,-,Urlaub,Urlaub"
    && von(nachher, "M Zwei", kw4.slice(0, 5)) === "Früh,Früh,Früh,Früh,Früh" && von(nachher, "M Drei", kw4.slice(0, 5)) === "-,-,Urlaub,-,-" && new Set(ids).size === ids.length,
    `Schicht-Einträge vorher ${vorher.length}, nachher ${nachher.length}`);

  const stand2 = (await p.locator("[data-vorlage-stand]").innerText().catch(() => "")).trim();
  await p.locator('[data-vorlage-dialog] button[aria-label="Schließen"]').click().catch(() => {});
  await p.waitForTimeout(400);
  const m2 = await marken();
  // Die Vorlage ist ein Eintrag mit Datum - sie darf in keinem Bereich als Termin auftauchen.
  let sichtbar = "";
  const bereiche = await p.locator("button[data-hauptbereich]").evaluateAll((els) => els.map((e) => e.getAttribute("data-hauptbereich")));
  for (const b of bereiche) {
    await p.locator(`button[data-hauptbereich="${b}"]`).click().catch(() => {});
    await p.waitForTimeout(350);
    if (/Schicht-Vorlage|SCHICHTVORLAGE/.test(await p.locator("body").innerText())) sichtbar += b + " ";
  }
  ok("(B9) Danach: Wochenkopf markiert KW 1, 2 und 4; Dialog zeigt ‚gespeicherte Vorlage'; die Vorlage taucht in keinem Bereich als Eintrag auf",
    m2.map((x) => x[0]).join(",") === "KW 1,KW 2,KW 4" && /gespeicherte Vorlage/.test(stand2) && sichtbar === "" && bereiche.length >= 3, m2.map((x) => x[0]).join(",") + " · " + stand2 + " · Bereiche: " + bereiche.join(",") + (sichtbar ? " · SICHTBAR IN: " + sichtbar : ""));

  // (R) Rechenlogik direkt
  const direkt = await p.evaluate(({ start, text }) => {
    const M = window.__wkVorlageTest;
    if (!M) return null;
    const team = JSON.parse(localStorage.getItem("werkstatt-kalender-config")).team;
    const feiertage = new Map([["2027-01-06", "Heilige Drei Könige"]]);
    const v = M.vorlageAusText(text, team, "2027-01-04");
    const opt = { von: "2027-01-04", bis: "2027-02-05", heute: "2026-12-09", feiertage };
    const erst = M.nachVorlagePlanen(start, team, v, opt);
    const zweit = M.nachVorlagePlanen(M.planAnwenden(start, erst.wochen), team, v, opt);
    const zurueck = M.vorlageAusText(M.vorlageAlsText(v), team, "");
    const zehn = Array.from({ length: 5 }, (_, i) => ({ name: "M" + i, rolle: "mech" })).concat(Array.from({ length: 5 }, (_, i) => ({ name: "E" + i, rolle: "elek" })));
    // (X) Azubi in der Elektriker-Zeile
    const v2 = M.vorlageAusText(text.replace("Elektriker 3 (Elektriker)", "Azubi Eins (Elektriker)"), team, "2027-01-04");
    const mit = M.nachVorlagePlanen(start, team, v2, opt);
    const mitZweit = M.nachVorlagePlanen(M.planAnwenden(start, mit.wochen), team, v2, opt);
    const rolle = (vv, name) => (M.teamMitVorlage ? M.teamMitVorlage(team, vv).find((t) => t.name === name).rolle : "fehlt");
    const azubi = { zeile: v2.zeilen[5].name + "/" + v2.zeilen[5].gewerk, offen: mit.summen.offeneSchichten, kw2: mit.wochen[1].nachher.join("·") || "passt",
      kw2Azubi: mit.wochen[1].aenderungen.filter((a) => a.person === "Azubi Eins").map((a) => a.rolle + ":" + a.nach).join(),
      rolle: rolle(v2, "Azubi Eins"), rolleOhne: rolle(v, "Azubi Eins"), leiter: rolle(v2, "Leiter"), zweit: mitZweit.summen.aenderungen, verletzt: mit.summen.verletztNachher };
    // (Y) Sechs Mechaniker im 12-Wochen-Ring, fünf Elektriker im 10-Wochen-Ring (Stellen wie in Robertos Plan)
    const elf = Array.from({ length: 6 }, (_, i) => ({ name: "M" + i, rolle: "mech" })).concat(Array.from({ length: 5 }, (_, i) => ({ name: "E" + i, rolle: "elek" })));
    const ringText = ["Schichtplan-Vorlage, Takt Mechaniker 12 Wochen, Elektriker 10 Wochen, Woche 1 ab 2027-01-04",
      "M0 (Mechaniker): B N T T FW S T T T T T F", "M1 (Mechaniker): T T FW S T T T T T F B N", "M2 (Mechaniker): FW S T T T T T F B N T T",
      "M3 (Mechaniker): T T T T T F B N T T FW S", "M4 (Mechaniker): T T T F B N T T FW S T T", "M5 (Mechaniker): T F B N T T FW S T T T T",
      "E0 (Elektriker): F B N T T FW S T T T", "E1 (Elektriker): N T T FW S T T T F B", "E2 (Elektriker): T FW S T T T F B N T",
      "E3 (Elektriker): S T T T F B N T T FW", "E4 (Elektriker): T T F B N T T FW S T"].join("\n");
    let ring = null;
    if (M.vorlageUmlauf) {
      const vr = M.vorlageAusText(ringText, elf, "");
      const pr = M.vorlagePruefen(vr, elf);
      const plan = M.nachVorlagePlanen([], elf, vr, { von: "2027-01-04", bis: "2028-02-27", heute: "2026-12-09", feiertage: new Map() });
      const nach = (i, name) => plan.wochen[i].aenderungen.filter((a) => a.person === name).map((a) => a.nach).join();
      const alt = M.vorlageNormal({ start: "2027-01-04", wochen: 4, zeilen: [{ name: "", gewerk: "mech", werte: ["F", "B", "S", "T"] }, { name: "", gewerk: "elek", werte: ["B", "S", "F", "N"] }] });
      ring = { takt: vr.takt.mech + "/" + vr.takt.elek + "/" + vr.wochen, umlauf: M.vorlageUmlauf(vr), geprueft: pr.length, verstoesse: pr.filter((x) => x.verstoesse.length).length,
        laengen: vr.zeilen.map((z) => z.werte.length).join(","), kopf: M.vorlageAlsText(vr).split("\n")[0], gleich: JSON.stringify(M.vorlageAusText(M.vorlageAlsText(vr), elf, "")) === JSON.stringify(vr),
        wochen: plan.summen.wochen, verletzt: plan.summen.verletztNachher, w12: nach(11, "M0") + "|" + nach(11, "E0"), w13: nach(12, "M0") + "|" + nach(12, "E0"), taktText: String(plan.wochen[12].taktWoche),
        alt: alt.takt.mech + "/" + alt.takt.elek + "/" + alt.wochen };
    }
    return { ring, azubi, erst: erst.summen, zweit: zweit.summen, gleich: JSON.stringify(zurueck) === JSON.stringify(v), takt: [M.taktWoche(v, "2027-01-04"), M.taktWoche(v, "2027-02-01"), M.taktWoche(v, "2026-12-28")].join(","),
      grundtakt: M.vorlagePruefen(M.vorlageVorschlag(zehn, "2027-01-04"), zehn).map((x) => x.verstoesse.length).join("") };
  }, { start: vorher, text: VORLAGE_TEXT });
  ok("(R) Alles anwenden und noch einmal rechnen: 0 Änderungen; offen bleiben dieselben 2 Schichten",
    !!direkt && direkt.erst.aenderungen === 16 && direkt.erst.offeneSchichten === 2 && direkt.zweit.aenderungen === 0 && direkt.zweit.neu === 0 && direkt.zweit.weg === 0 && direkt.zweit.offeneSchichten === 2, JSON.stringify(direkt && [direkt.erst, direkt.zweit]));
  ok("(R) Text hin und zurück ergibt dieselbe Vorlage; Takt-Woche: 04.01. = 1, 01.02. = 1, 28.12.2026 = 4; der 10-Wochen-Takt mit je 5 Leuten erfüllt die Regel in allen zehn Wochen",
    !!direkt && direkt.gleich === true && direkt.takt === "0,0,3" && direkt.grundtakt === "0000000000", JSON.stringify(direkt && [direkt.gleich, direkt.takt, direkt.grundtakt]));
  ok("(X) Rechenlogik: ‚Azubi Eins (Elektriker)' im Text bleibt mit Namen in der Elektriker-Zeile und zählt als Elektriker (nur mit dieser Vorlage; der Leiter bleibt ohne Gewerk); 0 Schichten offen, KW2 passt; zweiter Lauf 0 Änderungen",
    !!direkt && !!direkt.azubi && direkt.azubi.zeile === "Azubi Eins/elek" && direkt.azubi.rolle === "elek" && direkt.azubi.rolleOhne === "azubi" && direkt.azubi.leiter === "" && direkt.azubi.offen === 0 && direkt.azubi.kw2 === "passt" && direkt.azubi.kw2Azubi === "elek:Früh" && direkt.azubi.zweit === 0, JSON.stringify(direkt && direkt.azubi));
  ok("(Y) Rechenlogik: Text mit 12 Kürzeln je Mechaniker und 10 je Elektriker → Takt 12/10, Umlauf 60 Wochen, alle 60 Wochen der Vorlage passen, Text hin und zurück gleich; eine alte Vorlage ohne Takt-Angabe gilt für beide Gewerke (4/4)",
    !!direkt && !!direkt.ring && direkt.ring.takt === "12/10/12" && direkt.ring.umlauf === 60 && direkt.ring.geprueft === 60 && direkt.ring.verstoesse === 0 && direkt.ring.laengen === "12,12,12,12,12,12,10,10,10,10,10"
    && direkt.ring.kopf === "Schichtplan-Vorlage, Takt Mechaniker 12 Wochen, Elektriker 10 Wochen, Woche 1 ab 2027-01-04" && direkt.ring.gleich === true && direkt.ring.alt === "4/4/4", JSON.stringify(direkt && direkt.ring));
  ok("(Y) Rechenlogik: 60 Wochen ab 04.01.2027 eingeplant, jede passt; jede Zeile läuft im eigenen Takt weiter (Woche 12: M0 Früh, E0 Spät mit B; Woche 13: M0 wieder Spät mit B, E0 schon Nacht; Anzeige ‚M 1 · E 3')",
    !!direkt && !!direkt.ring && direkt.ring.wochen === 60 && direkt.ring.verletzt === 0 && direkt.ring.w12 === "Früh|Spät mit B" && direkt.ring.w13 === "Spät mit B|Nacht" && direkt.ring.taktText === "M 1 · E 3", JSON.stringify(direkt && direkt.ring).slice(0, 200));
  ok("(E) Keine Skriptfehler (ohne gemeinsame Datei)", fehler.length === 0, fehler.join(" | "));
  await ctx.close();

  /* ---------- (D) mit gemeinsamer Datei: steht es in der Datei? ---------- */
  const d = await start(browser, true);
  const datei = async () => d.p.evaluate(() => { try { return JSON.parse(window.__ordner["werkstatt-kalender-daten.json"]); } catch (e) { return null; } });
  await vorlageEinfuegen(d.p);
  await d.p.locator("[data-vorlage-eintragen]").click().catch(() => {});
  let inhalt = null;
  for (let i = 0; i < 40; i++) { // bis zu 20 s auf das Schreiben warten
    await d.p.waitForTimeout(500);
    inhalt = await datei();
    if (inhalt && (inhalt.entries || []).some((e) => e.vorlage)) break;
  }
  const de = (inhalt && inhalt.entries || []).filter((e) => e.category === "SCHICHT");
  const dv = (inhalt && inhalt.entries || []).find((e) => e.category === "SCHICHTVORLAGE");
  const kw4Ids = tageAb("2027-01-25", 5).map((k) => `schicht-t|M Eins|${k}`);
  ok("(D) In der Datei: die Vorlage (4 Wochen, 6 Zeilen), M Eins KW1 Früh, M Eins KW5 Früh (nichts abgewählt)",
    !!dv && dv.wochen === 4 && dv.zeilen.length === 6 && von(de, "M Eins", tageAb("2027-01-04", 5)) === "Früh*,Früh*,-,Früh*,Früh*" && von(de, "M Eins", tageAb("2027-02-01", 5)) === Array(5).fill("Früh*").join(","),
    inhalt ? `${de.length} Schicht-Einträge in der Datei, davon ${de.filter((e) => e.vorlage).length} nach Vorlage` : "Datei nicht lesbar");
  ok("(D) Gelöschtes ist aus der Datei und trägt einen Lösch-Vermerk: M Eins 25.–29.01. (5 Einträge)",
    !!inhalt && kw4Ids.every((id) => !de.some((e) => e.id === id)) && kw4Ids.every((id) => inhalt.deleted && inhalt.deleted[id]),
    inhalt ? `Vermerke: ${kw4Ids.filter((id) => inhalt.deleted && inhalt.deleted[id]).length} von 5` : "");
  ok("(E) Keine Skriptfehler (mit gemeinsamer Datei)", d.fehler.length === 0, d.fehler.join(" | "));
  await d.ctx.close();

  await browser.close();
  console.log(`\n${pass} PASS / ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("CRASH:", e.message); process.exit(1); });
