// Härtetest: FOTOS UND VIDEOS AM STÖRBERICHT (Roll-out 94, Roberto 08.12.:
// „ich möchte außerdem Fotos oder Videos einfügen in störberichten und auch in
// vorhandene einfügen können beim bearbeiten").
//
// Das Foto-Feld im Dialog „Störbericht erfassen/bearbeiten" stand seit dem
// 28.09. ausgegraut mit „BALD". Jetzt ist es der bekannte Foto-Bereich (wie an
// Backlog und To-do) - und nimmt zusätzlich Videos an. Ein Video wird NICHT
// eingedampft, es geht 1:1 in den Unterordner „Fotos" des Datenordners; am
// Bericht steht nur der Verweis samt Größe.
//
//  (A1) NEUER BERICHT: Das Feld ist frei (kein „BALD"), der Knopf nimmt Bilder
//       und Videos an. Ein Foto landet eingedampft im Ordner, am Bericht steht
//       der Verweis.
//  (A2) VORHANDENER BERICHT: Ansehen → Bearbeiten → Foto UND Video anhängen →
//       Speichern. Das Video liegt byte-gleich im Ordner (nicht eingedampft),
//       der Verweis trägt Name video-…​.webm und die Größe.
//  (A3) ANSICHT: Die Video-Kachel zeigt „Video" samt Größe und lädt die Datei
//       NICHT (bis zu 100 MB je Video) - gelesen wird erst beim Klick.
//  (A4) ABSPIELEN: Der Klick öffnet die Großansicht mit einem Video-Spieler,
//       das Video ist abspielbar (Metadaten geladen); Esc schließt nur sie.
//  (A5) ZU GROSS: Ein Video über 100 MB wird mit Grund abgewiesen, nichts
//       wird angehängt, nichts geschrieben.
//  (A6) ENTFERNEN + LÖSCHEN: ✕ am Foto (mit Speichern) löscht die Bilddatei,
//       das Video bleibt; das Löschen des Berichts räumt das Video mit weg.
//  (B1) PROGRAMM (Rahmen mit Kurzblick „stat"): Ein großes Video (9 MB) wird
//       geschrieben und über den Kurzblick kontrolliert - die Datei wird NICHT
//       noch einmal ganz über das Laufwerk zurückgelesen.
//  (B2) PROGRAMM, alter Rahmen ohne Kurzblick: Das Video wird trotzdem
//       gespeichert, kontrolliert wird durch einmaliges Zurücklesen.
//
// Hausregel (Rot-Nachweis, 08.12.): Gegen den Bau vor der Änderung
// (1.280.428 Bytes) ist (A1) rot - dort steht das Feld ausgegraut, es gibt
// keinen Knopf. (B1) ist rot gegen einen Bau OHNE den Kurzblick-Zweig in
// sharedfile.js (fotoSpeichern liest dann die 9 MB zurück). Ergebnisse stehen
// in der Roll-out-Liste, Punkt 94.
const UMG = require("../umgebung"); // Repo-Ort, App-Datei, Browser (Roll-out 73)
const { chromium } = require("playwright-core");
const APP = UMG.APP;

let ok = 0, fail = 0;
const pruef = (n, c, zusatz) => {
  console.log((c ? "PASS | " : "FAIL | ") + n + (zusatz ? "   (" + zusatz + ")" : ""));
  c ? ok++ : fail++;
};

const HEUTE = "2026-12-08";
const config = {
  tpmAnlagen: [{ id: "a1", name: "TS480", role: "takt" }, { id: "a2", name: "VSM1", role: "takt" }],
  riItems: [], team: [],
};
const stoerAlt = { id: "s-alt", nr: 77, date: HEUTE, schicht: "Früh", anlage: "VSM1", stoerung: "Kette gerissen am Einlauf", nochZuTun: "Kette kommt morgen", offen: true, ausfallzeit: 30, melder: "TB", gemeldetAt: HEUTE + "T06:10:00.000Z" };

const KNOPF = 'input[aria-label="Foto oder Video hinzufügen"]';
const stoerungen = (p) => p.evaluate(() => JSON.parse(localStorage.getItem("werkstatt-stoerungen-entries") || "[]"));
const zuStoerungen = async (p) => {
  await p.getByRole("button", { name: /^Berichte/ }).first().click().then(() => p.waitForTimeout(350)).then(() => p.getByRole("button", { name: /^Störungen/ }).first().click());
  await p.waitForTimeout(500);
};
// Zugeklappte Schicht-Gruppen der Störungsliste aufklappen (wie harte-37).
const klappeAlles = async (p) => {
  for (let runde = 0; runde < 3; runde++) {
    const zu = await p.evaluate(() => {
      const treffer = Array.from(document.querySelectorAll("tr")).filter((r) => (r.textContent || "").includes("▸"));
      treffer.forEach((r) => r.click());
      return treffer.length;
    });
    await p.waitForTimeout(350);
    if (!zu) break;
  }
};
const oeffneBericht = async (p, text) => {
  await klappeAlles(p);
  await p.getByText(text).first().click();
  await p.waitForTimeout(600);
};
const bearbeiten = async (p) => {
  await p.getByRole("button", { name: /Bearbeiten/ }).first().click();
  await p.waitForTimeout(500);
};
// Der Speichern-Knopf sitzt am Fuß der Maske; mit dem Foto-Bereich ist sie
// höher als das Fenster - das Ereignis wird deshalb direkt ausgelöst (derselbe
// Weg wie beim Mausklick, siehe harte-37).
const speichern = async (p) => {
  await p.getByRole("button", { name: "Speichern", exact: true }).first().dispatchEvent("click");
  await p.waitForTimeout(1200);
};
// Eine Datei beliebiger Größe in das Auswahlfeld legen, ohne sie von der
// Platte zu holen (Playwright reicht Puffer nur bis 50 MB durch).
const legeDatei = (p, mb, name, art) => p.evaluate(({ mb, name, art, sel }) => {
  const feld = document.querySelector(sel);
  const d = new File([new Uint8Array(Math.round(mb * 1048576))], name, { type: art });
  const dt = new DataTransfer(); dt.items.add(d); feld.files = dt.files;
  feld.dispatchEvent(new Event("change", { bubbles: true }));
}, { mb, name, art, sel: KNOPF });

// Ein "Handyfoto" wie in harte-51: groß genug, dass das Eindampfen messbar ist.
async function handyFoto(p) {
  const dataUrl = await p.evaluate(() => {
    const c = document.createElement("canvas"); c.width = 3000; c.height = 2000;
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, 3000, 2000);
    grad.addColorStop(0, "#3A4756"); grad.addColorStop(1, "#8A5A2B");
    g.fillStyle = grad; g.fillRect(0, 0, 3000, 2000);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `hsl(${i * 6}, 55%, ${30 + (i % 5) * 10}%)`;
      g.beginPath(); g.arc(50 + i * 49, (i * 137) % 2000, 90, 0, Math.PI * 2); g.fill();
    }
    return c.toDataURL("image/jpeg", 0.95);
  });
  return Buffer.from(dataUrl.split(",")[1], "base64");
}
// Ein ECHTES kurzes Video (WebM, ~1 s), im Browser selbst aufgenommen - nur so
// lässt sich messen, dass die Großansicht es wirklich abspielen kann.
async function kurzVideo(p) {
  const b64 = await p.evaluate(async () => {
    const c = document.createElement("canvas"); c.width = 320; c.height = 180;
    const g = c.getContext("2d");
    const rec = new MediaRecorder(c.captureStream(15), { mimeType: "video/webm" });
    const teile = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) teile.push(e.data); };
    const fertig = new Promise((r) => { rec.onstop = r; });
    rec.start();
    for (let i = 0; i < 14; i++) {
      g.fillStyle = `hsl(${i * 25}, 60%, 45%)`; g.fillRect(0, 0, 320, 180);
      g.fillStyle = "#fff"; g.fillRect(i * 20, 70, 40, 40);
      await new Promise((r) => setTimeout(r, 70));
    }
    rec.stop(); await fertig;
    const bytes = new Uint8Array(await new Blob(teile).arrayBuffer());
    let s = ""; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  });
  return Buffer.from(b64, "base64");
}

/* ---------- (A) Browser-Fassung: nachgebauter Datenordner im Speicher ---------- */
async function startOrdner(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 1000 } });
  const p = await ctx.newPage();
  const fehler = [];
  p.on("pageerror", (e) => fehler.push(e.message));
  p.on("dialog", (d) => d.accept());
  await p.clock.setFixedTime(new Date(HEUTE + "T10:00:00"));
  await p.addInitScript(({ c, s }) => {
    delete window.showOpenFilePicker; delete window.showSaveFilePicker;
    localStorage.setItem("werkstatt-kalender-entries", "[]");
    localStorage.setItem("werkstatt-stoerungen-entries", JSON.stringify(s));
    localStorage.setItem("werkstatt-kalender-config", JSON.stringify(c));
    localStorage.setItem("werkstatt-kalender-name", "M. Weber");
    try { localStorage.setItem("bta-standort", "scheurich"); } catch (e) {}
    // Wie in harte-51, zusätzlich zählt __lesungen jedes Holen einer Datei -
    // daran ist messbar, ob eine Kachel das Video lädt oder nicht.
    window.__lesungen = {};
    const artVon = (n) => (/\.webm$/i.test(n) ? "video/webm" : /\.mp4$/i.test(n) ? "video/mp4" : "image/jpeg");
    const ordnerAus = (knoten) => ({
      kind: "directory", name: "Werkstatt_Kalender",
      async getDirectoryHandle(name, opts) {
        if (!knoten.dirs.has(name)) {
          if (!opts || !opts.create) { const err = new Error("nicht da"); err.name = "NotFoundError"; throw err; }
          knoten.dirs.set(name, { dirs: new Map(), files: new Map() });
        }
        return ordnerAus(knoten.dirs.get(name));
      },
      async getFileHandle(name, opts) {
        if (!knoten.files.has(name)) {
          if (!opts || !opts.create) { const err = new Error("nicht da"); err.name = "NotFoundError"; throw err; }
          knoten.files.set(name, new Blob([]));
        }
        return {
          kind: "file", name,
          async createWritable() {
            const teile = [];
            return { async write(x) { teile.push(x); }, async close() { knoten.files.set(name, new Blob(teile)); } };
          },
          async getFile() {
            window.__lesungen[name] = (window.__lesungen[name] || 0) + 1;
            return new File([knoten.files.get(name)], name, { type: artVon(name) });
          },
        };
      },
      async removeEntry(name) {
        if (knoten.files.has(name)) knoten.files.delete(name);
        else if (knoten.dirs.has(name)) knoten.dirs.delete(name);
        else { const err = new Error("nicht da"); err.name = "NotFoundError"; throw err; }
      },
      async *entries() { for (const [n, b] of knoten.files) yield [n, { kind: "file", name: n, async getFile() { return new File([b], n); } }]; },
      async queryPermission() { return "granted"; },
      async requestPermission() { return "granted"; },
    });
    const wurzel = { dirs: new Map(), files: new Map() };
    window.__mockOrdnerHandle = ordnerAus(wurzel);
    window.__fotoDateien = () => {
      const f = wurzel.dirs.get("Fotos");
      return f ? [...f.files.entries()].map(([n, b]) => ({ name: n, size: b.size })) : [];
    };
    window.__fotoBytes = async (name) => {
      const f = wurzel.dirs.get("Fotos");
      const b = f && f.files.get(name);
      return b ? Array.from(new Uint8Array(await b.arrayBuffer())) : null;
    };
  }, { c: config, s: [stoerAlt] });
  await p.goto(APP);
  await p.waitForTimeout(1000);
  await p.evaluate(() => window.__wkSharedTest.adoptFolder(window.__mockOrdnerHandle));
  return { p, ctx, fehler };
}

/* ---------- (B) Programm-Fassung: nachgebaute Desktop-Brücke (wie harte-57) ---------- */
async function startProgramm(browser, { mitKurzblick }) {
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 1000 } });
  const p = await ctx.newPage();
  const fehler = [];
  p.on("pageerror", (e) => fehler.push(e.message));
  p.on("dialog", (d) => d.accept());
  await p.clock.setFixedTime(new Date(HEUTE + "T10:00:00"));
  await p.addInitScript(({ c, stat }) => {
    localStorage.setItem("werkstatt-kalender-config", JSON.stringify(c));
    localStorage.setItem("werkstatt-kalender-name", "M. Weber");
    try { localStorage.setItem("bta-standort", "scheurich"); } catch (e) {}
    const ablage = {
      ordner: { "/werkstatt": true },
      dateien: {
        "/werkstatt/kalender-daten.json": { text: JSON.stringify({
          format: "werkstatt-kalender-v1", savedAt: "2026-12-07T05:00:00.000Z",
          entries: [], deleted: {}, config: c,
        }) },
        "/werkstatt/werkstatt-stoerungen.json": { text: JSON.stringify({
          format: "werkstatt-stoerungen-v1", savedAt: "2026-12-07T05:00:00.000Z", entries: [], deleted: {}, config: null,
        }) },
      },
      merk: {},
      gelesen: {},   // volle Lesungen je Pfad
      geblickt: {},  // Kurzblicke (stat) je Pfad
    };
    window.__ablage = ablage;
    const inhaltVon = (d) => (d.text !== undefined ? new TextEncoder().encode(d.text) : d.bytes);
    const bruecke = {
      // Die Dateiauswahl des Programms: erst die Kalender-Datei, danach (der
      // Test stellt um) die Störungen-Datei daneben.
      waehleDatei: async () => window.__naechsteDatei || "/werkstatt/kalender-daten.json",
      waehleDateiNeu: async () => null,
      waehleOrdner: async () => "/werkstatt",
      lese: async (pf) => {
        const d = ablage.dateien[pf];
        if (!d) return null;
        ablage.gelesen[pf] = (ablage.gelesen[pf] || 0) + 1;
        const bytes = inhaltVon(d);
        return { bytes, geaendert: Date.now(), groesse: bytes.length };
      },
      schreibe: async (pf, text) => { ablage.dateien[pf] = { text: String(text) }; return true; },
      liste: async (o) => Object.keys(ablage.dateien)
        .filter((pf) => pf.startsWith(o + "/") && !pf.slice(o.length + 1).includes("/"))
        .map((pf) => ({ name: pf.split("/").pop(), pfad: pf })),
      entferne: async (pf) => { delete ablage.dateien[pf]; return true; },
      merke: async (k, w) => { if (w === null || w === undefined) delete ablage.merk[k]; else ablage.merk[k] = String(w); return true; },
      gemerkt: async (k) => (k in ablage.merk ? ablage.merk[k] : null),
      oeffnePfad: async () => true,
      pfadInfo: async (pf) => (ablage.ordner[pf] ? "ordner" : ablage.dateien[pf] ? "datei" : null),
      aufUpdate: () => {},
      updateOrdnerSetzen: async () => true,
      updateStatus: async () => ({ ordner: "", stand: "", laeuftAus: "eingebauter Fassung" }),
      updatePruefen: async () => true,
      updateUebernehmen: async () => ({ ok: false }),
      ordnerAnlegen: async (pf) => { ablage.ordner[pf] = true; return true; },
      schreibeBytes: async (pf, bytes) => { ablage.dateien[pf] = { bytes: new Uint8Array(bytes) }; return true; },
    };
    // Der Kurzblick kam am 21.09. in den Rahmen - ältere haben ihn nicht.
    if (stat) {
      bruecke.stat = async (pf) => {
        const d = ablage.dateien[pf];
        if (!d) return null;
        ablage.geblickt[pf] = (ablage.geblickt[pf] || 0) + 1;
        return { groesse: inhaltVon(d).length, geaendert: Date.now() };
      };
    }
    window.__werkstattDesktop = bruecke;
  }, { c: config, stat: mitKurzblick });
  await p.goto(APP);
  await p.waitForTimeout(900);
  await p.locator('button[aria-label="Gemeinsame Datei"]').click();
  await p.getByText("Vorhandene Datei öffnen …").click();
  await p.waitForTimeout(1400);
  return { p, ctx, fehler };
}

const fuelleNeuenBericht = async (p, anlage, text) => {
  await p.getByRole("button", { name: "● Offen" }).click();
  await p.getByPlaceholder("z. B. Presse 3").fill(anlage);
  await p.getByRole("button", { name: "Früh", exact: true }).click();
  await p.getByPlaceholder("Was funktioniert nicht?").fill(text);
  await p.locator('input[aria-label="Bearbeiter (Kürzel)"]').fill("MW");
  await p.waitForTimeout(200);
};

(async () => {
  const browser = await chromium.launch({ executablePath: UMG.CHROMIUM, headless: true, args: ["--no-sandbox"] });

  /* ================= (A) Browser-Fassung ================= */
  {
    const { p, ctx, fehler } = await startOrdner(browser);
    const foto = await handyFoto(p);
    const video = await kurzVideo(p);
    await zuStoerungen(p);

    /* ---- (A1) Neuer Bericht: Feld frei, Foto anhängen ---- */
    await p.getByRole("button", { name: "📝 Störbericht erfassen" }).first().click();
    await p.waitForTimeout(500);
    pruef("(A1) Im Erfassen-Dialog ist das Foto-Feld frei: kein „BALD“ mehr, der Knopf nimmt Bilder und Videos an; Ersatzteile bleibt „BALD“",
          (await p.locator('[data-bald="fotos"]').count()) === 0 &&
          (await p.locator(KNOPF).count()) === 1 &&
          (await p.locator(KNOPF).getAttribute("accept")) === "image/*,video/*" &&
          /Fotos und Videos/i.test(await p.locator("[data-stoer-anhang]").innerText()) &&
          (await p.locator('[data-bald="ersatzteile"]').count()) === 1,
          `Knopf ${await p.locator(KNOPF).count()}, bald-fotos ${await p.locator('[data-bald="fotos"]').count()}`);
    await p.locator(KNOPF).setInputFiles({ name: "schaden.jpg", mimeType: "image/jpeg", buffer: foto });
    await p.waitForTimeout(1200); // eindampfen braucht einen Moment
    pruef("(A1) Das gewählte Foto steht als Kachel im Dialog",
          (await p.locator('[data-stoer-anhang] [data-anhang="foto"]').count()) === 1);
    await fuelleNeuenBericht(p, "TS480", "Halter der Umlenkrolle gebrochen");
    await speichern(p);
    let st = await stoerungen(p);
    let dateien = await p.evaluate(() => window.__fotoDateien());
    const neuer = st.find((s) => s.stoerung === "Halter der Umlenkrolle gebrochen");
    pruef("(A1) Der neue Bericht trägt genau einen Foto-Verweis (foto-2026-12-08-….jpg), die Bilddatei liegt eingedampft im Ordner Fotos",
          !!neuer && Array.isArray(neuer.fotos) && neuer.fotos.length === 1 && /^foto-2026-12-08-[a-z0-9]+\.jpg$/.test(neuer.fotos[0].datei) &&
          dateien.length === 1 && dateien[0].name === neuer.fotos[0].datei && dateien[0].size > 10000 && dateien[0].size < foto.length / 2,
          `${JSON.stringify(neuer && neuer.fotos)} · ${Math.round(foto.length / 1024)} kB -> ${dateien[0] ? Math.round(dateien[0].size / 1024) : 0} kB`);

    /* ---- (A2) Vorhandener Bericht: Foto UND Video beim Bearbeiten ---- */
    await oeffneBericht(p, "Kette gerissen am Einlauf");
    await bearbeiten(p);
    pruef("(A2) Auch beim Bearbeiten eines vorhandenen Berichts ist der Knopf da",
          (await p.locator(KNOPF).count()) === 1);
    await p.locator(KNOPF).setInputFiles([
      { name: "kette.jpg", mimeType: "image/jpeg", buffer: foto },
      { name: "kette-laeuft.webm", mimeType: "video/webm", buffer: video },
    ]);
    await p.waitForTimeout(1400);
    const kachelText = (await p.locator('[data-stoer-anhang] [data-anhang="video"]').count()) === 1
      ? await p.locator('[data-stoer-anhang] [data-anhang="video"]').innerText() : "";
    pruef("(A2) Im Dialog stehen eine Foto- und eine Video-Kachel; die Video-Kachel nennt „Video“ und die Größe",
          (await p.locator('[data-stoer-anhang] [data-anhang="foto"]').count()) === 1 && /Video/.test(kachelText) && /\d+ kB/.test(kachelText),
          kachelText.replace(/\s+/g, " "));
    await speichern(p);
    st = await stoerungen(p);
    dateien = await p.evaluate(() => window.__fotoDateien());
    const alt = st.find((s) => s.id === "s-alt") || {};
    const vVerweis = (alt.fotos || []).find((f) => /^video-/.test(f.datei)) || {};
    const fVerweis = (alt.fotos || []).find((f) => /^foto-/.test(f.datei)) || {};
    const vDatei = dateien.find((d) => d.name === vVerweis.datei);
    const vBytes = vVerweis.datei ? await p.evaluate((n) => window.__fotoBytes(n), vVerweis.datei) : null;
    pruef("(A2) Der vorhandene Bericht trägt jetzt zwei Verweise: Foto (foto-….jpg) und Video (video-2026-12-08-….webm mit Größe)",
          (alt.fotos || []).length === 2 && /^foto-2026-12-08-[a-z0-9]+\.jpg$/.test(fVerweis.datei || "") &&
          /^video-2026-12-08-[a-z0-9]+\.webm$/.test(vVerweis.datei || "") && vVerweis.groesse === video.length && vVerweis.wer === "MW",
          JSON.stringify(alt.fotos));
    pruef("(A2) Das Video liegt BYTE-GLEICH im Ordner Fotos (nicht eingedampft), der Rest des Berichts ist unverändert",
          !!vDatei && vDatei.size === video.length && !!vBytes && Buffer.from(vBytes).equals(video) &&
          alt.nr === 77 && alt.stoerung === "Kette gerissen am Einlauf" && alt.offen === true && dateien.length === 3,
          `${vDatei ? vDatei.size : 0} von ${video.length} Bytes, ${dateien.length} Dateien`);
    const lesungenNachSpeichern = await p.evaluate((n) => window.__lesungen[n] || 0, vVerweis.datei);

    /* ---- (A3) Ansicht: Video-Kachel lädt die Datei nicht ---- */
    await oeffneBericht(p, "Kette gerissen am Einlauf");
    await p.waitForTimeout(700);
    const ansicht = {
      fotos: await p.locator('[data-anhang="foto"]').count(),
      videos: await p.locator('[data-anhang="video"]').count(),
      bildGeladen: await p.locator('[data-anhang="foto"] img').count(),
      weg: await p.getByRole("button", { name: /entfernen/ }).count(),
      knopf: await p.locator(KNOPF).count(),
      lesungen: await p.evaluate((n) => window.__lesungen[n] || 0, vVerweis.datei),
    };
    pruef("(A3) Die Ansicht zeigt Foto (geladen) und Video-Kachel, nur lesend (kein ✕, kein Hinzufügen-Knopf)",
          ansicht.fotos === 1 && ansicht.videos === 1 && ansicht.bildGeladen === 1 && ansicht.weg === 0 && ansicht.knopf === 0, JSON.stringify(ansicht));
    pruef("(A3) Die Video-Kachel hat die Videodatei NICHT geladen (Lesungen unverändert seit der Kontroll-Lesung beim Speichern)",
          lesungenNachSpeichern === 1 && ansicht.lesungen === 1, `nach Speichern ${lesungenNachSpeichern}, in der Ansicht ${ansicht.lesungen}`);

    /* ---- (A4) Abspielen in der Großansicht ---- */
    await p.locator('[data-anhang="video"]').click();
    await p.waitForTimeout(400);
    const gross = p.getByRole("dialog", { name: "Foto-Großansicht" });
    let bereit = 0;
    for (let i = 0; i < 25 && bereit < 1; i++) {
      await p.waitForTimeout(200);
      bereit = await p.evaluate(() => { const v = document.querySelector("video[data-video-spieler]"); return v ? v.readyState : -1; });
    }
    const spieler = await p.evaluate(() => {
      const v = document.querySelector("video[data-video-spieler]");
      return v ? { controls: v.controls, breite: v.videoWidth, hoehe: v.videoHeight, fehler: !!v.error } : null;
    });
    pruef("(A4) Der Klick öffnet die Großansicht mit dem Video-Spieler („Video 2 von 2“, Bedienleiste)",
          (await gross.count()) === 1 && !!spieler && spieler.controls === true && /Video 2 von 2 · angehängt 08\.12\.2026/.test(await gross.innerText()),
          (await gross.count()) ? (await gross.innerText()).replace(/\s+/g, " ").slice(0, 80) : "keine Großansicht");
    pruef("(A4) Das Video ist abspielbar: Metadaten geladen, Bildgröße 320 × 180, kein Fehler - erst JETZT wurde die Datei gelesen",
          bereit >= 1 && !!spieler && spieler.breite === 320 && spieler.hoehe === 180 && !spieler.fehler &&
          (await p.evaluate((n) => window.__lesungen[n] || 0, vVerweis.datei)) === 2,
          `readyState ${bereit}, ${spieler ? spieler.breite + "×" + spieler.hoehe : "kein Spieler"}, Lesungen ${await p.evaluate((n) => window.__lesungen[n] || 0, vVerweis.datei)}`);
    await p.keyboard.press("Escape");
    await p.waitForTimeout(300);
    pruef("(A4) Esc schließt nur die Großansicht - der Bericht dahinter bleibt offen",
          (await gross.count()) === 0 && (await p.getByRole("button", { name: /Bearbeiten/ }).count()) >= 1);

    /* ---- (A5) Zu großes Video ---- */
    await bearbeiten(p);
    await legeDatei(p, 101, "viel-zu-lang.mp4", "video/mp4");
    await p.waitForTimeout(600);
    const meldung = await p.locator("body").innerText();
    pruef("(A5) Ein Video mit 101 MB wird mit Grund abgewiesen („zu groß“, „höchstens 100 MB“) - keine weitere Kachel",
          /viel-zu-lang\.mp4/.test(meldung) && /zu groß/.test(meldung) && /höchstens 100 MB/.test(meldung) &&
          (await p.locator('[data-stoer-anhang] [data-anhang]').count()) === 2,
          (meldung.match(/„viel-zu-lang[^\n]*/) || ["keine Meldung"])[0].slice(0, 140));

    /* ---- (A6) Foto entfernen, Video bleibt; Bericht löschen räumt auf ---- */
    await p.getByRole("button", { name: "Foto 1 entfernen" }).click();
    await p.waitForTimeout(200);
    await speichern(p);
    st = await stoerungen(p);
    dateien = await p.evaluate(() => window.__fotoDateien());
    const nachWeg = st.find((s) => s.id === "s-alt") || {};
    pruef("(A6) ✕ am Foto + Speichern: Verweis und Bilddatei sind weg, das Video bleibt (Verweis und Datei), nichts vom 101-MB-Versuch im Ordner",
          (nachWeg.fotos || []).length === 1 && nachWeg.fotos[0].datei === vVerweis.datei &&
          !dateien.some((d) => d.name === fVerweis.datei) && dateien.some((d) => d.name === vVerweis.datei) && dateien.length === 2,
          JSON.stringify(dateien.map((d) => d.name)));
    await oeffneBericht(p, "Kette gerissen am Einlauf");
    await bearbeiten(p);
    await p.getByRole("button", { name: "Löschen", exact: true }).first().dispatchEvent("click");
    await p.waitForTimeout(1500);
    st = await stoerungen(p);
    dateien = await p.evaluate(() => window.__fotoDateien());
    pruef("(A6) Bericht gelöscht: Die Videodatei ist mit weggeräumt, das Foto des anderen Berichts bleibt",
          !st.some((s) => s.id === "s-alt") && dateien.length === 1 && dateien[0].name === neuer.fotos[0].datei,
          JSON.stringify(dateien.map((d) => d.name)));
    pruef("(A) Keine Skriptfehler", fehler.length === 0, fehler.slice(0, 2).join(" | "));
    await ctx.close();
  }

  /* ================= (B) Programm-Fassung ================= */
  for (const mitKurzblick of [true, false]) {
    const marke = mitKurzblick ? "(B1)" : "(B2)";
    const { p, ctx, fehler } = await startProgramm(browser, { mitKurzblick });
    await zuStoerungen(p);
    // Im Programm liegen die Störberichte in ihrer eigenen Datei neben dem Kalender.
    await p.evaluate(() => { window.__naechsteDatei = "/werkstatt/werkstatt-stoerungen.json"; });
    await p.getByRole("button", { name: /Störungen-Datei öffnen/ }).first().click();
    await p.waitForTimeout(1200);
    await p.getByRole("button", { name: "📝 Störbericht erfassen" }).first().click();
    await p.waitForTimeout(500);
    const freigeben = p.getByRole("button", { name: "Werkstatt-Ordner freigeben …" });
    if (await freigeben.count()) { await freigeben.click(); await p.waitForTimeout(600); }
    await legeDatei(p, 9, "anlage-laeuft.mp4", "video/mp4");
    await p.waitForTimeout(500);
    await fuelleNeuenBericht(p, "TS480", "Band läuft schief");
    await speichern(p);
    await p.waitForTimeout(800);
    const lage = await p.evaluate(() => {
      const a = window.__ablage;
      const pfade = Object.keys(a.dateien).filter((pf) => pf.startsWith("/werkstatt/Fotos/"));
      const pf = pfade[0] || "";
      // Der Bericht steht je nach Verbindung in der Störungsdatei oder im Browser-Speicher.
      let berichte = [];
      try { berichte = JSON.parse(localStorage.getItem("werkstatt-stoerungen-entries") || "[]"); } catch (e) {}
      Object.keys(a.dateien).forEach((k) => {
        if (!/stoerungen/i.test(k) || a.dateien[k].text === undefined) return;
        try { const d = JSON.parse(a.dateien[k].text); if (Array.isArray(d.entries)) berichte = berichte.concat(d.entries); } catch (e) {}
      });
      const b = berichte.find((s) => s.stoerung === "Band läuft schief") || null;
      return {
        pfade, bytes: pf && a.dateien[pf].bytes ? a.dateien[pf].bytes.length : 0,
        gelesen: a.gelesen[pf] || 0, geblickt: a.geblickt[pf] || 0,
        verweis: b && Array.isArray(b.fotos) ? b.fotos : null,
      };
    });
    pruef(`${marke} Programm${mitKurzblick ? "" : " (alter Rahmen ohne Kurzblick)"}: Das 9-MB-Video liegt vollständig unter Fotos/ (video-….mp4), der Bericht trägt den Verweis mit Größe`,
          lage.pfade.length === 1 && /\/video-2026-12-08-[a-z0-9]+\.mp4$/.test(lage.pfade[0]) && lage.bytes === 9 * 1048576 &&
          !!lage.verweis && lage.verweis.length === 1 && lage.pfade[0].endsWith("/" + lage.verweis[0].datei) && lage.verweis[0].groesse === 9 * 1048576,
          `${JSON.stringify(lage.pfade)} · ${lage.bytes} Bytes · ${JSON.stringify(lage.verweis)}`);
    if (mitKurzblick) {
      pruef("(B1) Kontrolle über den Kurzblick: Die 9 MB wurden NICHT noch einmal über das Laufwerk zurückgelesen",
            lage.gelesen === 0 && lage.geblickt >= 1, `volle Lesungen ${lage.gelesen}, Kurzblicke ${lage.geblickt}`);
    } else {
      pruef("(B2) Ohne Kurzblick wird durch einmaliges Zurücklesen kontrolliert",
            lage.gelesen === 1 && lage.geblickt === 0, `volle Lesungen ${lage.gelesen}, Kurzblicke ${lage.geblickt}`);
    }
    pruef(`${marke} Keine Skriptfehler`, fehler.length === 0, fehler.slice(0, 2).join(" | "));
    await ctx.close();
  }

  console.log(`\nHärte 119 (Fotos und Videos am Störbericht): ${ok}/${ok + fail}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("ABBRUCH:", e); process.exit(1); });
