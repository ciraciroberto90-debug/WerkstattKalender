/* Personalisierter Jahres-Schichtplan (Roll-out 96).

   Roberto 15.12.: „ich benötige nun für jeden MA einzeln einen Schichtplan als PDF zum
   Ausdrucken (Jahresplan) im Querformat, so dass jeder seine Schichten farblich sieht und
   die Schichten anderer grau" - und nach der Wahl der Vorlage: „Das Ganze muss es als
   Button für Verwalter geben im Cockpit … Somit können auch Änderungen, die sich vor
   Neujahr ergeben, immer neu ausgedruckt werden und ich muss nicht immer neu prompten."

   Das Blatt (A4 quer, immer eine Seite je Mitarbeiter): zwölf Monate als Spalten, die Tage
   untereinander, jede Kalenderwoche mit durchgezogener blauer Leiste. Die eigene Schicht
   färbt die ganze Tages-Kachel; daneben stehen als Kürzel die Kollegen, die an dem Tag in
   welcher Schicht sind. Feiertage stehen mit Namen in der Kachel.

   Bewusst NICHT auf dem Blatt (Roberto 15.12.: „Urlaub wird in diesem Plan gar nicht
   erfasst, das passiert nur im Cockpit. Das ist der reguläre Jahresplan, den bekommt jeder
   am Jahresanfang."): Urlaub, Krank, Schule … - solche Tage bleiben leer wie Tagschicht.
   Verworfen (gemessen 15.12.): an Urlaubstagen die Schicht aus der Vorlage zeigen - dann
   stehen der Urlauber UND seine von Hand eingetragene Vertretung in derselben Schicht.

   Dieses Modul rechnet nur (kein React, kein Speichern); Namen stehen hier keine - die
   Kürzel der Kollegen entstehen beim Aufruf aus dem Team. */
import { vorlageAusEintraegen, teamMitVorlage, schichtIndex, isoWoche } from "./schichtvorlage.js";

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const WT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const pad = (n) => String(n).padStart(2, "0");
const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Nur diese Werte sind Schichten des Jahresplans; alles andere im Schichtplan ist Abwesenheit.
export const PLAN_SCHICHTEN = ["Früh", "Spät mit B", "Spät", "Nacht", "Bereits."];
const WECHSEL = ["Früh", "Spät mit B", "Spät", "Nacht"];
const IST_PLAN = new Set(PLAN_SCHICHTEN);
/* Farben der eigenen Schichten: Früh, Spät und Nacht wie im Programm. „Spät mit B" ist hier
   dunkler als Spät und die Bereitschaft am Wochenende orange - im Programm sind beide vom
   Nachbarn kaum zu unterscheiden, auf dem Blatt des Mitarbeiters dürfen sie nicht untergehen. */
const FARBE = { "Früh": ["#F0C230", "#2B2200"], "Spät": ["#1F7A3D", "#fff"], "Spät mit B": ["#14522A", "#fff"], "Nacht": ["#2F6690", "#fff"], "Bereits.": ["#D9730D", "#fff"] };
const KURZ = { "Früh": "F", "Spät": "S", "Spät mit B": "SB", "Nacht": "N", "Bereits.": "B" };
const GEWERK = { mech: "Mechaniker", elek: "Elektriker", azubi: "Azubi" };

/* Wer bekommt ein Blatt und steht als Kollege in den Kacheln: Mechaniker und Elektriker
   (auch wer nur über die Vorlage als solcher zählt), dazu jeder, der im gewählten Jahr
   mindestens eine Schicht im Plan hat - sonst fehlte auf dem Blatt jemand, der im Cockpit
   in der Schicht steht.
   Kürzel: Anfangsbuchstaben von Vor- und Nachname, bei nur einem Wort die ersten zwei
   Buchstaben; ist das schon vergeben, die ersten drei des letzten Worts, notfalls mit Zahl. */
export function jahresplanLeute(team, entries, jahr) {
  const mitSchicht = new Set();
  (entries || []).forEach((e) => {
    if (!e || e.category !== "SCHICHT" || !IST_PLAN.has(e.wert)) return;
    const wann = e.scope === "woche" ? e.woche : e.date;
    if (String(wann || "").startsWith(String(jahr))) mitSchicht.add(e.name);
  });
  const leute = teamMitVorlage(team || [], vorlageAusEintraegen(entries))
    .filter((m) => m && m.name && (m.rolle === "mech" || m.rolle === "elek" || mitSchicht.has(m.name)));
  const vergeben = new Set();
  return leute.map((m) => {
    const w = String(m.name).trim().split(/\s+/);
    let k = w.length > 1 ? (w[0][0] + w[1][0]).toUpperCase() : String(m.name).trim().slice(0, 2);
    if (vergeben.has(k)) k = w[w.length - 1].slice(0, 3);
    for (let n = 2; vergeben.has(k); n++) k = w[w.length - 1].slice(0, 2) + n;
    vergeben.add(k);
    return { name: m.name, rolle: m.rolle || "", kuerzel: k };
  });
}

const CSS = `@page{size:A4 landscape;margin:8mm} *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{margin:0;padding:0} body{font-family:"Segoe UI",Arial,sans-serif;color:#22262B;background:#fff}
.blatt{width:281mm;height:193mm;overflow:hidden;position:relative;break-after:page;page-break-after:always} .blatt:last-child{break-after:auto;page-break-after:auto}
@media screen{body{padding:8mm} .blatt+.blatt{margin-top:16mm}}
.kopf{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.6mm solid #1E2761;padding-bottom:1.2mm;margin-bottom:2mm}
h1{font-size:17pt;margin:0;color:#1E2761;font-weight:800;line-height:1.1} h1 span{color:#B6BDC4;font-weight:400}
.unter{font-size:8.5pt;color:#5B6572;margin-top:.6mm;white-space:nowrap} .zahl{white-space:nowrap;font-size:8.5pt;text-align:right;color:#22262B;line-height:1.35} .zahl b{font-size:11pt;color:#1E2761} .zahl i{display:inline-block;width:2.5mm} .zahl small{color:#8A9099;font-size:7pt}
.chip{display:inline-block;border-radius:.8mm;padding:.1mm 1.6mm;font-weight:800;font-size:7pt;line-height:1.5}
.leg{font-size:7.2pt;line-height:1.55;color:#5B6572;position:absolute;left:0;right:0;bottom:0;white-space:nowrap}
/* Die Kürzel-Zeile darf umbrechen: bei einem größeren Team wächst die Legende nach oben, statt rechts abgeschnitten zu werden. */
.leg .kz{font-size:6.7pt;white-space:normal}
/* Alle Rahmen in ganzen Pixeln (1px = 0,26 mm): der Browser rundet Rahmenbreiten ohnehin auf ganze Pixel ab. */
.jw{display:flex;gap:.5mm;align-items:flex-start}
.jw .mo{flex:none;width:22.95mm;border:2px solid #1E2761;background:#fff}
.jw .mk{height:5.8mm;line-height:5.5mm;background:#1E2761;color:#fff;font-size:8pt;font-weight:800;text-align:center;text-transform:uppercase;letter-spacing:.03em}
/* Die KW-Leiste läuft von oben bis unten durch; der weiße Spalt zwischen zwei Wochen bleibt bei den Kacheln (Roberto 15.12.). */
.jw .wo{display:flex}
.jw .kw{flex:none;width:1.9mm;background:#1E2761;color:#fff;font-size:4.1pt;font-weight:800;text-align:center;line-height:4.8mm;letter-spacing:-.03em;padding-top:calc(.6mm + 2px)} .jw .mk+.wo .kw{padding-top:2px}
.jw .tgs{flex:1;min-width:0;background:#B4BAC2;border-top:2px solid #1E2761;border-bottom:2px solid #1E2761;margin-top:.6mm} .jw .mk+.wo .tgs{margin-top:0}
.jw .tg{display:flex;height:4.9mm;background:#fff;border-top:1px solid #B4BAC2} .jw .tg:first-child{height:calc(4.9mm - 1px);border-top:0}
.jw .tt{flex:none;width:6.5mm;height:100%;overflow:hidden;border-right:1px solid #B4BAC2;display:flex;align-items:center;justify-content:space-between;padding:0 .4mm}
.jw .ko{flex:1;min-width:0;height:100%;overflow:hidden;padding:0 .15mm 0 .4mm;white-space:nowrap;color:#5B6168;font-weight:600;font-size:4.6pt;line-height:2.1mm;display:grid;align-content:center}
.jw .ko.k4{grid-template-columns:1fr 4.75mm;column-gap:.3mm} .jw .ko p{margin:0} .jw .ko p b{display:inline-block;width:1.5mm;color:#22262B;font-weight:800} .jw .ko.k4 p:nth-child(even) b{width:2.3mm}
/* Mehr Kollegen in einer Schicht, als das Raster fasst (Vertretung, Sonderbesetzung): alles in einem Fluss, kleiner - nichts wird abgeschnitten. */
.jw .ko.kd{white-space:normal;font-size:3.8pt;line-height:1.5mm} .jw .ko.kd p b{display:inline;width:auto}
.jw .tg.ws{background:#E6E9EC;color:#5B6168}
.jw .tg.ft:not([style]){background:#FBE9E7} .jw .tg.ft:not([style]) .tt{color:#B23A34} .jw .tg.ws.ft:not([style]){background:#F3D3CE}
.jw .tg[style] .ko,.jw .tg[style] .ko p b{color:inherit} .jw .tg[style] .ko p{opacity:.92}
.jw .ko.kf{white-space:normal;color:#B23A34;font-weight:700;font-size:4.3pt;line-height:1.9mm} .jw .ko.kf span{color:#5B6168;font-weight:600;white-space:nowrap} .jw .tg[style] .ko.kf span{color:inherit}
.jw .wt{display:flex;flex-direction:column;font-size:6.2pt;font-weight:800;line-height:2.2mm} .jw .wt small{font-size:3.9pt;font-weight:600;line-height:1.45mm}
.jw strong{font-size:6.6pt;font-weight:800;line-height:1}`;

const chip = (w, text) => `<span class="chip" style="background:${FARBE[w][0]};color:${FARBE[w][1]}">${text}</span>`;

/* Das Dokument: je gewähltem Mitarbeiter ein Blatt.
   jahr      - Kalenderjahr
   personen  - Namen, für die ein Blatt entsteht (Reihenfolge = Druckreihenfolge)
   team      - Team aus den Einstellungen [{name, rolle}]
   entries   - alle Einträge (gelesen werden nur die Schichten und die Vorlage)
   feiertage - Map Datum → Name für dieses Jahr (wie das Programm sie rechnet, samt eigener freier Tage)
   stand     - Datum des Ausdrucks als Text */
export function jahresplanHtml({ jahr, personen, team, entries, feiertage, stand }) {
  const leute = jahresplanLeute(team, entries, jahr);
  const index = schichtIndex(entries);
  const ft = feiertage && feiertage.get ? feiertage : new Map();
  // Tages-Eintrag schlägt Wochen-Eintrag (der gilt nur Mo-Fr); "-" heißt: an dem Tag keine Schicht.
  const wert = (name, x) => {
    const tag = index.tag.get(name + "|" + key(x));
    let w = tag ? tag.wert : "";
    if (!tag && x.getDay() >= 1 && x.getDay() <= 5) { const wo = index.woche.get(name + "|" + isoWoche(x).key); w = wo ? wo.wert : ""; }
    return IST_PLAN.has(w) ? w : "";
  };
  // Zählung im Kopf: je Kalenderwoche des Jahres die Schicht, die an mehr als der Hälfte der Arbeitstage steht.
  const zaehlung = (name) => {
    const z = { "Früh": 0, "Spät mit B": 0, "Spät": 0, "Nacht": 0, we: 0 };
    let mo = new Date(jahr, 0, 4); mo = plus(mo, -((mo.getDay() + 6) % 7));
    for (; isoWoche(mo).jahr === jahr; mo = plus(mo, 7)) {
      const n = {}; let arbeitstage = 0;
      for (let i = 0; i < 5; i++) { const x = plus(mo, i); if (ft.has(key(x))) continue; arbeitstage++; const w = wert(name, x); if (w) n[w] = (n[w] || 0) + 1; }
      const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
      if (top && top[1] * 2 > arbeitstage && z[top[0]] !== undefined) z[top[0]]++;
      if ([5, 6].some((i) => wert(name, plus(mo, i)) === "Bereits.")) z.we++;
    }
    return z;
  };

  const blatt = (p) => {
    const andere = leute.filter((q) => q.name !== p.name);
    const wer = (s, x) => andere.filter((q) => wert(q.name, x) === s).map((q) => esc(q.kuerzel));
    const stelle = (s, liste) => `<p>${liste.length ? `<b>${KURZ[s]}</b>${liste.join(" ")}` : ""}</p>`;
    let h = `<div class="jw">`;
    for (let m = 0; m < 12; m++) {
      h += `<div class="mo" data-monat="${m + 1}"><div class="mk">${MONATE[m]}</div>`;
      for (let t = 1; new Date(jahr, m, t).getMonth() === m; t++) {
        const x = new Date(jahr, m, t), wt = x.getDay(), we = wt === 0 || wt === 6, k = key(x), frei = ft.has(k), w = wert(p.name, x);
        if (t === 1 || wt === 1) h += `${t > 1 ? "</div></div>" : ""}<div class="wo"><div class="kw">${isoWoche(x).kw}</div><div class="tgs">`;
        const st = w ? ` style="background:${FARBE[w][0]};color:${FARBE[w][1]}"` : "";
        h += `<div class="tg${we ? " ws" : ""}${frei ? " ft" : ""}" data-tag="${k}"${w ? ` data-schicht="${esc(w)}"` : ""}${st}><div class="tt"><span class="wt"><small>${WT[wt]}</small>${t}</span><strong>${w ? KURZ[w] : ""}</strong></div>`;
        const bereit = we ? wer("Bereits.", x) : [];
        const listen = we ? [] : WECHSEL.map((s) => wer(s, x));
        if (frei && (we || !listen.some((l) => l.length))) {
          // Feiertag: der Name steht in der Kachel (Roberto 15.12.: „füge wirklich namentlich die Feiertage ein");
          // am Wochenende davor noch, wer Bereitschaft hat. Ist an einem Feiertag unter der Woche doch jemand
          // eingeteilt, bleibt es bei den Kürzeln - die Kachel ist dann trotzdem rot.
          h += `<div class="ko kf"><p>${bereit.length ? `<span><b>B</b>${bereit.join(" ")}</span> ` : ""}${esc(ft.get(k))}</p></div>`;
        } else if (we) {
          h += `<div class="ko k1">${stelle("Bereits.", bereit)}</div>`;
        } else {
          // Das Raster fasst links (Früh, Spät) zwei Kürzel, rechts (Spät mit B, Nacht) eines - gemessen an der
          // Zeichenzahl, weil ein Ausweich-Kürzel drei Buchstaben haben kann.
          const lang = listen.map((l) => l.join(" ").length);
          if (lang[0] > 6 || lang[2] > 6 || lang[1] > 2 || lang[3] > 3) {
            h += `<div class="ko kd"><p>${WECHSEL.map((s, i) => (listen[i].length ? `<b>${KURZ[s]}</b>&nbsp;${listen[i].join(" ")}` : "")).filter(Boolean).join(" ")}</p></div>`;
          } else {
            h += `<div class="ko k4">${WECHSEL.map((s, i) => stelle(s, listen[i])).join("")}</div>`;
          }
        }
        h += `</div>`;
      }
      h += `</div></div></div>`;
    }
    h += `</div>`;
    const z = zaehlung(p.name);
    const gewerk = GEWERK[p.rolle] ? GEWERK[p.rolle] + " · " : "";
    return `<div class="blatt" data-jahresplan="${esc(p.name)}"><div class="kopf"><div><h1>Schichtplan ${jahr} <span>·</span> ${esc(p.name)}</h1><div class="unter">${gewerk}Jahresplan · farbig = meine Schicht · daneben als Kürzel: die Kollegen an diesem Tag</div></div>
<div class="zahl"><b>${z["Früh"]}</b> Früh <i></i> <b>${z["Spät mit B"]}</b> Spät mit B <i></i> <b>${z["Spät"]}</b> Spät <i></i> <b>${z["Nacht"]}</b> Nacht <i></i> <b>${z.we}</b> Wochenenden Bereitschaft<br><small>Wochen im Jahr · Stand ${esc(stand || "")} · spätere Änderungen stehen im BTA-Cockpit</small></div></div>${h}
<div class="leg"><b>Meine Schichten:</b> ${chip("Früh", "F Früh")} ${chip("Spät mit B", "SB Spät mit Bereitschaft")} ${chip("Spät", "S Spät")} ${chip("Nacht", "N Nacht")} ${chip("Bereits.", "B Bereitschaft Sa/So")} &nbsp; weiß = Tagschicht &nbsp;&nbsp; <span style="background:#1E2761;color:#fff;padding:0 1mm;font-weight:800">12</span> blaue Leiste = Kalenderwoche (Mo–So) &nbsp; <b>grau</b> = Wochenende &nbsp; <span style="color:#B23A34;font-weight:800">rot</span> = Feiertag<br><span class="kz"><b>Kürzel:</b> <b style="color:#22262B">F</b> Früh · <b style="color:#22262B">SB</b> Spät mit Bereitschaft · <b style="color:#22262B">S</b> Spät · <b style="color:#22262B">N</b> Nacht · <b style="color:#22262B">B</b> Bereitschaft Sa/So${andere.length ? " &nbsp;·&nbsp; " + andere.map((q) => `<b style="color:#3A4048">${esc(q.kuerzel)}</b> ${esc(q.name)}`).join(" · ") : ""}</span></div></div>`;
  };

  const wen = (personen || []).map((n) => leute.find((q) => q.name === n)).filter(Boolean);
  const titel = `Schichtplan ${jahr}${wen.length === 1 ? " " + wen[0].name : ""}`;
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${esc(titel)}</title><style>${CSS}</style></head><body>${wen.map(blatt).join("")}</body></html>`;
}
