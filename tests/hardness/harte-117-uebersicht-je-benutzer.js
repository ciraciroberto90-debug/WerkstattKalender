// Härtetest: ÜBERSICHT JE BENUTZER
// (Roll-out 91, Roberto 02.12.: "kann man die Übersicht nicht nur für Gruppen
//  anpassen ... sondern auch für einzelne Benutzer?" - einstellen darf "nur der Verwalter")
//
// Bisher gab es drei Ziele: "Dieser Rechner" und je eine Vorlage für die Gruppen
// Leser und Bearbeiter. Jetzt wählt der Verwalter unter ⚙ → Personalisieren
// einen Benutzer und stellt dessen Kacheln zusammen. Die Vorlage liegt in den
// Einstellungen (gemeinsame Datei) und gilt an jedem Rechner, an dem sich die
// Person anmeldet.
//
//  (U1) Personalisieren: Auswahl "Benutzer …" mit allen Namen der Benutzerliste.
//  (U2) Für Berta gibt es noch keine eigene Übersicht - Hinweis und Anlegen.
//  (U3) Angelegt und geändert (Kachel 1 = freier Text "Nur für Berta"): steht in
//       den Einstellungen unter uebersichtVorlagen.benutzer.Berta; die
//       Gruppen-Vorlagen sind unberührt.
//  (U4) Der Verwalter selbst sieht die Kachel NICHT.
//  (U5) Berta sieht sie an einem anderen Rechner.
//  (U6) Bernd (dieselbe Gruppe, keine eigene Übersicht) sieht sie nicht.
//  (U7) Hat ein Rechner eine eigene Anordnung ("Dieser Rechner"), geht die vor -
//       auch für Berta.
//  (U8) Bearbeiter haben kein Zahnrad: nur der Verwalter stellt ein.
//  (U9) "Eigene Übersicht löschen": der Eintrag ist weg.
//  (D)  Über die gemeinsame Datei: der Eintrag steht in der Datei, die
//       Benutzerliste bleibt erhalten.
//  (E)  Keine Skriptfehler.
//
// Rot-Nachweis: APP_PFAD=<Bau vom 01.12.> -> U1 rot (keine Auswahl "Benutzer …"),
// danach Abbruch.
const UMG = require("../umgebung"); // Repo-Ort, App-Datei, Browser (Roll-out 73)
const { chromium } = require("playwright-core");
const APP = UMG.APP;
let pass = 0, fail = 0;
const ok = (n, c, zusatz) => { console.log((c ? "PASS" : "FAIL") + " | " + n + (zusatz ? "   (" + zusatz + ")" : "")); c ? pass++ : fail++; };
const BENUTZER = [{ name: "Chef", rolle: "verwalter", kennwortHash: "" }, { name: "Berta", rolle: "bearbeiter", kennwortHash: "" }, { name: "Bernd", rolle: "bearbeiter", kennwortHash: "" }];
const TEXT = "Nur für Berta";

(async () => {
  const browser = await chromium.launch({ executablePath: UMG.CHROMIUM, headless: true, args: ["--no-sandbox"] });
  const fehler = [];
  // Ein Rechner = ein eigenes Browser-Fenster mit eigenem Speicher. einstellungen: was
  // dort als Einstellungen liegt (null = frisch); eigeneAnordnung: "Dieser Rechner".
  const rechner = async (name, einstellungen, eigeneAnordnung) => {
    const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => { fehler.push(name + ": " + e.message); console.log("PAGEERROR (" + name + "):", e.message); });
    await p.addInitScript(([wer, cfg, benutzer, eigen]) => {
      delete window.showOpenFilePicker; delete window.showSaveFilePicker;
      localStorage.setItem("bta-standort", "scheurich");
      if (!localStorage.getItem("werkstatt-kalender-config")) localStorage.setItem("werkstatt-kalender-config", cfg || JSON.stringify({ tpmAnlagen: [], riItems: [], team: [{ name: "Test Person", rolle: "mech" }], benutzer }));
      if (eigen && !localStorage.getItem("wk-uebersicht-layout")) localStorage.setItem("wk-uebersicht-layout", eigen);
      localStorage.setItem("werkstatt-kalender-benutzer", wer);
      localStorage.setItem("werkstatt-kalender-name", wer);
    }, [name, einstellungen, BENUTZER, eigeneAnordnung || ""]);
    await p.goto(APP);
    await p.waitForTimeout(900);
    return { ctx, p };
  };
  const vorlagenGespeichert = (p) => p.evaluate(() => (JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").uebersichtVorlagen) || null);
  const personalisierenAuf = async (p) => { await p.locator('button[aria-label="Verwalten"]').click(); await p.waitForTimeout(400); await p.getByRole("button", { name: "Personalisieren", exact: true }).click(); await p.waitForTimeout(300); };
  const sieht = async (p) => (await p.locator("body").innerText()).includes(TEXT);

  const chef = await rechner("Chef", null);
  const p = chef.p;

  /* (U1) */
  await personalisierenAuf(p);
  const wahl = p.getByLabel("Kacheln für einen Benutzer");
  const wahlDa = (await wahl.count()) === 1;
  const namen = wahlDa ? await wahl.locator("option").evaluateAll((z) => z.map((o) => o.value).filter(Boolean)) : [];
  ok("(U1) Personalisieren: Auswahl „Benutzer …“ mit allen drei Namen", wahlDa && namen.join() === "Chef,Berta,Bernd", wahlDa ? namen.join() : "keine Auswahl „Benutzer …“");
  if (!wahlDa) { console.log(`\n${pass} PASS, ${fail} FAIL`); await browser.close(); process.exit(1); }

  /* (U2) */
  await wahl.selectOption("Berta");
  const hinweis = (await p.locator('[aria-label="Kennzahlen-Kacheln"]').innerText()).replace(/\s+/g, " ");
  ok("(U2) Berta hat noch keine eigene Übersicht - Hinweis mit „Mit Standard anlegen“", /Berta hat noch keine eigene Übersicht/.test(hinweis) && (await p.getByLabel("Benutzer-Übersicht mit Standard anlegen").count()) === 1 && (await p.locator('table[aria-label="Kacheln benutzer:Berta"]').count()) === 0, hinweis.slice(0, 120));

  /* (U3) */
  await p.getByLabel("Benutzer-Übersicht mit Standard anlegen").click();
  await p.locator('table[aria-label="Kacheln benutzer:Berta"]').waitFor({ timeout: 10000 });
  await p.getByLabel("Inhalt Kachel 1 benutzer:Berta").selectOption("text");
  await p.getByLabel("Text Kachel 1 benutzer:Berta").fill(TEXT);
  await p.waitForFunction((t) => { const v = JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").uebersichtVorlagen; return !!(v && v.benutzer && v.benutzer.Berta && JSON.stringify(v.benutzer.Berta).includes(t)); }, TEXT, { timeout: 10000 });
  const v3 = await vorlagenGespeichert(p);
  ok("(U3) Gespeichert unter uebersichtVorlagen.benutzer.Berta; nur dieser eine Eintrag, Gruppen-Vorlagen unberührt (keine)", Object.keys(v3.benutzer).join() === "Berta" && v3.leser == null && v3.bearbeiter == null && Array.isArray(v3.benutzer.Berta.kacheln) && v3.benutzer.Berta.kacheln.length >= 4, Object.keys(v3.benutzer).join() + ", " + v3.benutzer.Berta.kacheln.length + " Kacheln");
  const optionText = await wahl.locator('option[value="Berta"]').innerText();
  await p.locator('button[aria-label="Schließen"]').last().click();
  await p.waitForTimeout(400);

  /* (U4) */
  ok("(U4) In der Auswahl ist Berta markiert („eigene Übersicht“); der Verwalter selbst sieht die Kachel nicht", /eigene Übersicht/.test(optionText) && !(await sieht(p)), optionText);

  /* (U5) bis (U8): andere Rechner mit denselben Einstellungen (dazu die Benutzerliste - im
     reinen Browser-Speicher schreibt persistConfig sie nur mit, wenn sie sich ändert; in
     der gemeinsamen Datei bleibt sie stehen, siehe (D) und harte-116). */
  const einstellungen = await p.evaluate((benutzer) => { const c = JSON.parse(localStorage.getItem("werkstatt-kalender-config")); c.benutzer = benutzer; return JSON.stringify(c); }, BENUTZER);
  const berta = await rechner("Berta", einstellungen);
  ok("(U5) Berta sieht ihre Kachel an einem anderen Rechner", await sieht(berta.p));
  ok("(U8) Berta hat kein Zahnrad - einstellen kann nur der Verwalter", (await berta.p.locator('button[aria-label="Verwalten"]').count()) === 0);
  await berta.ctx.close();
  const bernd = await rechner("Bernd", einstellungen);
  ok("(U6) Bernd (dieselbe Gruppe, keine eigene Übersicht) sieht sie nicht", !(await sieht(bernd.p)) && (await bernd.p.locator("body").innerText()).length > 200);
  await bernd.ctx.close();
  // "Dieser Rechner" mit eigener Anordnung: die Standard-Anordnung, ausdrücklich gespeichert.
  const eigen = JSON.stringify((await vorlagenGespeichert(p)).benutzer.Berta).replace(TEXT, "Rechner-Kachel");
  const bertaAmRechner = await rechner("Berta", einstellungen, eigen);
  const textDort = await bertaAmRechner.p.locator("body").innerText();
  ok("(U7) Rechner mit eigener Anordnung: die des Rechners geht vor (Berta sieht „Rechner-Kachel“, nicht ihre)", textDort.includes("Rechner-Kachel") && !textDort.includes(TEXT));
  await bertaAmRechner.ctx.close();

  /* (U9) */
  await personalisierenAuf(p);
  await p.getByLabel("Kacheln für einen Benutzer").selectOption("Berta");
  await p.getByLabel("Vorlage benutzer:Berta löschen").click();
  await p.waitForFunction(() => { const v = JSON.parse(localStorage.getItem("werkstatt-kalender-config") || "{}").uebersichtVorlagen; return v && v.benutzer && !("Berta" in v.benutzer); }, null, { timeout: 10000 });
  const hinweis9 = (await p.locator('[aria-label="Kennzahlen-Kacheln"]').innerText()).replace(/\s+/g, " ");
  ok("(U9) „Eigene Übersicht löschen“: der Eintrag ist weg, der Hinweis „noch keine eigene Übersicht“ steht wieder da", Object.keys((await vorlagenGespeichert(p)).benutzer).length === 0 && /Berta hat noch keine eigene Übersicht/.test(hinweis9));
  await chef.ctx.close();

  /* (D) Über die GEMEINSAME DATEI (die Datei lebt in Node, wie in harte-42 und harte-116) */
  let dateiInhalt = JSON.stringify({ format: "werkstatt-kalender-v1", savedAt: new Date().toISOString(), entries: [], deleted: {},
    config: { tpmAnlagen: [], riItems: [], team: [{ name: "Test Person", rolle: "mech" }], benutzer: BENUTZER } });
  const ctxD = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pd = await ctxD.newPage();
  pd.on("pageerror", (e) => { fehler.push("Datei: " + e.message); console.log("PAGEERROR (Datei):", e.message); });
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
  await personalisierenAuf(pd);
  await pd.getByLabel("Kacheln für einen Benutzer").selectOption("Berta");
  await pd.getByLabel("Benutzer-Übersicht mit Standard anlegen").click();
  let inDatei = null;
  for (let i = 0; i < 60; i++) { inDatei = JSON.parse(dateiInhalt).config; if (inDatei.uebersichtVorlagen && inDatei.uebersichtVorlagen.benutzer && inDatei.uebersichtVorlagen.benutzer.Berta) break; await new Promise((r) => setTimeout(r, 250)); }
  const vd = inDatei.uebersichtVorlagen || {};
  ok("(D) In der gemeinsamen Datei steht uebersichtVorlagen.benutzer.Berta; die Benutzerliste (3) ist noch da", !!(vd.benutzer && vd.benutzer.Berta && Array.isArray(vd.benutzer.Berta.kacheln)) && Array.isArray(inDatei.benutzer) && inDatei.benutzer.length === 3, "Vorlagen für: " + Object.keys(vd.benutzer || {}).join() + ", Benutzer " + (inDatei.benutzer || []).length);
  await ctxD.close();

  ok("(E) Keine Skriptfehler", fehler.length === 0, fehler.join("; "));
  await browser.close();
  console.log(`\n${pass} PASS, ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("FAIL | Abbruch: " + (e && e.stack || e)); process.exit(1); });
