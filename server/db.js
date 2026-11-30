/* BTA-Cockpit-Dienst: Datenbank-Schicht (Etappe A des Bauplans, 30.09.2026)
 *
 * WARUM SQLite über node:sqlite: keine Zusatzpakete, kein Compiler, kein
 * Datenbank-Server – der Dienst ist ein Ordner mit node.exe und .js-Dateien.
 * WARUM die Einträge 1:1 als JSON-Spalte: Der Import von den heutigen
 * Dateien (werkstatt-kalender-v1 / werkstatt-stoerungen-v1) ist damit
 * verlustfrei und nachzählbar, die Oberfläche muss keine Felder umlernen.
 * Kernfelder liegen zusätzlich als echte Spalten (Suche, Sortierung).
 * WARUM Version statt Zeitstempel: Jede Änderung zählt eine Server-Version
 * hoch; wer auf einer älteren Version aufsetzt, bekommt einen Konflikt
 * gemeldet – sofort, ohne fremde Rechner-Uhren.
 * WARUM Löschen = Markierung: wie die heutige deleted-Liste; nichts geht
 * still verloren, „Kürzlich gelöscht" wird ein Filter.
 */
"use strict";
const { DatabaseSync } = require("node:sqlite");
const fs = require("fs");
const path = require("path");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS meta (
  schluessel TEXT PRIMARY KEY,
  wert TEXT
);
CREATE TABLE IF NOT EXISTS eintraege (
  id TEXT PRIMARY KEY,
  category TEXT,
  date TEXT,
  name TEXT,
  status TEXT,
  updated_at TEXT,
  version INTEGER NOT NULL,
  geloescht INTEGER NOT NULL DEFAULT 0,
  geloescht_am TEXT,
  daten TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_eintraege_version ON eintraege(version);
CREATE INDEX IF NOT EXISTS ix_eintraege_cat_date ON eintraege(category, date);
CREATE TABLE IF NOT EXISTS stoerungen (
  id TEXT PRIMARY KEY,
  nr TEXT,
  date TEXT,
  schicht TEXT,
  anlage TEXT,
  offen INTEGER,
  updated_at TEXT,
  version INTEGER NOT NULL,
  geloescht INTEGER NOT NULL DEFAULT 0,
  geloescht_am TEXT,
  daten TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_stoerungen_version ON stoerungen(version);
CREATE INDEX IF NOT EXISTS ix_stoerungen_date ON stoerungen(date);
CREATE TABLE IF NOT EXISTS konfig (
  bereich TEXT NOT NULL,          -- 'kalender' oder 'stoerungen' (die zwei heutigen Dateien haben je eine config)
  schluessel TEXT NOT NULL,
  version INTEGER NOT NULL,
  daten TEXT NOT NULL,
  PRIMARY KEY (bereich, schluessel)
);
CREATE TABLE IF NOT EXISTS aenderungen (
  lfd INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  zeit TEXT NOT NULL,
  benutzer TEXT,
  tabelle TEXT NOT NULL,
  id TEXT NOT NULL,
  art TEXT NOT NULL               -- 'neu' | 'geaendert' | 'geloescht' | 'import'
);
CREATE INDEX IF NOT EXISTS ix_aenderungen_version ON aenderungen(version);
CREATE TABLE IF NOT EXISTS tickets (
  nr TEXT PRIMARY KEY,            -- "2026-0147": Jahr + laufende Nummer je Jahr
  angelegt TEXT NOT NULL,
  geaendert TEXT NOT NULL,
  stand TEXT NOT NULL,            -- neu | angenommen | arbeit | frage | erledigt
  kennung TEXT NOT NULL,          -- Zufallskennung des Browsers, der gemeldet hat ("Meine Meldungen")
  daten TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_tickets_kennung ON tickets(kennung);
CREATE INDEX IF NOT EXISTS ix_tickets_stand ON tickets(stand);
`;

/* Tickets (Dienst 0.7.0, Roll-out 85): Meldungen der Abteilungsleiter an die
 * Werkstatt. WARUM eine EIGENE Tabelle und nicht „Einträge mit Kategorie
 * TICKET“: Der Abgleich der Cockpit-Rechner (standSeit, aenderungenAnwenden,
 * Export/Import) bleibt damit unberührt - kein Ticket kann je einen Konflikt,
 * eine Versionsnummer oder eine Export-Datei verändern. Die Werkstatt sieht
 * Tickets über einen eigenen Weg, auch solange sie noch über W: arbeitet. */
// „verworfen“ (0.7.1, Roberto 30.11.): Proben, Doppelte und Meldungen, die nicht zur
// Werkstatt gehören. Gelöscht wird nie - verworfen zählt nicht mehr mit, bleibt aber
// nachlesbar und lässt sich zurückholen.
const TICKET_STAENDE = ["neu", "angenommen", "arbeit", "frage", "erledigt", "verworfen"];

const TABELLEN = { eintraege: "eintraege", stoerungen: "stoerungen" };

class KonfliktFehler extends Error {
  constructor(konflikte) {
    super("Konflikt: " + konflikte.length + " Eintrag/Einträge wurden inzwischen geändert");
    this.name = "KonfliktFehler";
    this.konflikte = konflikte;
  }
}

function jetztIso() { return new Date().toISOString(); }

/* Öffnet (oder legt an) die Datenbank eines Standorts. */
function oeffnen(dateiPfad, { standort } = {}) {
  fs.mkdirSync(path.dirname(dateiPfad), { recursive: true });
  const db = new DatabaseSync(dateiPfad);
  // WAL: Leser blockieren Schreiber nicht, ein Absturz hinterlässt keine halbe Datei.
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA synchronous = NORMAL");
  db.exec("PRAGMA foreign_keys = ON");
  db.exec(SCHEMA);
  const meta = {
    get: (k) => { const r = db.prepare("SELECT wert FROM meta WHERE schluessel = ?").get(k); return r ? r.wert : null; },
    set: (k, w) => db.prepare("INSERT INTO meta(schluessel, wert) VALUES (?, ?) ON CONFLICT(schluessel) DO UPDATE SET wert = excluded.wert").run(k, String(w)),
  };
  if (meta.get("version") === null) meta.set("version", "0");
  if (standort && meta.get("standort") === null) meta.set("standort", standort);
  if (meta.get("angelegt") === null) meta.set("angelegt", jetztIso());

  const version = () => Number(meta.get("version") || 0);

  const stmts = {
    eintragLesen: db.prepare("SELECT * FROM eintraege WHERE id = ?"),
    stoerungLesen: db.prepare("SELECT * FROM stoerungen WHERE id = ?"),
    konfigLesen: db.prepare("SELECT * FROM konfig WHERE bereich = ? AND schluessel = ?"),
    eintragSchreiben: db.prepare(`INSERT INTO eintraege(id, category, date, name, status, updated_at, version, geloescht, geloescht_am, daten)
      VALUES (@id, @category, @date, @name, @status, @updated_at, @version, 0, NULL, @daten)
      ON CONFLICT(id) DO UPDATE SET category=excluded.category, date=excluded.date, name=excluded.name, status=excluded.status,
        updated_at=excluded.updated_at, version=excluded.version, geloescht=0, geloescht_am=NULL, daten=excluded.daten`),
    stoerungSchreiben: db.prepare(`INSERT INTO stoerungen(id, nr, date, schicht, anlage, offen, updated_at, version, geloescht, geloescht_am, daten)
      VALUES (@id, @nr, @date, @schicht, @anlage, @offen, @updated_at, @version, 0, NULL, @daten)
      ON CONFLICT(id) DO UPDATE SET nr=excluded.nr, date=excluded.date, schicht=excluded.schicht, anlage=excluded.anlage, offen=excluded.offen,
        updated_at=excluded.updated_at, version=excluded.version, geloescht=0, geloescht_am=NULL, daten=excluded.daten`),
    eintragLoeschen: db.prepare("UPDATE eintraege SET geloescht = 1, geloescht_am = ?, version = ? WHERE id = ?"),
    stoerungLoeschen: db.prepare("UPDATE stoerungen SET geloescht = 1, geloescht_am = ?, version = ? WHERE id = ?"),
    grabstein: {
      eintraege: db.prepare("INSERT INTO eintraege(id, version, geloescht, geloescht_am, daten) VALUES (?, ?, 1, ?, '{}') ON CONFLICT(id) DO UPDATE SET geloescht=1, geloescht_am=excluded.geloescht_am, version=excluded.version"),
      stoerungen: db.prepare("INSERT INTO stoerungen(id, version, geloescht, geloescht_am, daten) VALUES (?, ?, 1, ?, '{}') ON CONFLICT(id) DO UPDATE SET geloescht=1, geloescht_am=excluded.geloescht_am, version=excluded.version"),
    },
    konfigSchreiben: db.prepare(`INSERT INTO konfig(bereich, schluessel, version, daten) VALUES (?, ?, ?, ?)
      ON CONFLICT(bereich, schluessel) DO UPDATE SET version=excluded.version, daten=excluded.daten`),
    journal: db.prepare("INSERT INTO aenderungen(version, zeit, benutzer, tabelle, id, art) VALUES (?, ?, ?, ?, ?, ?)"),
  };

  const zeilenEintrag = (e, v) => ({
    id: String(e.id), category: e.category == null ? null : String(e.category), date: e.date == null ? null : String(e.date),
    name: e.name == null ? null : String(e.name), status: e.status == null ? null : String(e.status),
    updated_at: e.updatedAt == null ? null : String(e.updatedAt), version: v, daten: JSON.stringify(e),
  });
  const zeilenStoerung = (s, v) => ({
    id: String(s.id), nr: s.nr == null ? null : String(s.nr), date: s.date == null ? null : String(s.date),
    schicht: s.schicht == null ? null : String(s.schicht), anlage: s.anlage == null ? null : String(s.anlage),
    offen: s.offen ? 1 : 0, updated_at: s.updatedAt == null ? null : String(s.updatedAt), version: v, daten: JSON.stringify(s),
  });

  /* In einer Transaktion ausführen; bei Fehler alles zurück. */
  function transaktion(fn) {
    db.exec("BEGIN IMMEDIATE");
    try { const r = fn(); db.exec("COMMIT"); return r; } catch (e) { try { db.exec("ROLLBACK"); } catch (x) { /* schon zurückgerollt */ } throw e; }
  }

  /* Alles seit Version `seit` (0 = Vollbestand). Grabsteine kommen als Liste
     der gelöschten Kennungen mit, damit der Rechner sie austragen kann. */
  function standSeit(seit) {
    seit = Number(seit) || 0;
    const v = version();
    const eintraege = db.prepare("SELECT daten FROM eintraege WHERE version > ? AND geloescht = 0").all(seit).map((r) => JSON.parse(r.daten));
    const stoerungen = db.prepare("SELECT daten FROM stoerungen WHERE version > ? AND geloescht = 0").all(seit).map((r) => JSON.parse(r.daten));
    const geloescht = {
      eintraege: db.prepare("SELECT id, geloescht_am FROM eintraege WHERE version > ? AND geloescht = 1").all(seit).map((r) => ({ id: r.id, am: r.geloescht_am })),
      stoerungen: db.prepare("SELECT id, geloescht_am FROM stoerungen WHERE version > ? AND geloescht = 1").all(seit).map((r) => ({ id: r.id, am: r.geloescht_am })),
    };
    const konfig = { kalender: {}, stoerungen: {} };
    for (const r of db.prepare("SELECT bereich, schluessel, daten FROM konfig WHERE version > ?").all(seit)) {
      konfig[r.bereich] = konfig[r.bereich] || {};
      konfig[r.bereich][r.schluessel] = JSON.parse(r.daten);
    }
    return { version: v, seit, eintraege, stoerungen, geloescht, konfig };
  }

  /* Ein Bündel Änderungen anwenden.
     aenderung = { benutzer, basisVersion, erzwingen,
                   eintraege: [{...eintrag}], stoerungen: [{...}],
                   konfig: { kalender: {schluessel: wert}, stoerungen: {...} },
                   loeschen: { eintraege: [id], stoerungen: [id] } }
     Konflikt: Ein betroffener Eintrag hat auf dem Server eine Version, die
     jünger ist als die Basis des Absenders. Dann wird NICHTS übernommen und
     der Server-Stand der Konfliktzeilen zurückgegeben – die App zeigt den
     bekannten gelben Hinweis, sofort. `erzwingen` überschreibt bewusst. */
  function aenderungenAnwenden(a) {
    const basis = Number(a.basisVersion) || 0;
    const benutzer = a.benutzer ? String(a.benutzer) : null;
    return transaktion(() => {
      const konflikte = [];
      const pruefe = (tabelle, id, lesen) => {
        const alt = lesen.get(String(id));
        if (alt && alt.version > basis && !a.erzwingen) {
          konflikte.push({ tabelle, id: String(id), version: alt.version, geloescht: !!alt.geloescht, server: alt.geloescht ? null : JSON.parse(alt.daten) });
        }
        return alt;
      };
      for (const e of a.eintraege || []) pruefe("eintraege", e.id, stmts.eintragLesen);
      for (const s of a.stoerungen || []) pruefe("stoerungen", s.id, stmts.stoerungLesen);
      for (const id of (a.loeschen && a.loeschen.eintraege) || []) pruefe("eintraege", id, stmts.eintragLesen);
      for (const id of (a.loeschen && a.loeschen.stoerungen) || []) pruefe("stoerungen", id, stmts.stoerungLesen);
      for (const bereich of ["kalender", "stoerungen"]) {
        for (const k of Object.keys((a.konfig && a.konfig[bereich]) || {})) {
          const alt = stmts.konfigLesen.get(bereich, k);
          if (alt && alt.version > basis && !a.erzwingen) konflikte.push({ tabelle: "konfig", id: bereich + "|" + k, version: alt.version, server: JSON.parse(alt.daten) });
        }
      }
      if (konflikte.length) throw new KonfliktFehler(konflikte);

      const neu = version() + 1;
      const zeit = jetztIso();
      let anzahl = 0;
      for (const e of a.eintraege || []) {
        if (!e || e.id == null) throw new Error("Eintrag ohne id");
        const vorher = stmts.eintragLesen.get(String(e.id));
        stmts.eintragSchreiben.run(zeilenEintrag(e, neu));
        stmts.journal.run(neu, zeit, benutzer, "eintraege", String(e.id), vorher && !vorher.geloescht ? "geaendert" : "neu");
        anzahl++;
      }
      for (const s of a.stoerungen || []) {
        if (!s || s.id == null) throw new Error("Störung ohne id");
        const vorher = stmts.stoerungLesen.get(String(s.id));
        stmts.stoerungSchreiben.run(zeilenStoerung(s, neu));
        stmts.journal.run(neu, zeit, benutzer, "stoerungen", String(s.id), vorher && !vorher.geloescht ? "geaendert" : "neu");
        anzahl++;
      }
      for (const id of (a.loeschen && a.loeschen.eintraege) || []) {
        stmts.grabstein.eintraege.run(String(id), neu, zeit);
        stmts.journal.run(neu, zeit, benutzer, "eintraege", String(id), "geloescht");
        anzahl++;
      }
      for (const id of (a.loeschen && a.loeschen.stoerungen) || []) {
        stmts.grabstein.stoerungen.run(String(id), neu, zeit);
        stmts.journal.run(neu, zeit, benutzer, "stoerungen", String(id), "geloescht");
        anzahl++;
      }
      for (const bereich of ["kalender", "stoerungen"]) {
        for (const [k, w] of Object.entries((a.konfig && a.konfig[bereich]) || {})) {
          stmts.konfigSchreiben.run(bereich, k, neu, JSON.stringify(w));
          stmts.journal.run(neu, zeit, benutzer, "konfig", bereich + "|" + k, "geaendert");
          anzahl++;
        }
      }
      if (anzahl === 0) return { version: version(), anzahl: 0 };
      meta.set("version", neu);
      return { version: neu, anzahl };
    });
  }

  /* Export im heutigen Dateiformat – Rückfallnetz und Handexport.
     bereich 'kalender' -> werkstatt-kalender-v1, 'stoerungen' -> werkstatt-stoerungen-v1 */
  function exportV1(bereich) {
    const tabelle = bereich === "stoerungen" ? "stoerungen" : "eintraege";
    const format = bereich === "stoerungen" ? "werkstatt-stoerungen-v1" : "werkstatt-kalender-v1";
    const entries = db.prepare(`SELECT daten FROM ${tabelle} WHERE geloescht = 0 ORDER BY rowid`).all().map((r) => JSON.parse(r.daten));
    const deleted = {};
    for (const r of db.prepare(`SELECT id, geloescht_am FROM ${tabelle} WHERE geloescht = 1`).all()) deleted[r.id] = r.geloescht_am;
    const config = {};
    for (const r of db.prepare("SELECT schluessel, daten FROM konfig WHERE bereich = ? ORDER BY schluessel").all(bereich)) config[r.schluessel] = JSON.parse(r.daten);
    const out = { format, standort: meta.get("standort") || undefined, savedAt: jetztIso(), schreibMarke: "server-" + version(), entries, deleted, config };
    const bau = meta.get("bauStand"); if (bau) out.bauStand = bau;
    return out;
  }

  /* Import aus dem heutigen Dateiformat (Etappe B, hier schon für die
     Prüfstände). Wiederholbar: Was Byte für Byte gleich ist, wird nicht
     erneut geschrieben – zweimal einlesen ändert nichts. Gibt die Zählung
     zurück, die der Import-Nachweis braucht. */
  function importV1(datei, { bereich, benutzer = "import", nurPruefen = false } = {}) {
    if (!datei || !Array.isArray(datei.entries)) throw new Error("Import: keine gültige Datei (entries fehlt)");
    const istStoer = bereich === "stoerungen" || /stoerungen/.test(String(datei.format || ""));
    const tabelle = istStoer ? "stoerungen" : "eintraege";
    const konfigBereich = istStoer ? "stoerungen" : "kalender";
    const lesen = istStoer ? stmts.stoerungLesen : stmts.eintragLesen;
    const schreiben = istStoer ? stmts.stoerungSchreiben : stmts.eintragSchreiben;
    const zeilen = istStoer ? zeilenStoerung : zeilenEintrag;
    /* „gelesen“ aufgeteilt wie die Kennkarte der App zählt: fachliche Einträge,
       Verlaufszeilen (id „log|…“, 90 Tage) und Einstellungen (id „config|…“).
       Robertos Vorschau vom 30.09.: 8.263 gelesen, Kennkarte 7.306 – die
       Differenz sind Verlauf und Einstellungen, die 1:1 mitkommen. */
    /* Regel der App (sharedfile.js mergeEntries): steht eine id in der Löschliste
       UND als Eintrag in der Datei, gewinnt der Zeitstempel - Löschmarke >= updatedAt
       heißt „gelöscht bleibt gelöscht“, sonst lebt der Eintrag (nach dem Löschen
       neu angelegt). Robertos Import 30.09., 22:08: 8 von 7.306 Einträgen fehlten,
       weil die Löschliste hier blind gewann. */
    const loeschliste = datei.deleted && typeof datei.deleted === "object" ? datei.deleted : {};
    const letzte = new Map();
    for (const e of datei.entries) { if (e && e.id != null) letzte.set(String(e.id), e); }
    const totDurchLoeschliste = (id) => { const am = loeschliste[id]; const e = letzte.get(id); return !!am && (!e || String(am) >= String(e.updatedAt || "")); };
    const davon = { fachlich: 0, verlauf: 0, einstellungen: 0, verworfen: 0, lebtTrotzLoeschliste: 0 };
    for (const e of datei.entries) {
      const id = String((e && e.id) || "");
      if (totDurchLoeschliste(id)) { davon.verworfen++; continue; }
      if (id in loeschliste) davon.lebtTrotzLoeschliste++;
      if (id.startsWith("log|")) davon.verlauf++; else if (id.startsWith("config|")) davon.einstellungen++; else davon.fachlich++;
    }
    const zaehlung = { gelesen: datei.entries.length, davon, neu: 0, geaendert: 0, unveraendert: 0, geloescht: 0, konfig: 0, ohneId: 0 };
    /* Zwei Durchgänge IN EINER Transaktion: erst nur LESEN und entscheiden
       (das ist die Vorschau für Robertos „Nur prüfen“ im Werkzeug - Etappe B),
       dann SCHREIBEN. Die Vorschau schreibt nichts und kehrt vor dem zweiten
       Durchgang zurück. Auch das Lesen gehört in die Transaktion: außerhalb
       zahlt jede der 17.000 Einzelabfragen ihren eigenen Sperr-Aufwand
       (gemessen 30.09.: 0,8 s -> 9 s). */
    return transaktion(() => {
      const plan = { eintraege: [], grabsteine: [], konfig: [] };
      for (const e of datei.entries) {
        if (!e || e.id == null) { zaehlung.ohneId++; continue; }
        if (totDurchLoeschliste(String(e.id))) continue; // Löschmarke jünger: nicht schreiben, der Grabstein kommt unten
        const daten = JSON.stringify(e);
        const alt = lesen.get(String(e.id));
        if (alt && !alt.geloescht && alt.daten === daten) { zaehlung.unveraendert++; continue; }
        plan.eintraege.push(e);
        if (alt && !alt.geloescht) zaehlung.geaendert++; else zaehlung.neu++;
      }
      for (const [id, am] of Object.entries(loeschliste)) {
        if (letzte.has(String(id)) && !totDurchLoeschliste(String(id))) continue; // Eintrag lebt (nach dem Löschen neu angelegt)
        const alt = lesen.get(String(id));
        if (alt && alt.geloescht) continue;
        plan.grabsteine.push([String(id), am]);
        zaehlung.geloescht++;
      }
      for (const [k, w] of Object.entries(datei.config || {})) {
        const daten = JSON.stringify(w);
        const alt = stmts.konfigLesen.get(konfigBereich, k);
        if (alt && alt.daten === daten) continue;
        plan.konfig.push([k, daten]);
        zaehlung.konfig++;
      }
      const anzahl = plan.eintraege.length + plan.grabsteine.length + plan.konfig.length;
      if (nurPruefen) return { ...zaehlung, version: version(), tabelle, nurPruefen: true, wuerdeAendern: anzahl };
      const neu = version() + 1;
      const zeit = jetztIso();
      for (const e of plan.eintraege) {
        schreiben.run(zeilen(e, neu));
        stmts.journal.run(neu, zeit, benutzer, tabelle, String(e.id), "import");
      }
      for (const [id, am] of plan.grabsteine) {
        stmts.grabstein[tabelle].run(id, neu, typeof am === "string" ? am : zeit);
        stmts.journal.run(neu, zeit, benutzer, tabelle, id, "geloescht");
      }
      for (const [k, daten] of plan.konfig) stmts.konfigSchreiben.run(konfigBereich, k, neu, daten);
      if (datei.bauStand && !istStoer) meta.set("bauStand", String(datei.bauStand));
      if (anzahl > 0) meta.set("version", neu);
      return { ...zaehlung, version: version(), tabelle };
    });
  }

  /* Konsistente Kopie im laufenden Betrieb (VACUUM INTO) - für die nächtliche
     Sicherung, die die IT-Netzsicherung dann mitnimmt. */
  function sicherungNach(zielPfad) {
    fs.mkdirSync(path.dirname(zielPfad), { recursive: true });
    if (fs.existsSync(zielPfad)) fs.unlinkSync(zielPfad);
    db.exec(`VACUUM INTO '${String(zielPfad).replace(/'/g, "''")}'`);
    return fs.statSync(zielPfad).size;
  }

  /* Zählt wie die Kennkarte der App: „eintraege“/„stoerungen“ sind nur die
     fachlichen Zeilen. Verlauf (id „log|…“) und Einstellungen (id „config|…“)
     liegen 1:1 mit in den Tabellen und werden getrennt ausgewiesen - sonst
     stimmen Status-Seite und Kennkarte nie überein (Robertos Vorschau 30.09.:
     8.263 gelesen gegen 7.306 in der Kennkarte). */
  function zaehlen() {
    const z = (sql) => db.prepare(sql).get().n;
    const fachlich = (t) => z(`SELECT COUNT(*) AS n FROM ${t} WHERE geloescht = 0 AND id NOT LIKE 'log|%' AND id NOT LIKE 'config|%'`);
    const art = (t, praefix) => z(`SELECT COUNT(*) AS n FROM ${t} WHERE geloescht = 0 AND id LIKE '${praefix}|%'`);
    return {
      version: version(),
      eintraege: fachlich("eintraege"),
      stoerungen: fachlich("stoerungen"),
      verlauf: { eintraege: art("eintraege", "log"), stoerungen: art("stoerungen", "log") },
      system: { eintraege: art("eintraege", "config"), stoerungen: art("stoerungen", "config") },
      geloescht: z("SELECT COUNT(*) AS n FROM eintraege WHERE geloescht = 1") + z("SELECT COUNT(*) AS n FROM stoerungen WHERE geloescht = 1"),
      konfig: z("SELECT COUNT(*) AS n FROM konfig"),
      aenderungen: z("SELECT COUNT(*) AS n FROM aenderungen"),
      bytes: fs.existsSync(dateiPfad) ? fs.statSync(dateiPfad).size : 0,
    };
  }

  function schliessen() { try { db.close(); } catch (e) { /* schon zu */ } }

  /* Gibt es einen lebenden Eintrag mit dieser Kennung? Für den Briefkasten-
     Abholer (0.5.0): Er darf dieselbe Aufnahme nie zweimal anlegen - und ein
     Vollbestand (standSeit(0)) wäre dafür alle 30 s zu viel. */
  function eintragVorhanden(id) {
    const r = stmts.eintragLesen.get(String(id));
    return !!(r && !r.geloescht);
  }
  /* Einen Einstellungswert lesen (z. B. kalender/regeln, kalender/tpmAnlagen) - für den
   * Abholer, der nach den Werkstatt-Regeln automatisch einsortiert. null = nicht gesetzt. */
  function konfigWert(bereich, schluessel) {
    const r = stmts.konfigLesen.get(bereich, schluessel);
    if (!r) return null;
    try { return JSON.parse(r.daten); } catch (e) { return null; }
  }

  /* ---------- Tickets (0.7.0, Roll-out 85) ---------- */
  const tStmts = {
    lesen: db.prepare("SELECT * FROM tickets WHERE nr = ?"),
    anlegen: db.prepare("INSERT INTO tickets(nr, angelegt, geaendert, stand, kennung, daten) VALUES (?, ?, ?, ?, ?, ?)"),
    aendern: db.prepare("UPDATE tickets SET geaendert = ?, stand = ?, daten = ? WHERE nr = ?"),
    eigene: db.prepare("SELECT daten FROM tickets WHERE kennung = ? ORDER BY angelegt DESC LIMIT 200"),
    werkstatt: db.prepare("SELECT daten FROM tickets WHERE stand NOT IN ('erledigt', 'verworfen') OR geaendert >= ? ORDER BY angelegt DESC"),
  };

  /* Neues Ticket. Die Nummer zählt je Jahr hoch (Serverzeit) und wird in
     DERSELBEN Transaktion vergeben wie das Ticket - zwei Meldungen im selben
     Augenblick bekommen nie dieselbe Nummer, und eine Nummer ohne Ticket gibt
     es nicht. t ist schon geprüft (dienst.js, ticketPruefen). */
  function ticketAnlegen(t) {
    return transaktion(() => {
      const zeit = jetztIso();
      const jahr = new Date().getFullYear();
      const zaehler = "ticketZaehler-" + jahr;
      const lfd = Number(meta.get(zaehler) || 0) + 1;
      meta.set(zaehler, lfd);
      const nr = jahr + "-" + String(lfd).padStart(4, "0");
      const ticket = {
        nr, angelegt: zeit, geaendert: zeit, stand: "neu",
        art: t.art, ort: t.ort, text: t.text, eile: t.eile, melder: t.melder, abteilung: t.abteilung,
        zustaendig: "", antwort: "", melderAntwort: "", neuVomMelder: false, todoId: "",
        foto: t.fotoEndung ? nr + t.fotoEndung : "",
        verlauf: [{ zeit, wer: t.melder, was: "gemeldet" }],
      };
      tStmts.anlegen.run(nr, zeit, zeit, "neu", String(t.kennung), JSON.stringify(ticket));
      return ticket;
    });
  }

  const ticketLesen = (nr) => { const r = tStmts.lesen.get(String(nr)); return r ? JSON.parse(r.daten) : null; };
  /* Gehört das Ticket zu diesem Browser? (Foto und Antwort des Melders) */
  const ticketGehoert = (nr, kennung) => { const r = tStmts.lesen.get(String(nr)); return !!(r && kennung && r.kennung === String(kennung)); };

  /* kennung gesetzt = „Meine Meldungen“ eines Browsers (alle, auch erledigte).
     Ohne kennung = die Liste der Werkstatt: alles Offene, Erledigtes noch
     `erledigtTage` Tage - damit die Liste nicht über Jahre wächst. */
  function ticketsLesen({ kennung, erledigtTage = 60 } = {}) {
    const zeilen = kennung
      ? tStmts.eigene.all(String(kennung))
      : tStmts.werkstatt.all(new Date(Date.now() - erledigtTage * 86400000).toISOString());
    return zeilen.map((r) => JSON.parse(r.daten));
  }

  /* Änderung durch die Werkstatt: Stand, Zuständiger, Antwort, verknüpftes To-do.
     a.basisGeaendert ist der Stand, den der Rechner gesehen hat - hat inzwischen
     ein anderer geändert, wird NICHTS geschrieben (Konflikt mit dem Server-Stand),
     wie bei den Einträgen. null = Ticket gibt es nicht. */
  function ticketAendern(nr, a) {
    return transaktion(() => {
      const r = tStmts.lesen.get(String(nr));
      if (!r) return null;
      const t = JSON.parse(r.daten);
      if (a.basisGeaendert && String(a.basisGeaendert) !== t.geaendert) throw new KonfliktFehler([{ tabelle: "tickets", id: t.nr, server: t }]);
      const zeit = jetztIso();
      const wer = a.wer ? String(a.wer) : "Werkstatt";
      const schritte = [];
      if (a.zustaendig != null && String(a.zustaendig) !== t.zustaendig) { t.zustaendig = String(a.zustaendig); schritte.push(t.zustaendig ? "zugeteilt an " + t.zustaendig : "Zuteilung aufgehoben"); }
      if (a.stand != null && a.stand !== t.stand) {
        if (!TICKET_STAENDE.includes(a.stand)) throw new Error("Ticket: unbekannter Stand „" + a.stand + "“");
        const warVerworfen = t.stand === "verworfen";
        t.stand = a.stand;
        // Der Grund gehört zum Verwerfen und nur dazu: Der Melder liest ihn. Wird das
        // Ticket zurückgeholt, verschwindet er wieder.
        if (a.stand === "verworfen") t.grund = a.grund ? String(a.grund) : "";
        else delete t.grund;
        schritte.push(a.stand === "verworfen" ? "verworfen" + (t.grund ? " (" + t.grund + ")" : "")
          : warVerworfen ? "zurückgeholt"
          : { neu: "wieder offen", angenommen: "angenommen", arbeit: "in Arbeit", frage: "Rückfrage an den Melder", erledigt: "erledigt" }[a.stand]);
      }
      if (a.antwort != null && String(a.antwort) !== t.antwort) t.antwort = String(a.antwort);
      if (a.todoId != null) t.todoId = String(a.todoId);
      if (a.fotoEntfernt) t.foto = "";
      // Die Werkstatt hat das Ticket angefasst - eine Antwort des Melders gilt damit als gesehen.
      t.neuVomMelder = false;
      if (schritte.length || a.antwort != null) t.verlauf.push({ zeit, wer, was: schritte.join(", ") || "Nachricht", ...(a.antwort ? { text: String(a.antwort) } : {}) });
      t.geaendert = zeit;
      tStmts.aendern.run(zeit, t.stand, JSON.stringify(t), t.nr);
      return t;
    });
  }

  /* Antwort oder Nachtrag des Melders. Stand „frage“ geht zurück an die
     Werkstatt (angenommen, wenn schon jemand zuständig ist, sonst neu); das
     Kennzeichen neuVomMelder zeigt der Werkstatt, dass etwas dazugekommen ist.
     null = Ticket gibt es nicht oder es gehört einem anderen Browser. */
  function ticketAntwortMelder(nr, kennung, text) {
    return transaktion(() => {
      const r = tStmts.lesen.get(String(nr));
      if (!r || r.kennung !== String(kennung)) return null;
      const t = JSON.parse(r.daten);
      const zeit = jetztIso();
      t.melderAntwort = String(text);
      t.neuVomMelder = true;
      // Schreibt der Melder zu einem verworfenen Ticket noch etwas („das war keine
      // Probe“), kommt es zurück zur Werkstatt - sonst läse seinen Nachtrag niemand.
      if (t.stand === "frage" || t.stand === "verworfen") { t.stand = t.zustaendig ? "angenommen" : "neu"; delete t.grund; }
      t.verlauf.push({ zeit, wer: t.melder, was: "Antwort vom Melder", text: String(text) });
      t.geaendert = zeit;
      tStmts.aendern.run(zeit, t.stand, JSON.stringify(t), t.nr);
      return t;
    });
  }

  function ticketsZaehlen() {
    const z = (sql) => db.prepare(sql).get().n;
    return {
      gesamt: z("SELECT COUNT(*) AS n FROM tickets"),
      offen: z("SELECT COUNT(*) AS n FROM tickets WHERE stand NOT IN ('erledigt', 'verworfen')"),
      neu: z("SELECT COUNT(*) AS n FROM tickets WHERE stand = 'neu'"),
      verworfen: z("SELECT COUNT(*) AS n FROM tickets WHERE stand = 'verworfen'"),
    };
  }

  return { pfad: dateiPfad, version, standSeit, aenderungenAnwenden, eintragVorhanden, konfigWert, exportV1, importV1, sicherungNach, zaehlen, schliessen, meta, KonfliktFehler,
    ticketAnlegen, ticketLesen, ticketGehoert, ticketsLesen, ticketAendern, ticketAntwortMelder, ticketsZaehlen };
}

module.exports = { oeffnen, KonfliktFehler, TABELLEN, TICKET_STAENDE };
