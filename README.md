# BTA-Cockpit (vormals Werkstatt-Cockpit)

Instandhaltungsplanung, Schichtbuch, Störungserfassung und Zeiterfassung
mit Kostenstellen für die Betriebstechnische Abteilung (BTA) der
Scheurich-Group - ein Programm, mehrere Werkstätten: Beim ersten Start
wählt der Rechner seine Werkstatt (Scheurich Kleinheubach oder Soendgen
Keramik Adendorf); jede Werkstatt hat einen komplett getrennten
Datenbestand.
Eine einzige HTML-Datei, kein Server, keine Datenbank, keine Installation.
Die Daten liegen in zwei JSON-Dateien im gemeinsamen Ordner.

---

## Was muss ich herunterladen?

### Neuer Arbeitsplatz einrichten → **eine Datei**

**[`arbeitsplatz/Werkstatt-Cockpit-Start.zip`](arbeitsplatz/Werkstatt-Cockpit-Start.zip)**

Entpacken, Ordner `Cockpit` auf den Rechner legen (Desktop genügt), Doppelklick
auf `Cockpit starten.cmd`. Der Rest steht in der `LIESMICH.txt` im Paket.

Im Paket steckt außerdem `Selbsttest.cmd` (zeigt in zehn Sekunden, warum etwas
nicht geht) und `Sicherung zurueckholen.cmd` (spielt einen früheren Stand
zurück). Die Datendateien werden beim Öffnen automatisch gesichert.

Sonst braucht ein Arbeitsplatz **nichts** – die App selbst liegt im
Netzwerkordner und wird von dort ausgeliefert.

**Alternative:** Die Dateien aus dem Paket können auch alle im App-Ordner auf
dem Firmenlaufwerk liegen. Die Kollegen rufen dort einmal
`Verknuepfung anlegen.cmd` auf und haben ihr Desktop-Symbol – danach nie wieder
in den Netzwerkordner. Eine Verbesserung an den Skripten wird dann an einer
Stelle eingespielt und gilt sofort für alle. Beide Ablagen sind in
[`arbeitsplatz/Anleitung-Arbeitsplatz.md`](arbeitsplatz/Anleitung-Arbeitsplatz.md)
beschrieben; die Starter erkennen selbst, wo sie liegen.

### Neue Programmversion verteilen → **eine Datei**

**[`Werkstatt_Kalender_TPM.html`](Werkstatt_Kalender_TPM.html)**

In den Netzwerkordner kopieren, alte überschreiben. Fertig – kein Arbeitsplatz
muss angefasst werden. Der Dateiname ist gleichgültig, der Dienst liefert immer
die neueste `Werkstatt_Kalender_TPM*.html` aus.

### Alles von Grund auf neu aufsetzen → **drei Dinge**

1. `Werkstatt_Kalender_TPM.html` → in den gemeinsamen Ordner
2. `arbeitsplatz/Werkstatt-Cockpit-Start.zip` → auf jeden Rechner
3. Beim ersten Start in der App die beiden Datendateien anlegen bzw. verbinden
   (`werkstatt-kalender-daten.json`, `werkstatt-stoerungen.json`)

Ausführlich: **[doku/ANLEITUNG.md](doku/ANLEITUNG.md)**, Kapitel 3.

---

## Warum ein Ausliefer-Dienst?

Bis Juli 2026 wurde die HTML-Datei direkt per Doppelklick geöffnet. Seit
Chrome 147 merkt sich der Browser dabei den Zugriff auf die Datendatei nicht
mehr – gemessen antwortet ein gemerkter Dateiverweis überhaupt nicht mehr, weder
mit einer Freigabe noch mit einer Ablehnung. Über `http://localhost:8765/`
funktioniert alles wieder wie zuvor.

Der Dienst ist ein kleines PowerShell-Skript, das nur auf dem eigenen Rechner
horcht. Keine Installation, keine Adminrechte, aus dem Netz nicht erreichbar.
Messwerte und Begründung stehen im
**[Prüfbericht](doku/ROLLOUT-PRUEFBERICHT.md)**.

---

## Was liegt wo

| Ordner | Inhalt | Für wen |
|---|---|---|
| **`arbeitsplatz/`** | Startpaket, Starter, Ausliefer-Dienst, Kurzanleitung | Werkstatt |
| **`handy/`** | Aufnahme-Zettel fürs Handy (eine Seite: Einwerfen in den Briefkasten oder Teilen an OneDrive) | Werkstatt |
| **`briefkasten/`** | Briefkasten im Internet: Kern, Node-Programm, Cloudflare-Worker, Einrichtungsanleitung (Roll-out 65) | Werkstatt & Entwicklung |
| **`doku/`** | Anleitung, Prüfbericht, IT-Anfrage, PDFs | Werkstatt & Führungskreis |
| `Werkstatt_Kalender_TPM.html` | die fertige App | Werkstatt |
| `app/` | Quellcode (React, Vite) | Entwicklung |
| `tests/` | 108 Härtetests, fünf Browser-Reserve-Tests und weitere Suiten | Entwicklung |
| `programm/` | die App als installierbares Programm (Electron, Probelauf) | Werkstatt & IT |
| `tools/` | Diagnose-Seite, Testdaten, PDF-Erzeugung | Entwicklung |
| `archiv/` | frühere Entwürfe, Beispieldaten | Nachschlagen |

### Die wichtigsten Einzeldateien

| Datei | Wozu |
|---|---|
| [`ROLLOUT-LISTE.md`](ROLLOUT-LISTE.md) | **was noch zu tun ist** – offene Punkte, Entscheidungen, Erledigtes |
| [`UPDATE-VORMERKUNGEN.md`](UPDATE-VORMERKUNGEN.md) | **vorgemerkte Updates** – besprochen und für gut befunden, aber noch nicht gebaut |
| [`doku/Werkstatt-Cockpit-Einrichtung.pdf`](doku/Werkstatt-Cockpit-Einrichtung.pdf) | **Klickanleitung für die Kollegen** – eine Seite, an die E-Mail hängen |
| [`doku/ANLEITUNG.md`](doku/ANLEITUNG.md) | vollständige Bedienungs- und Einrichtungsanleitung |
| [`doku/Entscheidungsvorlage-Werkstatt-Cockpit.pdf`](doku/Entscheidungsvorlage-Werkstatt-Cockpit.pdf) | **Freigabe-Vorlage für die Geschäftsführung** – Nutzen, Kosten, Risiken, Auflagen |
| [`doku/BTA-Cockpit-Hauptpraesentation.pptx`](doku/BTA-Cockpit-Hauptpraesentation.pptx) | **Hauptpräsentation für beide Firmen** – 23 Folien, firmenneutral: Vorher/Heute, Bildschirmfotos aller Bereiche, Rollen & Rechte, Personalisieren, mehrere Werkstätten, Verlässlichkeit, Kosten, Kaufsoftware-Vergleich, Ausblick (Stand 21.09., Bauskripte in `doku/hauptpraesentation/`) |
| [`doku/BTA-Cockpit-Vorstellung.pptx`](doku/BTA-Cockpit-Vorstellung.pptx) | **lange Fassung** für die Vorstellung bei Soendgen Keramik am 22.09. – 42 Folien, 7 Kapitel inkl. Entstehung mit Claude (Stand 19.09., Bauskripte in `doku/vorstellung-bta-cockpit/`) |
| [`doku/Werkstatt-Cockpit-Programm-Aufsetzen.pdf`](doku/Werkstatt-Cockpit-Programm-Aufsetzen.pdf) | **Aufsetz-Anleitung fürs Programm** – bebildert, mit allen Download-Adressen (4 Seiten, Stand 07.09.) |
| [`doku/Werkstatt-Cockpit-Programmier-Regeln.pdf`](doku/Werkstatt-Cockpit-Programmier-Regeln.pdf) | **unsere Programmier-Regeln** – alle 19 im Projekt vereinbarten Regeln mit Anlass (Stand 08.09.) |
| [`doku/Werkstatt-Cockpit-Workshop.pptx`](doku/Werkstatt-Cockpit-Workshop.pptx) | **Foliensatz für den Workshop am 26.08.** – Einführung für alle: 13 Folien mit Bildschirmfotos, Fakten, Quellen und Sprechernotizen |
| [`arbeitsplatz/Anleitung-Arbeitsplatz.md`](arbeitsplatz/Anleitung-Arbeitsplatz.md) | nur die Einrichtung eines Rechners, mit Fehlerbildern |
| [`doku/ROLLOUT-PRUEFBERICHT.md`](doku/ROLLOUT-PRUEFBERICHT.md) | was geprüft wurde, mit Messwerten |
| [`doku/IT-ANFRAGE.md`](doku/IT-ANFRAGE.md) | fertige Anfrage, falls doch eine zentrale Lösung gewünscht wird |
| [`tools/Werkstatt_Diagnose.html`](tools/Werkstatt_Diagnose.html) | geführte Umgebungsprüfung, wenn ein Rechner zickt |

---

## Wie die gemeinsame Nutzung funktioniert

Alle arbeiten auf **einer** Datei im gemeinsamen Netzwerkordner. Wer
bearbeiten darf, bestimmen die Datei-Rechte des Laufwerks – ohne Schreibrecht
schaltet die App von selbst auf „nur ansehen" um.

- Änderungen werden **Eintrag für Eintrag zusammengeführt**, niemand
  überschreibt den anderen. Vor jedem Speichern wird der aktuelle Dateiinhalt
  gelesen, danach wird zurückgelesen und geprüft, ob nichts verschwunden ist.
- Fremde Änderungen erscheinen **automatisch alle 30 Sekunden** – Neuladen ist
  dafür nicht nötig. Der Abgleich schaut dabei zuerst nur auf Größe und
  Änderungszeit der Datei (Kurzblick, seit 21.09.) und liest den Inhalt nur,
  wenn sich etwas geändert hat – das Laufwerk wird nicht mit Leerlesungen belastet.
- Löschungen werden über eine Merkliste (180 Tage) zwischen den Bearbeitern
  abgeglichen.
- Ist das Laufwerk kurz nicht erreichbar, wird lokal weitergespeichert und eine
  Meldung angezeigt; beim nächsten Speichern wird wieder abgeglichen.
- Nach einem Browser-Neustart genügt ein Klick auf **„Jetzt verbinden"**. Die
  Datei muss dabei nicht neu herausgesucht werden.

---

## Für die Entwicklung

```bash
cd app && npm install && npm run build     # erzeugt Werkstatt_Kalender_TPM.html
node tests/run-hardness-tests.js           # 108 Härtetests (vor jedem Push; Windows und Linux, Bash-Fassung .sh bleibt daneben)
node tools/pruefstand-sync.js              # Prüfstand auf dem Server (C:\BTA\BTA-Tests) auf den Repo-Stand bringen; die Abgabe macht das nach jedem Push selbst
node tests/run-browser-reserve.js          # 5 Browser-Reserve-Tests (vor einer Freigabe; Dateizugriff über den Browser)
#   Einmalig je Rechner: cd tests && npm install && node browser-holen.js
#   (Chromium landet in tests/browser/, ohne Adminrechte). Pfade kommen aus tests/umgebung.js; APP_PFAD=<alte html> für den Rot-Nachweis.
#   Jeder Lauf schreibt tests/protokolle/<Zeit>-hardness.log und LETZTER-LAUF.txt.
node tools/abgabe.js --merkmal <x> --tests <a,b|voll|keine> --einspielen --commit "…" --push
#   Abgabe in einem Befehl: bauen → Größe/Merkmal → Härtetests → App-Datei auf den Server (alte als vor-<Zeit>) → Status-Seite
#   fragen → commit → push. Bricht beim ersten roten Befund ab. --nur-pruefen zeigt nur, was passieren würde.
node tests/pruefe-programm.js              # echtes Electron-Programm (braucht programm/npm install; nur Linux)
node tests/pruefe-werkzeug.js              # DAS Stick-Werkzeug fensterlos + Fenster-Selbsttest (nur Windows, 19 Prüfungen, ~30 s)
node tools/stick-verteilen.js --bauen      # Stick bauen und an USB-Stick, Server-Kopie und W: verteilen (SHA-256 nachgemessen, Programm-ZIP bleibt)
node tests/smoke-test.js                   # Grundfunktionen
node tests/sync-fokus-test.js              # Zusammenführen und Sperren
node tests/stress-15-jahre.js              # Messfahrt: 15 Jahrgänge à 4 500 Einträge (67 800+)
node tests/hardness/diagnose-ablauf.js     # die Diagnose-Seite selbst
bash tests/pruefe-sicherung.sh             # Sicherungsskript (braucht PowerShell)
pwsh -File tests/pruefe-verknuepfung.ps1   # Autostart-Zweig der Verknüpfung
pwsh -File tests/pruefe-oeffnen.ps1        # Datei öffnen über den Dienst
node tools/startpaket-bauen.js --pruefen   # ist die Start-ZIP noch aktuell?
node tools/stick-bauen.js --pruefen       # passen die Stick-Quellen zusammen? (--mit-programm baut das Komplettpaket,
                                          #  --mit-server legt den Dienst nach 05-Server, --mit-node holt node.exe von nodejs.org)
node tools/render-aufsetzen.js             # nach Änderungen an tools/aufsetzen-pdf.html
node --no-warnings tests/server/pruefe-dienst.js   # Server-Dienst (Etappe A): Schnittstelle, Konflikte, Import/Export, SSE, Sicherung
node --no-warnings tests/server/pruefe-dienst-last.js   # Dienst unter Last (16.951 + 31.845 Einträge, Zeiten im Protokoll)
node --no-warnings tests/server/pruefe-app-am-server.js   # die gebaute App gegen den echten Dienst (Etappe C; C14/C15 = Handy-Aufnahme)
node --no-warnings tests/server/pruefe-quellen-am-server.js   # Excel-Quellen im Server-Betrieb: Kopie, Zubringer, Browser (Roll-out 54)
node --no-warnings tests/server/pruefe-briefkasten.js   # Briefkasten: Kern, Worker-Attrappe, Zettel -> Briefkasten -> Dienst 0.6.0 -> PC, Warteschlange ohne Netz, Zettel vom Briefkasten (/zettel, Einrichtungs-Link), automatisches Einsortieren, Marke statt Liste im Takt (Roll-out 65/66/68)
node --no-warnings tests/server/pruefe-tickets.js   # Tickets (Roll-out 85/86): Melden ohne Schlüssel, eigene Meldungen, Werkstatt-Liste, Konflikt, Foto, Bremse, Neustart, Verwerfen/Zurückholen, Melde-Seite im Browser (59 Prüfungen); Rot-Nachweis mit DIENST_ORDNER=<alter Dienst> bzw. MELDE_SEITE=<ältere Melde-Seite>
node briefkasten/worker-bauen.js --pruefen   # ist worker.js auf dem Stand von kern.js und handy/aufnahme-zettel.html? (ohne --pruefen: neu bauen)
```

Nach jeder Änderung an `arbeitsplatz/` gehört `node tools/startpaket-bauen.js`
dazu – sonst verteilt die ZIP weiter den alten Stand.

Stand der letzten vollständigen Prüfung (10.08.2026, Day-of-Release):
**41/41 Härtetests, 699 Einzelprüfungen, kein Fehlschlag** – inklusive sieben
Jahrgängen Betriebsdaten (16 951 Einträge, 1 260 Störberichte, 3,4 MB), voller
Speichergrenze, beschädigter Datei, falsch gehender Uhr, zwei gleichzeitig
offenen Fenstern, einer echten Excel-Tabelle, der Benutzergruppen-Anmeldung
samt Rechte-Entzug und Wächtern (harte-42, 38 Prüfungen) und der
Programm-Fassung (harte-41 mit der Desktop-Brücke, 25 Prüfungen; dazu
`pruefe-programm.js` gegen das echte Electron-Programm samt Update-Kreislauf
und ZIP-gegen-Profil-Vorrang: 18/18). Dazu am selben Tag: Smoke 28/28,
Sync-Fokus 17/17, Rollout 71/71, Veröffentlichung 10/10, Diagnose 48/48,
Startpaket aktuell (die PowerShell-Suiten brauchen einen Windows-Rechner).
