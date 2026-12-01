// Härtetest: EIN BEREICH LÄSST SICH AUCH FÜR DIE VERWALTER AUSBLENDEN
// (Roll-out 90, Roberto 01.12. zur Zeiterfassung: "bitte auch für Verwalter ausblenden")
//
// Bis dahin galt "Der Verwalter darf immer alles" - die Rechte-Matrix hatte für
// ihn keine Auswahl. Die Zeiterfassung wird in der Werkstatt nicht benutzt und
// soll auch bei den Verwaltern nicht mehr unter "Berichte" stehen.
//
//  (V1) Vorher: der Verwalter sieht "Zeiterfassung" unter Berichte.
//  (V2) Benutzer & Rechte: Auswahl "Verwalter: Zeiterfassung" (steht auf
//       "bearbeiten"); für Aktionen wie "Verwalten (⚙)" gibt es KEINE Auswahl -
//       der Verwalter kann sich nicht aussperren.
//  (V3) Auf "ausgeblendet": gespeichert als rechte.verwalter.ZEIT = "aus", die
//       Spalten Bearbeiter und Leser bleiben, wie sie waren.
//  (V4) Unter Berichte fehlt "Zeiterfassung"; To-do und Störungen sind da, das
//       Zahnrad auch.
//  (V5) Nach dem Neuladen ist es immer noch ausgeblendet.
//  (V6) Ein Bearbeiter, dem die Matrix die Zeiterfassung erlaubt, sieht sie
//       weiter - die Verwalter-Spalte gilt nur für Verwalter.
//  (V7) Zurück auf "bearbeiten": wieder da, in den Einstellungen steht kein
//       Eintrag mehr.
//  (D)  Über die gemeinsame Datei: der Eintrag steht wirklich in der Datei, die
//       Benutzerliste und die übrigen Rechte bleiben erhalten.
//  (E)  Keine Skriptfehler.
//
// Rot-Nachweis: APP_PFAD=<Bau vom 30.11.> -> V2 rot (keine Auswahl in der
// Verwalter-Spalte), danach Abbruch.
const UMG = require("../umgebung"); // Repo-Ort, App-Datei, Browser (Roll-out 73)
const { chromium } = require("playwright-core");
const APP = UMG.APP;
let pass = 0, fail = 0;
const ok = (n, c, zusatz) => { console.log((c ? "PASS" : "FAIL") + " | " + n + (zusatz ? "   (" + zusatz + ")" : "")); c ? pass++ : fail++; };

(async () => {
  const browser = await chromium.launch({ executablePath: UMG.CHROMIUM, headless: true, args: ["--no-sandbox"] });
  const vorbereiten = () => (name) => {
    delete window.showOpenFilePicker; delete window.showSaveFilePicker;
    localStorage.setItem("bta-standort", "scheurich");
    if (!localStorage.getItem("werkstatt-kalender-config")) localStorage.setItem("werkstatt-kalender-config", JSON.stringify({ tpmAnlagen: [], riItems: [], team: [{ name: "Test Person", rolle: "mech" }], benutzer: [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }, { name: "Berta", rolle: "bearbeiter", kennwortHash: "" }] }));
    localStorage.setItem("werkstatt-kalender-benutzer", name);
    localStorage.setItem("werkstatt-kalender-name", name);
  };
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const p = await ctx.newPage();
  const fehler = [];
  p.on("pageerror", (e) => { fehler.push(e.message); console.log("PAGEERROR:", e.message); });
  await p.addInitScript(vorbereiten(), "Chef");
  await p.goto(APP);
  await p.waitForTimeout(800);

  const zeitKnoepfe = async (seite) => { await seite.locator('button[data-hauptbereich="BERICHTE"]').click({ timeout: 10000 }); await seite.waitForTimeout(400); return seite.getByRole("button", { name: /^Zeiterfassung/ }).count(); };
  const matrixAuf = async () => { await p.locator('button[aria-label="Verwalten"]').click(); await p.waitForTimeout(400); await p.getByRole("button", { name: "Benutzer & Rechte", exact: true }).click(); await p.waitForTimeout(300); };
  const matrixZu = async () => { await p.locator('button[aria-label="Schließen"]').last().click(); await p.waitForTimeout(300); };
  const rechteGespeichert = () => p.evaluate(() => (JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").rechte) || null);

  /* (V1) */
  const vorher = await zeitKnoepfe(p);
  ok("(V1) Vorher: der Verwalter sieht „Zeiterfassung“ unter Berichte", vorher >= 1, vorher + " Knöpfe");

  /* (V2) */
  await matrixAuf();
  const wahl = p.getByLabel("Verwalter: Zeiterfassung");
  const wahlDa = (await wahl.count()) === 1;
  ok("(V2) Auswahl „Verwalter: Zeiterfassung“ steht auf „bearbeiten“; für „Verwalten (⚙)“ gibt es keine", wahlDa && (await wahl.inputValue()) === "bearbeiten" && (await p.getByLabel("Verwalter: Verwalten (⚙)").count()) === 0, wahlDa ? await wahl.inputValue() : "keine Auswahl in der Verwalter-Spalte");
  if (!wahlDa) { console.log(`\n${pass} PASS, ${fail} FAIL`); await browser.close(); process.exit(1); }

  /* (V3) */
  await wahl.selectOption("aus");
  await p.waitForFunction(() => { const r = JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").rechte; return r && r.verwalter && r.verwalter.ZEIT === "aus"; }, null, { timeout: 10000 });
  const r3 = await rechteGespeichert();
  ok("(V3) Gespeichert: rechte.verwalter.ZEIT = „aus“; Bearbeiter und Leser unverändert (bearbeiten / sehen)", r3.verwalter.ZEIT === "aus" && Object.keys(r3.verwalter).length === 1 && r3.bearbeiter.ZEIT === "bearbeiten" && r3.leser.ZEIT === "sehen", JSON.stringify(r3.verwalter) + " " + r3.bearbeiter.ZEIT + "/" + r3.leser.ZEIT);
  await matrixZu();

  /* (V4) */
  const nachher = await zeitKnoepfe(p);
  const todo = await p.getByRole("button", { name: /^To-do/ }).count(), stoer = await p.getByRole("button", { name: /^Störungen/ }).count();
  ok("(V4) Unter Berichte fehlt „Zeiterfassung“; To-do und Störungen sind da, das Zahnrad auch", nachher === 0 && todo >= 1 && stoer >= 1 && (await p.locator('button[aria-label="Verwalten"]').count()) === 1, `Zeiterfassung ${nachher}, To-do ${todo}, Störungen ${stoer}`);

  /* (V5) */
  await p.reload();
  await p.waitForTimeout(600);
  ok("(V5) Nach dem Neuladen weiter ausgeblendet", (await zeitKnoepfe(p)) === 0);

  /* (V6) */
  // Eigenes Browser-Fenster mit eigenem Speicher (ein anderer Rechner): Im selben
  // Speicher bliebe die Anmeldung des Verwalters wirksam. Die Einstellungen kommen
  // so herüber, wie der Verwalter sie eben gespeichert hat.
  // Die Benutzerliste kommt wieder dazu: persistConfig schreibt sie nur mit, wenn sie
  // sich ändert - in der gemeinsamen Datei bleibt sie stehen (gemessen 01.12.: 13
  // Benutzer vor und nach dem Umstellen), im reinen Browser-Speicher dieses Tests fehlt
  // sie danach. Ohne Liste wäre hier jeder Verwalter und die Prüfung sagte nichts.
  const einstellungen = await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("werkstatt-kalender-config")); c.benutzer = [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }, { name: "Berta", rolle: "bearbeiter", kennwortHash: "" }]; return JSON.stringify(c); });
  const ctxB = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pb = await ctxB.newPage();
  pb.on("pageerror", (e) => { fehler.push(e.message); console.log("PAGEERROR (Berta):", e.message); });
  await pb.addInitScript((c) => localStorage.setItem("werkstatt-kalender-config", c), einstellungen);
  await pb.addInitScript(vorbereiten(), "Berta");
  await pb.goto(APP);
  await pb.waitForTimeout(800); // erst wenn Anmeldung und Rechte stehen - vorher springt die Ansicht noch einmal zurück
  const beiBerta = await zeitKnoepfe(pb);
  const bertaRechte = await pb.evaluate(() => JSON.parse(localStorage.getItem("werkstatt-kalender-config")).rechte.verwalter);
  ok("(V6) Die Bearbeiterin sieht die Zeiterfassung weiter (ihre Spalte erlaubt sie), ein Zahnrad hat sie nicht - obwohl in ihren Einstellungen verwalter.ZEIT = „aus“ steht", beiBerta >= 1 && (await pb.locator('button[aria-label="Verwalten"]').count()) === 0 && bertaRechte.ZEIT === "aus", beiBerta + " Knöpfe, verwalter: " + JSON.stringify(bertaRechte) + ", Zahnrad " + (await pb.locator('button[aria-label="Verwalten"]').count()));
  await ctxB.close();

  /* (V7) */
  await matrixAuf();
  await p.getByLabel("Verwalter: Zeiterfassung").selectOption("bearbeiten");
  await p.waitForFunction(() => { const r = JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").rechte; return r && r.verwalter && !("ZEIT" in r.verwalter); }, null, { timeout: 10000 });
  await matrixZu();
  const wieder = await zeitKnoepfe(p);
  ok("(V7) Zurück auf „bearbeiten“: „Zeiterfassung“ ist wieder da, kein Eintrag mehr in den Einstellungen", wieder >= 1 && Object.keys((await rechteGespeichert()).verwalter).length === 0, wieder + " Knöpfe");

  /* (D) Dasselbe über die GEMEINSAME DATEI - dort liegen die echten Rechte. Die Datei
         lebt hier in Node (wie in harte-42); geprüft wird, was wirklich hineingeschrieben wird. */
  const jetztIso = new Date().toISOString();
  let dateiInhalt = JSON.stringify({ format: "werkstatt-kalender-v1", savedAt: jetztIso, entries: [], deleted: {},
    config: { tpmAnlagen: [], riItems: [], team: [{ name: "Test Person", rolle: "mech" }], benutzer: [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }, { name: "Berta", rolle: "bearbeiter", kennwortHash: "" }], rechte: { bearbeiter: { ZEIT: "aus", BACKLOG: "aus" }, leser: { ZEIT: "aus" } } } });
  const ctxD = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pd = await ctxD.newPage();
  pd.on("pageerror", (e) => { fehler.push(e.message); console.log("PAGEERROR (Datei):", e.message); });
  await pd.exposeFunction("__leseDatei", () => dateiInhalt);
  await pd.exposeFunction("__schreibeDatei", (t) => { dateiInhalt = t; });
  await pd.addInitScript(() => {
    const handle = {
      name: "kalender-daten.json", kind: "file",
      async getFile() { return new File([await window.__leseDatei()], "kalender-daten.json", { type: "application/json" }); },
      async createWritable() { let b = ""; return { async write(t) { b += t; }, async close() { await window.__schreibeDatei(b); } }; },
      async queryPermission() { return "granted"; },
      async requestPermission() { return "granted"; },
    };
    window.showOpenFilePicker = async () => [handle];
    try { localStorage.setItem("bta-standort", "scheurich"); localStorage.setItem("werkstatt-kalender-benutzer", "Chef"); localStorage.setItem("werkstatt-kalender-name", "Chef"); } catch (e) { /* dann fragt die App */ }
  });
  await pd.goto(APP);
  await pd.waitForTimeout(500);
  await pd.locator('button[aria-label="Gemeinsame Datei"]').click();
  await pd.getByText("Vorhandene Datei öffnen …").click();
  await pd.waitForTimeout(1000);
  await pd.locator('button[aria-label="Schließen"]').last().click({ timeout: 3000 }).catch(() => {});
  await pd.waitForTimeout(300);
  await pd.locator('button[aria-label="Verwalten"]').click();
  await pd.waitForTimeout(400);
  await pd.getByRole("button", { name: "Benutzer & Rechte", exact: true }).click();
  await pd.waitForTimeout(300);
  await pd.getByLabel("Verwalter: Zeiterfassung").selectOption("aus");
  let inDatei = null;
  for (let i = 0; i < 60; i++) { inDatei = JSON.parse(dateiInhalt).config; if (inDatei.rechte && inDatei.rechte.verwalter && inDatei.rechte.verwalter.ZEIT === "aus") break; await new Promise((r) => setTimeout(r, 250)); }
  ok("(D) In der gemeinsamen Datei steht rechte.verwalter.ZEIT = „aus“; die Benutzerliste (2) und die übrigen Rechte (Backlog aus) sind noch da", !!inDatei.rechte && !!inDatei.rechte.verwalter && inDatei.rechte.verwalter.ZEIT === "aus" && Array.isArray(inDatei.benutzer) && inDatei.benutzer.length === 2 && inDatei.rechte.bearbeiter.ZEIT === "aus" && inDatei.rechte.bearbeiter.BACKLOG === "aus" && inDatei.rechte.leser.ZEIT === "aus", JSON.stringify(inDatei.rechte && inDatei.rechte.verwalter) + ", Benutzer " + (inDatei.benutzer || []).length);
  await pd.locator('button[aria-label="Schließen"]').last().click();
  await pd.waitForTimeout(300);
  ok("(D) Der Verwalter an der gemeinsamen Datei sieht die Zeiterfassung nicht mehr", (await zeitKnoepfe(pd)) === 0);
  await ctxD.close();

  ok("(E) Keine Skriptfehler", fehler.length === 0, fehler.join("; "));
  await browser.close();
  console.log(`\n${pass} PASS, ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("FAIL | Abbruch: " + (e && e.stack || e)); process.exit(1); });
