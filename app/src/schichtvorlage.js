/* Schichten nach Vorlage (Roll-out 95, Roberto 09.12.).
 *
 * Vorgeschichte: Das Fortschreiben vom 06.11. (schichtmuster.js) hat den Takt je
 * Person aus den Daten GERATEN - 2027 stand danach in 15 Wochen kein Elektriker
 * auf Früh. Ein zweiter Versuch (Lücken nach dem Anteil des Vorjahrs verteilen)
 * hat Roberto am 09.12. abgelehnt: „nein passt nicht wir müssen es glaube anders
 * angehen". Seine Erklärung des Plans, wörtlich:
 *   „wir sind im normal fall 5 elektriker und 5 mechaniker es haben zwei immer
 *    'Früh' einer 'Spät' und einer 'Spät +B' (wer spät plus B hat ist abhängig
 *    davon welches gewerk nachtschicht hat .. also zb 1 mechaniker nacht bedeutet
 *    ein mechaniker auf 'Spät' und ein elektriker auf 'Spät + B') … Der rest ist
 *    auf Tagschicht"
 * Regel je Woche also: Nacht = 1; Spät = 1 aus DEMSELBEN Gewerk wie die Nacht;
 * Spät mit B = 1 aus dem ANDEREN Gewerk; Früh = 1 Elektriker + 1 Mechaniker;
 * alle anderen Tagschicht (eine Woche ohne Eintrag heißt „ist da").
 *
 * Deshalb wird nichts mehr geraten: Der Plan folgt einer VORLAGE, die der
 * Werkstattleiter selbst festlegt - ein Raster Mitarbeiter × Wochen des Takts
 * mit einer Start-Woche. Bestätigt am 09.12.: 10 Wochen je Person
 *   Früh → Spät mit B → Nacht → Tag → Tag → Früh + Bereitschaft Sa/So → Spät → Tag → Tag → Tag,
 * im Gewerk je zwei Wochen versetzt, die Nacht wechselt wöchentlich das Gewerk.
 * Die Vorlage liegt als gewöhnlicher Eintrag (Kategorie SCHICHTVORLAGE) in den
 * gemeinsamen Daten - so läuft sie über genau den Speicher- und Zusammenführ-Weg,
 * der für alle Einträge gemessen ist, und Namen stehen nie im Quelltext.
 *
 * Grundsätze beim Eintragen:
 *   - Von Hand Geplantes bleibt IMMER (auch eine Urlaubsvertretung, die vom Takt
 *     abweicht - Robertos Beispiel: Kranich auf Früh, weil Kilic Urlaub hat).
 *     Hat jemand in einer Woche auch nur einen Tag von Hand, bleibt seine ganze
 *     Woche unberührt.
 *   - Geändert werden nur leere Tage und Einträge mit der Fortschreib-Marke.
 *   - Feiertage bleiben frei.
 *   - Eine Zeile ohne Mitarbeiter (der fehlende fünfte Elektriker) trägt nichts
 *     ein; ihre Schichten werden als „offen" gemeldet statt still zu fehlen.
 *
 * Reine Rechenlogik ohne React, damit sie sich für sich messen lässt.
 */

export const VORLAGE_ID = "schichtvorlage";
export const VORLAGE_KATEGORIE = "SCHICHTVORLAGE";
export const WECHSELSCHICHTEN = ["Früh", "Spät", "Spät mit B", "Nacht"];
// Kürzel der Vorlage (dieselben wie im Text-Format): FW = Früh mit Bereitschaft Sa/So
export const CODES = ["T", "F", "FW", "S", "B", "N"];
export const CODE_WERT = { T: "", F: "Früh", FW: "Früh", S: "Spät", B: "Spät mit B", N: "Nacht" };
export const CODE_TEXT = { T: "Tag", F: "Früh", FW: "Früh + WE", S: "Spät", B: "Spät mit B", N: "Nacht" };
const GRUNDTAKT = ["F", "B", "N", "T", "T", "FW", "S", "T", "T", "T"];
const GEWERK_NAME = { mech: "Mechaniker", elek: "Elektriker" };

const pad = (n) => String(n).padStart(2, "0");
const tagKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const datum = (iso) => new Date(iso + "T00:00:00");
export const montagVon = (iso) => { const d = datum(iso); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
export const montagKey = (iso) => tagKey(montagVon(iso));
// ISO-Woche als Schlüssel "2027-W03" - dieselbe Schreibweise wie die Wochen-Einträge.
export const isoWoche = (d0) => {
  const d = new Date(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const jahr = d.getUTCFullYear();
  const kw = Math.ceil(((d - Date.UTC(jahr, 0, 1)) / 86400000 + 1) / 7);
  return { jahr, kw, key: `${jahr}-W${pad(kw)}` };
};
const istFeiertag = (feiertage, key) => !!feiertage && (feiertage.has ? feiertage.has(key) : !!feiertage[key]);
const istStamm = (m) => !!m && (m.rolle === "mech" || m.rolle === "elek");
const gueltigesDatum = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));

/* ---------- Die Vorlage selbst ---------- */

// Gespeichertes ist fremde Eingabe: nur bekannte Werte übernehmen, Länge angleichen.
export function vorlageNormal(roh) {
  if (!roh || !Array.isArray(roh.zeilen)) return null;
  const wochen = Math.max(2, Math.min(26, Number(roh.wochen) || 10));
  const zeilen = roh.zeilen.filter((z) => z && typeof z === "object").slice(0, 30).map((z) => ({
    name: String(z.name || "").trim().slice(0, 60),
    gewerk: z.gewerk === "elek" ? "elek" : "mech",
    werte: Array.from({ length: wochen }, (_, w) => (Array.isArray(z.werte) && CODES.includes(z.werte[w]) ? z.werte[w] : "T")),
  }));
  if (!zeilen.length) return null;
  return { start: gueltigesDatum(roh.start) ? montagKey(roh.start) : "", wochen, zeilen };
}
export function vorlageAusEintraegen(entries) {
  const e = (entries || []).find((x) => x && x.category === VORLAGE_KATEGORIE && x.id === VORLAGE_ID);
  return e ? vorlageNormal(e) : null;
}
// name und date braucht jeder Eintrag (Lade-Filter der App); date = Start-Woche.
export function vorlageEintrag(v) {
  return { id: VORLAGE_ID, category: VORLAGE_KATEGORIE, name: "Schicht-Vorlage", date: v.start, start: v.start, wochen: v.wochen, zeilen: v.zeilen.map((z) => ({ name: z.name, gewerk: z.gewerk, werte: z.werte.slice() })) };
}
// Ausgangs-Vorschlag, solange nichts gespeichert ist: der bestätigte 10-Wochen-Takt,
// im Gewerk je zwei Wochen versetzt, Elektriker eine Woche hinter den Mechanikern.
// Die Reihenfolge der Leute ist nur ein Platzhalter - wer wo steht, legt der Leiter fest.
export function vorlageVorschlag(team, start) {
  const zeilen = [];
  ["mech", "elek"].forEach((g) => {
    const leute = (team || []).filter((m) => m.rolle === g).map((m) => m.name);
    for (let k = 0; k < Math.max(5, leute.length); k++) {
      const versatz = 2 * k + (g === "elek" ? 1 : 0);
      zeilen.push({ name: leute[k] || "", gewerk: g, werte: GRUNDTAKT.map((_, w) => GRUNDTAKT[(((w - versatz) % 10) + 10) % 10]) });
    }
  });
  return { start: gueltigesDatum(start) ? montagKey(start) : "", wochen: 10, zeilen };
}
// Gewerk einer Zeile: Mechaniker und Elektriker behalten ihr eigenes; wer sonst in der
// Zeile steht (ein Azubi, der schon mitläuft), zählt mit dem Gewerk der Zeile.
const gewerkVon = (zeile, rolleVon) => { const r = zeile.name ? rolleVon.get(zeile.name) : ""; return r === "mech" || r === "elek" ? r : zeile.gewerk; };
/* Das Team so, wie es die Regel sehen soll (Roberto 15.12.: „Ich möchte, dass Xaver ab
   März mit einfließt in den Schichtplan für den Elektriker" - Xaver steht im Team noch
   als Azubi). Wer in der Vorlage in einer Elektriker-Zeile steht, zählt für die Regel
   als Elektriker, ohne dass jemand seine Rolle in den Einstellungen umstellen muss. */
export function teamMitVorlage(team, v) {
  if (!v) return team || [];
  const gewerk = new Map();
  v.zeilen.forEach((z) => { if (z.name && !gewerk.has(z.name)) gewerk.set(z.name, z.gewerk); });
  return (team || []).map((m) => (!istStamm(m) && gewerk.has(m.name) ? { ...m, rolle: gewerk.get(m.name) } : m));
}

/* Text-Format - dasselbe, das die Vorlage-Seite mit „Als Text kopieren" ausgibt:
     Name (Mechaniker): B N T T FW S T T T F
   Unbekannte Namen (z. B. „Elektriker 5") werden zu einer Zeile ohne Mitarbeiter;
   ein Azubi aus dem Team bleibt mit Namen stehen und bekommt das Gewerk aus der Klammer. */
export function vorlageAlsText(v) {
  const zaehler = { mech: 0, elek: 0 };
  const zeilen = [`Schichtplan-Vorlage, Takt ${v.wochen} Wochen` + (v.start ? `, Woche 1 ab ${v.start}` : "")];
  v.zeilen.forEach((z) => { zaehler[z.gewerk]++; zeilen.push(`${z.name || GEWERK_NAME[z.gewerk] + " " + zaehler[z.gewerk]} (${GEWERK_NAME[z.gewerk]}): ${z.werte.join(" ")}`); });
  zeilen.push("Legende: T Tag, F Früh, FW Früh + Bereitschaft Sa/So, S Spät, B Spät + B, N Nacht");
  return zeilen.join("\n");
}
export function vorlageAusText(text, team, start) {
  const rolleVon = new Map((team || []).map((m) => [m.name, m.rolle]));
  const zeilen = [];
  String(text || "").split(/\r?\n/).forEach((roh) => {
    const m = /^\s*(.+?)\s*(?:\((Mechaniker|Elektriker)\))?\s*:\s*((?:FW|[TFSBN])(?:[\s,;]+(?:FW|[TFSBN]))*)\s*$/.exec(roh);
    if (!m) return;
    const bekannt = rolleVon.has(m[1]);
    const gewerk = istStamm({ rolle: rolleVon.get(m[1]) }) ? rolleVon.get(m[1]) : m[2] === "Elektriker" || /^Elektriker\b/.test(m[1]) ? "elek" : "mech";
    zeilen.push({ name: bekannt ? m[1] : "", gewerk, werte: m[3].split(/[\s,;]+/) });
  });
  if (!zeilen.length) return null;
  const wochen = Math.max(...zeilen.map((z) => z.werte.length));
  const ab = /Woche 1 ab (\d{4}-\d{2}-\d{2})/.exec(String(text || ""));
  zeilen.sort((a, b) => (a.gewerk === "mech" ? 0 : 1) - (b.gewerk === "mech" ? 0 : 1));
  return vorlageNormal({ start: ab ? ab[1] : start, wochen, zeilen });
}

// Welche Woche des Takts ist die Woche mit diesem Montag? (UTC, damit die Sommerzeit keine Woche verschiebt)
export function taktWoche(v, montagIso) {
  const utc = (iso) => Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)));
  const diff = Math.round((utc(montagIso) - utc(v.start)) / (7 * 86400000));
  return ((diff % v.wochen) + v.wochen) % v.wochen;
}

/* ---------- Die Regel ---------- */

/* leute: [{rolle, stand}] - stand ist eine Wechselschicht oder etwas anderes.
   Ergebnis: Liste der Verstöße im Klartext (leer = Woche passt). */
export function regelVerstoesse(leute) {
  const auf = (wert, rolle) => leute.filter((p) => istStamm(p) && p.stand === wert && (!rolle || p.rolle === rolle));
  const t = [];
  const fE = auf("Früh", "elek").length, fM = auf("Früh", "mech").length;
  if (fE !== 1) t.push(fE ? `Früh: ${fE} Elektriker` : "Früh: kein Elektriker");
  if (fM !== 1) t.push(fM ? `Früh: ${fM} Mechaniker` : "Früh: kein Mechaniker");
  const nacht = auf("Nacht"), spaet = auf("Spät"), spaetB = auf("Spät mit B");
  if (nacht.length !== 1) t.push(nacht.length ? `Nacht ${nacht.length}×` : "Nacht fehlt");
  if (spaet.length !== 1) t.push(spaet.length ? `Spät ${spaet.length}×` : "Spät fehlt");
  if (spaetB.length !== 1) t.push(spaetB.length ? `Spät mit B ${spaetB.length}×` : "Spät mit B fehlt");
  if (nacht.length === 1) {
    const g = nacht[0].rolle, anderes = g === "mech" ? "elek" : "mech";
    if (spaet.length === 1 && spaet[0].rolle !== g) t.push(`Spät: ${GEWERK_NAME[g]} nötig (wie Nacht)`);
    if (spaetB.length === 1 && spaetB[0].rolle !== anderes) t.push(`Spät mit B: ${GEWERK_NAME[anderes]} nötig`);
  }
  return t;
}
// Die Vorlage selbst prüfen: je Woche des Takts die Verstöße (unbesetzte Zeilen zählen mit -
// die Vorlage beschreibt den Soll-Zustand, nicht wer gerade fehlt).
export function vorlagePruefen(v, team) {
  const rolleVon = new Map((team || []).map((m) => [m.name, m.rolle]));
  return Array.from({ length: v.wochen }, (_, w) => {
    const leute = v.zeilen.map((z) => ({ rolle: gewerkVon(z, rolleVon), stand: CODE_WERT[z.werte[w]] }));
    const nacht = leute.find((p) => p.stand === "Nacht");
    return { verstoesse: regelVerstoesse(leute), nachtGewerk: nacht ? nacht.rolle : null };
  });
}

/* ---------- Den Plan lesen ---------- */

/* Alle Schicht-Einträge einmal sortiert ablegen - gefragt wird je Woche und
   Person, das soll bei 4000 Einträgen kein Suchen in der Liste sein. */
export function schichtIndex(entries) {
  const tag = new Map(), woche = new Map();
  (entries || []).forEach((e) => {
    if (!e || e.category !== "SCHICHT") return;
    if (e.scope === "tag" && e.date) tag.set(e.name + "|" + e.date, e);
    else if (e.scope === "woche" && e.woche) woche.set(e.name + "|" + e.woche, e);
  });
  return { tag, woche };
}
/* Eine Woche lesen: je Person der Stand Mo-Fr.
   stand: eine Wechselschicht (mehr als die Hälfte der Arbeitstage), "abwesend"
          (mehr als die Hälfte Urlaub/Krank/Schule/…) oder "" = Tagschicht.
   hand:  mindestens ein Eintrag Mo-Fr stammt von Hand (keine Fortschreib-Marke)
          oder es gibt einen Wochen-Eintrag - dann gehört die Woche dem Planer. */
export function wocheLesen(index, team, montag, feiertage) {
  const tage = [0, 1, 2, 3, 4].map((i) => { const key = tagKey(addDays(montag, i)); return { key, feiertag: istFeiertag(feiertage, key) }; });
  const arbeitstage = tage.filter((t) => !t.feiertag);
  const iw = isoWoche(montag);
  const personen = (team || []).map((m) => {
    const wochenEintrag = index.woche.get(m.name + "|" + iw.key) || null;
    const proTag = arbeitstage.map((t) => {
      const e = index.tag.get(m.name + "|" + t.key) || null;
      const roh = e ? e.wert : (wochenEintrag ? wochenEintrag.wert : "");
      return { key: t.key, wert: roh === "-" ? "" : (roh || ""), eintrag: e, marke: !!(e && e.fortgeschrieben) };
    });
    const zaehl = {}; let abwesend = 0;
    proTag.forEach((t) => {
      if (!t.wert) return;
      if (WECHSELSCHICHTEN.includes(t.wert)) zaehl[t.wert] = (zaehl[t.wert] || 0) + 1; else abwesend++;
    });
    const spitze = Object.entries(zaehl).sort((a, b) => b[1] - a[1])[0];
    let stand = "";
    if (spitze && spitze[1] * 2 > proTag.length) stand = spitze[0];
    else if (abwesend * 2 > proTag.length) stand = "abwesend";
    const hand = !!wochenEintrag || proTag.some((t) => t.eintrag && !t.marke);
    return { name: m.name, rolle: m.rolle || "", stand, hand, proTag };
  });
  return { montag: tagKey(montag), jahr: iw.jahr, kw: iw.kw, tage, arbeitstage, personen };
}
// Verstöße einer Woche im Plan, als ein Text ("" = passt).
export function wocheVerstossText(woche) {
  return regelVerstoesse(woche.personen).join(" · ");
}

/* ---------- Nach Vorlage planen ---------- */

/* von/bis: ISO-Daten (ganze Wochen ab dem Montag von `von`). Ergebnis je Woche:
   die Änderungen je Person (neue Einträge, zu löschende Ids), was von Hand
   abweicht und bleibt, welche Schichten offen sind (Zeile ohne Mitarbeiter),
   und die Verstöße vorher/nachher. Geändert wird hier nichts - das Eintragen
   macht die Oberfläche mit EINEM Speichern. */
export function nachVorlagePlanen(entries, teamRoh, v, { von, bis, heute, feiertage }) {
  const team = teamMitVorlage(teamRoh, v); // ein Azubi in einer Elektriker-Zeile zählt als Elektriker
  const index = schichtIndex(entries);
  const imTeam = new Map((team || []).map((m) => [m.name, m]));
  const rolleVon = new Map((team || []).map((m) => [m.name, m.rolle]));
  const wochen = [];
  const summen = { wochen: 0, mitAenderung: 0, aenderungen: 0, neu: 0, weg: 0, verletztVorher: 0, verletztNachher: 0, offeneSchichten: 0 };
  const neuerEintrag = (name, key, wert) => ({ id: `schicht-t|${name}|${key}`, date: key, category: "SCHICHT", name, scope: "tag", wert, fortgeschrieben: heute, vorlage: heute });
  const ende = datum(bis);
  for (let mo = montagVon(von); mo <= ende; mo = addDays(mo, 7)) {
    const w = wocheLesen(index, team, mo, feiertage);
    const tw = taktWoche(v, w.montag);
    const personVon = new Map(w.personen.map((p) => [p.name, p]));
    const standNach = new Map(w.personen.map((p) => [p.name, p.stand]));
    const aenderungen = [], handBleibt = [], offen = [], vertretung = [];
    const gesehen = new Set();
    // 1. Durchgang: Zeilen den Leuten zuordnen; wer von Hand vom Takt abweicht (Urlaub
    //    statt Früh), macht seine Schicht frei - die Woche selbst gehört dem Planer.
    const freiGeworden = [];
    const zeilen = v.zeilen.map((z) => {
      const code = z.werte[tw], soll = CODE_WERT[code];
      const p = z.name && imTeam.has(z.name) && !gesehen.has(z.name) ? personVon.get(z.name) : null;
      if (p) gesehen.add(z.name);
      if (p && p.hand && p.stand !== soll) {
        handBleibt.push({ person: p.name, ist: p.stand, soll });
        if (WECHSELSCHICHTEN.includes(soll)) freiGeworden.push({ wert: soll, gewerk: p.rolle, person: p.name });
      }
      return { z, code, soll, p };
    });
    zeilen.forEach(({ z, code, soll, p }) => {
      if (!p) {
        // Zeile ohne Mitarbeiter (oder Name doppelt/nicht mehr im Team): nichts eintragen, aber melden.
        if (code !== "T") offen.push({ gewerk: gewerkVon(z, rolleVon), wert: soll, code });
        return;
      }
      if (p.hand) return;
      // Urlaubsvertretung (Roberto 09.12.: „T Kranich macht nur eine urlaubsvertretung"):
      // Steht jemand aus demselben Gewerk schon auf genau der Schicht, die ein Kollege
      // wegen Urlaub nicht antritt, bleibt seine Woche - auch wenn die Einträge noch
      // die Fortschreib-Marke tragen. Sonst risse das Eintragen die Lücke wieder auf.
      if (p.stand !== soll) {
        const vi = freiGeworden.findIndex((f) => f.wert === p.stand && f.gewerk === p.rolle);
        if (vi >= 0) { vertretung.push({ person: p.name, fuer: freiGeworden[vi].person, wert: p.stand }); freiGeworden.splice(vi, 1); return; }
      }
      const neu = [], weg = [];
      p.proTag.forEach((t) => {
        if (t.wert === soll && (t.eintrag || !soll)) return;
        if (t.eintrag) weg.push(t.eintrag.id);
        if (soll) neu.push(neuerEintrag(p.name, t.key, soll));
      });
      // Bereitschaft am Wochenende gehört zur Früh-Woche mit „+ WE"; nur Fortgeschriebenes
      // oder Leeres anfassen, ein von Hand gesetzter Samstag bleibt.
      [5, 6].forEach((i) => {
        const key = tagKey(addDays(mo, i));
        const e = index.tag.get(p.name + "|" + key) || null;
        const will = code === "FW" ? "Bereits." : "";
        if ((e && !e.fortgeschrieben) || (e ? e.wert : "") === will) return;
        if (e) weg.push(e.id);
        if (will) neu.push(neuerEintrag(p.name, key, will));
      });
      if (!neu.length && !weg.length) return;
      standNach.set(p.name, w.arbeitstage.length ? soll : p.stand);
      aenderungen.push({ person: p.name, rolle: p.rolle, von: p.stand, nach: soll, code, neu, weg, nurTage: p.stand === soll });
    });
    // Wer NICHT in der Vorlage steht, hat keine fortgeschriebenen Schichten (Roberto 15.12.:
    // „mir einmal zu zeigen, wie der Schichtplan aussieht, ohne mich" - das Fortschreiben vom
    // 06.11. hatte ihn selbst für 2027 mit acht Schichtwochen eingetragen). Entfernt werden
    // nur Einträge mit Fortschreib-Marke und nur Schichten/Bereitschaft; von Hand bleibt.
    w.personen.forEach((p) => {
      if (gesehen.has(p.name) || p.hand) return;
      const weg = p.proTag.filter((t) => t.eintrag && WECHSELSCHICHTEN.includes(t.wert)).map((t) => t.eintrag.id);
      [5, 6].forEach((i) => { const e = index.tag.get(p.name + "|" + tagKey(addDays(mo, i))) || null; if (e && e.fortgeschrieben && e.wert === "Bereits.") weg.push(e.id); });
      if (!weg.length) return;
      standNach.set(p.name, "");
      aenderungen.push({ person: p.name, rolle: p.rolle, von: p.stand, nach: "", code: "T", neu: [], weg, nurTage: p.stand === "", ohneZeile: true });
    });
    const vorher = regelVerstoesse(w.personen);
    const nachher = regelVerstoesse(w.personen.map((p) => ({ rolle: p.rolle, stand: standNach.get(p.name) })));
    summen.wochen++;
    if (aenderungen.length) summen.mitAenderung++;
    summen.aenderungen += aenderungen.length;
    aenderungen.forEach((a) => { summen.neu += a.neu.length; summen.weg += a.weg.filter((id) => !a.neu.some((n) => n.id === id)).length; });
    if (vorher.length) summen.verletztVorher++;
    if (nachher.length) summen.verletztNachher++;
    summen.offeneSchichten += offen.length;
    wochen.push({ montag: w.montag, jahr: w.jahr, kw: w.kw, taktWoche: tw + 1, aenderungen, handBleibt, vertretung, offen, vorher, nachher, nurFeiertage: !w.arbeitstage.length });
  }
  return { von: montagKey(von), bis, wochen, summen };
}

/* Die gewählten Wochen auf die Einträge anwenden (reine Funktion): Altes der
   betroffenen Tage raus, Neues rein. Von Hand Geplantes steht nie in den Listen. */
export function planAnwenden(entries, wochen) {
  const weg = new Set(), neu = [];
  wochen.forEach((w) => w.aenderungen.forEach((a) => { a.weg.forEach((id) => weg.add(id)); a.neu.forEach((e) => { weg.add(e.id); neu.push(e); }); }));
  return [...entries.filter((e) => !weg.has(e.id)), ...neu];
}

// Test-Zugang (harte-120): die reine Rechenlogik direkt messbar machen
if (typeof window !== "undefined") window.__wkVorlageTest = { teamMitVorlage, vorlageNormal, vorlageAusEintraegen, vorlageEintrag, vorlageVorschlag, vorlageAlsText, vorlageAusText, taktWoche, regelVerstoesse, vorlagePruefen, schichtIndex, wocheLesen, nachVorlagePlanen, planAnwenden };
