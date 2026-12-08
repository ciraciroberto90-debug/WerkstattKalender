// Gemeinsamer Speicher über eine JSON-Datei auf dem Firmenlaufwerk oder in
// einem gemeinsam erreichbaren Ordner. Genutzt wird die File-System-Access-
// Schnittstelle des Browsers (Edge/Chrome): Die Datei wird einmal ausgewählt,
// der Zugriff gemerkt (IndexedDB) und danach automatisch gelesen/geschrieben.
//
// Damit sich zwei Bearbeiter nicht gegenseitig überschreiben, wird vor jedem
// Speichern der aktuelle Dateiinhalt gelesen und Eintrag für Eintrag
// zusammengeführt (neuerer Zeitstempel gewinnt, Löschungen über Merkliste).
//
// Diese Datei ist als Fabrik (createSharedStore) aufgebaut: Jede Instanz führt
// GENAU DIESELBE erprobte Sync-Logik, nur für eine andere Datei. So teilen sich
// die Hauptdaten und die Störungen exakt denselben Code samt aller Sicherheiten
// (optimistische Sperre, Selbstheilung, Kein-Verlust-Prüfung, Tombstones,
// lokale Sicherungen, Konflikt-Wächter). Isolation je Instanz über eine eigene
// IndexedDB-Datenbank, eigene localStorage-Schlüssel, ein eigenes Dateiformat
// und einen eigenen Ereignis-Präfix.

import { STANDORT, nsKey, nsDb } from "./standort.js";
import { createServerStore, serverAdresse } from "./server-client.js";

const IDB_STORE = "handles";
const IDB_BACKUP_STORE = "backups";
const BACKUP_MAX_COUNT = 30; // lokale Sicherungen (pro Gerät) - Sicherheitsnetz gegen Datenverlust
/* Zusätzlich zu den 30 jüngsten wird je Kalendertag der letzte Stand aufgehoben.
   Gemessen ohne diesen Tagesspeicher: Nach einem normalen Arbeitstag (alle zwei
   Minuten eine fremde Änderung, 8 Stunden) reichten die 30 Plätze nur noch
   58 Minuten zurück. Ein Fehler, der erst am nächsten Morgen auffällt, hätte
   also keine Sicherung mehr gehabt - genau der Fall, für den das Netz da ist. */
const BACKUP_TAGE = 14; // zusätzlich: je Kalendertag ein Stand, 14 Tage zurück
const TOMBSTONE_MAX_AGE_MS = 180 * 24 * 3600 * 1000; // Lösch-Merkliste: 180 Tage aufheben
const POLL_MS = 30000; // alle 30 s nach Änderungen der anderen schauen
const POLL_FEHLER_SCHWELLE = 3; // ab 3 Fehlversuchen in Folge (~90s) wird gewarnt

function nowISO() {
  return new Date().toISOString();
}

/* ---------- Fristen: kein Warten ohne Ende ---------- */
// Gemessen am Arbeitsplatz (Chrome 147, Seite ueber file://): Ein Dateiverweis,
// den der Browser aus der IndexedDB zurueckholt, ist unbrauchbar - und zwar
// still. queryPermission, getFile, alles antwortet weder mit Ja noch mit Nein
// noch mit einem Fehler. Der Aufruf kommt einfach nie zurueck.
//
// Ein "await" darauf ist dann kein Warten mehr, sondern Stillstand: Der Start
// der App blieb an dieser Stelle stehen, das Ordnersymbol blieb grau, und der
// Knopf zum Freigeben erschien gar nicht erst, weil die Antwort nie ankam, die
// ihn ausloest.
//
// Deshalb gilt hier ab sofort: Jeder Aufruf an die Datei-Schnittstelle des
// Browsers bekommt eine Frist. Eine ausbleibende Antwort ist ein Ausfall wie
// jeder andere - sie wird gemeldet, nicht abgewartet.
const FRIST_FRAGE = 2500;    // Rechte abfragen: reine Auskunft, muss sofort kommen
const FRIST_NACHFRAGE = 60000; // Rechte erfragen: hier darf ein Dialog auf einen Menschen warten
const FRIST_LESEN = 15000;   // Datei lesen: Netzlaufwerke duerfen langsam sein
const FRIST_PROBE = 6000;    // nur die Frage "lebt der gemerkte Verweis noch?" beim Start
const FRIST_SCHREIBEN = 30000; // Datei schreiben: dito, mit Reserve
const FRIST_MERKLISTE = 4000;  // Merkliste des Browsers (IndexedDB) / Programm-Einstellungen: reine Auskunft, darf den Start nie anhalten

export function keineAntwort(e) {
  return !!(e && e.keineAntwort);
}

/* Ist ein fehlgeschlagener Schreibversuch wirklich ein ENTZOGENES RECHT?
   Am 05.08.2026 stand ein Arbeitsplatz dauerhaft auf Schreibschutz, nachdem
   die App versehentlich ein zweites Mal geöffnet worden war. Ursache: Der
   zweite Tab probierte zu schreiben, die Datei war in dem Moment belegt, und
   die App deutete das als "keine Rechte" - und merkte es sich. Weil die
   Merkung am Ursprung hängt und nicht am Tab, galt sie danach für ALLE
   Fenster und überlebte Neustart und neue Verknüpfung.

   Am Fehlernamen allein lässt sich das nicht festmachen: Welchen Namen ein
   schreibgeschütztes Netzlaufwerk liefert, ist nicht verlässlich. Also
   entscheidet ein ZWEITER VERSUCH - das ist der Unterschied, auf den es
   ankommt: Ein belegtes Schloss geht Sekundenbruchteile später auf, ein
   fehlendes Recht bleibt. Nur wenn auch der zweite Versuch scheitert, wird
   auf "nur ansehen" zurückgestuft. */
const ZWEITER_VERSUCH_MS = 600;

function mitFrist(bauer, ms, was) {
  return new Promise((ok, fehl) => {
    let erledigt = false;
    const uhr = setTimeout(() => {
      if (erledigt) return;
      erledigt = true;
      const e = new Error(`${was} antwortet nicht (Frist ${Math.round(ms / 1000)} s überschritten).`);
      e.name = "KeineAntwort";
      e.keineAntwort = true;
      fehl(e);
    }, ms);
    let p;
    try { p = bauer(); }
    catch (e) { clearTimeout(uhr); erledigt = true; fehl(e); return; }
    Promise.resolve(p).then(
      (w) => { if (erledigt) return; erledigt = true; clearTimeout(uhr); ok(w); },
      (e) => { if (erledigt) return; erledigt = true; clearTimeout(uhr); fehl(e); },
    );
  });
}

// Rechte abfragen ist eine Bequemlichkeit, keine Notwendigkeit: Bleibt die
// Auskunft aus, wird sie als "weiss nicht" behandelt und die Wahrheit kommt
// aus dem tatsaechlichen Zugriff auf die Datei.
async function rechteFragen(handle, mode) {
  if (!handle || !handle.queryPermission) return "unbekannt";
  try {
    return await mitFrist(() => handle.queryPermission({ mode }), FRIST_FRAGE, "Die Rechteauskunft des Browsers");
  } catch (e) {
    return "unbekannt";
  }
}

/* ---------- Zusammenführen (exportiert, damit testbar; zustandslos) ---------- */
export function mergeEntries(a, b, deleted) {
  const byId = new Map();
  [...a, ...b].forEach((e) => {
    if (!e || typeof e.id === "undefined") return;
    const prev = byId.get(e.id);
    if (!prev || String(e.updatedAt || "") > String(prev.updatedAt || "")) byId.set(e.id, e);
  });
  const out = [];
  byId.forEach((e) => {
    const delAt = deleted && deleted[e.id];
    if (delAt && String(delAt) >= String(e.updatedAt || "")) return; // gelöscht bleibt gelöscht
    out.push(e);
  });
  out.sort((x, y) => String(x.date).localeCompare(String(y.date)) || String(x.id).localeCompare(String(y.id)));
  return out;
}

// Beim Vergleich "hat sich wirklich etwas geändert?" bleiben Zeitstempel und
// Urheber außen vor. Sonst gälte jeder Eintrag als geändert, sobald ihn ein
// anderes Gerät zuletzt angefasst hat - und beim nächsten Speichern bekäme der
// ganze Bestand einen neuen Zeitstempel. Das Zusammenführen entscheidet nach
// Zeitstempel; ein solcher Rundumschlag würde die Änderungen der anderen
// verdrängen. Der Vergleich muss also blind für beide Felder sein.
const OHNE_SPUR = ({ updatedAt, geaendertVon, basis, _basis, ...rest }) => rest;

/* Kollisions-Wächter (Robertos Entscheidung vom 23.09.): Ändern zwei
   Bearbeiter DENSELBEN Eintrag, gewinnt beim Zusammenführen der jüngere
   Zeitstempel - den ganzen Eintrag, ohne Feld-für-Feld-Mischen. Der
   Unterlegene bekam bisher "gespeichert" und nie einen Hinweis (Sonde vom
   23.09.: Bernds Text war stumm weg). Deshalb merkt sich jedes Fenster seine
   jüngsten Änderungen (welche Felder, alter und neuer Wert) und prüft jeden
   eingehenden Stand: Trägt der fremde Eintrag meine geänderten Felder NICHT
   mehr, hat mich jemand überschrieben, der meine Fassung nicht gesehen hat.
   Ein Kollege, der später auf meiner Fassung weiterarbeitet (meine Felder
   bleiben, er ändert andere), löst keinen Hinweis aus. */
const KOLLISION_MERKEN_MS = 30 * 60 * 1000;
function geaenderteFelder(vorher, nachher) {
  const a = OHNE_SPUR(vorher || {}), b = OHNE_SPUR(nachher || {});
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
}

// Versieht geänderte/neue Einträge mit Zeitstempel und Urheber und meldet
// Löschungen. Der Urheber steht damit AM EINTRAG - dauerhaft, auch wenn die
// Verlaufszeilen nach 90 Tagen herausaltern oder bei vielen Änderungen auf
// einen Sammeleintrag zusammengefasst wurden.
/* Eine Millisekunde nach dem übergebenen Zeitpunkt. */
function knappDanach(iso) {
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? nowISO() : new Date(ms + 1).toISOString();
}

/* Welchen Zeitstempel bekommt eine Änderung?
   Normalerweise die aktuelle Uhrzeit. Trägt der Eintrag aber bereits einen
   Stempel, der GLEICH ODER NEUER ist, wäre die eigene Änderung beim
   Zusammenführen sofort wieder verloren - dort entscheidet allein der größere
   Stempel. Genau das passiert, wenn die Uhr dieses Rechners nachgeht: Alles,
   was von hier kommt, verliert jeden Vergleich, und niemand merkt es, weil
   die Kontroll-Lesung eine fremde neuere Fassung als Bestätigung durchgehen
   lässt (gemessen am 05.08.2026 mit 40 Minuten Versatz).
   Deshalb gilt: Wer eine Fassung vor sich hat und sie ändert, muss danach
   auch den größeren Stempel tragen - unabhängig davon, wie die Uhren stehen. */
function neuerStempel(jetzt, prev) {
  const alt = prev && prev.updatedAt ? String(prev.updatedAt) : "";
  return alt && alt >= jetzt ? knappDanach(alt) : jetzt;
}

/* istFremd (optional): Regel der jeweiligen Speicherschicht, welche Einträge
   die Oberfläche NICHT darstellen kann - solche landen nie in removed.
   Der Kalender gibt istFremderEintrag mit; Störberichte haben von Haus aus
   keine Kategorie und keinen Namen, dort gibt es die Regel nicht. */
export function stampEntries(nextEntries, prevEntries, istFremd = null) {
  const strip = OHNE_SPUR;
  const prevById = new Map((prevEntries || []).map((e) => [e.id, e]));
  const t = nowISO();
  const ich = werBinIch();
  const stamped = nextEntries.map((e) => {
    const prev = prevById.get(e.id);
    if (prev && prev.updatedAt && JSON.stringify(strip(prev)) === JSON.stringify(strip(e))) {
      // Unverändert: Zeitstempel UND Urheber des anderen bleiben stehen.
      return { ...e, updatedAt: prev.updatedAt, ...(prev.geaendertVon ? { geaendertVon: prev.geaendertVon } : {}) };
    }
    // Systemeinträge (Einstellungen, Verlaufszeilen) tragen ihren Urheber
    // bereits selbst bzw. gehören niemandem - sie bleiben unberührt.
    if (istSystemEintrag(e)) return { ...e, updatedAt: neuerStempel(t, prev) };
    // "basis" (23.09.): Auf welchem Stand fußt diese Änderung? Der Stempel
    // der Fassung, die der Bearbeiter vor sich hatte. Damit kann der
    // Kollisions-Wächter unterscheiden, ob ein Kollege meine Fassung
    // GESEHEN und bewusst geändert hat (basis >= mein Stempel) oder ob er
    // sie überschrieben hat, ohne sie zu kennen. "_basis" darf ein Aufrufer
    // ausdrücklich setzen ("Meine Fassung wiederherstellen" trägt die
    // ursprüngliche Basis weiter, damit der andere den Hinweis bekommt).
    const { _basis, ...ohneMarker } = e;
    const basis = _basis !== undefined ? _basis : (prev ? String(prev.updatedAt || "") : "");
    return { ...ohneMarker, updatedAt: neuerStempel(t, prev), geaendertVon: ich, basis };
  });
  const removed = [];
  const nextIds = new Set(nextEntries.map((e) => e && e.id));
  prevById.forEach((prev, id) => {
    if (nextIds.has(id)) return;
    // NUR WAS DIE APP ZEIGEN KANN, KANN SIE LÖSCHEN (Vorfall 02.10., 10:06):
    // In der Kalender-Datei fuhren 2.905 Störberichte ohne Kategorie und Name
    // mit (ikom-Altlast vom 09.09.). Die App lässt beim Laden nur Einträge mit
    // Kategorie und Name durch - der erste Speichervorgang im Server-Betrieb
    // schrieb den Bestand ohne sie zurück, und das galt als "2.905 gelöscht".
    // Ein Eintrag, den kein Bediener je gesehen hat, kann nicht gewollt
    // gelöscht sein - er bleibt, bis ihn ein ausdrücklicher Aufräumweg entfernt.
    if (istFremd && istFremd(prev)) return;
    removed.push(id);
  });
  return { stamped, removed };
}
/* "Fremd" = fachlicher Eintrag, den die Oberfläche nicht darstellen kann
   (dieselbe Regel wie der Lade-Filter der App: Kategorie und Name als Text). */
export function istFremderEintrag(e) {
  return !!e && !istSystemEintrag(e) && (typeof e.category !== "string" || typeof e.name !== "string");
}

/* Die Lösch-Merkliste altert NICHT nach der Uhr des einzelnen Rechners.
   Grund: Wer die Liste kürzt, kürzt sie für alle - sie steht in der
   gemeinsamen Datei. Ein Rechner, dessen Uhr weit vorgeht (falsches Jahr nach
   leerer Knopfzelle), hätte mit "jetzt minus 180 Tage" die ganze Merkliste
   geleert, und die nächste alte Kopie oder Sync-Konfliktkopie hätte
   längst Gelöschtes wieder auferstehen lassen.
   Bezugspunkt ist deshalb der FRÜHERE der beiden Werte: die eigene Uhr oder
   die jüngste Löschmarke in der Datei. Geht eine Uhr vor, gewinnt die Datei;
   steht eine falsche Marke in der Zukunft, gewinnt die Uhr. Beide Fehler
   führen damit in dieselbe, ungefährliche Richtung: Es wird eher zu wenig
   aufgeräumt als zu viel. */
function pruneTombstones(deleted) {
  const marken = Object.keys(deleted).map((id) => Date.parse(deleted[id])).filter((ms) => !Number.isNaN(ms));
  if (marken.length === 0) return;
  const juengste = Math.max(...marken);
  const bezug = Math.min(Date.now(), juengste);
  const cutoff = new Date(bezug - TOMBSTONE_MAX_AGE_MS).toISOString();
  Object.keys(deleted).forEach((id) => {
    if (String(deleted[id]) < cutoff) delete deleted[id];
  });
}

// Die Grundeinstellungen liegen als eigene Einträge in derselben Liste
// (id "config|team", "config|riItems", ...). Diese beiden Helfer trennen sie
// von den fachlichen Einträgen - die App bekommt nie Config-Einträge in ihre
// Terminliste, sonst würde das nächste Speichern sie als gelöscht melden.
const CONFIG_PREFIX = "config|";
const LOG_PREFIX = "log|";
const LOG_MAX_AGE_MS = 90 * 24 * 3600 * 1000; // Verlauf: 90 Tage aufheben
function istConfigEintrag(e) {
  return !!e && String(e.id || "").startsWith(CONFIG_PREFIX);
}
function istLogEintrag(e) {
  return !!e && String(e.id || "").startsWith(LOG_PREFIX);
}
// Einträge, die zur Verwaltung gehören und nicht in die Terminliste der App dürfen.
function istSystemEintrag(e) {
  return istConfigEintrag(e) || istLogEintrag(e);
}
function extractConfigEntries(entries) {
  return (entries || []).filter(istConfigEintrag);
}
function ohneSystemEntries(entries) {
  return (entries || []).filter((e) => !istSystemEintrag(e));
}
/* ---------- Verlauf: wer hat wann was geändert ---------- */
// Verlaufszeilen sind gewöhnliche Einträge mit eindeutiger, nie wieder
// veränderter id. Dadurch können sie beim Zusammenführen nicht kollidieren -
// zwei Bearbeiter schreiben schlicht zwei verschiedene Zeilen.
export function extractLogEntries(entries) {
  return (entries || []).filter(istLogEintrag)
    .sort((a, b) => String(b.ts || "").localeCompare(String(a.ts || ""))); // neueste zuerst
}
function werBinIch() {
  try {
    const n = (localStorage.getItem("werkstatt-kalender-name") || "").trim();
    return n || "Unbekannt";
  } catch (e) { return "Unbekannt"; }
}
function macheLogEintrag(text, ts) {
  const t = ts || nowISO();
  return {
    id: LOG_PREFIX + t + "-" + Math.random().toString(36).slice(2, 8),
    date: t.slice(0, 10),
    ts: t,
    wer: werBinIch(),
    was: text,
    updatedAt: t,
  };
}
// Verlaufszeilen altern heraus. Bewusst NUR nach Alter (nicht nach Anzahl):
// So kommen alle Geräte auf dasselbe Ergebnis und löschen sich nicht
// gegenseitig Zeilen weg, die der andere gerade noch für gültig hält.
function pruneLogs(entries) {
  const cutoff = new Date(Date.now() - LOG_MAX_AGE_MS).toISOString();
  return (entries || []).filter((e) => !istLogEintrag(e) || String(e.ts || e.updatedAt || "") >= cutoff);
}
// Kurzbeschreibung eines Eintrags für den Verlauf ("Wartung BTS am 13.07.2026").
function benenneEintrag(e) {
  if (!e) return "Eintrag";
  const art = { TPM: "Wartung", RI: "R+I", ARBEIT: "Arbeit", SCHICHT: "Schicht", NOTIZ: "Notiz", ZETTEL: "Zettel", ZEIT: "Zeiterfassung", TODO: "To-do" }[e.category] || e.category || "Eintrag";
  const name = e.name || e.anlage || e.stoerung || "";
  const datum = e.date ? " am " + String(e.date).split("-").reverse().join(".") : "";
  return (name ? `${art} ${name}` : art) + datum;
}

// Baut aus den Config-Einträgen wieder das Objekt {tpmAnlagen, riItems, team, ...},
// mit dem die App arbeitet. Null, wenn (noch) keine Config-Einträge vorliegen.
function configAusEintraegen(entries) {
  const teile = extractConfigEntries(entries);
  if (teile.length === 0) return null;
  const cfg = {};
  teile.forEach((e) => {
    if (e.value !== undefined) cfg[String(e.id).slice(CONFIG_PREFIX.length)] = e.value;
  });
  return cfg;
}

/* ==================================================================== */
/* Programm-Fassung (Desktop-Brücke)                                    */
/* ==================================================================== */
/* Läuft die App als installierbares Programm (Electron), stellt dessen
   Vorspann-Skript window.__werkstattDesktop bereit: direkte Dateizugriffe
   über echte Pfade, ohne Browser-Sandkasten. Die Brücke wird hier in
   Objekte übersetzt, die GENAU so aussehen wie die Dateiverweise des
   Browsers (getFile / createWritable / queryPermission …).

   Warum dieser Umweg statt eines eigenen Speicherwegs: Die gesamte
   Sync-Logik - Zusammenführen, Kontroll-Lesung, optimistische Sperre,
   Löschmarken - arbeitet ausschließlich über diese Verweis-Schnittstelle.
   Bleibt die Schnittstelle gleich, bleibt die Sync-Logik unangetastet,
   und die 39 bestehenden Prüfreihen gelten für beide Fassungen.

   Was sich dadurch ändert, ist nur die Verbindungsschicht:
   - Verweise sind PFADE (merkbar als Text, gehen nie verloren),
   - Rechte-Fragen entfallen (das Dateisystem entscheidet, nicht der Browser),
   - die Kennkarte zeigt den vollen echten Pfad. */
function desktopBruecke() {
  return (typeof window !== "undefined" && window.__werkstattDesktop) || null;
}
function istDesktop() {
  return !!desktopBruecke();
}
function desktopDateiHandle(pfad) {
  const d = desktopBruecke();
  const name = String(pfad).split(/[\\/]/).pop();
  return {
    kind: "file",
    name,
    pfad, // volle Wegangabe - gibt es im Browser nicht, hier schon
    async getFile() {
      const r = await d.lese(pfad);
      if (!r) { const e = new Error("Datei nicht gefunden: " + pfad); e.name = "NotFoundError"; throw e; }
      return new File([r.bytes], name, { lastModified: r.geaendert });
    },
    // Kurzblick für den Abgleich (21.09.): nur Größe und Änderungszeit, ohne
    // die Bytes zu holen. Ältere Programm-Fassungen ohne "stat" in der Brücke
    // liefern null - dann liest der Abgleich wie bisher die ganze Datei.
    async kurz() {
      if (typeof d.stat !== "function") return null;
      const r = await d.stat(pfad);
      if (!r) { const e = new Error("Datei nicht gefunden: " + pfad); e.name = "NotFoundError"; throw e; }
      return { size: r.groesse, lastModified: r.geaendert };
    },
    async createWritable() {
      let teile = [];
      return {
        async write(teil) { teile.push(teil); },
        // Geschrieben wird erst beim Abschluss, und zwar in einem Zug über
        // eine Zwischendatei mit Umbenennen - halbe Dateien gibt es so nicht.
        // Text (die JSON) geht den bewährten Weg; Bilddateien (Blobs, Fotos
        // seit 26.08.) laufen als Bytes über die neue Brücken-Funktion -
        // vorher wurde ein Blob still zu "[object Blob]" vertextet.
        async close() {
          if (teile.every((t) => typeof t === "string")) {
            await d.schreibe(pfad, teile.join(""));
            return;
          }
          if (!d.schreibeBytes) {
            throw new Error("Diese Programm-Fassung kann keine Bilddateien schreiben - bitte einmal die aktuelle Programm-ZIP einspielen.");
          }
          const bytes = new Uint8Array(await new Blob(teile).arrayBuffer());
          await d.schreibeBytes(pfad, bytes);
        },
        async abort() { teile = []; },
      };
    },
    // Rechtefragen stellt das Programm nicht - ob geschrieben werden darf,
    // entscheiden die Datei-Rechte des Laufwerks beim Schreibversuch selbst,
    // genau wie bei jedem anderen Programm.
    async queryPermission() { return "granted"; },
    async requestPermission() { return "granted"; },
  };
}
// Unterpfad bilden, ohne den Trenner-Stil des Bestands zu wechseln -
// auf Robertos Laufwerk sind das Backslashes, im Prüfstand Schrägstriche.
function pfadVerbinden(basis, name) {
  const b = String(basis);
  const trenner = b.includes("\\") ? "\\" : "/";
  return (b.endsWith(trenner) ? b : b + trenner) + String(name);
}
function desktopOrdnerHandle(pfad, { nurLesen = false } = {}) {
  const d = desktopBruecke();
  const name = String(pfad).split(/[\\/]/).pop() || String(pfad);
  // Unterordner (für die Fotos) können nur Programm-Rahmen ab dem 26.08. -
  // ältere ZIPs haben die beiden Handgriffe nicht. Dann bleibt die Methode
  // WEG, denn fotosVerfuegbar()/fotoLage() erkennen genau daran ehrlich,
  // dass diese Programm-Fassung (noch) keine Fotos kann.
  const kannUnterordner = !!(d && d.ordnerAnlegen && d.schreibeBytes);
  return {
    kind: "directory",
    name,
    pfad,
    nurLesen,
    async *entries() {
      const liste = await d.liste(pfad);
      for (const eintrag of liste || []) {
        yield [eintrag.name, desktopDateiHandle(eintrag.pfad)];
      }
    },
    async getFileHandle(dateiName, opts) {
      const liste = await d.liste(pfad);
      const treffer = (liste || []).find((e) => e.name === dateiName);
      if (treffer) return desktopDateiHandle(treffer.pfad);
      // create wie im Browser: Der Verweis entsteht sofort, die Datei erst
      // beim Schreiben - so legt fotoSpeichern neue Bilddateien an.
      if (opts && opts.create && !nurLesen) return desktopDateiHandle(pfadVerbinden(pfad, dateiName));
      const e = new Error("NotFoundError"); e.name = "NotFoundError"; throw e;
    },
    ...(kannUnterordner ? {
      async getDirectoryHandle(unterName, opts) {
        if (nurLesen) { const e = new Error("Dieser Ordner ist nur lesend verbunden."); e.name = "NotAllowedError"; throw e; }
        const unterPfad = pfadVerbinden(pfad, unterName);
        const info = await d.pfadInfo(unterPfad);
        if (info !== "ordner") {
          if (!(opts && opts.create)) { const e = new Error("NotFoundError"); e.name = "NotFoundError"; throw e; }
          await d.ordnerAnlegen(unterPfad);
        }
        return desktopOrdnerHandle(unterPfad);
      },
    } : {}),
    async removeEntry(dateiName) {
      // Der OEE-Ordner auf dem Firmenlaufwerk ist ausdrücklich nur lesend -
      // das setzt hier die App durch, nicht erst das Laufwerk.
      if (nurLesen) throw new Error("Dieser Ordner ist nur lesend verbunden.");
      const liste = await d.liste(pfad);
      const treffer = (liste || []).find((e) => e.name === dateiName);
      if (!treffer) { const e = new Error("NotFoundError"); e.name = "NotFoundError"; throw e; }
      await d.entferne(treffer.pfad);
    },
    async resolve(dateiHandle) {
      // Im Programm kennt jeder Verweis seinen vollen Pfad selbst -
      // resolve wird nur der Vollständigkeit halber beantwortet.
      if (dateiHandle && dateiHandle.pfad && String(dateiHandle.pfad).startsWith(String(pfad))) {
        return String(dateiHandle.pfad).slice(String(pfad).length).split(/[\\/]/).filter(Boolean);
      }
      return null;
    },
    async queryPermission() { return "granted"; },
    async requestPermission() { return "granted"; },
  };
}

/* Veraltet-Wächter (26.08.): Ein Leser-Rechner lief wochenlang mit einer
   alten Programm-Fassung - aktuelle Daten, aber alte Rechenregeln, also ein
   anderer Wartungsplan. Die Datei merkt sich deshalb die jüngste Bau-Zeit
   aller schreibenden Fassungen (Feld bauStand); wer beim Lesen eine jüngere
   findet als die eigene, ist veraltet und bekommt eine rote Leiste.
   __BUILD_ZEIT__ trägt vite beim Bauen ein; im rohen Quelltext (Prüfungen
   ohne Build) bleibt der Wächter stumm statt zu stürzen. */
const BAU_ZEIT_APP = typeof __BUILD_ZEIT__ === "string" ? __BUILD_ZEIT__ : "";

/* ==================================================================== */
/* Fabrik: eine unabhängige Sync-Instanz je Datei                       */
/* ==================================================================== */
/* Verlaufszeilen zu einem Speichervorgang (Modul-Ebene, damit die Server-
   Speicherschicht dieselben Zeilen schreibt wie die Datei-Fassung). */
function baueVerlauf(nextEntries, prevEntries, removed, ts) {
  const zeilen = [];
  const prevById = new Map((prevEntries || []).map((e) => [e.id, e]));
  const strip = OHNE_SPUR;   // dieselbe Blindheit wie beim Stempeln
  const neu = [];
  const geaendert = [];
  (nextEntries || []).forEach((e) => {
    if (istSystemEintrag(e)) return;
    const alt = prevById.get(e.id);
    if (!alt) neu.push(e);
    else if (JSON.stringify(strip(alt)) !== JSON.stringify(strip(e))) geaendert.push(e);
  });
  const geloescht = (removed || []).map((id) => prevById.get(id)).filter((e) => e && !istSystemEintrag(e));

  // Löschungen einzeln - das ist der Fall, den man später nachvollziehen muss.
  geloescht.forEach((e) => zeilen.push(macheLogEintrag("gelöscht: " + benenneEintrag(e), ts)));
  const fasse = (liste, wort) => {
    if (liste.length === 0) return;
    if (liste.length <= 3) liste.forEach((e) => zeilen.push(macheLogEintrag(wort + ": " + benenneEintrag(e), ts)));
    else zeilen.push(macheLogEintrag(`${wort}: ${liste.length} Einträge`, ts));
  };
  fasse(neu, "angelegt");
  fasse(geaendert, "geändert");
  return zeilen;
}

function createSharedStore(cfg) {
  const DB_NAME = cfg.dbName;
  const FORMAT = cfg.format;
  const ENTRIES_KEY = cfg.entriesKey;
  const CONFIG_KEY = cfg.configKey;
  const SUGGESTED_NAME = cfg.suggestedName;
  const EV = cfg.evPrefix; // z. B. "werkstatt-shared" -> Ereignis "werkstatt-shared-update"
  // Standort-Kennung dieser Instanz: Dateien ohne Kennung sind Scheurich-Erbe.
  const STANDORT_DATEI = cfg.standort || "scheurich";
  // Jede Schreibaktion trägt eine EINDEUTIGE Marke in die Datei. Grund
  // (Kollisions-Sonde, 11.09.): savedAt ist nur millisekundengenau - zwei
  // exakt gleichzeitige Schreiber können denselben Stempel erzeugen, und
  // dann ist die optimistische Sperre blind (unter der fixierten Test-Uhr
  // war sie es IMMER). Die Zufallsmarke ist uhr-unabhängig eindeutig.
  const neueSchreibMarke = () => Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  // Zeitmessung des Starts (28.09., "Messen statt behaupten"): Wie lange
  // dauern Verweis holen, Rechte fragen, Datei lesen, Zusammenführen und ein
  // etwaiges Schreiben? Steht danach im Zahnrad, damit ein langsamer Rechner
  // sagt, WO er langsam ist (Netzlaufwerk, Rechte, Größe).
  const startMessung = { begonnen: null, verweis: null, rechte: null, lesen: null, abgleich: null, gesamt: null, geschrieben: null, groesse: null, status: null, phase: null, vorher: null };
  function startZeiten() { return startMessung.begonnen ? { ...startMessung } : null; }
  /* Start-Protokoll (28.09.): Jede Phase wird SOFORT örtlich vermerkt. Bleibt
     ein Start hängen, steht beim nächsten Start, WO er hing ("Datei lesen,
     nach 14 s") - das ist der Befund, den ein Rechner sonst nie liefert,
     weil man ihn im Hängen nur neu startet. */
  const START_KEY = DB_NAME + ":start-protokoll";
  function merkePhase(phase) {
    startMessung.phase = phase;
    try {
      const t0 = startMessung.begonnen ? Date.parse(startMessung.begonnen) : Date.now();
      localStorage.setItem(START_KEY, JSON.stringify({ begonnen: startMessung.begonnen, phase, seit: Date.now() - t0, fertig: phase === "fertig" }));
    } catch (e) { /* Speicher voll o. ä. - das Protokoll ist Beiwerk */ }
  }
  function letztenStartLesen() {
    try {
      const roh = JSON.parse(localStorage.getItem(START_KEY) || "null");
      if (roh && typeof roh === "object" && roh.begonnen && !roh.fertig) startMessung.vorher = { begonnen: roh.begonnen, phase: roh.phase || "?", seit: Number(roh.seit) || 0 };
    } catch (e) { /* egal */ }
  }
  const PHASEN_NAMEN = { verweis: "gemerkten Verweis holen", rechte: "Rechte fragen", probe: "Verweis prüfen", lesen: "Datei lesen", abgleich: "Zusammenführen", schreiben: "Datei schreiben", verbinden: "Datei wählen", fertig: "fertig" };
  function phaseName(p) { return PHASEN_NAMEN[p] || p || "?"; }

  let fileHandle = null;
  // Beim Start gemerkter Verweis auf die zuletzt benutzte Datei.
  // WARUM das hier liegt und nicht erst beim Klick geholt wird:
  // requestPermission darf der Browser nur beantworten, solange die
  // Nutzeraktivierung des Klicks gilt - gemessen rund fuenf Sekunden. Sie
  // ueberlebt ein await, aber nicht beliebig lange. Wuerde reconnect() den
  // Verweis erst aus der IndexedDB holen, laege dazwischen zweimal ein
  // vollstaendiges Oeffnen der Datenbank. Auf einem frisch hochgefahrenen
  // Rechner (kalte Platte, Virenscanner, Sync-Programme) dauert das laenger als
  // die Aktivierung haelt, und der Browser antwortet mit
  // "Not allowed to request permissions in this context".
  let gemerkterHandle = null;
  let gemerkterModus = "readwrite";
  // true, wenn die Frage nach dem Schreibzugriff gar nicht erst beim Browser
  // ankam (abgelaufene Nutzeraktivierung). Dann ist der Schreibschutz KEIN
  // Urteil ueber die Rechte, sondern nur eine nicht gestellte Frage - und die
  // Oberflaeche bietet einen Knopf an, sie nachzuholen.
  let schreibfrageOffen = false;
  let accessMode = null; // "readwrite" | "read"
  let lastWriteError = null; // technischer Grund, warum das Schreiben zuletzt scheiterte
  let lastSavedAt = null;
  /* Kennung des zuletzt bekannten Dateistands (28.09.): savedAt ist nur
     millisekundengenau und kommt von fremden Uhren - zwei Schreibvorgänge
     können denselben Stempel tragen (unter fester Prüfuhr IMMER, harte-38
     fiel so um, nachdem das Verbinden nicht mehr schreibt). Die Schreibmarke
     ist je Schreibvorgang eindeutig; Dateien älterer Fassungen ohne Marke
     fallen auf savedAt zurück. */
  let lastMarke = null;
  // Marke UND Stempel: Ein Werkzeug (oder Prüfstand), das die Datei von Hand
  // ändert und die alte Marke stehen lässt, fällt so trotzdem auf.
  const standKennung = (d) => "m:" + String((d && d.schreibMarke) || "") + "|t:" + String((d && d.savedAt) || "");
  let pollTimer = null;
  // Konflikt-Wächter: Ordner-Zugriff, um Sync-Konfliktkopien automatisch einzusammeln
  let folderHandle = null;
  /* Kennkarte der verbundenen Datei. Der Browser gibt einen Pfad nicht heraus -
     ein Dateiverweis kennt nur getFile/createWritable/move, sonst nichts. Zwei
     Dateien gleichen Namens sind damit am Namen NICHT zu unterscheiden, und
     genau daran ist der 03.08. gescheitert. Was sich sehr wohl feststellen
     lässt: Größe, letzte Änderung, Zahl der Einträge - und, sofern der
     Werkstatt-Ordner freigegeben ist, der Weg innerhalb dieses Ordners. */
  let uhrVersatzMs = 0;      // wie weit die Zeitangaben in der Datei in der Zukunft liegen
  let fremdeBauZeit = "";    // jüngste in der Datei gesehene Bau-Zeit einer anderen Fassung
  let dateiInfo = null;   // { groesse, geaendert, eintraege }
  /* Abgleich-Kurzblick (Robertos Auftrag vom 21.09., aus dem Gedankenspiel
     "71.000 Einträge je Jahr"): Der 30-Sekunden-Abgleich las bisher bei
     JEDEM Durchlauf die ganze Datei und zerlegte sie - auch wenn sich nichts
     geändert hatte. Bei 15 MB und zehn Rechnern sind das 300 MB je Minute
     übers Laufwerk, umsonst. Jetzt schaut der Abgleich zuerst nur auf Größe
     und Änderungszeit; nur wenn eine davon abweicht (oder die Datei gerade
     eben erst geschrieben wurde), wird der Inhalt gelesen. Die zuletzt
     gelesene Fassung bleibt für die Tages-Sicherung greifbar. */
  let zuletztGelesen = null;
  const leseZaehler = { inhalt: 0, kurz: 0 }; // Messzähler: volle Lesungen / übersprungene Abgleiche
  let dateiPfad = "";     // z. B. "Werkstatt/werkstatt-kalender-daten.json"
  let folderPerm = "none"; // "ok" | "needs-permission" | "none"
  // Zweiter, rein lesender Ordner für fremde Tabellen (OEE auf dem Firmenlaufwerk)
  let quellHandle = null;
  let quellPerm = "none";

  /* ---------- Status ---------- */
  function isSupported() {
    if (istDesktop()) return true; // Programm-Fassung: Dateizugriff immer da
    return typeof window !== "undefined" && typeof window.showOpenFilePicker === "function";
  }
  function isConnected() {
    return !!fileHandle;
  }
  function canWrite() {
    return accessMode === "readwrite";
  }
  /* Alles, woran sich zwei gleichnamige Dateien auseinanderhalten lassen. */
  function fileInfo() {
    return {
      name: fileHandle ? fileHandle.name : "",
      ordner: folderHandle ? folderHandle.name : "",
      pfad: dateiPfad,
      groesse: dateiInfo ? dateiInfo.groesse : null,
      geaendert: dateiInfo ? dateiInfo.geaendert : null,
      eintraege: dateiInfo ? dateiInfo.eintraege : null,
    };
  }
  /* Wo liegt die Datei innerhalb des freigegebenen Ordners? Das ist die einzige
     Wegangabe, die der Browser herausgibt - und auch nur dann. */
  async function ermittlePfad() {
    dateiPfad = "";
    // Im Programm kennt der Verweis seinen vollen Pfad selbst - das ist die
    // Angabe, die der Browser nie herausgibt und an der der 03.08. scheiterte.
    if (fileHandle && fileHandle.pfad) { dateiPfad = fileHandle.pfad; return; }
    if (!folderHandle || !fileHandle) return;
    try {
      const teile = await folderHandle.resolve(fileHandle);
      if (teile) dateiPfad = [folderHandle.name].concat(teile).join(" / ");
    } catch (e) { /* ohne Ordner-Freigabe bleibt es beim Namen */ }
  }

  function fileName() {
    return fileHandle ? fileHandle.name : "";
  }
  function getLastWriteError() { return lastWriteError; }

  /* ---------- IndexedDB (merkt sich die gewählte Datei) ---------- */
  /* Die Merkliste des Browsers (IndexedDB) darf den Start NIE anhalten
     (Robertos Befund 28.09.: "die App hängt sich beim Verbinden auf, auf
     manchen Rechnern"). Genau hier war die einzige Stelle ohne Frist:
     indexedDB.open wartet stumm, solange ein anderes Fenster derselben App
     die Datenbank festhält ("blocked") - und mit ihm der ganze Start. Jetzt:
     "blocked" ist ein Fehler, und jede Merklisten-Frage hat eine Frist. Ohne
     Merkliste läuft die App wie ohne gemerkte Datei weiter, mit dem
     Ordner-Symbol zum Verbinden - statt für immer beim grauen Symbol. */
  function idbOpen() {
    return mitFrist(() => new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        if (!db.objectStoreNames.contains(IDB_BACKUP_STORE)) db.createObjectStore(IDB_BACKUP_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onblocked = () => { const e = new Error("Die Merkliste des Browsers ist durch ein anderes Fenster der App blockiert."); e.name = "Blockiert"; reject(e); };
    }), FRIST_MERKLISTE, "Die Merkliste des Browsers");
  }
  async function idbSet(key, value) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  async function idbGet(key) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => { db.close(); resolve(req.result); };
      req.onerror = () => { db.close(); reject(req.error); };
    });
  }
  async function idbDel(key) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }

  /* ---------- Verweise merken: Browser vs. Programm ----------------------
     Im Browser wird der Dateiverweis selbst in der IndexedDB abgelegt (nur
     dort lebt er). Im Programm ist der Verweis ein PFAD - schlichter Text,
     der in der Einstellungsdatei des Programms liegt und jeden Neustart
     unbeschadet uebersteht. Genau dieser Unterschied beerdigt die ganze
     Klasse "Verweis tot / Rechte weg / Schreibschutz nach Neustart". */
  async function merkeVerweis(schluessel, handle) {
    const d = desktopBruecke();
    if (d && handle && handle.pfad) return d.merke(DB_NAME + ":" + schluessel, handle.pfad);
    return idbSet(schluessel, handle);
  }
  async function holeVerweis(schluessel, alsOrdner, ordnerOpts) {
    const d = desktopBruecke();
    if (d) {
      const pfad = await d.gemerkt(DB_NAME + ":" + schluessel);
      if (!pfad) return null;
      return alsOrdner ? desktopOrdnerHandle(pfad, ordnerOpts) : desktopDateiHandle(pfad);
    }
    return idbGet(schluessel);
  }
  async function vergissVerweis(schluessel) {
    const d = desktopBruecke();
    if (d) return d.merke(DB_NAME + ":" + schluessel, null);
    return idbDel(schluessel);
  }

  /* ---------- Lokale Sicherungen (Sicherheitsnetz gegen Datenverlust) ---------- */
  // Bei jedem bestätigten Speichern bzw. jeder abgeholten Änderung wird der
  // komplette Stand zusätzlich lokal (pro Gerät, IndexedDB) abgelegt. Rein
  // software-seitig, keine zusätzliche Technik/Server nötig.
  async function idbAddBackup(snapshot) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_BACKUP_STORE, "readwrite");
      tx.objectStore(IDB_BACKUP_STORE).put(snapshot, snapshot.ts);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  async function idbGetAllBackups() {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_BACKUP_STORE, "readonly");
      const req = tx.objectStore(IDB_BACKUP_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  }
  async function idbDelBackup(ts) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_BACKUP_STORE, "readwrite");
      tx.objectStore(IDB_BACKUP_STORE).delete(ts);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  /* Welche Sicherungen bleiben liegen? Zwei Körbe, die sich überschneiden dürfen:
     die 30 jüngsten (feinmaschig für "eben gerade") und je Kalendertag der
     letzte Stand für 14 Tage (grobmaschig für "gestern war es noch da").
     Ohne den zweiten Korb spülen ein paar Stunden Normalbetrieb den ganzen
     Vortag aus dem Speicher - siehe Messung bei BACKUP_TAGE. */
  function behalteSicherungen(alle) {
    const neuesteZuerst = alle.slice().sort((a, b) => String(b.ts).localeCompare(String(a.ts)));
    const behalten = new Set(neuesteZuerst.slice(0, BACKUP_MAX_COUNT).map((b) => b.ts));
    const tage = new Set();
    for (const b of neuesteZuerst) {
      const tag = String(b.ts).slice(0, 10);
      if (tage.has(tag)) continue;      // je Tag reicht der jüngste Stand
      if (tage.size >= BACKUP_TAGE) break;
      tage.add(tag);
      behalten.add(b.ts);
    }
    return behalten;
  }

  async function recordBackup(entries, config) {
    try {
      const ts = nowISO();
      await idbAddBackup({ ts, entries: entries || [], config: config || null });
      const all = await idbGetAllBackups();
      const behalten = behalteSicherungen(all);
      for (const b of all) {
        if (!behalten.has(b.ts)) await idbDelBackup(b.ts);
      }
    } catch (e) { /* Sicherung ist ein Zusatz - das eigentliche Speichern hat schon geklappt */ }
  }
  // Neueste zuerst - fürs Anzeigen/Wiederherstellen im Verwalten-Dialog.
  // "anzahl" ist bewusst die Zahl der FACHLICHEN Einträge: In den Sicherungen
  // stehen auch Einstellungen und Verlaufszeilen. Gemessen an einem Beispiel
  // mit einem einzigen Termin zeigte die Liste "5 Einträge" - nach dieser Zahl
  // sucht man sich aber den Wiederherstellungspunkt aus.
  async function listBackups() {
    try {
      const all = await idbGetAllBackups();
      return all
        .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
        .map((b) => ({ ...b, anzahl: ohneSystemEntries(b.entries).length }));
    } catch (e) { return []; }
  }

  /* ---------- Kollisions-Wächter (siehe geaenderteFelder) ---------- */
  const meineAenderungen = new Map(); // id -> { vorher, nachher, felder, t }
  function merkeMeineAenderungen(stamped, prevEntries) {
    const prevById = new Map((prevEntries || []).map((e) => [e.id, e]));
    const jetzt = Date.now();
    for (const e of stamped) {
      if (!e || istSystemEintrag(e)) continue;
      const prev = prevById.get(e.id);
      if (!prev) continue; // neu angelegt: da gibt es noch nichts zu überschreiben
      const felder = geaenderteFelder(prev, e);
      if (felder.length > 0) meineAenderungen.set(e.id, { vorher: prev, nachher: e, felder, t: jetzt });
    }
  }
  function pruefeKollisionen(entries) {
    if (meineAenderungen.size === 0 || !Array.isArray(entries)) return;
    const jetzt = Date.now();
    const byId = new Map(entries.map((e) => [e.id, e]));
    const ich = werBinIch();
    meineAenderungen.forEach((m, id) => {
      if (jetzt - m.t > KOLLISION_MERKEN_MS) { meineAenderungen.delete(id); return; }
      const fremd = byId.get(id);
      if (!fremd) return; // gelöscht oder noch unterwegs - Löschen gegen Bearbeiten regelt der Merge
      // Nur ÄLTERE fremde Stände sind harmlos. Gleicher Stempel kommt vor
      // (Sonde 23.09.: beide Fenster stempelten dieselbe Millisekunde) - dann
      // entscheidet der Inhalt: Steht ein anderer Text unter fremdem Namen,
      // bin ich überschrieben worden.
      if (String(fremd.updatedAt || "") < String(m.nachher.updatedAt || "")) return;
      // Eigene Fassung (bestätigt) oder eigenes zweites Fenster: Der Merker
      // bleibt - erst ein FREMDER Stand entscheidet, ob aufgebaut oder
      // überschrieben wurde. (Ohne das verlor der Gewinner seinen Merker
      // schon bei der eigenen Bestätigung und erfuhr später nichts mehr,
      // wenn der Unterlegene seine Fassung wiederherstellte - harte-83 K2.)
      if (!fremd.geaendertVon || fremd.geaendertVon === ich) return;
      // Kennt der fremde Stand seine Basis und liegt sie auf oder nach
      // meiner Fassung, hat der Kollege meine Fassung gesehen - eine
      // bewusste Änderung, keine Überschneidung. (Ältere Programmstände
      // ohne "basis" fallen auf die Feld-Regel darunter zurück.)
      if (fremd.basis !== undefined && String(fremd.basis) >= String(m.nachher.updatedAt || "")) { meineAenderungen.delete(id); return; }
      const verloren = m.felder.filter((f) => JSON.stringify(fremd[f]) !== JSON.stringify(m.nachher[f]));
      meineAenderungen.delete(id); // entschieden - entweder aufgebaut oder überschrieben
      if (verloren.length === 0) return; // der Kollege hat auf meiner Fassung weitergearbeitet
      window.dispatchEvent(new CustomEvent(EV + "-kollision", {
        detail: {
          id, wer: fremd.geaendertVon || "Ein Kollege", zeit: nowISO(),
          felder: verloren.map((f) => ({ feld: f, mein: m.nachher[f], fremd: fremd[f] })),
          meinEintrag: m.nachher, fremdEintrag: fremd,
        },
      }));
    });
  }

  /* ---------- Ereignisse an die App ---------- */
  function dispatchUpdate(data) {
    pruefeKollisionen(data.entries);
    window.dispatchEvent(new CustomEvent(EV + "-update", {
      detail: { entries: ohneSystemEntries(data.entries), config: configAusEintraegen(data.entries) || data.config, deleted: data.deleted, verlauf: extractLogEntries(data.entries) },
    }));
  }
  let letzteConfigMeldung = ""; // zuletzt gemeldeter Stand - gleiche Meldung nie zweimal
  function dispatchConfigUpdate(entries) {
    // Nur die Grundeinstellungen melden (bewusst OHNE entries): Nach dem
    // eigenen Speichern kann die Kontroll-Lesung eine frische Änderung der
    // ANDEREN enthalten - z. B. eine Rechteänderung in der Benutzerliste.
    // Der 30-Sekunden-Abgleich schweigt danach aber (lastSavedAt = eigener
    // Stand); die App erführe die Änderung erst, wenn ein FREMDES Gerät die
    // Datei erneut anfasst. Gemessen in harte-42, Fall (11): Ein
    // herabgestufter Bearbeiter behielte seine Rechte auf unbestimmte Zeit.
    //
    // Aber: UNVERÄNDERTE Einstellungen werden nicht gemeldet. Sonst löst
    // jeder Pinnwand-Zettel eine Renderwelle über die ganze Oberfläche aus -
    // Robertos Beobachtung am Release-Tag ("Klicks werden teilweise nicht
    // gut angenommen").
    const cfg = configAusEintraegen(entries);
    if (!cfg) return;
    const roh = JSON.stringify(cfg);
    if (roh === letzteConfigMeldung) return;
    letzteConfigMeldung = roh;
    window.dispatchEvent(new CustomEvent(EV + "-update", { detail: { config: cfg } }));
  }
  function dispatchError(message) {
    window.dispatchEvent(new CustomEvent(EV + "-error", { detail: message }));
  }
  function dispatchOk() {
    window.dispatchEvent(new CustomEvent(EV + "-ok"));
  }
  // Grüne Hinweis-Meldung (kein Fehler), z. B. "Konfliktkopie eingesammelt"
  function dispatchInfo(message) {
    window.dispatchEvent(new CustomEvent(EV + "-info", { detail: message }));
  }

  /* ---------- Dateiformat ---------- */
  function emptyData() {
    return { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: null, savedAt: null, entries: [], deleted: {}, config: null, bauStand: null };
  }
  function normalizeData(d) {
    // Auch eine reine Export-Datei (Array von Einträgen) wird als Startbestand akzeptiert.
    if (Array.isArray(d)) return { ...emptyData(), entries: d };
    return {
      format: FORMAT,
      // Die Standort-Kennung der Datei bleibt erhalten - sie ist die Grundlage
      // des Wächters unten; Dateien ohne Kennung stammen aus der Zeit vor der
      // Standort-Wahl und gelten als Scheurich.
      standort: typeof d.standort === "string" ? d.standort : null,
      schreibMarke: typeof d.schreibMarke === "string" ? d.schreibMarke : null,
      savedAt: typeof d.savedAt === "string" ? d.savedAt : null,
      entries: Array.isArray(d.entries) ? d.entries : [],
      deleted: d.deleted && typeof d.deleted === "object" ? d.deleted : {},
      config: d.config && typeof d.config === "object" ? d.config : null,
      bauStand: typeof d.bauStand === "string" ? d.bauStand : null,
    };
  }
  // Beim Schreiben bleibt immer die JÜNGSTE bekannte Bau-Zeit in der Datei
  // stehen - eine ältere Fassung darf den Vermerk einer neueren nie
  // zurückdrehen, sonst wäre der Veraltet-Hinweis nach ihrem ersten
  // Speichern wieder weg.
  function bauStandFuer(vorher) {
    const alt = String(vorher || "");
    return BAU_ZEIT_APP > alt ? BAU_ZEIT_APP : (alt || null);
  }
  // Ist DIESE Fassung älter als die jüngste, die die Datei je beschrieben
  // hat? Dann die fremde Bau-Zeit zurückgeben (für die rote Leiste), sonst "".
  function fassungVeraltet() {
    return BAU_ZEIT_APP && fremdeBauZeit > BAU_ZEIT_APP ? fremdeBauZeit : "";
  }
  /* Die Zeitstempel in der Datei kommen von den Uhren der beteiligten Rechner.
     Liegen sie deutlich in der Zukunft, stimmt eine dieser Uhren nicht - und
     zwar so, dass jede Zeitangabe in der App und im Prüfnachweis daneben
     liegt. Der Datenverlust daraus ist behoben (siehe neuerStempel), die
     falsche Uhrzeit bleibt aber ein Mangel, den nur ein Mensch beheben kann.
     Drei Minuten Spielraum: Normale Rechner im Firmennetz liegen weit darunter. */
  const UHR_TOLERANZ_MS = 3 * 60 * 1000;
  function pruefeUhr(data) {
    let groesster = String(data.savedAt || "");
    (data.entries || []).forEach((e) => {
      const u = String(e.updatedAt || "");
      if (u > groesster) groesster = u;
    });
    if (!groesster) return;
    const versatz = Date.parse(groesster) - Date.now();
    // Als bleibender Zustand, nicht als Fehlermeldung: Eine falsche Uhr ist
    // kein Vorfall, der vorübergeht - die nächste Erfolgsmeldung würde einen
    // Hinweis sofort wieder wegräumen, und niemand hätte ihn gesehen.
    uhrVersatzMs = Number.isNaN(versatz) || versatz <= UHR_TOLERANZ_MS ? 0 : versatz;
  }
  // Wie viele Minuten die Zeitangaben in der Datei vorausliegen (0 = in Ordnung).
  function uhrVersatz() {
    return uhrVersatzMs > 0 ? Math.round(uhrVersatzMs / 60000) : 0;
  }

  // vorab: eine schon geöffnete Datei (vom Kurzblick) - spart das zweite Öffnen.
  async function readFileData(vorab) {
    const file = vorab || await mitFrist(() => fileHandle.getFile(), FRIST_LESEN, "Das Öffnen der Datei");
    const text = await mitFrist(() => file.text(), FRIST_LESEN, "Das Lesen der Datei");
    leseZaehler.inhalt++;
    // Die Kennkarte wird erst nach GELUNGENER Lesung übernommen: Eine kaputte
    // Datei darf der Kurzblick nicht als "bekannt und unverändert" abhaken -
    // sonst käme die zweite Lesung nie, und damit weder Heilung noch Meldung.
    const info = { groesse: file.size, geaendert: file.lastModified, eintraege: null };
    if (!text.trim()) { info.eintraege = 0; dateiInfo = info; zuletztGelesen = emptyData(); return zuletztGelesen; }
    try {
      const gelesen = normalizeData(JSON.parse(text));
      // Standort-Wächter: Eine Datei des ANDEREN Standorts darf hier nie
      // gelesen oder zusammengeführt werden - sonst vermischen sich zwei
      // Werkstatt-Bestände unbemerkt (harte-68 misst genau das). Der Fehler
      // stoppt Verbinden UND jedes Speichern, denn vor jedem Schreiben wird
      // zuerst gelesen.
      const dateiStandort = gelesen.standort || "scheurich";
      if (dateiStandort !== STANDORT_DATEI) {
        const namen = { scheurich: "Scheurich", soendgen: "Soendgen Keramik" };
        const fehler = new Error(
          `Diese Datei gehört zur Werkstatt „${namen[dateiStandort] || dateiStandort}", ` +
          `dieser Rechner arbeitet aber als „${namen[STANDORT_DATEI] || STANDORT_DATEI}". ` +
          `Zusammenführen würde zwei Werkstatt-Bestände vermischen - bitte die ` +
          `Datendatei aus dem Ordner der richtigen Werkstatt verbinden.`,
        );
        fehler.name = "StandortKonflikt";
        throw fehler;
      }
      info.eintraege = ohneSystemEntries(gelesen.entries).length;
      dateiInfo = info;
      pruefeUhr(gelesen);
      if (gelesen.bauStand && gelesen.bauStand > fremdeBauZeit) fremdeBauZeit = gelesen.bauStand;
      zuletztGelesen = gelesen;
      return gelesen;
    } catch (e) {
      // Der Standort-Wächter ist KEIN Dateischaden - seine Meldung muss
      // unverändert durchschlagen, statt als "unvollständige Datei" mit
      // Reparaturversprechen verkleidet zu werden.
      if (e && e.name === "StandortKonflikt") throw e;
      // Gemessen, wie es ohne diese Stelle aussah: "Expected double-quoted
      // property name in JSON at position 182 (line 9 column 2)". Das ist der
      // rohe Text des JavaScript-Lesers - fuer die Werkstatt unbrauchbar.
      // Es passiert bei einem mitten im Schreiben abgebrochenen Abgleich, und
      // in dem Moment braucht der Bediener zwei Auskuenfte: Es ist nichts
      // kaputtgeschrieben, und was er tun soll.
      // Seit dem Umzug aufs Firmenlaufwerk (10.08.) ist die häufigste Ursache
      // ein kurzer Netzwerk-Aussetzer beim Lesen - nicht mehr ein
      // Cloud-Abgleich. Der Text nennt deshalb das Laufwerk zuerst;
      // Roberto stolperte am 17.08. über die alte Cloud-Formulierung.
      // Robertos 17.08.: Bleibt die Datei so liegen (Abriss MITTEN im
      // Schreiben), heilt auf dem Firmenlaufwerk nichts von selbst - deshalb
      // repariert die App das inzwischen automatisch (heileKaputteDatei).
      // Der Text verspricht genau das; der Rohtext hängt am Fehler, damit
      // die Reparatur die noch lesbaren Einträge bergen kann.
      const fehler = new Error(
        `Die gemeinsame Datei „${fileHandle ? fileHandle.name : ""}" ist unvollständig ` +
        `(${text.length} Zeichen gelesen, Ende fehlt). Das passiert, wenn die Verbindung zum ` +
        `Laufwerk mitten im Schreiben abbricht. Es wurde nichts überschrieben, ` +
        `deine Arbeit ist lokal gesichert. Ein Rechner mit Schreibrecht repariert ` +
        `die Datei automatisch beim nächsten Abgleich (unter einer Minute). ` +
        `Bleibt die Meldung länger stehen: ⚙ → Sicherungen.`,
      );
      fehler.name = "DateiUnvollstaendig";
      fehler.dateiKaputt = true;
      fehler.rohtext = text;
      throw fehler;
    }
  }
  async function writeFileData(data) {
    const inhalt = JSON.stringify(data, null, 2);
    const writable = await mitFrist(() => fileHandle.createWritable(), FRIST_SCHREIBEN, "Das Öffnen zum Schreiben");
    try {
      await mitFrist(() => writable.write(inhalt), FRIST_SCHREIBEN, "Das Schreiben");
      await mitFrist(() => writable.close(), FRIST_SCHREIBEN, "Das Abschliessen des Schreibens");
    } catch (e) {
      // Ein halb geschriebener Datenstrom darf nicht offen liegen bleiben - sonst
      // haelt der Browser die Datei fest und der naechste Versuch scheitert auch.
      try { await mitFrist(() => writable.abort(), 2000, "Der Abbruch"); } catch (e2) { /* dann eben nicht */ }
      throw e;
    }
    // Den geschriebenen Wortlaut zurückgeben: Die Nachkontrolle kann damit
    // per Byte-Vergleich bestätigen, statt 14 MB erneut zu zerlegen.
    return inhalt;
  }

  /* Zwischendateien-Reste wegräumen (28.09., Robertos Explorer-Bild: fünf
     Kennungen an einem Tag, je zwei 0-KB-Dateien "…schreibe-<pid>.json").
     Jede solche Datei ist ein fehlgeschlagener Schreibversuch des Programms
     auf diesem Rechner. Das Programm selbst räumt seit atomar.js auf - aber
     nur mit neuer Programm-ZIP. Das Cockpit räumt hier zusätzlich über die
     Brücke, die es schon gibt (liste/stat/entferne): alte Reste des eigenen
     Dateistamms, älter als 10 Minuten (eine junge könnte einem anderen
     Fenster gehören, das gerade schreibt). Was übrig bleibt, steht im ⚙ als
     Befund. Ohne stat (ältere Rahmen) wird nichts gelöscht, nur gezählt. */
  const ZWISCHEN_ALT_MS = 10 * 60 * 1000;
  const zwischenReste = { geprueft: false, gefunden: 0, geraeumt: 0, offen: 0, aeltesteMin: null, jung: 0 };
  function zwischenResteStand() { return { ...zwischenReste }; }
  async function raeumeZwischendateien() {
    const d = desktopBruecke();
    if (!d || !fileHandle || !fileHandle.pfad || typeof d.liste !== "function" || typeof d.entferne !== "function") return;
    const pfad = String(fileHandle.pfad);
    const trenner = pfad.includes("\\") ? "\\" : "/";
    const ordner = pfad.slice(0, pfad.lastIndexOf(trenner));
    const name = pfad.slice(pfad.lastIndexOf(trenner) + 1);
    const m = name.match(/^(.*)(\.[^.]+)$/);
    const stamm = m ? m[1] : name;
    const endung = m ? m[2] : "";
    const muster = stamm + ".schreibe-";
    try {
      const eintraege = await mitFrist(() => d.liste(ordner), FRIST_LESEN, "Der Blick in den Datenordner");
      const reste = (eintraege || []).filter((e) => e && typeof e.name === "string" && e.name.startsWith(muster) && e.name.endsWith(endung));
      zwischenReste.geprueft = true;
      zwischenReste.gefunden = reste.length; zwischenReste.geraeumt = 0; zwischenReste.jung = 0; zwischenReste.aeltesteMin = null;
      for (const r of reste) {
        let alter = null;
        if (typeof d.stat === "function") {
          try { const st = await d.stat(r.pfad); if (st && st.geaendert) alter = Date.now() - Number(st.geaendert); } catch (e) { /* weg oder gesperrt */ }
        }
        if (alter === null) continue;
        if (zwischenReste.aeltesteMin === null || alter > zwischenReste.aeltesteMin * 60000) zwischenReste.aeltesteMin = Math.round(alter / 60000);
        if (alter > ZWISCHEN_ALT_MS) {
          try { await d.entferne(r.pfad); zwischenReste.geraeumt++; } catch (e) { /* gesperrt - bleibt liegen */ }
        } else {
          zwischenReste.jung++;
        }
      }
      zwischenReste.offen = zwischenReste.gefunden - zwischenReste.geraeumt;
    } catch (e) { /* Ordner nicht lesbar - der Befund bleibt "ungeprüft" */ }
  }

  /* Schreibprobe beim Verbinden (28.09.): Darf dieser Rechner in den Ordner
     schreiben? Im Programm: eine winzige Probedatei neben der Datei anlegen
     (über denselben atomaren Weg, mit der Endung .json wegen der Dateityp-
     Filter des Laufwerks) und wieder entfernen. Im Browser: den Schreib-
     handgriff öffnen und sofort verwerfen - der Browser legt dafür seine
     Wechseldatei an und wirft sie weg, die Datei bleibt unangetastet.
     Attrappen der Prüfstände ohne abort() schreiben und schließen nichts. */
  async function schreibProbe() {
    const d = desktopBruecke();
    if (d && fileHandle && fileHandle.pfad) {
      const probe = String(fileHandle.pfad).replace(/(\.[^./\\]+)?$/, (endung) => `.probe-${Math.random().toString(36).slice(2, 8)}${endung || ".json"}`);
      await mitFrist(() => d.schreibe(probe, "{}"), FRIST_SCHREIBEN, "Die Schreibprobe");
      if (typeof d.entferne === "function") {
        try { await mitFrist(() => d.entferne(probe), FRIST_SCHREIBEN, "Das Entfernen der Probedatei"); } catch (e) { /* winzige Probedatei blieb liegen - unschädlich */ }
      }
      return;
    }
    const w = await mitFrist(() => fileHandle.createWritable({ keepExistingData: false }), FRIST_SCHREIBEN, "Die Schreibprobe");
    if (w && typeof w.abort === "function") {
      try { await mitFrist(() => w.abort(), 2000, "Der Abbruch der Schreibprobe"); } catch (e) { /* dann eben nicht */ }
    }
  }

  // Nur den DATEIKOPF ansehen statt die ganze Datei zu zerlegen: savedAt
  // steht seit jeher in den ersten Zeilen der JSON (Schreib-Reihenfolge
  // format → standort → savedAt). Für den Sperren-Vergleich reicht das -
  // wer schreibt, ändert savedAt. Findet der Blick in den Kopf kein
  // savedAt (fremd formatierte oder leere Datei), meldet er das über
  // gefunden:false und der Aufrufer nimmt den alten, gründlichen Weg.
  // Eingeführt am 11.09. (Robertos Ansage: Speichern muss unter ~5 s):
  // Vorher wurde die volle Datei je Speichervorgang DREIMAL zerlegt.
  async function leseDateiKopf() {
    const file = await mitFrist(() => fileHandle.getFile(), FRIST_LESEN, "Das Öffnen der Datei");
    const text = await mitFrist(() => file.text(), FRIST_LESEN, "Das Lesen der Datei");
    const m = text.slice(0, 4000).match(/"savedAt"\s*:\s*(?:null|"([^"]*)")/);
    const mk = text.slice(0, 4000).match(/"schreibMarke"\s*:\s*(?:null|"([^"]*)")/);
    return { text, gefunden: !!m, savedAt: m ? (m[1] || "") : "", marke: mk ? (mk[1] || "") : "", markeGefunden: !!mk, groesse: file.size, geaendert: file.lastModified };
  }

  /* ---------- Lokalen Zwischenspeicher angleichen ---------- */
  function syncLocal(data) {
    try {
      localStorage.setItem(ENTRIES_KEY, JSON.stringify(ohneSystemEntries(data.entries)));
      const cfg = configAusEintraegen(data.entries);
      if (cfg) {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
      } else if (data.config) {
        // Datei im alten Format (Config als Block) - bis zur Übernahme weiter lesen
        const { updatedAt, ...alt } = data.config;
        localStorage.setItem(CONFIG_KEY, JSON.stringify(alt));
      }
    } catch (e) { /* voller Speicher o. ä. – nicht kritisch */ }
  }
  function readLocalJSON(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- Datei übernehmen (nach Auswahl oder beim Start) ---------- */
  // Ob jemand bearbeiten darf, entscheiden die Datei-Rechte auf dem Laufwerk
  // (von der IT vergeben): Schlägt das Schreiben dort fehl, schaltet die App
  // automatisch auf "nur ansehen" um.
  async function adoptCurrentFile(justCreated) {
    // Kennkarte: Wegangabe nachtragen. Im Programm ist das der volle echte
    // Pfad des Verweises; im Browser geht es nur ueber den freigegebenen
    // Ordner. Hier ist der eine Punkt, durch den JEDER Verbindungsweg laeuft.
    ermittlePfad();
    merkePhase("lesen");
    const tLesen = Date.now();
    let data = justCreated ? emptyData() : await readFileData();
    startMessung.lesen = Date.now() - tLesen;
    startMessung.groesse = dateiInfo && dateiInfo.groesse ? dateiInfo.groesse : null;
    merkePhase("abgleich");
    const tAbgleich = Date.now();

    if (accessMode === "readwrite") {
      // Lokalen Bestand in die Datei einpflegen (erste Übernahme bzw. Wiederverbinden).
      const localEntries = Array.isArray(readLocalJSON(ENTRIES_KEY)) ? readLocalJSON(ENTRIES_KEY) : [];
      let merged = mergeEntries(data.entries, localEntries, data.deleted);
      merged = merged.map((e) => (e.updatedAt ? e : { ...e, updatedAt: nowISO() }));
      // Alt-Format (config als Block) einmalig in Config-Einträge überführen; sonst lokalen Stand einpflegen.
      const vorhandeneConfigIds = new Set(extractConfigEntries(merged).map((e) => e.id));
      const quelle = data.config || readLocalJSON(CONFIG_KEY);
      if (quelle && typeof quelle === "object") {
        Object.keys(quelle).forEach((key) => {
          if (key === "updatedAt") return;
          const id = "config|" + key;
          if (vorhandeneConfigIds.has(id)) return; // Datei-Stand hat Vorrang
          merged.push({ id, date: "", value: quelle[key], updatedAt: nowISO() });
        });
      }
      const candidate = { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: neueSchreibMarke(), savedAt: nowISO(), entries: merged, deleted: data.deleted, config: configAusEintraegen(merged) || data.config, bauStand: bauStandFuer(data.bauStand) };
      /* Nur schreiben, wenn das Zusammenführen etwas geändert hat (Robertos
         Befund 28.09.: "Verbinden dauert auf einigen Rechnern lange, Bearbeiter
         sind dann im Lesemodus"). Bisher wurde die Datei bei JEDEM Start
         komplett neu geschrieben - bei einer großen Datei auf dem Netzlaufwerk
         Sekunden, und starteten zwei Rechner gleichzeitig, scheiterte einer
         zweimal am belegten Schloss und stufte sich DAUERHAFT auf "nur
         ansehen" zurück. Unverändert heißt: gleiche Einträge (Kennung +
         Zeitstempel), keine nachgetragenen Einstellungen, Kopf (Format,
         Standort, Bau-Stand) schon richtig. Der Bau-Stand sorgt dafür, dass
         eine neue Fassung genau einmal je Datei schreibt - der Veraltet-
         Wächter der Kollegen braucht ihn. */
      // Reihenfolge-unabhängig: Das Zusammenführen sortiert, die Datei nicht.
      const dateiStempel = new Map((Array.isArray(data.entries) ? data.entries : []).map((e) => [e.id, e.updatedAt]));
      const unveraendert = !justCreated
        && data.format === FORMAT && data.standort === STANDORT_DATEI
        && (data.bauStand || null) === candidate.bauStand
        && merged.length === dateiStempel.size
        && merged.every((e) => dateiStempel.has(e.id) && dateiStempel.get(e.id) === e.updatedAt);
      let geschrieben = false;
      let letzterFehler = null;
      if (unveraendert) {
        /* Kleine Schreibprobe statt der ganzen Datei (28.09.): Ob das Laufwerk
           das Schreiben erlaubt, entscheidet nach wie vor ein echter Versuch -
           aber nicht mehr mit 5 MB, sondern mit einer winzigen Datei bzw.
           einem Schreibhandgriff ohne Inhalt. Verweigert das Laufwerk, steht
           die App wie bisher auf Schreibschutz (harte-41 misst das). */
        startMessung.geschrieben = false;
        merkePhase("probe");
        for (let versuch = 0; versuch < 2 && !geschrieben; versuch++) {
          if (versuch > 0) await new Promise((r) => setTimeout(r, ZWEITER_VERSUCH_MS));
          try { await schreibProbe(); geschrieben = true; } catch (e) { letzterFehler = e; }
        }
      } else { startMessung.geschrieben = true; merkePhase("schreiben"); }
      // Zwei Anläufe: Der erste kann an einer belegten Datei scheitern (zweites
      // Fenster, Kopiervorgang, Virenscanner). Erst wenn auch der zweite
      // scheitert, fehlt das Recht wirklich.
      for (let versuch = 0; versuch < 2 && !geschrieben; versuch++) {
        if (versuch > 0) await new Promise((r) => setTimeout(r, ZWEITER_VERSUCH_MS));
        try {
          await writeFileData(candidate);
          geschrieben = true;
        } catch (e) {
          letzterFehler = e;
          if (justCreated) throw e; // neue Datei ließ sich gar nicht anlegen -> echter Fehler
        }
      }
      if (geschrieben && unveraendert) {
        // Nichts geschrieben: Der gelesene Stand bleibt der maßgebliche
        // (savedAt der Datei), sonst hielte der nächste Abgleich die eigene,
        // nie geschriebene Marke für den Stand der Datei.
        lastWriteError = null;
      } else if (geschrieben) {
        data = candidate;
        lastWriteError = null;
      } else {
        const e = letzterFehler;
        lastWriteError = `${e && e.name ? e.name : "Fehler"}: ${e && e.message ? e.message : e}`;
        accessMode = "read"; // auch der zweite Versuch scheiterte -> nur ansehen
        // WICHTIG: Zurückstufung auch merken. Sonst stünde nach dem nächsten
        // Browser-Neustart fälschlich "readwrite" in der Merkliste und ein reiner
        // Leser würde bis zum Klick auf "Jetzt verbinden" als Bearbeiter gelten.
        try { await idbSet("mode", "read"); } catch (e2) { /* egal */ }
      }
    }

    lastSavedAt = data.savedAt; lastMarke = standKennung(data);
    syncLocal(data);
    dispatchUpdate(data);
    startMessung.abgleich = Date.now() - tAbgleich;
    // Die örtliche Sicherung (IndexedDB) gehört zum Verbinden dazu - je
    // Kalendertag ein Stand (harte-9); sie wartet nur auf die Merkliste
    // dieses Rechners, nicht auf das Laufwerk.
    await recordBackup(data.entries, data.config);
    return data;
  }

  /* ---------- Verbinden / Trennen ---------- */
  async function pickShared({ create = false } = {}) {
    const types = [{ description: "Werkstatt-Cockpit Daten", accept: { "application/json": [".json"] } }];
    let handle;
    const bruecke = desktopBruecke();
    if (bruecke) {
      // Programm: echter Dateidialog des Betriebssystems, Ergebnis ist ein Pfad.
      const pfad = create
        ? await bruecke.waehleDateiNeu(SUGGESTED_NAME)
        : await bruecke.waehleDatei();
      if (!pfad) { const e = new Error("Abgebrochen"); e.name = "AbortError"; throw e; }
      handle = desktopDateiHandle(pfad);
    } else if (create) {
      handle = await window.showSaveFilePicker({ suggestedName: SUGGESTED_NAME, types });
    } else {
      [handle] = await window.showOpenFilePicker({ types });
    }
    // Der Dateidialog gibt nur LESE-Zugriff. Schreiben muss ausdruecklich
    // erlaubt werden - und diese Frage muss als ALLERERSTES kommen, ohne ein
    // einziges await davor. Die Nutzeraktivierung gilt nur rund fuenf
    // Sekunden, und der Dateidialog hat davon schon einen Teil verbraucht.
    // (Ein queryPermission vorweg waere genau so ein await zu viel.)
    schreibfrageOffen = false;
    if (handle.requestPermission) {
      try {
        const p = await mitFrist(() => handle.requestPermission({ mode: "readwrite" }),
                                 FRIST_NACHFRAGE, "Die Frage nach dem Schreibzugriff");
        if (p === "denied") throw new Error("Der Zugriff auf die Datei wurde nicht erlaubt.");
      } catch (e) {
        if (keineAntwort(e) || /Not allowed to request permissions/.test(String(e && e.message || ""))) {
          // Die Frage kam nicht mehr durch, weil der Dialog zu lange offen
          // stand. Das ist KEINE Ablehnung - deshalb hier nicht abbrechen,
          // sondern merken. Die Oberflaeche bietet dann einen Knopf an, die
          // Frage aus einem frischen Klick heraus nachzuholen.
          schreibfrageOffen = true;
        } else { throw e; }
      }
    }
    fileHandle = handle;
    accessMode = "readwrite"; // adoptCurrentFile stuft bei fehlenden Laufwerks-Rechten auf "read" zurück
    try {
      await merkeVerweis("handle", handle);
      await idbSet("mode", "readwrite");
    } catch (e) {
      // Verweis lässt sich nicht merken (z. B. IndexedDB blockiert) – Verbindung gilt
      // trotzdem für diese Sitzung, nach dem Neustart muss die Datei neu gewählt werden.
    }
    // Auch das Verbinden über den Dialog wird gemessen (dieselbe Anzeige im ⚙).
    const t0 = Date.now();
    letztenStartLesen();
    startMessung.begonnen = nowISO(); startMessung.verweis = 0; startMessung.rechte = 0;
    merkePhase("verbinden");
    const data = await adoptCurrentFile(create);
    startMessung.gesamt = Date.now() - t0; startMessung.status = "connected";
    merkePhase("fertig");
    startPolling();
    raeumeZwischendateien().catch(() => {});
    return data;
  }

  async function tryRestore() {
    const t0 = Date.now();
    letztenStartLesen();
    startMessung.begonnen = nowISO();
    const fertig = (st) => { startMessung.gesamt = Date.now() - t0; startMessung.status = st.status; merkePhase("fertig"); return st; };
    if (!isSupported()) return fertig({ status: "unsupported" });
    let handle = null;
    let mode = "readwrite";
    let merklisteFehler = null;
    merkePhase("verweis");
    try {
      // Mit Frist: Die Merkliste darf den Start nie anhalten (siehe idbOpen).
      handle = await mitFrist(() => holeVerweis("handle"), FRIST_MERKLISTE, "Die Merkliste des Browsers");
      mode = (await mitFrist(() => idbGet("mode"), FRIST_MERKLISTE, "Die Merkliste des Browsers")) || "readwrite";
    } catch (e) { merklisteFehler = e; /* IndexedDB nicht verfügbar oder blockiert */ }
    startMessung.verweis = Date.now() - t0;
    if (!handle) return fertig(merklisteFehler ? { status: "none", fehler: (merklisteFehler.message || String(merklisteFehler)) + " Läuft die App in einem zweiten Fenster? Dieses schließen und neu laden, sonst über das Ordner-Symbol verbinden." } : { status: "none" });
    gemerkterHandle = handle;   // fuer den spaeteren Klick auf "Jetzt verbinden"
    gemerkterModus = mode;
    // Konflikt-Wächter: gemerkten Ordner mit wiederherstellen (falls eingerichtet)
    try {
      const fh = await holeVerweis("folder", true);
      if (fh) {
        folderHandle = fh;
        ermittlePfad();          // Weg innerhalb des Ordners nachtragen
        const fp = await rechteFragen(fh, "readwrite");
        folderPerm = fp === "granted" ? "ok" : "needs-permission";
      }
    } catch (e) { /* IndexedDB nicht verfügbar */ }
    // Quellordner (OEE-Tabelle auf dem Firmenlaufwerk) mit wiederherstellen
    try {
      const qh = await holeVerweis("quellordner", true, { nurLesen: true });
      if (qh) {
        quellHandle = qh;
        const qp = await rechteFragen(qh, "read");
        quellPerm = qp === "granted" ? "ok" : "needs-permission";
        // Der OEE-Leser soll nicht bis zum nächsten Minutentakt warten (Roberto
        // 06.10.: Kachel nach dem Start rot) - Bescheid geben, der Ordner ist da.
        try { window.dispatchEvent(new CustomEvent(EV + "-quellordner")); } catch (x) { /* egal */ }
      }
    } catch (e) { /* IndexedDB nicht verfügbar */ }

    // Solange der Browser eine Auskunft GIBT, gilt sie - auch ein "prompt".
    // Das ist keine Formsache: "prompt" heisst, der Zugriff ist noch nicht
    // erteilt. Wer sich darueber mit einem Leseversuch hinwegsetzt, landet
    // schweigend im Schreibschutz, sobald nur das Lesen erlaubt ist. Der
    // Nutzer soll stattdessen einmal auf "Jetzt verbinden" klicken.
    //
    // Der Probelauf greift ausschliesslich dann, wenn GAR KEINE Antwort kommt -
    // der am Arbeitsplatz gemessene Fall. Vorher war er auch bei "prompt" aktiv
    // und hat damit das Wiederverbinden nach dem Browser-Neustart uebergangen.
    merkePhase("rechte");
    const perm = await rechteFragen(handle, mode);
    startMessung.rechte = Date.now() - t0;
    if (perm !== "granted" && perm !== "unbekannt") {
      return fertig({ status: "needs-permission", name: handle.name, mode });
    }

    if (perm === "unbekannt") {
      merkePhase("probe");
      try {
        // Kuerzere Frist als beim normalen Lesen: Hier geht es nur um die Frage,
        // ob der Verweis ueberhaupt noch lebt. Der Nutzer soll beim Start nicht
        // eine Viertelminute vor einem grauen Symbol sitzen.
        await mitFrist(() => handle.getFile(), FRIST_PROBE, "Das Öffnen der gemerkten Datei");
      } catch (e) {
        if (keineAntwort(e)) {
          // Der Verweis ist tot: Der Browser gibt ihn weder frei noch lehnt er
          // ihn ab. Kein Klick der Welt loest das - die Datei muss neu gewaehlt
          // werden. Frueher blieb die App genau hier haengen.
          return fertig({ status: "verweis-tot", name: handle.name, mode });
        }
        // Echte Ablehnung (NotAllowedError) oder Laufwerk weg -> ein Klick hilft.
        return fertig({ status: "needs-permission", name: handle.name, mode });
      }
    }

    fileHandle = handle;
    accessMode = mode;
    let leseFehlerBeimStart = null;
    try {
      await adoptCurrentFile(false);
    } catch (e) {
      if (keineAntwort(e)) {
        fileHandle = null;
        return fertig({ status: "verweis-tot", name: handle.name, mode });
      }
      leseFehlerBeimStart = e;
    }
    startPolling();
    raeumeZwischendateien().catch(() => {});
    if (leseFehlerBeimStart) {
      // Robertos Fund vom 17.08.: Ohne dieses Flag gab der spätere
      // erfolgreiche Abgleich KEINE Entwarnung - die Meldung klebte, obwohl
      // das Laufwerk längst wieder las (harte-43 stellt das nach). Das Flag
      // muss NACH startPolling gesetzt werden, denn startPolling beginnt
      // bewusst mit sauberem Warnzustand - hier ist der Start aber nicht
      // sauber, und der nächste gelungene Abgleich soll aufräumen.
      pollWarnungAktiv = true;
      // Bei einer KAPUTTEN Datei die verständliche Detailmeldung zeigen
      // (nennt die Datei und die automatische Reparatur) - "Laufwerk
      // erreichbar?" wäre hier die falsche Fährte (Robertos 17.08.).
      dispatchError(leseFehlerBeimStart.dateiKaputt
        ? leseFehlerBeimStart.message
        : "Gemeinsame Datei konnte nicht gelesen werden (Laufwerk erreichbar?).");
    }
    return fertig({ status: "connected", name: handle.name, mode: accessMode });
  }

  // Zugriff nach Browser-Neustart wieder freigeben (braucht einen Klick des Nutzers).
  //
  // ACHTUNG - die Reihenfolge ist hier keine Geschmacksfrage:
  // requestPermission MUSS als Erstes kommen, ohne ein einziges await davor.
  // Der Browser beantwortet die Frage nur, solange die Nutzeraktivierung des
  // Klicks gilt. Frueher stand hier zweimal ein Lesen aus der IndexedDB - auf
  // einem gerade hochgefahrenen Rechner dauerte das laenger als die
  // Aktivierung haelt, und das Verbinden schlug mit
  // "Not allowed to request permissions in this context" fehl.
  async function reconnect() {
    const handle = gemerkterHandle || (await holeVerweis("handle"));
    const mode = gemerkterHandle ? gemerkterModus : ((await idbGet("mode")) || "readwrite");
    if (!handle) throw new Error("Keine gemerkte Datei gefunden.");
    const p = await mitFrist(() => handle.requestPermission({ mode }),
                             FRIST_NACHFRAGE, "Die Frage nach dem Zugriff");
    if (p !== "granted") throw new Error("Zugriff wurde nicht erlaubt.");
    fileHandle = handle;
    accessMode = mode;
    await adoptCurrentFile(false);
    startPolling();
    return { status: "connected", name: handle.name, mode: accessMode };
  }

  // Schreibzugriff erneut versuchen (z. B. wenn die Datei beim ersten Verbinden
  // gesperrt/schreibgeschützt war und man eigentlich Bearbeiter ist).
  async function retryWrite() {
    if (!fileHandle) throw new Error("Keine Datei verbunden.");
    if (fileHandle.requestPermission) {
      const p = await mitFrist(() => fileHandle.requestPermission({ mode: "readwrite" }),
                               FRIST_NACHFRAGE, "Die Frage nach dem Schreibzugriff");
      if (p !== "granted") throw new Error("Der Browser hat den Schreibzugriff nicht erlaubt.");
    }
    accessMode = "readwrite";
    schreibfrageOffen = false; // die Frage ist gestellt und beantwortet
    try { await idbSet("mode", "readwrite"); } catch (e) { /* egal */ }
    await adoptCurrentFile(false); // testet das Schreiben - fällt bei Verbot automatisch auf "read" zurück
    startPolling();
    return { status: "connected", name: fileHandle.name, mode: accessMode };
  }

  // Ausweg, wenn der Browser das Nachfragen nach Schreibrecht ueberhaupt
  // verweigert ("Not allowed to request permissions in this context").
  //
  // Der Speichern-Dialog vergibt Schreibrecht unmittelbar - ohne
  // requestPermission. Die Datei wird dabei NICHT geleert: geleert wird erst
  // beim Schreiben, und vorher liest adoptCurrentFile(false) den vorhandenen
  // Inhalt und fuehrt ihn wie bei jedem normalen Verbinden zusammen.
  async function pickWritable() {
    const types = [{ description: "Werkstatt-Cockpit Daten", accept: { "application/json": [".json"] } }];
    const vorschlag = fileHandle ? fileHandle.name : SUGGESTED_NAME;
    let handle;
    const bruecke = desktopBruecke();
    if (bruecke) {
      const pfad = await bruecke.waehleDateiNeu(vorschlag);
      if (!pfad) { const e = new Error("Abgebrochen"); e.name = "AbortError"; throw e; }
      handle = desktopDateiHandle(pfad);
    } else {
      handle = await window.showSaveFilePicker({ suggestedName: vorschlag, types });
    }
    fileHandle = handle;
    accessMode = "readwrite";
    schreibfrageOffen = false;
    gemerkterHandle = handle;
    gemerkterModus = "readwrite";
    try {
      await merkeVerweis("handle", handle);
      await idbSet("mode", "readwrite");
    } catch (e) { /* gilt dann nur fuer diese Sitzung */ }
    const data = await adoptCurrentFile(false); // vorhandenen Inhalt uebernehmen, NICHT neu anlegen
    startPolling();
    return data;
  }

  // Warum das Nachfragen scheitern kann - fuer eine ehrliche Fehlermeldung.
  function umgebung() {
    if (typeof window === "undefined") return {};
    return {
      protokoll: window.location ? window.location.protocol : "?",
      sichererKontext: !!window.isSecureContext,
      herkunft: window.location ? String(window.location.origin) : "?",
      programm: istDesktop(), // laeuft als installierbares Programm (Electron)
    };
  }

  async function disconnect() {
    stopPolling();
    fileHandle = null;
    accessMode = null;
    lastSavedAt = null; lastMarke = null;
    dateiInfo = null;       // sonst hielte der Kurzblick eine andere Datei für "unverändert"
    zuletztGelesen = null;
    folderHandle = null;
    folderPerm = "none";
    try {
      await vergissVerweis("handle");
      await idbDel("mode");
      await vergissVerweis("folder");
    } catch (e) { /* egal */ }
  }

  /* Von Hand angelegte Sicherungen erkennt man an diesen Wörtern im Anhang.
     Sie werden nie eingesammelt - siehe istKonfliktkopie(). */
  const SICHERUNGS_WOERTER = [
    "sicherung", "kopie", "backup", "archiv", "alt", "old", "copy", "test",
    // Seit Robertos 17.08.: Eine von Hand als kaputt markierte Datei
    // ("…-Kaputt-17-08.json") ist ein aufgehobenes Beweisstück, keine
    // Konfliktkopie - ohne diese Wörter würde der Wächter sie einsammeln
    // und löschen, sobald sie (teilweise) lesbar ist.
    "kaputt", "defekt",
  ];

  /* Ist das wirklich eine Konfliktkopie eines Sync-Programms?
     Solche Programme hängen den GERÄTENAMEN an: "werkstatt-kalender-daten-L-RCIRACI".
     Von Hand angelegte Sicherungen tragen dagegen ein Datum oder ein Wort wie
     "Sicherung": "werkstatt-kalender-daten-2026-08-05.json".
     Die Unterscheidung ist wichtig, weil eine erkannte Kopie nach dem
     Einsammeln GELÖSCHT wird - eine zu weite Regel räumt also fremde
     Sicherungen weg. Im Zweifel gilt deshalb: lieber nicht erkennen. Eine
     nicht erkannte Kopie bleibt liegen und wird vom Selbsttest gemeldet, das
     kostet einen Handgriff. Eine falsch erkannte Sicherung ist dagegen weg. */
  function istKonfliktkopie(basis, name) {
    if (!name.startsWith(basis + "-")) return false;
    const anhang = name.slice(basis.length + 1).replace(/\.json$/i, "");
    if (!anhang) return false;
    if (/^\d/.test(anhang)) return false;             // beginnt mit Ziffer -> Datum
    if (/\d{4}/.test(anhang)) return false;           // Jahreszahl -> Datum
    if (/\d+[-_.]\d+[-_.]\d+/.test(anhang)) return false; // 05.08.26 -> Datum
    const klein = anhang.toLowerCase();
    if (SICHERUNGS_WOERTER.some((w) => klein.split(/[-_.]/).includes(w))) return false;
    return /^[A-Za-z][A-Za-z0-9_.-]*$/.test(anhang);
  }

  /* ---------- Konflikt-Wächter ---------- */
  // Sync-Programme können Konflikte bei JSON-Dateien nicht selbst zusammenführen - sie
  // legen Kopien wie "werkstatt-kalender-daten-GERAET.json" an. Mit einmaliger
  // Ordner-Freigabe sammelt die App solche Kopien automatisch ein: Inhalt wird
  // Eintrag für Eintrag in die Hauptdatei gemerged (dieselbe Logik wie beim
  // gleichzeitigen Bearbeiten), danach wird die Kopie gelöscht.
  function folderStatus() {
    return folderHandle ? folderPerm : "none";
  }
  function folderName() {
    return folderHandle ? folderHandle.name : "";
  }
  async function pickFolder() {
    const bruecke = desktopBruecke();
    if (bruecke) {
      const pfad = await bruecke.waehleOrdner();
      if (!pfad) { const e = new Error("Abgebrochen"); e.name = "AbortError"; throw e; }
      folderHandle = desktopOrdnerHandle(pfad);
      folderPerm = "ok";
      ermittlePfad();
      try { await merkeVerweis("folder", folderHandle); } catch (e) { /* nur diese Sitzung */ }
      await sammleKonfliktkopien();
      return { name: folderHandle.name };
    }
    const handle = await window.showDirectoryPicker({ mode: "readwrite" });
    // Gleiche Regel wie bei der Datei: zuerst fragen, ohne await davor.
    if (handle.requestPermission) {
      try {
        const p = await mitFrist(() => handle.requestPermission({ mode: "readwrite" }),
                                 FRIST_NACHFRAGE, "Die Frage nach dem Ordnerzugriff");
        if (p === "denied") throw new Error("Der Zugriff auf den Ordner wurde nicht erlaubt.");
      } catch (e) {
        if (!keineAntwort(e) && !/Not allowed to request permissions/.test(String(e && e.message || ""))) throw e;
      }
    }
    folderHandle = handle;
    folderPerm = "ok";
    ermittlePfad();
    try { await merkeVerweis("folder", handle); } catch (e) { /* gilt dann nur für diese Sitzung */ }
    await sammleKonfliktkopien();
    return { name: handle.name };
  }
  async function reconnectFolder() {
    // Auch hier gilt: kein await vor requestPermission, solange der Verweis
    // schon im Speicher liegt (tryRestore hat ihn beim Start geholt).
    const h = folderHandle || (await holeVerweis("folder", true));
    if (!h) throw new Error("Kein gemerkter Ordner gefunden.");
    const p = await mitFrist(() => h.requestPermission({ mode: "readwrite" }),
                             FRIST_NACHFRAGE, "Die Frage nach dem Ordnerzugriff");
    if (p !== "granted") throw new Error("Der Zugriff wurde nicht erlaubt.");
    folderHandle = h;
    folderPerm = "ok";
    await sammleKonfliktkopien();
    return { name: h.name };
  }
  async function forgetFolder() {
    folderHandle = null;
    folderPerm = "none";
    try { await vergissVerweis("folder"); } catch (e) { /* egal */ }
  }

  /* ---------- Quellordner: fremde Dateien NUR LESEN ----------------------
     Gedacht für die OEE-Tabelle. Die liegt auf dem Firmenlaufwerk, also NICHT
     im Datenordner - deshalb ein zweiter, eigener Ordnerzugriff.
     Zwei Dinge sind hier anders als beim Datenordner:
     - Er wird ausdrücklich nur LESEND angefragt (mode: "read"). Damit kann die
       App auf diesem Laufwerk gar nichts anrichten, auch nicht durch einen
       Fehler. Die Tabelle gehört jemand anderem.
     - Er gilt pro Gerät. Ein Ordnerzugriff lässt sich nicht weitergeben, er
       gilt nur in dem Browser, der ihn erteilt bekommen hat. In der
       gemeinsamen Datei steht deshalb nur der DATEINAME; den Ordner wählt
       jeder Arbeitsplatz einmal selbst an.
     Ist kein Quellordner eingerichtet, wird ersatzweise im Datenordner
     nachgesehen - liegt die Tabelle dort, spart das den zweiten Handgriff. */
  async function pickQuellOrdner() {
    const bruecke = desktopBruecke();
    if (bruecke) {
      const pfad = await bruecke.waehleOrdner();
      if (!pfad) { const e = new Error("Abgebrochen"); e.name = "AbortError"; throw e; }
      // nurLesen setzt die App selbst durch - loeschen ist auf diesem
      // Ordner ausgeschlossen, egal was das Laufwerk erlauben wuerde.
      quellHandle = desktopOrdnerHandle(pfad, { nurLesen: true });
      quellPerm = "ok";
      try { await merkeVerweis("quellordner", quellHandle); } catch (e) { /* nur diese Sitzung */ }
      return { name: quellHandle.name };
    }
    const handle = await window.showDirectoryPicker({ mode: "read" });
    if (handle.requestPermission) {
      try {
        const p = await mitFrist(() => handle.requestPermission({ mode: "read" }),
                                 FRIST_NACHFRAGE, "Die Frage nach dem Ordnerzugriff");
        if (p === "denied") throw new Error("Der Zugriff auf den Ordner wurde nicht erlaubt.");
      } catch (e) {
        if (!keineAntwort(e) && !/Not allowed to request permissions/.test(String(e && e.message || ""))) throw e;
      }
    }
    quellHandle = handle;
    quellPerm = "ok";
    try { await merkeVerweis("quellordner", handle); } catch (e) { /* gilt dann nur für diese Sitzung */ }
    return { name: handle.name };
  }
  async function reconnectQuellOrdner() {
    const h = quellHandle || (await holeVerweis("quellordner", true, { nurLesen: true }));
    if (!h) throw new Error("Kein gemerkter Quellordner gefunden.");
    const p = await mitFrist(() => h.requestPermission({ mode: "read" }),
                             FRIST_NACHFRAGE, "Die Frage nach dem Ordnerzugriff");
    if (p !== "granted") throw new Error("Der Zugriff wurde nicht erlaubt.");
    quellHandle = h;
    quellPerm = "ok";
    return { name: h.name };
  }
  /* Quellordner direkt ueber einen eingefuegten Pfad setzen - nur im
     Programm moeglich (der Browser kann aus einem Pfad-Text keinen Zugriff
     machen, das erlaubt seine Sandbox nicht). Zeigt der Pfad auf eine
     .xlsx-DATEI, wird ihr Ordner genommen und der Dateiname mit
     zurueckgegeben - so genuegt ein einziger kopierter Pfad fuer alles. */
  async function setzeQuellOrdnerPfad(pfad) {
    const d = desktopBruecke();
    if (!d) throw new Error("Pfad einfügen geht nur in der Programm-Fassung.");
    const sauber = String(pfad || "").trim().replace(/^"|"$/g, ""); // Windows kopiert gern mit Anfuehrungszeichen
    if (!sauber) throw new Error("Kein Pfad angegeben.");
    const art = await d.pfadInfo(sauber);
    if (!art) throw new Error(`Unter „${sauber}" wurde nichts gefunden - Pfad und Laufwerk prüfen.`);
    let ordnerPfad = sauber;
    let dateiName = "";
    if (art === "datei") {
      // Trenner beibehalten, wie er im eingefuegten Pfad steht
      const trenner = sauber.includes("\\") ? "\\" : "/";
      const teile = sauber.split(/[\\/]/);
      dateiName = teile.pop();
      ordnerPfad = teile.join(trenner);
    }
    quellHandle = desktopOrdnerHandle(ordnerPfad, { nurLesen: true });
    quellPerm = "ok";
    try { await merkeVerweis("quellordner", quellHandle); } catch (e) { /* nur diese Sitzung */ }
    return { name: quellHandle.name, dateiName };
  }

  async function vergissQuellOrdner() {
    quellHandle = null;
    quellPerm = "none";
    try { await vergissVerweis("quellordner"); } catch (e) { /* egal */ }
  }
  function quellOrdnerStatus() {
    // "none" = keiner eingerichtet, "needs-permission" = nach Neustart einmal
    // bestätigen, "ok" = lesebereit
    if (quellHandle) return quellPerm;
    return folderHandle && folderPerm === "ok" ? "ersatz" : "none";
  }
  function quellOrdnerName() {
    if (quellHandle) return quellHandle.name;
    return folderHandle && folderPerm === "ok" ? folderHandle.name : "";
  }
  // Welcher Ordner gilt gerade? Erst der eigene Quellordner, sonst der Datenordner.
  function leseOrdner() {
    if (quellHandle && quellPerm === "ok") return quellHandle;
    if (folderHandle && folderPerm === "ok") return folderHandle;
    return null;
  }
  async function leseAusOrdner(name) {
    const ordner = leseOrdner();
    if (!ordner || !name) return null;
    const handle = await ordner.getFileHandle(name); // NotFoundError, wenn sie fehlt
    return await handle.getFile();
  }
  async function listeOrdnerDateien(endung) {
    const ordner = leseOrdner();
    if (!ordner) return [];
    const raus = [];
    for await (const [name, handle] of ordner.entries()) {
      if (!handle || handle.kind !== "file") continue;
      if (endung && !name.toLowerCase().endsWith(String(endung).toLowerCase())) continue;
      if (name.startsWith("~$")) continue; // Excel-Sperrdatei einer offenen Mappe
      raus.push(name);
    }
    return raus.sort((a, b) => a.localeCompare(b, "de"));
  }

  // Inhalt einer Konfliktkopie in die Hauptdatei einpflegen (mit Kontroll-Lesung
  // und optimistischer Sperre wie beim normalen Speichern). Gibt zurück, wie
  // viele Einträge aus der Kopie tatsächlich neu übernommen wurden.
  async function mergeKopieInDatei(kopie) {
    let letzterFehler = null;
    for (let versuch = 0; versuch < 8; versuch++) {
      try {
        const fileData = await readFileData();
        const deleted = { ...fileData.deleted };
        Object.entries(kopie.deleted || {}).forEach(([id, at]) => {
          if (!deleted[id] || String(deleted[id]) < String(at)) deleted[id] = at;
        });
        pruneTombstones(deleted);
        const merged = mergeEntries(fileData.entries, kopie.entries, deleted);
        const vorher = new Map(fileData.entries.map((e) => [e.id, String(e.updatedAt || "")]));
        let uebernommen = 0;
        kopie.entries.forEach((e) => {
          const delAt = deleted[e.id];
          if (delAt && String(delAt) >= String(e.updatedAt || "")) return;
          const alt = vorher.get(e.id);
          if (alt === undefined || String(e.updatedAt || "") > alt) uebernommen++;
        });
        let config = fileData.config;
        if (kopie.config && (!config || String(kopie.config.updatedAt || "") > String(config.updatedAt || ""))) {
          config = kopie.config;
        }
        const out = { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: neueSchreibMarke(), savedAt: nowISO(), entries: merged, deleted, config, bauStand: bauStandFuer(fileData.bauStand) };
        const nochAktuell = await readFileData();
        if (String(nochAktuell.savedAt || "") !== String(fileData.savedAt || "")) {
          throw new Error("Kollision: Datei wurde zwischenzeitlich geändert");
        }
        await writeFileData(out);
        lastSavedAt = out.savedAt; lastMarke = standKennung(out);
        const kontrolle = await readFileData();
        if (String(kontrolle.savedAt || "") !== String(out.savedAt || "")) {
          throw new Error("Kontroll-Lesung stimmt nicht überein");
        }
        syncLocal(out);
        dispatchUpdate(out);
        await recordBackup(merged, config);
        return uebernommen;
      } catch (e) {
        letzterFehler = e;
      }
      await new Promise((r) => setTimeout(r, 150 + versuch * 150));
    }
    throw letzterFehler || new Error("Zusammenführen nicht bestätigt");
  }

  let konfliktScanLaeuft = false;
  let konfliktScanStart = 0;
  // Falls der Durchlauf selbst haengenbleibt (das Auflisten eines Ordners hat
  // keine Frist, die man ihm umhaengen koennte), darf die Sperre nicht ewig
  // stehen bleiben - sonst laeuft der Waechter nie wieder an.
  const KONFLIKT_SPERRE_MAX_MS = 5 * 60 * 1000;
  async function sammleKonfliktkopien() {
    if (!fileHandle || accessMode !== "readwrite" || !folderHandle || folderPerm !== "ok") return;
    if (konfliktScanLaeuft && Date.now() - konfliktScanStart < KONFLIKT_SPERRE_MAX_MS) return;
    konfliktScanLaeuft = true;
    konfliktScanStart = Date.now();
    try {
      const basis = fileHandle.name.replace(/\.json$/i, "");
      const kandidaten = [];
      for await (const [name, handle] of folderHandle.entries()) {
        if (!handle || handle.kind !== "file") continue;
        if (!/\.json$/i.test(name)) continue;
        if (name === fileHandle.name) continue;
        if (!istKonfliktkopie(basis, name)) continue;
        kandidaten.push([name, handle]);
      }
      for (const [name, handle] of kandidaten) {
        try {
          const file = await mitFrist(() => handle.getFile(), FRIST_LESEN, "Das Öffnen der Konfliktkopie");
          const text = await mitFrist(() => file.text(), FRIST_LESEN, "Das Lesen der Konfliktkopie");
          if (!text.trim()) {
            await folderHandle.removeEntry(name);
            continue;
          }
          const kopie = normalizeData(JSON.parse(text));
          // Inhalt der Kopie sicherheitshalber lokal aufheben, BEVOR sie gelöscht wird
          await recordBackup(kopie.entries, kopie.config);
          const uebernommen = await mergeKopieInDatei(kopie);
          await folderHandle.removeEntry(name);
          dispatchInfo(`Sync-Konfliktkopie „${name}" automatisch eingesammelt${uebernommen > 0 ? ` – ${uebernommen} Änderung(en) übernommen` : " – sie enthielt nichts Neues"}. Die Kopie wurde gelöscht, eine lokale Sicherung liegt unter ⚙ → Sicherungen.`);
        } catch (e) {
          // Merge nicht bestätigt -> Kopie NICHT löschen; der nächste Abgleich versucht es erneut.
        }
      }
    } catch (e) {
      // Ordner gerade nicht erreichbar - nächster Abgleich versucht es wieder.
    } finally {
      konfliktScanLaeuft = false;
    }
  }

  // Vergleicht vorher/nachher und macht daraus lesbare Verlaufszeilen.
  // Bewusst grob: eine Zeile je Vorgang, nicht je Feld - der Verlauf soll die
  // Frage "wer hat das geändert" beantworten, nicht die Daten verdoppeln.
  // Verträglichkeit mit noch laufenden älteren Fassungen: Die Einstellungen
// liegen zwar als eigene Einträge vor, werden aber ZUSÄTZLICH weiterhin als
// Block mitgeschrieben. Ältere Fassungen lesen nur diesen Block - ohne ihn
// stünden sie ohne Anlagen, R+I-Punkte und Team da. Neuere Fassungen bevorzugen
// die Einträge, der Block ist für sie nur Beiwerk.
  /* ---------- Speichern (wird von storage.js aufgerufen) ---------- */
  // Mit Kontroll-Lesung: Schreiben zwei Bearbeiter im exakt selben Moment,
  // würde sonst stumm der Letzte gewinnen. Deshalb wird nach dem Schreiben
  // kurz zurückgelesen und geprüft, ob die eigenen Änderungen wirklich in der
  // Datei stehen - falls nicht, wird neu zusammengeführt und nachgespeichert.
  async function saveEntries(nextEntries, prevEntries) {
    if (!fileHandle || accessMode !== "readwrite") return null;
    let { stamped, removed } = stampEntries(nextEntries, prevEntries, cfg.istFremd || null);
    merkeMeineAenderungen(stamped, prevEntries);
    // NOTBREMSE MASSENLÖSCHUNG (gefunden bei der 70.000er-Messfahrt, 11.09.):
    // Oberhalb der Browser-Speichergrenze bleibt der örtliche Spiegel leer,
    // der Vergleichsstand dieses Fensters kennt aber den vollen Bestand.
    // Speichert dann etwas auf Basis des leeren Spiegels, sähe das hier wie
    // "alle Einträge absichtlich gelöscht" aus - gemessen: 68.380 Einträge
    // weg, 68.380 Verlaufszeilen "gelöscht". Kein Mensch löscht zehntausende
    // Einträge in einem Zug UND behält dabei fast nichts: Die Jahres-
    // Archiv-Räumung behält immer die aktuellen Jahrgänge (nextEntries
    // bleibt groß), Einzellöschungen sind winzig. Deshalb: riesige Löschmenge
    // bei fast leerem Speicherstand = kaputter Vergleichsstand, NICHT Wille.
    let bremseMeldung = null;
    if (removed.length > 1000 && nextEntries.length < 100) {
      bremseMeldung =
        `Sicherheits-Stopp: Dieser Speichervorgang hätte ${removed.length} Einträge auf einen Schlag ` +
        `als gelöscht markiert, obwohl er selbst fast leer ist. Das deutet auf einen vollen ` +
        `Browser-Zwischenspeicher hin, nicht auf gewolltes Löschen - der Bestand in der Datei ` +
        `bleibt vollständig erhalten, nur die neuen Änderungen wurden übernommen.`;
      removed = [];
    }
    const delStamp = nowISO();
    let merged = null;
    let letzterFehler = null;
    // Verlaufszeilen NUR EINMAL vorab bilden - bei einem Wiederholversuch
    // dürfen nicht dieselben Änderungen ein zweites Mal protokolliert werden.
    const logZeilen = baueVerlauf(nextEntries, prevEntries, removed, delStamp);

    for (let versuch = 0; versuch < 8; versuch++) {
      try {
        // WICHTIG: Ein Lesefehler hier darf NIE stillschweigend als "Datei ist
        // leer" behandelt werden - das würde sonst beim Schreiben den ganzen
        // Bestand der anderen überschreiben. Schlägt das Lesen fehl, gilt das
        // wie eine Kollision: kurz warten, neuer Versuch.
        const fileData = await readFileData();
        const deleted = { ...fileData.deleted };
        removed.forEach((id) => {
          if (!deleted[id] || String(deleted[id]) < delStamp) deleted[id] = delStamp;
        });
        pruneTombstones(deleted);

        merged = pruneLogs(mergeEntries(fileData.entries, stamped.concat(logZeilen), deleted));
        const out = { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: neueSchreibMarke(), savedAt: nowISO(), entries: merged, deleted, config: configAusEintraegen(merged) || fileData.config, bauStand: bauStandFuer(fileData.bauStand) };

        // Optimistische Sperre: unmittelbar vor dem Schreiben nochmal ganz kurz
        // prüfen, ob die Datei seit unserem Lesen oben noch denselben Stand hat.
        // Hat inzwischen jemand anderes geschrieben (echte Gleichzeitigkeit),
        // würden wir sonst dessen bereits bestätigte Änderung unbemerkt
        // überschreiben - lieber jetzt abbrechen und mit dem NEUEN Stand neu
        // zusammenführen, statt das erst nach dem Schreiben zu bemerken.
        // Schlanke Fassung (11.09.): Für den Vergleich reicht der Dateikopf -
        // die 14 MB werden nicht ein zweites Mal zerlegt. Ohne auffindbares
        // savedAt gilt der alte, gründliche Weg.
        const kopf = await leseDateiKopf();
        // Vergleichen über die eindeutige Schreibmarke; Alt-Dateien ohne
        // Marke fallen auf savedAt zurück (dort bleibt das ms-Restrisiko,
        // es verschwindet mit dem ersten Speichern der neuen Fassung).
        const gleich = (fileData.schreibMarke || kopf.markeGefunden)
          ? String(kopf.marke || "") === String(fileData.schreibMarke || "")
          : (kopf.gefunden ? kopf.savedAt : String((await readFileData()).savedAt || "")) === String(fileData.savedAt || "");
        if (!gleich) {
          throw new Error("Kollision: Datei wurde zwischenzeitlich von anderer Stelle geändert");
        }

        const geschrieben = await writeFileData(out);
        lastSavedAt = out.savedAt; lastMarke = standKennung(out);

        // VERLORENES-UPDATE-SCHUTZ (Fund der Kollisions-Sonde, 11.09.):
        // Zwischen Sperren-Prüfung und Schreiben liegt ein unvermeidbares
        // Fenster - schreibt ein zweites Fenster GENAU darin, überschreibt
        // der Spätere den Früheren, und eine sofortige Nachkontrolle sieht
        // noch den eigenen Stand ("alles gut"). Gemessen: Bei fünf exakt
        // gleichzeitigen Doppel-Speicherungen ging VOR diesem Schutz in
        // praktisch jeder Runde eine Änderung verloren - in alter wie neuer
        // Fassung; die Trägheit des alten Voll-Parses hatte das nur zufällig
        // kaschiert. Deshalb wartet die Nachkontrolle eine kurze
        // Zufallsspanne: Der parallele Schreiber ist dann durch, der
        // Überschriebene ERKENNT den Verlust und wiederholt mit Merge.
        await new Promise((r) => setTimeout(r, 250 + Math.floor(Math.random() * 350)));

        // Nachkontrolle, schlanke Fassung (11.09.): Steht in der Datei Byte
        // für Byte genau das, was gerade geschrieben wurde, IST ihr Inhalt
        // `out` - der dritte Voll-Parse entfällt. Weicht der Text ab (jemand
        // hat in der Lücke geschrieben), gilt der gründliche Weg.
        let kontrolle;
        const nachher = await leseDateiKopf();
        if (nachher.text === geschrieben) {
          kontrolle = out;
          dateiInfo = { groesse: nachher.groesse, geaendert: nachher.geaendert, eintraege: ohneSystemEntries(out.entries).length };
        } else {
          kontrolle = await readFileData();
        }
        if (changesConfirmed(kontrolle, stamped, removed, delStamp) && keinVerlustGegenueber(fileData, kontrolle, removed)) {
          // Frischesten Stand zurückgeben (enthält ggf. auch gerade eingetroffene Änderungen der anderen)
          lastSavedAt = kontrolle.savedAt; lastMarke = standKennung(kontrolle);
          const bestaetigt = mergeEntries(kontrolle.entries, [], kontrolle.deleted);
          await recordBackup(bestaetigt, null);
          nachpruefenUndHeilen(stamped, removed, delStamp, kontrolle.schreibMarke || kontrolle.savedAt);
          // Wurde ich beim Schreiben von einer fremden neueren Fassung
          // überholt, soll der Hinweis sofort kommen - nicht erst beim
          // nächsten 30-s-Abgleich.
          pruefeKollisionen(bestaetigt);
          dispatchConfigUpdate(bestaetigt);
          if (bremseMeldung) {
            // Die Arbeit IST gesichert - aber die Warnung darf nicht von der
            // Entwarnung weggewischt werden: Der Bediener muss erfahren, dass
            // sein Fenster einen kaputten Vergleichsstand hatte.
            dispatchError(bremseMeldung);
          } else {
            dispatchOk(); // Entwarnung erst hier: Die Änderung steht nachweislich in der Datei.
          }
          return ohneSystemEntries(bestaetigt);
        }
      } catch (e) {
        letzterFehler = e;
      }
      // Kollision oder vorübergehender Fehler: kurz warten (steigend), dann neuer Versuch
      await new Promise((r) => setTimeout(r, 150 + versuch * 150 + Math.floor(Math.random() * 450)));
    }
    // Nach mehreren Versuchen weiterhin nicht bestätigt - nicht mehr still weitermachen,
    // sondern deutlich warnen. Lokal ist nichts verloren (localStorage + Sicherung).
    // Steht die Ursache schon als verstaendlicher Satz fest (unvollstaendige
    // Datei, ausbleibende Antwort), dann diesen Satz zeigen - und nicht in eine
    // zweite Meldung schachteln, an deren Ende der rohe Text des Browsers steht.
    if (letzterFehler && (letzterFehler.dateiKaputt || letzterFehler.keineAntwort)) {
      dispatchError(letzterFehler.message);
    } else {
      const grund = letzterFehler ? ` (${letzterFehler.name || "Fehler"}: ${letzterFehler.message || letzterFehler})` : "";
      dispatchError(`Deine letzte Änderung konnte nicht sicher in der gemeinsamen Datei bestätigt werden${grund}. Nichts ist verloren - bitte kurz warten, dann erscheint automatisch ein Hinweis zum erneuten Versuch.`);
    }
    if (merged) await recordBackup(merged, null);
    return merged ? ohneSystemEntries(merged) : merged; // Restfall: lokale Sicht - die Selbstheilung gleicht beim nächsten Speichern ab
  }

  // Letzte Sicherheitsebene gegen ein extrem seltenes, aber reales Zeitfenster:
  // Zwischen unserer eigenen Bestätigung (kontrolle oben) und diesem Moment kann
  // ein anderer Bearbeiter, der VOR unserem Schreiben zu lesen begonnen hatte,
  // seinerseits noch schreiben und dabei unversehens genau unsere gerade erst
  // bestätigte Änderung überschreiben - das eigene Speichern hat zu diesem
  // Zeitpunkt aber schon "erfolgreich" zurückgemeldet. Ohne diese Nachprüfung
  // bliebe das nur lokal sichtbar (siehe Merge in onUpdate), aber in der Datei
  // selbst dauerhaft verschwunden. Läuft im Hintergrund, meldet dem Nutzer
  // nichts (kein Grund zur Sorge) und heilt sich selbst.
  function nachpruefenUndHeilen(stamped, removed, delStamp, eigenSavedAt) {
    // MEHRSTUFIG seit dem 11.09. (Fund der Kollisions-Sonde): Ein parallel
    // laufender 14-MB-Schreibvorgang des anderen Fensters kann WÄHREND
    // unseres Speicherns begonnen haben und erst Sekunden NACH unserer
    // Bestätigung landen - dann überschreibt er uns, und ein einzelner
    // Heil-Blick nach 1,2 s kam zu früh (gemessen: bei fünf exakt
    // gleichzeitigen Doppel-Speicherungen ging so fast jede Runde eine
    // Änderung verloren, in alter wie neuer Fassung). Deshalb drei Blicke
    // mit wachsendem Abstand; jeder beginnt mit dem BILLIGEN Kopf-Lesen:
    // Trägt die Datei noch unser savedAt, hat niemand geschrieben - kein
    // Voll-Parse nötig.
    (async () => {
      // Maßstab ist der savedAt des EIGENEN bestätigten Schreibstands - NICHT
      // lastSavedAt: das setzt auch der 30-s-Abgleich auf fremde Stände, und
      // dann hielte der Kopf-Blick ausgerechnet den Überschreiber für uns.
      let meinStand = String(eigenSavedAt || "");
      for (const frist of [1200, 4000, 10000]) {
        await new Promise((r) => setTimeout(r, frist));
        if (!fileHandle || accessMode !== "readwrite") return;
        try {
          const kopf = await leseDateiKopf();
          if (kopf.markeGefunden ? kopf.marke === meinStand : (kopf.gefunden && kopf.savedAt === meinStand)) continue; // unverändert unser Stand
          const data = await readFileData();
          if (changesConfirmed(data, stamped, removed, delStamp)) continue; // fremder Stand, aber alles noch da
          const deleted = { ...data.deleted };
          removed.forEach((id) => {
            if (!deleted[id] || String(deleted[id]) < delStamp) deleted[id] = delStamp;
          });
          pruneTombstones(deleted);
          const merged = mergeEntries(data.entries, stamped, deleted);
          const out = { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: neueSchreibMarke(), savedAt: nowISO(), entries: merged, deleted, config: data.config, bauStand: bauStandFuer(data.bauStand) };
          await writeFileData(out);
          lastSavedAt = out.savedAt; lastMarke = standKennung(out);
          const kontrolle = await readFileData();
          if (changesConfirmed(kontrolle, stamped, removed, delStamp)) {
            lastSavedAt = kontrolle.savedAt; lastMarke = standKennung(kontrolle);
            meinStand = String(kontrolle.schreibMarke || kontrolle.savedAt || "");
            syncLocal(kontrolle);
            dispatchUpdate(kontrolle);
            await recordBackup(mergeEntries(kontrolle.entries, [], kontrolle.deleted), kontrolle.config);
          }
        } catch (e) {
          // Nächster Blick dieser Kette bzw. der planmäßige Poll gleicht ab.
        }
      }
    })();
  }

  // Zusätzlich zu changesConfirmed: ist gegenüber dem gelesenen Ausgangsstand
  // (fileData) unerwartet etwas verschwunden? Das schließt das letzte, sehr
  // kleine Zeitfenster zwischen der optimistischen Prüfung und dem
  // tatsächlichen Schreiben - falls dort doch zwei Schreibvorgänge ineinander
  // gerieten, würde die einfache "ist meine Änderung drin"-Prüfung das nicht
  // bemerken, wenn ausgerechnet unser eigener Schreibvorgang zuletzt gewonnen,
  // dabei aber die Änderung der anderen Seite verdrängt hat.
  function keinVerlustGegenueber(fileData, kontrolle, removed) {
    const removedSet = new Set(removed);
    const kontrolleIds = new Set(kontrolle.entries.map((e) => e.id));
    for (const e of fileData.entries) {
      if (removedSet.has(e.id) || kontrolleIds.has(e.id)) continue;
      const delAt = kontrolle.deleted && kontrolle.deleted[e.id];
      if (delAt && String(delAt) >= String(e.updatedAt || "")) continue; // zwischenzeitlich legitim gelöscht
      return false; // unerwartet verschwunden
    }
    return true;
  }

  // Stehen alle eigenen Änderungen (und Löschungen) im zurückgelesenen Stand?
  function changesConfirmed(data, stamped, removed, delStamp) {
    const byId = new Map(data.entries.map((e) => [e.id, e]));
    for (const e of stamped) {
      const v = byId.get(e.id);
      if (v && String(v.updatedAt || "") >= String(e.updatedAt || "")) continue;
      const delAt = data.deleted && data.deleted[e.id];
      if (delAt && String(delAt) >= String(e.updatedAt || "")) continue; // inzwischen bewusst gelöscht
      return false;
    }
    for (const id of removed) {
      const v = byId.get(id);
      if (!v) continue; // Eintrag ist weg - gut
      if (String(v.updatedAt || "") > delStamp) continue; // nach der Löschung neu bearbeitet - Bearbeitung gewinnt
      const delAt = data.deleted && data.deleted[id];
      if (!delAt || String(delAt) < delStamp) return false;
    }
    return true;
  }

  // Die Grundeinstellungen werden NICHT als ein Block geschrieben, sondern je
  // Feld als eigener Eintrag (id "config|team", "config|riItems", ...). Damit
  // gilt für sie dieselbe Eintrag-für-Eintrag-Zusammenführung wie für alle
  // anderen Daten: Ändert einer das Team und ein anderer gleichzeitig die
  // R+I-Punkte, überleben beide Änderungen statt sich gegenseitig zu löschen.
  async function saveConfig(configObj, prevConfigObj) {
    if (!fileHandle || accessMode !== "readwrite") return null;
    let letzterFehler = null;
    // Verlaufszeile einmal vorab bilden (nicht in der Wiederholschleife, sonst
    // stünde derselbe Vorgang bei einem zweiten Versuch doppelt im Verlauf).
    // Was geändert wurde, ergibt sich allein aus vorher/nachher dieses
    // Bearbeiters - dafür muss die Datei nicht gelesen werden.
    const benennung = { tpmAnlagen: "Anlagen", riItems: "R+I-Punkte", team: "Team", extraSchichten: "Schichtarten", anlagenteile: "Anlagenteile" };
    // programmStand (28.09.) ist kein Handgriff eines Menschen, sondern die
    // Meldung "ich laufe mit Fassung X" beim Start - die gehört nicht in den
    // Verlauf, sonst stünde dort jeden Morgen eine Zeile je Rechner.
    const geaenderteFelder = prevConfigObj && typeof prevConfigObj === "object"
      ? Object.keys(configObj || {})
          .filter((k) => k !== "updatedAt" && k !== "programmStand" && JSON.stringify(prevConfigObj[k]) !== JSON.stringify(configObj[k]))
          .map((k) => benennung[k] || k)
      : [];
    const logZeilen = geaenderteFelder.length
      ? [macheLogEintrag("Einstellungen geändert: " + geaenderteFelder.join(", "), nowISO())]
      : [];
    for (let versuch = 0; versuch < 8; versuch++) {
      try {
        const fileData = await readFileData();
        const inDatei = extractConfigEntries(fileData.entries);
        // Vergleichsgrundlage ist der Stand, den DIESER Bearbeiter zuletzt
        // kannte - mit dem Zeitstempel aus der Datei. Felder, die er nicht
        // angefasst hat, behalten dadurch ihren alten Zeitstempel und
        // verlieren beim Zusammenführen gegen eine fremde, neuere Änderung.
        const zeitstempel = new Map(inDatei.map((e) => [e.id, e.updatedAt]));
        const vorher = prevConfigObj && typeof prevConfigObj === "object"
          ? Object.keys(prevConfigObj)
              .filter((k) => k !== "updatedAt")
              .map((k) => ({ id: CONFIG_PREFIX + k, date: "", value: prevConfigObj[k], updatedAt: zeitstempel.get(CONFIG_PREFIX + k) }))
              .filter((e) => e.updatedAt)
          : inDatei;
        const nachher = Object.keys(configObj || {})
          .filter((k) => k !== "updatedAt")
          .map((k) => ({ id: CONFIG_PREFIX + k, date: "", value: configObj[k] }));
        // stampEntries stempelt nur die wirklich geänderten Felder neu -
        // unveränderte behalten ihren alten Zeitstempel und verlieren daher
        // niemals gegen eine fremde, neuere Änderung desselben Feldes.
        const { stamped } = stampEntries(nachher, vorher);
        // Fällt eine Änderung in dieselbe Millisekunde wie der Stand in der
        // Datei, wäre der Zeitstempel nur gleich und nicht neuer - das
        // Zusammenführen würde sie dann stillschweigend verwerfen.
        const vorherById = new Map(vorher.map((e) => [e.id, e]));
        stamped.forEach((e) => {
          const alt = vorherById.get(e.id);
          if (alt && String(e.updatedAt || "") <= String(alt.updatedAt || "") &&
              JSON.stringify(alt.value) !== JSON.stringify(e.value)) {
            e.updatedAt = new Date(Date.parse(alt.updatedAt) + 1).toISOString();
          }
        });
        const t = nowISO();
        const merged = pruneLogs(mergeEntries(fileData.entries, stamped.concat(logZeilen), fileData.deleted));
        // standort und schreibMarke gehören in JEDEN Dateikopf (28.09., beim
        // Zählen der Schreibvorgänge aufgefallen): Ohne Standort-Kennung galt
        // die Datei nach dem nächsten Lesen als Scheurich-Erbe, und ohne
        // Marke fehlte der Sperre die eindeutige Kennung dieses Schreibens.
        const out = { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: neueSchreibMarke(), savedAt: t, entries: merged, deleted: fileData.deleted, config: configAusEintraegen(merged) || fileData.config, bauStand: bauStandFuer(fileData.bauStand) };

        // Optimistische Sperre wie bei saveEntries: nicht auf Basis eines
        // veralteten Stands schreiben, sonst könnte eine zeitgleiche
        // Einträge-Änderung von jemand anderem überschrieben werden.
        const nochAktuell = await readFileData();
        if (String(nochAktuell.savedAt || "") !== String(fileData.savedAt || "")) {
          throw new Error("Kollision: Datei wurde zwischenzeitlich von anderer Stelle geändert");
        }

        await writeFileData(out);
        lastSavedAt = t; lastMarke = standKennung(out);
        const kontrolle = await readFileData();
        const bestaetigt = extractConfigEntries(kontrolle.entries);
        const allesDa = stamped.every((s) => {
          const k = bestaetigt.find((e) => e.id === s.id);
          return k && String(k.updatedAt || "") >= String(s.updatedAt || "");
        });
        if (allesDa) {
          await recordBackup(kontrolle.entries, null);
          const zurueck = {};
          bestaetigt.forEach((e) => { zurueck[e.id.slice(CONFIG_PREFIX.length)] = e.value; });
          dispatchConfigUpdate(kontrolle.entries);
          dispatchOk(); // Entwarnung erst hier: Die Einstellungen stehen nachweislich in der Datei.
          return zurueck;
        }
      } catch (e) {
        letzterFehler = e;
      }
      await new Promise((r) => setTimeout(r, 150 + versuch * 150 + Math.floor(Math.random() * 450)));
    }
    const grund = letzterFehler ? ` (${letzterFehler.name || "Fehler"}: ${letzterFehler.message || letzterFehler})` : "";
    dispatchError(`Die Anlagen-/Team-Liste konnte nicht sicher in der gemeinsamen Datei bestätigt werden${grund}. Nichts ist verloren - bitte kurz warten und erneut versuchen.`);
    return null;
  }

  // Verlauf aus der Datei lesen (neueste zuerst). Ohne verbundene Datei gibt es
  // keinen gemeinsamen Verlauf - im Alleinbetrieb ist die Frage "wer war das"
  // ohnehin schon beantwortet.
  async function readLog() {
    if (!fileHandle) return [];
    try {
      const data = await readFileData();
      return extractLogEntries(data.entries);
    } catch (e) { return []; }
  }

  /* ---------- Selbstheilung einer kaputt geschriebenen Datei ----------
     Robertos 17.08.: Ein Abriss um 09:03 hinterließ die Hauptdatei halb
     geschrieben auf dem Laufwerk. Ab da war ALLES blockiert: Jeder
     Schreibweg liest erst (Überschreib-Schutz), das Lesen wirft - auch das
     Wiederherstellen aus der Sicherung lief in dieselbe Sperre. Die
     Werkstatt stand vor einer Meldung ohne Ausweg.
     Deshalb heilt die App jetzt selbst: Liest ein Rechner mit Schreibrecht
     die Datei ZWEIMAL in Folge als unvollständig (ein einzelner Lese-Abriss
     zählt nicht - der nächste Abgleich liest sonst wieder sauber), birgt er
     die noch lesbaren Einträge aus dem Fragment, führt sie eintragsweise
     mit seinem örtlichen Stand zusammen und schreibt die Datei gesund neu.
     Was dabei ehrlich verloren geht: die Lösch-Merkliste der kaputten Datei
     (kürzlich Gelöschtes kann wieder auftauchen) - das steht so auch in der
     Roll-out-Liste. Änderungen anderer Rechner seit dem Schaden liegen in
     deren örtlichen Speichern und fließen bei deren nächstem Speichern ein. */
  function bergeAusFragment(rohtext) {
    if (typeof rohtext !== "string" || !rohtext.includes('"entries"')) return [];
    // Stufe 1: Das entries-Array ist komplett (Abriss erst in deleted/config).
    const arrayEnde = rohtext.indexOf("\n  ],");
    if (arrayEnde > 0) {
      try {
        const d = JSON.parse(rohtext.slice(0, arrayEnde) + '\n  ],\n  "deleted": {},\n  "config": null\n}');
        if (Array.isArray(d.entries)) return d.entries;
      } catch (e) { /* weiter mit Stufe 2 */ }
    }
    // Stufe 2: Abriss mitten im Array - bis zum letzten vollständigen Eintrag
    // schneiden (writeFileData schreibt mit 2er-Einrückung, ein Eintrag endet
    // auf "\n    }").
    const schnitt = rohtext.lastIndexOf("\n    }");
    if (schnitt > 0) {
      try {
        const d = JSON.parse(rohtext.slice(0, schnitt + 6) + '\n  ],\n  "deleted": {},\n  "config": null\n}');
        if (Array.isArray(d.entries)) return d.entries;
      } catch (e) { /* nichts zu bergen */ }
    }
    return [];
  }
  let heilungLaeuft = false;
  async function heileKaputteDatei(fehler) {
    if (accessMode !== "readwrite" || !fileHandle) return false;
    const geborgen = bergeAusFragment(fehler && fehler.rohtext);
    let eigene = [];
    try { eigene = JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]"); } catch (e) { /* ohne örtlichen Stand */ }
    if (geborgen.length === 0 && eigene.length === 0) return false; // nichts, womit sich heilen ließe
    // Unmittelbar vor dem Schreiben nochmal lesen: Hat ein anderer Rechner
    // inzwischen geheilt (oder der Schreiber seinen Abriss selbst repariert),
    // ist die Datei gesund - dann NICHT überschreiben, der normale Abgleich
    // übernimmt.
    try {
      await readFileData();
      return false;
    } catch (e) {
      if (!(e && e.dateiKaputt)) throw e;
    }
    const merged = pruneLogs(mergeEntries(geborgen, eigene, {}));
    // Nach einer Datei-Reparatur ist der alte bauStand nicht mehr lesbar -
    // dann steht eben die eigene Bau-Zeit drin, der nächste Abgleich hebt an.
    const out = { format: FORMAT, standort: STANDORT_DATEI, schreibMarke: neueSchreibMarke(), savedAt: nowISO(), entries: merged, deleted: {}, config: configAusEintraegen(merged), bauStand: bauStandFuer(null) };
    await writeFileData(out);
    const kontrolle = await readFileData(); // muss jetzt wieder sauber lesbar sein
    lastSavedAt = kontrolle.savedAt; lastMarke = standKennung(kontrolle);
    syncLocal(kontrolle);
    dispatchUpdate(kontrolle);
    await recordBackup(kontrolle.entries, kontrolle.config);
    dispatchOk();
    dispatchInfo(`Die beschädigte gemeinsame Datei wurde automatisch repariert – ${geborgen.length} Einträge aus der beschädigten Datei gerettet und mit dem örtlichen Stand zusammengeführt (${merged.length} gesamt). Kürzlich Gelöschtes kann dabei wieder auftauchen und muss ggf. erneut gelöscht werden.`);
    return true;
  }

  /* ---------- Tages-Sicherung im Datenordner (Robertos QoL-Auswahl 19.08.) ----------
     Einmal am Tag wandert eine Kopie der gemeinsamen Datei in den Unterordner
     "Sicherungen" des freigegebenen Datenordners - dort greift auch die
     IT-Datensicherung des Laufwerks. Genutzt wird die ohnehin bestehende
     Konflikt-Wächter-Freigabe; ohne Freigabe passiert schlicht nichts.
     Der Dateiname enthält "sicherung" - eines der Schutzwörter, damit der
     Konflikt-Wächter die Kopien nie als Konfliktkopien einsammelt.
     Fehler hier brechen NIE das Speichern oder den Abgleich - nur still raus. */
  const TAGES_SICHERUNGEN_BEHALTEN = 14;
  function tagesSicherungStand() {
    try { return JSON.parse(localStorage.getItem(DB_NAME + "-tagessicherung") || "null"); }
    catch (e) { return null; }
  }
  async function tagesSicherung(data, erzwungen = false) {
    try {
      if (!folderHandle || folderPerm !== "ok" || accessMode !== "readwrite") return false;
      if (!folderHandle.getDirectoryHandle) return false; // Programm-Brücke ohne Unterordner
      const heute = nowISO().slice(0, 10);
      const stand = tagesSicherungStand();
      if (!erzwungen && stand && stand.tag === heute) return false;
      const basis = String((fileHandle && fileHandle.name) || SUGGESTED_NAME).replace(/\.json$/i, "");
      const dateiName = `${basis}-sicherung-${heute}.json`;
      const ordner = await folderHandle.getDirectoryHandle("Sicherungen", { create: true });
      const zielHandle = await ordner.getFileHandle(dateiName, { create: true });
      const w = await zielHandle.createWritable();
      await w.write(JSON.stringify(data, null, 2));
      await w.close();
      // Alte Stände dieses Datei-Namensstamms ausdünnen - Datum steckt im
      // Namen, alphabetisch sortiert ist damit auch zeitlich sortiert.
      try {
        const alte = [];
        for await (const [name] of ordner.entries()) {
          if (name.startsWith(basis + "-sicherung-") && name.endsWith(".json")) alte.push(name);
        }
        alte.sort();
        for (const name of alte.slice(0, Math.max(0, alte.length - TAGES_SICHERUNGEN_BEHALTEN))) {
          await ordner.removeEntry(name);
        }
      } catch (e) { /* Ausdünnen ist Kür - eine Kopie mehr schadet nicht */ }
      try { localStorage.setItem(DB_NAME + "-tagessicherung", JSON.stringify({ tag: heute, ts: nowISO(), datei: "Sicherungen/" + dateiName })); } catch (e) { /* Anzeige bleibt leer */ }
      return true;
    } catch (e) {
      return false; // niemals das Speichern oder den Abgleich stören
    }
  }
  // Von Hand anstoßen ("Jetzt sichern"): liest den aktuellen Datei-Stand.
  async function tagesSicherungJetzt() {
    const data = await readFileData();
    return tagesSicherung(data, true);
  }

  /* ---------- Fotos im Datenordner (Robertos Auftrag vom 21.08.) ----------
     Fotos zu Störungen und Backlog-Arbeiten liegen als JPG-Dateien im
     Unterordner "Fotos" des freigegebenen Datenordners - im Eintrag steht
     nur der Dateiname. BEWUSST nicht in der gemeinsamen JSON: Ein einziges
     Handyfoto wäre größer als Monate an Einträgen, die 5-MB-Grenze des
     Browser-Zwischenspeichers wäre in Wochen erreicht.
     Der Konflikt-Wächter fasst die Fotos nie an: Er sammelt nur .json im
     Hauptordner ein, hier liegen .jpg in einem Unterordner.
     Fehler beim Löschen brechen NIE das Speichern des Eintrags - eine
     verwaiste Bilddatei ist ärgerlich, ein verlorener Eintrag wäre schlimm. */
  const FOTO_ORDNER = "Fotos";
  // Videos (seit 08.12.) liegen im selben Ordner und sind um Größenordnungen
  // schwerer als ein Foto. Ab dieser Größe gilt eine Datei hier als "groß".
  const GROSSE_DATEI_AB = 8 * 1024 * 1024;
  // Lese-Frist nach Größe: mindestens die übliche, sonst 1 s je MB - das
  // verträgt noch eine Leitung, die nur 1 MB in der Sekunde schafft. Für
  // Fotos (unter 1 MB) ändert sich damit nichts.
  const fristFuerGroesse = (bytes) => Math.max(FRIST_LESEN, Math.ceil((Number(bytes) || 0) / 1048576) * 1000);
  // Gibt es die Ordner-Freigabe samt Unterordner-Fähigkeit? (Programm-Rahmen
  // vor dem 26.08. können keine Unterordner anlegen - dort fehlt die Methode
  // am Ordner-Verweis, und die Funktion bleibt ehrlich still.)
  function fotosVerfuegbar() {
    return !!(folderHandle && folderPerm === "ok" && folderHandle.getDirectoryHandle);
  }
  // Voller Pfad des überwachten Ordners (nur die Programm-Fassung kennt ihn;
  // im Browser gibt es keinen). Seit dem 31.08. zeigt ihn die Kennkarte:
  // Robertos Wächter stand auf „Werkstatt", die Daten lagen in
  // „Werkstatt_Kalender" - am bloßen NAMEN sieht das niemand.
  function folderPfad() {
    return folderHandle && folderHandle.pfad ? String(folderHandle.pfad) : "";
  }
  // WARUM (noch) keine Fotos? Für eine ehrliche Meldung samt passendem Knopf.
  // Wichtig wegen Robertos Fall vom 24.08.: Nach einem Browser-Neustart steht
  // der gemerkte Ordner-Verweis zwar da, aber der Browser will die Freigabe
  // einmal bestätigt haben ("frage") - das sah vorher wie "gibt es nicht" aus.
  function fotoLage() {
    if (!folderHandle) return "kein-ordner"; // nie freigegeben auf diesem Gerät
    if (!folderHandle.getDirectoryHandle) return "bruecke"; // Programm-Fassung ohne Unterordner
    return folderPerm === "ok" ? "ok" : "frage"; // frage: einmal bestätigen genügt
  }
  async function fotoSpeichern(dateiName, blob) {
    if (!fotosVerfuegbar()) throw new Error("Kein Datenordner freigegeben - Fotos brauchen die Ordner-Freigabe des Konflikt-Wächters.");
    const ordner = await folderHandle.getDirectoryHandle(FOTO_ORDNER, { create: true });
    const handle = await ordner.getFileHandle(dateiName, { create: true });
    const w = await mitFrist(() => handle.createWritable(), FRIST_SCHREIBEN, "Das Anlegen der Fotodatei");
    await w.write(blob);
    await w.close();
    // Kontroll-Lesung (Robertos Fund vom 31.08.: Verweis am Zettel da, aber
    // „Die Bilddatei fehlt im Datenordner"): „Gespeichert" zählt erst, wenn
    // die Datei nachweislich lesbar und vollständig zurückkommt - dieselbe
    // Hausregel wie bei der gemeinsamen JSON. Scheitert die Probe, wirft
    // dieser Weg, der Verweis wird NICHT gespeichert und die rote Meldung
    // nennt das Foto - statt eines stillen Verweises ins Leere.
    let probe = null;
    try {
      const kontrolle = await ordner.getFileHandle(dateiName);
      // Große Dateien im PROGRAMM: getFile() holte dort die ganze Datei noch
      // einmal über das Laufwerk zurück - bei einem Video doppelte Übertragung
      // und doppelter Arbeitsspeicher, und die 15-Sekunden-Frist risse auf
      // einer langsamen Leitung (dann stünde „nicht geschrieben" da, obwohl
      // die Datei liegt). Dafür genügt der Kurzblick: die Größe laut Laufwerk.
      // Der Rahmen schreibt über Zwischendatei + Umbenennen, eine halbe Datei
      // unter dem Zielnamen gibt es also nicht. Fotos bleiben beim vollen
      // Zurücklesen; ohne Kurzblick (Browser, Rahmen vor dem 21.09.) wird
      // gelesen wie bisher - mit einer Frist, die mit der Größe wächst.
      if (blob.size > GROSSE_DATEI_AB && typeof kontrolle.kurz === "function") {
        const blick = await mitFrist(() => kontrolle.kurz(), FRIST_LESEN, "Der Kontroll-Blick auf die Datei");
        if (blick) probe = { size: blick.size };
      }
      if (!probe) probe = await mitFrist(() => kontrolle.getFile(), fristFuerGroesse(blob.size), "Die Kontroll-Lesung der Fotodatei");
    } catch (e) { probe = null; }
    if (!probe || probe.size !== blob.size) {
      throw new Error(`Die Fotodatei „${dateiName}" ist nach dem Schreiben nicht vollständig lesbar (${probe ? probe.size : 0} von ${blob.size} Bytes) - Laufwerk oder Dateityp-Filter prüfen.`);
    }
    return true;
  }
  // groesse (freiwillig, steht am Verweis eines Videos) verlängert die Frist.
  async function fotoLesen(dateiName, groesse) {
    if (!fotosVerfuegbar()) return null;
    try {
      const ordner = await folderHandle.getDirectoryHandle(FOTO_ORDNER);
      const handle = await ordner.getFileHandle(dateiName);
      return await mitFrist(() => handle.getFile(), fristFuerGroesse(groesse), "Das Lesen der Fotodatei");
    } catch (e) {
      return null; // Datei fehlt oder Ordner nicht lesbar - der Aufrufer zeigt einen Platzhalter
    }
  }
  async function fotoLoeschen(dateiName) {
    try {
      if (!fotosVerfuegbar()) return false;
      const ordner = await folderHandle.getDirectoryHandle(FOTO_ORDNER);
      await ordner.removeEntry(dateiName);
      return true;
    } catch (e) {
      return false; // niemals das Speichern oder Löschen des Eintrags stören
    }
  }

  /* ---------- Änderungen der anderen abholen ---------- */
  let pollFehlerFolge = 0; // aufeinanderfolgende gescheiterte Poll-Versuche
  let kaputtFolge = 0;     // davon: aufeinanderfolgende "Datei unvollständig"-Lesungen
  let pollWarnungAktiv = false;
  let lastSuccessfulSyncAt = null; // für die "zuletzt aktualisiert"-Anzeige
  function getLastSuccessfulSyncAt() { return lastSuccessfulSyncAt; }

  /* Kurzblick: Ist die Datei nach Größe und Änderungszeit noch die, die wir
     zuletzt gelesen (oder selbst geschrieben) haben? Zwei Vorsichtsregeln:
     (1) Ohne bekannten Stand wird immer gelesen. (2) Eine Datei, die vor
     weniger als KURZBLICK_RUHE_MS geändert wurde, wird immer gelesen - die
     Änderungszeit mancher Laufwerke ist nur sekundengenau, und zwei Schreiber
     kurz hintereinander könnten sonst dieselbe Marke tragen. Liefert die
     schon geöffnete Datei mit, damit readFileData sie nicht erneut öffnet. */
  const KURZBLICK_RUHE_MS = 5000;
  async function kurzblick() {
    if (!dateiInfo || dateiInfo.geaendert === null || dateiInfo.geaendert === undefined) return { unveraendert: false, file: null };
    let kurz = null, file = null;
    if (typeof fileHandle.kurz === "function") kurz = await mitFrist(() => fileHandle.kurz(), FRIST_LESEN, "Der Kurzblick auf die Datei");
    if (!kurz) {
      file = await mitFrist(() => fileHandle.getFile(), FRIST_LESEN, "Das Öffnen der Datei");
      kurz = { size: file.size, lastModified: file.lastModified };
    }
    const unveraendert = kurz.size === dateiInfo.groesse && kurz.lastModified === dateiInfo.geaendert
      && (Date.now() - Number(kurz.lastModified)) > KURZBLICK_RUHE_MS;
    return { unveraendert, file };
  }

  async function pollNow() {
    if (!fileHandle) return;
    try {
      const blick = await kurzblick();
      if (blick.unveraendert) {
        // Nichts Neues auf dem Laufwerk: Inhalt nicht lesen. Die Kür läuft trotzdem.
        leseZaehler.kurz++;
        lastSuccessfulSyncAt = nowISO();
        if (pollFehlerFolge >= POLL_FEHLER_SCHWELLE || pollWarnungAktiv) { dispatchOk(); pollWarnungAktiv = false; }
        pollFehlerFolge = 0;
        kaputtFolge = 0;
        sammleKonfliktkopien();
        if (zuletztGelesen) tagesSicherung(zuletztGelesen);
        return;
      }
      const data = await readFileData(blick.file || undefined);
      lastSuccessfulSyncAt = nowISO();
      if (pollFehlerFolge >= POLL_FEHLER_SCHWELLE || pollWarnungAktiv) {
        // War zwischenzeitlich nicht erreichbar, jetzt wieder da - Entwarnung geben.
        dispatchOk();
        pollWarnungAktiv = false;
      }
      pollFehlerFolge = 0;
      kaputtFolge = 0;
      if (data.savedAt && standKennung(data) !== lastMarke) {
        lastSavedAt = data.savedAt; lastMarke = standKennung(data);
        syncLocal(data);
        dispatchUpdate(data);
        await recordBackup(data.entries, data.config);
      }
      // Konflikt-Wächter: bei jedem Abgleich nach Sync-Konfliktkopien schauen
      sammleKonfliktkopien();
      // Tages-Sicherung: höchstens einmal am Tag, bewusst ohne await -
      // der Abgleich wartet nicht auf die Kür.
      tagesSicherung(data);
    } catch (e) {
      // Kaputt geschriebene Datei? Nach der ZWEITEN unvollständigen Lesung in
      // Folge repariert ein Rechner mit Schreibrecht sie selbst - ein
      // einzelner Lese-Abriss heilt sich dagegen beim nächsten Abgleich von
      // allein und braucht kein Eingreifen.
      if (e && e.dateiKaputt) {
        kaputtFolge++;
        if (kaputtFolge >= 2 && !heilungLaeuft) {
          heilungLaeuft = true;
          try {
            if (await heileKaputteDatei(e)) {
              kaputtFolge = 0;
              pollFehlerFolge = 0;
              pollWarnungAktiv = false;
              return;
            }
          } catch (e2) { /* der nächste Abgleich versucht es erneut */ }
          finally { heilungLaeuft = false; }
        }
      } else {
        kaputtFolge = 0;
      }
      pollFehlerFolge++;
      if (pollFehlerFolge === POLL_FEHLER_SCHWELLE) {
        pollWarnungAktiv = true;
        // Zwei verschiedene Lagen, zwei ehrliche Meldungen: Eine KAPUTTE Datei
        // ist kein Erreichbarkeits-Problem - das Laufwerk antwortet ja.
        dispatchError(e && e.dateiKaputt
          ? `Die gemeinsame Datei ist beschädigt (unvollständig geschrieben). Das Laufwerk ist erreichbar, aber die Datei heilt so nicht von selbst. Deine Eingaben bleiben lokal gesichert.${accessMode === "readwrite" ? " Die App versucht weiter, die Datei automatisch zu reparieren." : " Ein Rechner mit Schreibrecht repariert sie automatisch – sonst unter ⚙ → Sicherungen einen Stand wiederherstellen."}`
          : `Gemeinsame Datei ist seit ca. ${Math.round((POLL_FEHLER_SCHWELLE * POLL_MS) / 1000)} Sekunden nicht erreichbar (${e && e.name ? e.name : "Fehler"}). Deine Eingaben bleiben lokal gesichert - die App versucht automatisch weiter, es wieder zu verbinden.`);
      }
    }
  }
  function startPolling() {
    stopPolling();
    pollFehlerFolge = 0;
    kaputtFolge = 0;
    pollWarnungAktiv = false;
    lastSuccessfulSyncAt = nowISO();
    pollTimer = setInterval(pollNow, POLL_MS);
    // Direkt beim Verbinden einmal nach liegengebliebenen Konfliktkopien schauen
    sammleKonfliktkopien();
  }
  function stopPolling() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }

  // Test-Zugang (für automatisierte Tests, ohne Datei-Dialog)
  const _test = {
    async adopt(handle, mode) {
      fileHandle = handle;
      accessMode = mode || "readwrite";
      const data = await adoptCurrentFile(false);
      startPolling();
      return data;
    },
    poll: pollNow,
    leseZaehler: () => ({ ...leseZaehler }), // Messzähler des Abgleich-Kurzblicks
    kollisionsMerker: () => [...meineAenderungen.entries()].map(([id, m]) => ({ id, felder: m.felder, stempel: m.nachher.updatedAt })), // Kollisions-Wächter (harte-83)
    canWrite, // nur lesende Statusabfrage - verleiht kein Recht
    save: saveEntries, // greift dieselbe Prüfung ab wie jeder andere Weg
    getLastSuccessfulSyncAt: () => lastSuccessfulSyncAt,
    adoptFolder(handle, perm) {
      folderHandle = handle;
      folderPerm = perm || "ok";
    },
    // Fotos auch fuer die Programm-Pruefung erreichbar (pruefe-programm.js
    // misst den Weg ueber die ECHTE Bruecke: mkdir + Bytes durch das IPC).
    fotosVerfuegbar, fotoLage, fotoSpeichern, fotoLesen, fotoLoeschen,
    sammle: sammleKonfliktkopien,
    adoptQuellOrdner(handle) { quellHandle = handle; quellPerm = "ok"; },
    fileInfo, // Kennkarte auch fuer Pruefungen ablesbar
  };

  return {
    isSupported, isConnected, canWrite, fileName, fileInfo, ermittlePfad, uhrVersatz, fassungVeraltet, startZeiten, phaseName, zwischenResteStand, getLastWriteError, getLastSuccessfulSyncAt,
    listBackups, pickShared, tryRestore, reconnect, retryWrite, disconnect,
    schreibfrageOffen: () => schreibfrageOffen,
    pickWritable, umgebung,
    folderStatus, folderName, folderPfad, pickFolder, reconnectFolder, forgetFolder, sammleKonfliktkopien,
    tagesSicherungJetzt, tagesSicherungStand,
    fotosVerfuegbar, fotoLage, fotoSpeichern, fotoLesen, fotoLoeschen,
    leseAusOrdner, listeOrdnerDateien,
    pickQuellOrdner, reconnectQuellOrdner, vergissQuellOrdner, quellOrdnerStatus, quellOrdnerName, setzeQuellOrdnerPfad,
    saveEntries, saveConfig, readLog, dispatchError, dispatchOk, pollNow, _test,
  };
}

/* ==================================================================== */
/* Instanz 1: Hauptdaten (Kalender, Team, Backlog, Planung ...)          */
/* ==================================================================== */
/* Standort-Namensräume (Meeting 10.09./11.09.): Scheurich behält Datenbank-
   und Schlüsselnamen unverändert (Bestandsschutz für alle laufenden Rechner);
   jeder weitere Standort bekommt über nsDb/nsKey eigene Namen und damit
   eigene gemerkte Dateien, eigene Sicherungen, eigenen Zwischenspeicher. */
/* Server-Betrieb (Etappe C, 30.09.): Liegt eine Server-Adresse vor
   (ausgeliefert unter /app/, ?server=… oder gemerkt), spricht die App mit dem
   BTA-Cockpit-Dienst - dieselben Methoden, dieselben Ereignisse, dieselben
   Regeln (die Helfer werden hineingereicht, damit es keine zweite Fassung
   davon gibt). Ohne Adresse: die Datei auf W: wie bisher. */
const SERVER_ADRESSE = serverAdresse();
export const serverBetrieb = () => SERVER_ADRESSE;
export { werkstattSchluessel, setzeWerkstattSchluessel } from "./server-client.js";
const SERVER_HELFER = { mergeEntries, stampEntries, macheLogEintrag, benenneEintrag, ohneSystemEntries, extractLogEntries, werBinIch, nowISO, baueVerlauf, configAusEintraegen };
const main = SERVER_ADRESSE
  // dbName: derselbe Schlüssel wie die Datei-Fassung, damit der im Programm
  // gemerkte OEE-Quellordner nach dem Umschalten auf den Server weiter gilt.
  // istFremd: Kalender-Einträge ohne Kategorie/Name zeigt die App nicht an -
  // und was sie nicht zeigt, darf kein Speichervorgang löschen (Vorfall 02.10.).
  ? createServerStore({ adresse: SERVER_ADRESSE, standort: STANDORT.id, bereich: "kalender", dbName: nsDb("werkstatt-kalender-fs"), entriesKey: nsKey("werkstatt-kalender-entries"), configKey: nsKey("werkstatt-kalender-config"), evPrefix: "werkstatt-shared", istFremd: istFremderEintrag }, SERVER_HELFER)
  : createSharedStore({
  dbName: nsDb("werkstatt-kalender-fs"),
  format: "werkstatt-kalender-v1",
  istFremd: istFremderEintrag,
  standort: STANDORT.id,
  entriesKey: nsKey("werkstatt-kalender-entries"),
  configKey: nsKey("werkstatt-kalender-config"),
  suggestedName: STANDORT.id === "scheurich" ? "werkstatt-kalender-daten.json" : `${STANDORT.id}-kalender-daten.json`,
  evPrefix: "werkstatt-shared",
});
// Stand des örtlichen Spiegels (nur Server-Betrieb) - storage.js liest den
// Bestand daraus statt aus dem 5-MB-Zwischenspeicher.
export const standJetzt = main.standJetzt || (() => null);
export const bereit = main.bereit || (() => Promise.resolve());

// Bestehende, unveränderte öffentliche Schnittstelle (storage.js + App bleiben gleich).
export const isSupported = main.isSupported;
export const isConnected = main.isConnected;
export const canWrite = main.canWrite;
export const fileName = main.fileName;
export const fileInfo = main.fileInfo;
export const uhrVersatz = main.uhrVersatz;
export const fassungVeraltet = main.fassungVeraltet;
export const startZeiten = main.startZeiten;
export const phaseName = main.phaseName;
export const zwischenResteStand = main.zwischenResteStand;
export const getLastWriteError = main.getLastWriteError;
export const getLastSuccessfulSyncAt = main.getLastSuccessfulSyncAt;
export const listBackups = main.listBackups;
export const pickShared = main.pickShared;
export const tryRestore = main.tryRestore;
export const reconnect = main.reconnect;
export const retryWrite = main.retryWrite;
export const schreibfrageOffen = main.schreibfrageOffen;
export const pickWritable = main.pickWritable;
export const umgebung = main.umgebung;
export const disconnect = main.disconnect;
export const folderStatus = main.folderStatus;
export const folderName = main.folderName;
export const folderPfad = main.folderPfad;
export const pickFolder = main.pickFolder;
export const reconnectFolder = main.reconnectFolder;
export const forgetFolder = main.forgetFolder;
export const sammleKonfliktkopien = main.sammleKonfliktkopien;
export const tagesSicherungJetzt = main.tagesSicherungJetzt;
export const tagesSicherungStand = main.tagesSicherungStand;
// Fotos zu Störungen und Backlog-Arbeiten - liegen als Dateien im Unter-
// ordner "Fotos" des Datenordners (Freigabe der main-Instanz; die
// Störungs-Datei wohnt im selben Ordner, darum reicht EIN Foto-Zugang).
export const fotosVerfuegbar = main.fotosVerfuegbar;
export const fotoLage = main.fotoLage;
export const fotoSpeichern = main.fotoSpeichern;
export const fotoLesen = main.fotoLesen;
export const fotoLoeschen = main.fotoLoeschen;
// Weitere Dateien im Datenordner mitlesen (OEE-Tabelle) - nur lesend
export const leseAusOrdner = main.leseAusOrdner;
export const listeOrdnerDateien = main.listeOrdnerDateien;
// Eigener, rein lesender Ordner fuer die OEE-Tabelle auf dem Firmenlaufwerk
export const pickQuellOrdner = main.pickQuellOrdner;
export const reconnectQuellOrdner = main.reconnectQuellOrdner;
export const vergissQuellOrdner = main.vergissQuellOrdner;
export const quellOrdnerStatus = main.quellOrdnerStatus;
export const quellOrdnerName = main.quellOrdnerName;
export const setzeQuellOrdnerPfad = main.setzeQuellOrdnerPfad;
// Nur im Server-Betrieb: woher die Tabelle kommt (Kopie auf dem Server,
// Zubringer über das Laufwerk). In der Datei-Fassung gibt es das nicht - null.
export const quellenLage = main.quellenLage ? main.quellenLage : () => null;
export const saveEntries = main.saveEntries;
export const saveConfig = main.saveConfig;
export const readLog = main.readLog;
export const dispatchError = main.dispatchError;
export const dispatchOk = main.dispatchOk;
export const pollNow = main.pollNow;

/* ==================================================================== */
/* Instanz 2: Störungen (eigene, für alle beschreibbare Datei)           */
/* ==================================================================== */
// Getrennte Datei mit denselben Sicherheiten. Sie liegt im selben Ordner und ist für ALLE
// (auch Nur-Leser der Hauptdatei) mit Bearbeiten-Recht freigegeben, damit jeder
// Störungen melden/ändern/löschen kann, ohne die geschützten Hauptdaten anzurühren.
export const stoer = SERVER_ADRESSE
  ? createServerStore({ adresse: SERVER_ADRESSE, standort: STANDORT.id, bereich: "stoerungen", entriesKey: nsKey("werkstatt-stoerungen-entries"), configKey: nsKey("werkstatt-stoerungen-config"), evPrefix: "werkstatt-stoer" }, SERVER_HELFER)
  : createSharedStore({
  dbName: nsDb("werkstatt-stoerungen-fs"),
  format: "werkstatt-stoerungen-v1",
  standort: STANDORT.id,
  entriesKey: nsKey("werkstatt-stoerungen-entries"),
  configKey: nsKey("werkstatt-stoerungen-config"),
  suggestedName: STANDORT.id === "scheurich" ? "werkstatt-stoerungen.json" : `${STANDORT.id}-stoerungen.json`,
  evPrefix: "werkstatt-stoer",
});

/* ---------- Test-Zugang ---------- */
if (typeof window !== "undefined") {
  window.__wkSharedTest = main._test;
  window.__wkStoerTest = stoer._test;
  // Programm-Fassung: die Handle-Fabriken fuer Pruefungen erreichbar machen
  window.__wkDesktopTest = { dateiHandle: desktopDateiHandle, ordnerHandle: desktopOrdnerHandle };
}
