import React, { useState } from "react";

/* ---------- Morgenrunde-Kacheln (Roll-out 92, Robertos Auftrag vom 02.12.) ----------
   „Der Betriebsleiter klickt sich immer durchs Cockpit, bis er die Störberichte der
   letzten Schichten offen hat“ - das soll ein Klick auf der Übersicht sein.
   Robertos Vorgaben aus den Vorlage-Runden (doku/vorlage-morgenrunde.html):
     - oben eine kleine Übersicht, darunter zwei große Kacheln
     - „die Kacheln dürfen nicht so viel Input enthalten“: EINE Überschrift, EIN Wert
     - „sichtbar klickbar“: Pfeil, Schatten, hebt sich unter der Maus (index.css, wk-mr-…)
     - „Kacheln etwas schmaler“: der Block bleibt bei MAX_BREITE stehen und füllt
       einen breiten Bildschirm nicht bis zum Rand
   Der Baustein liest nur: gerechnet wird in WerkstattKalender.jsx (dort liegen die
   Bestände), hier wird gezeichnet. Gespeichert wird nichts - auch welche Liste
   gerade offen ist, vergisst der Baustein beim Verlassen der Übersicht. */
const BLAU = "#1E2761", ROT = "#B23A34", GRUEN = "#1F7A3D", GRAU = "#5B6572";
const MAX_BREITE = "1040px";
export const SCHICHT_FARBE = { "Früh": "#E0B02A", "Spät": "#2E8B57", "Nacht": "#2F6690" };

// Ausfallzeit IMMER in Minuten - so steht sie überall im Cockpit und auf dem
// Schichtbericht (Robertos Wunsch: „durchgängig Minuten“). Die Vorlage zeigte
// „1 h 35 min“; zwei Schreibweisen für dieselbe Zahl wären in der Runde ein Stolperstein.
export const minutenLang = (m) => `${Math.max(0, Math.round(Number(m) || 0))} min`;

// Ein langer Anlagenname soll lesbar bleiben statt abgeschnitten zu werden:
// Die Schrift wird kleiner, die schmale Kachel bleibt schmal.
const wertSchrift = (text) => { const n = String(text).length; return n <= 9 ? "24px" : n <= 15 ? "18px" : "14.5px"; };

function Zeile({ b, farbe, auf, onKlick }) {
  const rand = b.offen ? ROT : farbe;
  return (
    <>
      <button
        type="button"
        className="wk-mr-kachel"
        data-m-zeile={b.id}
        aria-expanded={auf}
        onClick={onKlick}
        style={{ width: "100%", display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto 26px", gap: "14px", alignItems: "center", padding: "11px 14px 11px 18px", marginBottom: auf ? 0 : "8px",
          borderLeft: `6px solid ${rand}`, borderRadius: auf ? "12px 12px 0 0" : "12px", ...(auf ? { borderTopColor: BLAU, borderRightColor: BLAU, borderBottomColor: BLAU } : {}) }}
      >
        <span style={{ minWidth: 0 }}>
          <span style={{ fontSize: "16px", fontWeight: 900 }}>{b.anlage}</span>
          {b.teil && <span style={{ color: GRAU, fontWeight: 600 }}> · {b.teil}</span>}
          {b.neben && <span style={{ color: "#8A9099", fontSize: "12.5px", marginLeft: "8px" }}>{b.neben}</span>}
          <span style={{ display: "block", color: "#4B5259", marginTop: "1px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: auf ? "normal" : "nowrap" }}>{b.was}</span>
        </span>
        <span data-m-dauer style={{ fontSize: "16px", fontWeight: 900, whiteSpace: "nowrap", color: b.offen ? ROT : "#22262B" }}>{b.offen ? "offen" : b.min ? minutenLang(b.min) : "kein Ausfall"}</span>
        <span className="wk-mr-pfeil" aria-hidden="true" style={{ position: "static", width: "26px", height: "26px", fontSize: "15px", ...(auf ? { backgroundColor: BLAU, color: "#fff", transform: "rotate(90deg)" } : {}) }}>›</span>
      </button>
      {auf && (
        <dl data-m-mehr={b.id} style={{ backgroundColor: "#fff", border: `1.5px solid ${BLAU}`, borderTop: 0, borderLeft: `6px solid ${BLAU}`, borderRadius: "0 0 12px 12px", padding: "10px 18px 12px", margin: "0 0 8px", display: "grid", gridTemplateColumns: "96px minmax(0, 1fr)", gap: "4px 10px", fontSize: "14px" }}>
          {b.ursache && (<><dt style={{ color: "#8A9099" }}>Ursache</dt><dd style={{ margin: 0 }}>{b.ursache}</dd></>)}
          {b.getan && (<><dt style={{ color: "#8A9099" }}>Getan</dt><dd style={{ margin: 0 }}>{b.getan}</dd></>)}
          {b.tun && (<><dt style={{ color: "#8A9099" }}>Noch zu tun</dt><dd style={{ margin: 0, color: ROT, fontWeight: 700 }}>{b.tun}</dd></>)}
          <dt style={{ color: "#8A9099" }}>Ausfall</dt><dd style={{ margin: 0 }}>{b.min ? minutenLang(b.min) : "keiner"}</dd>
          <dt style={{ color: "#8A9099" }}>Bericht</dt><dd style={{ margin: 0 }}>{b.nr ? `Nr. ${b.nr}` : "ohne Nummer"}{b.wer ? ` · ${b.wer}` : ""}</dd>
        </dl>
      )}
    </>
  );
}

/* klein:     [{ id, oben, wert, farbe, titel, onKlick }] - onKlick null heißt: kein Ziel
              (fehlendes Recht oder nichts zu zeigen), dann ist die Kachel kein Knopf
              und trägt keinen Pfeil - was nicht klickbar ist, sieht auch nicht so aus.
   offene:    Zeilen der offenen Störungen, jüngste zuerst.
   schichten: [{ schicht, tagText, zeilen }] in der Reihenfolge der Schichten.
   onSchichtbericht: öffnet das bekannte Blatt „Schichtbericht Störungen“ (Roberto 08.12.,
              mit Bild des Blatts: „er muss unsere bekannte Übersicht sehen“). Die große
              Kachel „letzte 3 Schichten“ führt dorthin - das ist das Blatt, mit dem die
              Morgenrunde seit September arbeitet (OEE je Anlage, PitStop, Tabelle je
              Schicht). Nur wer das Blatt nicht sehen darf (Rechte: Schichtbericht aus),
              bekommt stattdessen die Liste hier im Baustein. */
export function Morgenrunde({ datumText, klein, zeigStoerungen, offene, schichten, onSchichtbericht }) {
  const [ansicht, setAnsicht] = useState("start"); // start | offen | schichten
  const [aufId, setAufId] = useState(null); // aufgeklappter Bericht in der Liste
  const alleSchicht = schichten.flatMap((s) => s.zeilen);
  const summe = (l) => l.reduce((a, b) => a + b.min, 0);
  const oeffne = (was) => { setAnsicht(was); setAufId(null); };
  const klapp = (id) => setAufId(aufId === id ? null : id);
  const rahmen = { maxWidth: MAX_BREITE, width: "100%", margin: "0 auto" };

  if (ansicht !== "start" && zeigStoerungen) {
    const leer = (text) => <div data-m-leer style={{ backgroundColor: "#fff", border: "1.5px dashed #B8C0C8", borderRadius: "14px", padding: "22px", textAlign: "center", color: GRAU, fontSize: "15px" }}>{text}</div>;
    return (
      <div data-morgenrunde data-m-ansicht={ansicht} style={rahmen}>
        <button type="button" data-m-zurueck onClick={() => oeffne("start")} className="wk-mr-kachel" style={{ fontWeight: 800, fontSize: "14px", color: BLAU, borderRadius: "10px", padding: "8px 16px" }}>‹ Zurück zur Übersicht</button>
        {ansicht === "offen" ? (
          <>
            <h2 style={{ margin: "16px 0 12px", fontSize: "22px", fontWeight: 900, color: BLAU }}>Störungen offen<small style={{ fontSize: "14px", fontWeight: 700, color: GRAU, marginLeft: "10px" }}>{offene.length}</small></h2>
            {offene.length === 0 ? leer("Keine offene Störung.") : offene.map((b) => <Zeile key={b.id} b={b} farbe={ROT} auf={aufId === b.id} onKlick={() => klapp(b.id)} />)}
          </>
        ) : (
          <>
            <h2 style={{ margin: "16px 0 12px", fontSize: "22px", fontWeight: 900, color: BLAU }}>Störungen · letzte 3 Schichten<small style={{ fontSize: "14px", fontWeight: 700, color: GRAU, marginLeft: "10px" }}>{alleSchicht.length} · {minutenLang(summe(alleSchicht))} Ausfall</small></h2>
            {schichten.map((s) => (
              <div key={s.tagText + s.schicht} data-m-gruppe={s.schicht}>
                <div style={{ margin: "14px 0 6px", fontWeight: 900, fontSize: "12.5px", textTransform: "uppercase", letterSpacing: "0.05em", color: SCHICHT_FARBE[s.schicht] || GRAU }}>
                  {s.schicht} · {s.tagText} · {s.zeilen.length === 0 ? "kein Bericht" : `${s.zeilen.length} · ${minutenLang(summe(s.zeilen))}`}
                </div>
                {s.zeilen.map((b) => <Zeile key={b.id} b={b} farbe={SCHICHT_FARBE[s.schicht] || GRAU} auf={aufId === b.id} onKlick={() => klapp(b.id)} />)}
              </div>
            ))}
          </>
        )}
      </div>
    );
  }

  const offenFarbe = offene.length > 0 ? ROT : GRUEN;
  return (
    <div data-morgenrunde data-m-ansicht="start" style={rahmen}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "12px" }}>
        <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 900, color: BLAU }}>Morgenrunde</h2>
        <span style={{ color: GRAU, fontSize: "13px" }}>{datumText}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px", marginBottom: zeigStoerungen ? "16px" : 0 }}>
        {klein.map((k) => {
          const inhalt = (
            <>
              {/* Die Überschrift nutzt die ganze Breite (der Pfeil sitzt unten neben dem Wert) -
                  sonst stünde in der schmalen Kachel „NÄCHSTER PIT…“ (gemessen am ersten Bau). */}
              <div style={{ fontSize: "10.5px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em", color: GRAU, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{k.oben}</div>
              <div data-m-wert style={{ fontSize: wertSchrift(k.wert), fontWeight: 900, lineHeight: 1.15, marginTop: "3px", minHeight: "34px", display: "flex", alignItems: "center", overflowWrap: "anywhere", paddingRight: k.onKlick ? "26px" : 0 }}>{k.wert}</div>
            </>
          );
          const stil = { borderRadius: "14px", padding: "11px 12px 10px 13px", borderLeft: `6px solid ${k.farbe}`, display: "flex", flexDirection: "column", justifyContent: "flex-start" };
          return k.onKlick ? (
            <button key={k.id} type="button" className="wk-mr-kachel" data-m-klein={k.id} title={k.titel} onClick={k.onKlick} style={stil}>
              {inhalt}
              <span className="wk-mr-pfeil" aria-hidden="true" style={{ right: "9px", bottom: "15px", width: "22px", height: "22px", fontSize: "14px" }}>›</span>
            </button>
          ) : (
            <div key={k.id} className="wk-mr-fest" data-m-klein={k.id} title={k.titel} style={stil}>{inhalt}</div>
          );
        })}
      </div>
      {zeigStoerungen && (
        <div className="wk-mr-gross">
          {[["offen", "Störungen offen", offene.length, offenFarbe, offenFarbe], ["schichten", "Störungen · letzte 3 Schichten", alleSchicht.length, BLAU, "#22262B"]].map(([id, titel, zahl, farbe, zahlFarbe]) => (
            <button key={id} type="button" className="wk-mr-kachel" data-m-gross={id}
              onClick={id === "schichten" && onSchichtbericht ? onSchichtbericht : () => oeffne(id)}
              aria-label={`${titel}: ${zahl} – ${id === "schichten" && onSchichtbericht ? "Schichtbericht öffnen" : "Berichte öffnen"}`}
              style={{ borderRadius: "22px", padding: "22px 26px 20px", minHeight: "230px", borderTop: `10px solid ${farbe}`, display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "15px", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.05em", color: GRAU }}>{titel}</span>
              <span data-m-zahl style={{ fontSize: "112px", fontWeight: 900, lineHeight: 1, marginTop: "auto", color: zahlFarbe, fontVariantNumeric: "tabular-nums" }}>{zahl}</span>
              <span className="wk-mr-pfeil" aria-hidden="true" style={{ right: "22px", bottom: "22px", width: "52px", height: "52px", fontSize: "26px" }}>→</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
