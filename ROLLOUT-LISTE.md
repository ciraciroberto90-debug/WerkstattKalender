# Roll-out-Liste

Was noch zu tun ist – Robertos Merkzettel. Diese Datei liegt im Git und
überlebt damit jede Sitzung.

**Auf Zuruf** („zeig mir die Liste") wird sie kurz vorgelesen: nur die offenen
Punkte, ohne Umschweife. Neue Aufgaben kommen unten dazu, erledigte wandern
nach unten in „Erledigt" statt gelöscht zu werden – so bleibt nachvollziehbar,
was schon durch ist.

Stand: 18.09.2026

---

## Auf den Rechnern einspielen

- [ ] **ZIP-Tausch auf allen Programm-Rechnern (26.08.):** Die neue
      `Werkstatt-Cockpit-Programm-win64.zip` bringt Fotos, den
      reparierten Update-Rahmen und die Vorbelegung - und erledigt damit
      auch den Leser-Rechner mit der alten „FertigFassung_1.0" (anderer
      Wartungsplan bei aktuellen Daten). Empfohlener Weg: ZIP einmal in
      eine **Master-Kopie auf dem Laufwerk** entpacken, dort die
      `standard-einstellungen.beispiel.json` in
      `standard-einstellungen.json` umbenennen und die Pfade eintragen -
      dann heißt jeder Rechner nur noch: alle Cockpit-Fenster schließen,
      alten Ordner samt Verknüpfung entsorgen, Master-Kopie
      herüberkopieren, starten. Update-Ordner und Verbindungen sitzen von
      selbst, auch ohne ⚙ (wichtig für Leser-Rechner). Kontrolle: unter
      dem Plan steht keine „Wartungsplan – Tabelle" mehr; ab der neuen
      HTML warnt zusätzlich die rote Veraltet-Leiste von selbst.

- [ ] **`cockpit-server.ps1` austauschen** – im Cockpit-Ordner. Bringt zwei
      Dinge: Dateien öffnen sich per Klick direkt (statt nur Pfad kopieren),
      und `127.0.0.1` wird auf `localhost` umgeleitet, damit der gemerkte
      Dateiverweis nie verlorengeht.
      **Danach das schwarze Fenster einmal schließen und neu starten** – sonst
      läuft der alte Dienst weiter.
- [ ] **Neue `Werkstatt_Kalender_TPM.html`** in den Netzwerkordner. Enthält den
      Linkstreifen auf der Übersicht (RC/AR), die Störberichte mit Nummer und
      Filterleiste sowie die neuen Ausdrucke (Schichtplan wochenweise quer,
      TPM/R+I-Jahreskalender A3). Kein Anwählen der JSON nötig, F5 genügt.
      *Stand 26.08. (Robertos Ansage: es gibt keine Browser-Rechner mehr,
      überall läuft das Programm): Der Weg bleibt derselbe Ordner, aber
      statt F5 heißt es am Programm-Rechner: grüner Balken „Neue Version
      verfügbar" → ein Klick. Voraussetzung je Rechner einmalig: der
      Update-Ordner im ⚙ → Verlauf & Sicherung → Programm-Updates.*

## Vor der Mail an die Kollegen

- [ ] **Ordnernamen prüfen:** In der Klickanleitung steht der gemeinsame
      Ordner auf dem Firmenlaufwerk als **`Werkstatt`**. Heißt er anders, eine
      Zeile ändern (`tools/klickanleitung.js`, Konstante `ORDNER`) und
      `node tools/klickanleitung.js` laufen lassen.
- [ ] **Cockpit-Ordner in den gemeinsamen Werkstatt-Ordner auf dem
      Firmenlaufwerk legen** – dorthin, wo `werkstatt-kalender-daten.json` liegt.
- [ ] **Einmal auf dem eigenen Rechner durchspielen** mit dem Paket aus dem
      Netzwerkordner, nicht mit dem lokalen. Dann erst die Mail.
- [ ] **Mail verschicken** – Text steht in
      `arbeitsplatz/EMAIL-AN-KOLLEGEN.md`, PDF anhängen
      (`doku/Werkstatt-Cockpit-Einrichtung.pdf`).

## Damit sich der 03.08. nicht wiederholt

Am 03.08.2026 hatte der Vertreter nach dem Neuanlegen der Verknüpfung eine
**leere Datei** verbunden statt der gemeinsamen. Symptome: kein Schichtplan,
keine Links, seine Einträge kamen nicht an. Das Ordner-Symbol war trotzdem
grün – verbunden war er ja, nur mit der falschen Datei. Beide Dateien heißen
gleich; unterschieden hat sie nur der Pfad, und den zeigt die App nirgends.

- [x] **Kennkarte der verbundenen Datei** – gemessen am 05.08.: Ein
      Dateiverweis im Browser kennt nur `getFile`, `createWritable` und
      `move`, **keinen Pfad**. Der ursprünglich geplante Pfad ist damit
      technisch nicht zu bekommen. Stattdessen stehen jetzt im Ordner-Symbol
      und im Teilen-Dialog: Name, Zahl der Einträge, Größe und letzte
      Änderung – und der Ordnername, sofern der Werkstatt-Ordner freigegeben
      ist (nur dann kann `resolve()` den Weg nennen).
- [x] **Hinweis beim Widerspruch:** Hat der Rechner Einträge und die eben
      gewählte Datei keinen einzigen, wird gefragt – mit Kenndaten und
      „Andere Datei wählen …". Erste Fassung fragte bei *jeder* leeren Datei;
      das blockierte sieben Prüfreihen und wäre auch im Betrieb falsch
      gewesen: Wer neu anfängt, hat zu Recht nichts drin, und eine Rückfrage
      bei jedem Start klickt man weg, ohne hinzusehen.
- [ ] **App und Daten zusammenlegen** (siehe Punkt oben): Liegt die JSON im
      selben Ordner wie die HTML, öffnet der Dateidialog gleich an der
      richtigen Stelle. Das ist die eigentliche Wurzel.
- [ ] **In die Klickanleitung:** den vollständigen Pfad der Datendatei
      aufnehmen, zum Kopieren. Ohne ihn rät jeder beim Auswählen.

## Aufräumen im Datenordner

- [ ] **Alte HTML-Kopien im App-Ordner** – der Selbsttest des Vertreters fand
      `Werkstatt_Kalender_TPM (26).html`. Der Dienst liefert die zuletzt
      geänderte aus; legt jemand eine alte Kopie neu ab, bekommen alle die
      alte Version. Nur **eine** Datei liegen lassen.

- [ ] **Zwei Sicherungsdateien `…_2026-07-28`** – vorher `Selbsttest.cmd`
      laufen lassen und die Eintragszahlen vergleichen. Erst wenn die aktuelle
      Datei mindestens so viele Einträge hat, können sie weg.

## Sicherheit (Robertos Frage vom 10.08.: „Lücken von außen?")

Bestandsaufnahme: **Von außen (Internet) ist praktisch nichts angreifbar,
weil nichts von außen erreichbar ist** - kein Server, keine offenen Ports
(der localhost-Dienst horcht nur auf dem eigenen Rechner, gemessen im
Prüfbericht), Daten nur im Firmennetz. Der OneDrive-Ausstieg hat die
Außenfläche zusätzlich verkleinert. Das Programm ist sauber abgeschottet
(contextIsolation an, nodeIntegration aus, nur die definierte Brücke),
die Druckvorlagen entschärfen eingefügte Texte. Die eine echte
Außen-Flanke ist das GitHub-Konto; nach innen zählen Laufwerksrechte:

- [ ] **GitHub-Konto mit Zwei-Faktor absichern (wichtigste Einzelmaßnahme).**
      Kollegen laden das Programm von GitHub - wer das Konto übernimmt,
      könnte eine manipulierte ZIP unterschieben. Zwei-Faktor macht das
      praktisch dicht. Zusätzlich überlegen: Repo privat stellen und die
      ZIP stattdessen einmal aufs Firmenlaufwerk legen (das öffentliche
      Repo verrät auch interne Pfade/Servernamen aus dieser Liste).
- [ ] **Schreibrecht auf den App-/Update-Ordner eng fassen (IT-Freigabe).**
      Wer dort eine HTML ablegen darf, verteilt Code an alle Programme -
      das ist der mächtigste Hebel im Haus. Nur Roberto + Vertreter
      (+ IT) sollten dort schreiben dürfen; der Datenordner darf breiter
      freigegeben sein. Endgültig löst das die signierte EXE der IT
      (Punkt unten), denn die App prüft Updates auf Vollständigkeit,
      nicht auf Herkunft.
- [ ] **Kennwörter der Benutzerliste sind Leitplanke, kein Geheimnis:**
      Sie stehen als ungesalzener SHA-256 in der offenen JSON - wer die
      Datei lesen darf, kann einfache Wörter durchprobieren. Deshalb dort
      NIE ein Kennwort verwenden, das woanders (Windows, E-Mail) gilt.
- [ ] **SmartScreen-Gewöhnung beenden:** Solange die EXE unsigniert ist,
      lernen die Kollegen, „Trotzdem ausführen" zu klicken - genau das
      Klickmuster, das Angreifer brauchen. Die IT-Signatur (bestehender
      Punkt) ist damit auch eine Sicherheitsmaßnahme, nicht nur Komfort.
- [ ] Bei Bedarf: gründliche Durchsicht aller Stellen, an denen Texte in
      HTML-Druckvorlagen eingesetzt werden (Stichprobe war sauber, eine
      vollständige Prüfung stand noch nicht an).

## Zweiter Standort und Übergabe an die IT (angedacht)

Die App soll an einem weiteren Firmenstandort laufen – eigene Daten, gleiche
Anwendung. Und sobald App oder Daten auf einem Server liegen, soll die IT den
Betrieb übernehmen. Beides bringt Anforderungen, die vorher zu klären sind:

- [ ] **Feiertage konfigurierbar machen – Blocker für Standort 2.** Sie stehen
      fest im Code als *Bayern* (`getHolidays`, u. a. Fronleichnam und Mariä
      Himmelfahrt). Das ist nicht bloß Anzeige: Die R+I-Rhythmen überspringen
      Feiertage (`isValidRiDay`). Ein Standort in einem anderen Bundesland
      bekäme damit **falsche Solltermine – und einen falschen Prüfnachweis**.
      Das Bundesland gehört in die Konfiguration, wie Anlagen und Team.
- [ ] **Ein Build, zwei Datenordner – niemals zwei Kopien des Codes.** Anlagen,
      R+I-Punkte, Team und Schichtarten liegen bereits in der Konfiguration,
      also reicht dieselbe HTML für beide Standorte. Wird stattdessen kopiert
      und getrennt gepflegt, laufen die Versionen binnen Monaten auseinander
      und jeder Fehler muss zweimal behoben werden.
- [ ] **Betriebshandbuch für die IT.** Was läuft wo (Ausliefer-Dienst, Port,
      Autostart), welche Dateien gehören dazu, wie wird gesichert, wie
      zurückgeholt, wie eine neue Version ausgerollt. Die vorhandene
      Anleitung richtet sich an Anwender, nicht an einen Betreiber.
- [ ] **Klären, wem die Anwendung gehört und wer sie ändern darf.** Solange
      es ein Werkzeug der Werkstatt war, stellte sich die Frage nicht. Sobald
      die IT betreibt und zwei Standorte damit arbeiten, stellt sie jemand –
      besser vorher als hinterher.
- [ ] **Betrieb ist nicht Entwicklung.** Die IT kann Server, Sicherung und
      Auslieferung übernehmen. Die Weiterentwicklung bleibt davon unberührt;
      das sollte bei der Übergabe ausdrücklich gesagt werden, sonst entsteht
      die Erwartung, „die IT macht das jetzt", und am Ende macht es niemand.

## Was der 05.08. gezeigt hat

Am Morgen des 05.08.2026 stand die App auf Schreibschutz, und der Selbsttest
meldete „KEINE JSON-Datei im Ordner".

**Die Ursache des Schreibschutzes ist gefunden und behoben.** Beim Verbinden
macht die App einen Schreibversuch. Schlug der fehl, schloss sie daraus
„keine Rechte" und **merkte sich das dauerhaft**. Der Auslöser war ein
versehentlich zweites Fenster: Der zweite Tab wollte schreiben, die Datei war
in dem Moment belegt – und weil die Merkung am Ursprung hängt und nicht am
Tab, galt sie danach für alle Fenster und überlebte Neustart und neue
Verknüpfung. Seit dem Fix wird nur noch bei einer **ausdrücklichen Ablehnung**
(`NotAllowedError`, `SecurityError`) zurückgestuft; eine belegte Datei oder
ein Netz-Aussetzer wird gemeldet, aber nicht festgeschrieben.

- [ ] **Wer jetzt schon fälschlich auf „nur ansehen" steht**, öffnet die App
      über die Verknüpfung mit **`?verwalten=1`** und klickt „Schreibzugriff
      erneut versuchen". Der Fix verhindert den Fall künftig, räumt eine
      bereits gemerkte Rückstufung aber nicht von selbst weg.
      **Entschieden (05.08.):** Die Rettungsknöpfe bleiben versteckt – für
      einen echten Nur-Leser wäre „Andere Datei wählen" zu verlockend. Der
      Weg über `?verwalten=1` steht dafür jetzt in der Anleitung.
- [ ] **Getrennte Merklisten je Ursprung** – `localhost:8765` und `file://`
      sind für den Browser zwei Welten: eigener Dateiverweis, eigener
      Zugriffsmodus, eigener Zwischenspeicher. Wer die HTML per Doppelklick
      öffnet, muss jedes Mal neu anwählen – und greift irgendwann daneben.
      Steht in der Anleitung; beim Umzug auf den Server ist es derselbe
      Mechanismus, der alle Verbindungen kappt.

- [ ] **Der Selbsttest prüft den falschen Ordner.** Er schaut in den
      App-Ordner (`\\scheudc1\…\Werkstatt_Kalender`); liegen die Daten in
      einem anderen Ordner (damals OneDrive, heute der Datenordner auf dem
      Firmenlaufwerk), meldet er „KEINE JSON-Datei" und „Sicherungen: keine" –
      zwei Meldungen, die wie Datenverlust aussehen und niemanden kaltlassen.
      Ein Fehlalarm dieser Art ist gefährlich, weil er zu genau der Handlung
      treibt, die am 03.08. den Schaden angerichtet hat: eine neue Datei
      anlegen. Der Selbsttest muss beide Orte prüfen – App-Ordner **und**
      Datenordner – und den Datenordner aus der App übernehmen können.
- [ ] **Im Nur-Leser-Modus kommt man nicht an die eigenen Sicherungen.**
      Zahnrad und Export sind dort ausgeblendet (`!readerMode`). Wer in den
      Schreibschutz rutscht – der häufigste Fall nach einem Neustart – ist
      damit von seinem Sicherheitsnetz abgeschnitten und kann nicht einmal
      einen Export ziehen, bevor er etwas repariert. Beides muss lesend
      erreichbar sein.
- [ ] **Konfliktkopie `werkstatt-stoerungen-L-RCIRACI.json` (04.08., 06:14)**
      lag im Ordner. Der Konflikt-Wächter sammelt sie nur ein, wenn der
      Ordner-Zugriff eingerichtet ist UND die Verbindung schreibend steht –
      im Schreibschutz also gerade nicht. Prüfen, ob sie eingesammelt wurde;
      erst danach darf sie verschwinden.

## Programm-Fassung (Probelauf)

Die App gibt es jetzt zusätzlich als **installierbares Programm** (Electron,
`programm/`) – gleiche App, gleiche Datendateien, aber echte Pfade statt
Browser-Verweise. Zum Testen als portable ZIP, ohne Installation und ohne
Adminrechte. Entscheidung ausdrücklich offen: Gefällt es nicht oder wird die
IT-Hürde zu groß, läuft die HTML-Fassung unverändert weiter – beide arbeiten
auf denselben Dateien.

- [ ] **Roberto testet die ZIP** (`Werkstatt-Cockpit-Programm-win64.zip`):
      entpacken, `Werkstatt-Cockpit.exe`, SmartScreen einmal mit „Trotzdem
      ausführen" bestätigen. Erst mit einer **Kopie** der Daten üben.
      Stand 07.08.: Erster Start beim Testen hat geklappt.
- [x] **Updates ohne Neuinstallation:** Das Programm schaut alle 5 Minuten
      in einen einmal eingestellten Netzwerkordner (⚙ → Reiter „Verlauf &
      Sicherung" → Programm-Updates).
      Liegt dort eine neuere App-HTML, erscheint „Neue Version verfügbar" –
      ein Klick übernimmt sie und lädt neu. Der Update-Ablauf bleibt also
      derselbe wie bisher: HTML in den Ordner legen. Eine halb kopierte
      Datei wird nie übernommen (Inhalt wird geprüft, zweimal vermessen,
      atomar übernommen; bei Fehler läuft die alte Fassung weiter) –
      nachgewiesen am echten Electron (pruefe-programm.js, 12 Prüfungen)
- [x] **Laufwerks-Links öffnen sich im Programm direkt** (shell.openPath),
      statt nur den Pfad zu kopieren – der Fall aus Robertos Test am 07.08.
- [x] **Programm-Symbol: Schild mit Zahnrad** (Robertos Wahl aus zwölf
      Entwürfen, 07.08.). Fenster und Taskleiste zeigen es sofort; die
      `symbol.ico` liegt neben der EXE für Verknüpfungen. Das Symbol IN der
      EXE-Datei (Explorer) braucht Windows-Werkzeug beim Packen und kommt
      mit dem Signatur-Schritt der IT
- [x] **OEE-Ordner per Pfad-Eingabe:** In ⚙ → OEE lässt sich der Pfad jetzt
      auch einfügen statt anklicken; zeigt er direkt auf die .xlsx, werden
      Ordner und Datei in einem Rutsch übernommen (harte-41)
- [x] **Programm-ZIP für Kollegen auf GitHub (07.08.):** liegt in
      `programm/verteilung/` – in **zwei Teilen** plus `Zusammenfuegen.cmd`,
      weil GitHub keine einzelne Datei über 100 MB annimmt (die ZIP hat
      110 MB). Zusammensetzen ist byte-identisch nachgewiesen; die
      Klick-Anleitung für Kollegen steht in `LIESMICH-DOWNLOAD.txt` daneben.
- [ ] **Schöner wäre ein GitHub-Release** (ein einziger Download-Knopf,
      Anhänge bis 2 GB): Das kann Roberto selbst im Browser anlegen –
      Repository → „Releases" → „Draft a new release" → die zusammengesetzte
      ZIP hineinziehen. Die Werkzeuge dieser Umgebung können keine
      Release-Anhänge hochladen, deshalb der Weg über die Teil-Dateien.
- [ ] **Bei Gefallen → mit der IT klären:** Signatur der EXE (SmartScreen),
      Verteilung auf die Rechner, Update-Weg. Das ist der Punkt, an dem das
      Programm dem Browser überlegen wird – vorher ist es nur gleichwertig
      plus Komfort.
- [ ] **Das Programm IST seit dem 26.08. die Hauptfassung** (Robertos
      Ansage: kein Rechner geht mehr über den Browser hinein). Damit wird
      der Aufräum-Punkt aktuell: Ausliefer-Dienst (`cockpit-server.ps1`,
      localhost:8765) und localhost-Verknüpfungen abbauen, Anleitung auf
      den Programm-Weg umschreiben, Linkbereich auf `oeffnePfad` der
      Brücke umstellen (Explorer direkt, ohne Dienst). Auf Zuruf - der
      Dienst stört nicht, solange er läuft, aber er ist jetzt totes
      Gewicht und ein Pflege-Punkt mehr.

## Offene Entscheidungen

- [x] **QoL-Vorschläge vom 19.08. - Roberto hat entschieden:** (1), (4),
      (5), (6) sind umgesetzt (harte-46, 19/19); (2) Papierkorb und
      (3) Jahres-Archiv sind vorgemerkt in
      [`UPDATE-VORMERKUNGEN.md`](UPDATE-VORMERKUNGEN.md). Ursprünglicher
      Vorschlagstext: Am Code nachgemessen - nichts davon existiert bisher:
      **Dringend (Sicherheitsnetz):**
      (1) *Rückfrage vor dem Löschen eines Termins* - `deleteEntry` löscht
      heute OHNE Nachfrage (Störungen fragen nach, Termine nicht). Kleinster
      Eingriff. (2) *Papierkorb „Kürzlich gelöscht"* - heute gibt es nur das
      Alles-oder-nichts der Sicherungen; einzelne gelöschte Einträge 30 Tage
      in der gemeinsamen Datei aufheben und einzeln zurückholen. Greift in
      Merge/Deleted-Logik → braucht nach Hausregel einen Test, der ohne die
      Änderung fehlschlägt. (3) *Jahres-Archiv gegen die 5-MB-Grenze* - die
      App WARNT ab drei Jahren Bestand, aber es gibt keinen Weg, alte Jahre
      auszulagern („Jahresabschluss" → werkstatt-archiv-JAHR.json, Register
      bleibt lesbar). Größter Brocken, gleiche Test-Pflicht.
      **Komfort:** (4) *Ein-Klick-Abhaken* - grüner Haken direkt auf der
      Plan-Kachel statt Kachel→Dialog→Gemacht→Schließen. (5) *„Heute"-Knopf*
      neben der Monatsnavigation. (6) *Überfällig-Badge am TPM-Reiter* -
      roter Zähler wie bei Störungen, damit Bearbeiter Liegengebliebenes
      ohne Klick sehen. Bereits vorhanden und deshalb NICHT vorgeschlagen:
      Störung→Planung übernehmen, Vollbild-Monitor, Störungs-Suche/-Badge.

- [x] **Benutzergruppen mit Lese-/Schreibrecht - umgesetzt am 10.08.**
      Robertos Vorgaben: Benutzer legt er selbst im ⚙ an (z. B. RobertoCiraci
      = Verwalter, MWerkstatt = Leser), Abfrage beim ersten Start, einfache
      Kennwörter wie "Leser" möglich (in der Datei nur als Hash). Zweite
      Ansage vom 10.08. umgesetzt: Der Anmelde-Dialog hat KEIN Dropdown -
      Benutzername und Kennwort sind Schreibfelder, die Namen werden nicht
      verraten, und die Fehlermeldung sagt bewusst nicht, ob es den Namen
      gibt (sonst ließen sich Namen durchprobieren). Dritte Ansage vom
      10.08.: Abmelden-Knopf oben rechts für alle Angemeldeten (auch Leser/
      Bearbeiter) - danach lässt sich ein anderer Benutzer anmelden oder
      über das Anmelde-Fenster eine andere JSON-Datei verbinden. Vierte
      Ansage vom 10.08. umgesetzt: **Ohne Anmeldung nie Schreibmodus** -
      der Dialog hat dafür „Nur ansehen (ohne Anmeldung)" (App läuft als
      Leser, wie ein Aushang), oben rechts holt ein Anmelden-Knopf den
      Dialog zurück (harte-42, jetzt 32 Prüfungen - darunter Robertos
      Nachfrage vom 10.08.: Benutzer-Leser unterliegen ALLEN bisherigen
      Leser-Regeln, nachgewiesen an der schärfsten: unveröffentlichte
      Pinnwand-Zettel bleiben für sie unsichtbar, Bearbeiter sehen sie).
- [x] **Day-of-Release-Prüfung (10.08., Robertos Auftrag):** Alle Suiten
      gegen den Endstand, akribische Lückensuche bei Rechten/Datenverlust.
      Zwei echte Lücken gefunden und geschlossen, eine Hypothese widerlegt:
      1. **Herabstufung griff nicht live.** Nach dem eigenen Speichern warf
         die App den frisch gelesenen Datei-Stand (samt geänderter
         Benutzerliste) für die Rechte-Ableitung weg, und der Abgleich
         schwieg (eigener Schreibstand). Ein Herabgestufter hätte seine
         Rechte behalten, bis ein fremdes Gerät die Datei anfasst. Jetzt
         meldet jede Speicher-Bestätigung die Grundeinstellungen an die
         App zurück - Entzug greift sofort (harte-42 Fall 11, Gegenprobe:
         2 FAIL vor dem Fix).
      2. **Benutzer-Leser sahen keine Schreibschutz-Leiste** (die hing nur
         an den Datei-Rechten) - nur verschwundene Knöpfe, ohne Grund.
         Jetzt eigene blaue Leiste mit Rolle bzw. „ohne Anmeldung" und
         Anmelden-Knopf.
      3. **Widerlegte Hypothese (ehrlich vermerkt):** Ein Gerät mit altem
         Zwischenspeicher könnte fremde Rechteänderungen überschreiben -
         gemessen: Die Vorher/Nachher-Mechanik von saveConfig fing das
         bereits ab. Zusätzlich eingebauter Wächter: Links-/OEE-/
         Einstellungs-Speichern fasst das Benutzer-Feld strukturell gar
         nicht mehr an (nur die Benutzer-Maske schreibt es); ein alter
         Sicherungsstand kann die Anmeldepflicht ebenfalls nicht mehr
         entfernen (harte-42 Fall 10, jetzt 38 Prüfungen).
      Nicht prüfbar in dieser Umgebung (kein PowerShell): Dienst-Teil des
      Rollout-Tests und die drei pwsh-Suiten - seit dem letzten grünen
      Lauf unverändert. Robertos erster
      Benutzer: RobertoCiraci als Verwalter - damit pflegt er alle
      weiteren selbst. Erster
      Benutzer steht von selbst auf Verwalter; der letzte Verwalter lässt
      sich nicht herabstufen; Benutzerwechsel über das Datei-Fenster.
      Leser dürfen weiterhin Störungen melden (bewusst, wie bisher).
      Härtetest harte-42 (20 Prüfungen) mit Gegenprobe: Leser ohne Zahnrad,
      obwohl die Datei schreibbar wäre. Ursprüngliche Notiz:
      Roberto gibt eine Namensliste vor, jeder Name bekommt ein Recht
      (lesen oder schreiben). Beim ersten Start wählt man seinen Namen aus
      der Liste statt ihn frei einzutippen; das Gerät merkt sich die Wahl.
      Nur die Gruppe „Verwalter" (Roberto + Vertreter) sieht und ändert die
      Benutzerverwaltung im ⚙. Die Liste liegt in der gemeinsamen Datei –
      eine Änderung gilt damit sofort für alle. **Ehrlich dazugesagt:** Ohne
      Kennwort ist das eine Leitplanke gegen Versehen, kein Schloss – wer
      will, wählt einen fremden Namen, und wer den Datenordner am Laufwerk
      öffnen darf, kommt an der App vorbei. Echte Zugriffskontrolle können
      nur Laufwerksrechte der IT oder ein Server leisten. Vor dem Bau zu
      klären: die Namensliste selbst, was für Unbekannte gilt (Vorschlag:
      nur lesen), und ob die Verwalter-Funktionen ein einfaches Kennwort
      bekommen sollen. **Robertos Absicht dahinter (07.08.): die
      Rechteverwaltung von OneDrive lösen.** Heute kommt lesen/schreiben
      aus der Freigabe-Ebene (OneDrive „Anzeigen"/„Bearbeiten" bzw.
      Laufwerksrechte); mit den Benutzergruppen regelt die App das selbst –
      alle bekommen dieselbe Datei, die App entscheidet nach Namen. Das
      passt zum geplanten Umzug aufs Firmenlaufwerk und macht die
      Doppel-Freigaben (Hauptdatei/Störungen getrennt teilen) überflüssig.
- [ ] **→ Roberto: Bild der obersten Zeilen der OEE-Tabelle liefern.** Ein
      Bildschirmfoto der ersten ~10 Zeilen mit der Überschriftenzeile genügt;
      die Zahlen dürfen erfunden sein, gebraucht wird der Aufbau. Alternativ:
      Tabelle in den Ordner legen, in ⚙ → OEE anwählen und ein Bild vom
      Dialog schicken – da steht, was die App erkannt hat. **Ohne das bleibt
      der nächste Punkt liegen.**
- [ ] **OEE-Kachel an die echte Tabelle anpassen.** Die Anbindung steht und
      läuft gegen ein Prüfmuster (harte-40, 24 Prüfungen) – die echte Tabelle
      hat sie noch nie gesehen. Entschieden ist (06.08.): Gesamtübersicht
      über alle Anlagen, Zeitraum immer die letzten 24 Stunden, Tabelle liegt
      auf dem Firmenlaufwerk in einem eigenen Ordner. Offen bleibt:
      - [x] **Spaltenüberschriften – erledigt am 07.08.** Roberto hat die
        echte Tabelle gezeigt: eine **Pivot** (Anlagen als Spaltenblöcke mit
        „Gutm./OEE_M/OEE%n", Kopf über mehrere Zeilen verteilt, Zeilen =
        Datum mit FRÜH/MITTAG/NACHT, GES-Summe unten, „Gesamt: OEE%n"
        rechts). Der Kopf wird jetzt als **Bereich** gelesen (aus „Gesamt:"
        über „OEE%n" wird eine Beschriftung), die Erkennung bevorzugt die
        Gesamt-Spalte, und die Kachel zeigt die **Tages-Gesamt-OEE** – nicht
        die GES-Zeile, nicht ein Mittel über alles (harte-40, Fall 11;
        gemessen vorher: 67,3 „gesamt" und falsche Spalte)
      - [x] **Die Kachel zeigt die GES-Zeile (07.08., zweite Ansage):**
        „Das ist letztendlich das, was zählt" – Excels Gesamtergebnis über
        den gefilterten Zeitraum, nicht die jüngste Tageszeile. Der jüngste
        Tag steht als Einordnung im Tooltip und im Klick-Popup. Tabellen
        ohne Summenzeile behalten das bisherige Verhalten (harte-40)
      - **Wichtig im Betrieb:** Die Pivot zeigt nur den GEFILTERTEN
        Zeitraum. Bleibt der Monatsfilter auf einem alten Monat stehen,
        meldet die Kachel „veraltet" – dann in Excel den Filter auf den
        laufenden Zeitraum stellen (oder Filter lösen) und speichern.
      - **Gewichtung erledigt sich hier von selbst:** Die Tageszeile der
        Pivot ist bereits die von Excel gerechnete Gesamt-OEE – die App
        rechnet nichts nach, sie zeigt genau diese Zelle.
      - **Je-Anlage-Ansicht im Klick-Popup** zeigt bei der Pivot bisher nur
        eine Zeile „(ohne Anlage)" – die Blöcke (TS200, TS320, …) je Anlage
        auszulesen wäre der nächste Ausbau, wenn gewünscht.
      - **Ordner je Arbeitsplatz.** Der Zugriff auf den Ordner gilt pro Gerät
        und muss dort einmal gewählt werden; nach einem Browser-Neustart
        einmal bestätigt. Dateiname und Zuordnung gelten dagegen für alle.
        Falls das auf Dauer stört: Tabelle in den Datenordner legen, dann
        entfällt der zweite Ordner.
      - Schichtpläne aus Excel sind damit noch **nicht** angebunden – der
        Leser kann es (er gibt jedes Blatt als Zeilen zurück), die Zuordnung
        auf Personen und Tage fehlt.

---

- [ ] **Nach Robertos Rettung vom 17.08. prüfen:** Die umbenannte
      Beweis-Datei `werkstatt-kalender-daten-KAPUTT-*.json` kann nach
      ein paar ruhigen Tagen vom Laufwerk gelöscht werden; vorher kurz
      kontrollieren, dass in den Tagen um den 17.08. nichts fehlt
      (Lösch-Merkliste ging bei der Rettung verloren - kürzlich
      Gelöschtes kann wieder aufgetaucht sein).

## Alt-Daten aus dem ikom-ZE übernehmen (Robertos Frage vom 09.09.)

- [ ] **Von Roberto: Structured-Text-Export der großen
      Zeiterfassungs-Datenbank** (gleicher Weg wie beim
      Störbericht-Export: Ansicht aufklappen → Strg+A → Datei →
      Exportieren → Structured Text; bei der Menge gern jahresweise).
      Der Einlese-Knopf in der App schluckt die Datei dann direkt.
- [ ] **Von Roberto: Stichtag nennen** - seit wann werden Störungen NUR
      noch im Cockpit erfasst? (Für den sauberen Schnitt gegen Doppel;
      oder Ansage „alles übernehmen".) Danach: Störbericht-Export über
      den neuen ⚙-Knopf einlesen.
- [x] **Einlese-Knopf in der App gebaut (09.09.):** ⚙ → Verlauf &
      Sicherung → „ikom-Export einlesen …" - nimmt den
      Structured-Text-Export, zeigt erst eine Bilanz (gelesen / neu /
      schon da / übersprungen mit Grund), übernimmt auf Klick und ist
      doppelt-sicher (zweimal einlesen erzeugt keine Doppel; die
      ikom-VorgangsID steckt in der Eintrags-Kennung). Gemessen am
      echten Export: 2.787/2.787 Dokumente, 0 Fortsetzungszeilen,
      0 Doppelfelder, Umlaute korrekt; 867 Zeit-Buchungen mit
      Kostenstelle+Nummer aus dem Maschinen-Feld. Wache: harte-66
      (Z12, jetzt 23 Prüfungen). Dieselbe Logik als Werkzeug in
      tools/ikom-import.js. Die alte LFDNR bleibt als Nummer erhalten
      (wurde im Altsystem wiederverwendet - deshalb hütet der
      Doppel-Wächter nur noch den neuen Nummernkreis JJJJ-NNNN).

## Aufräumen + 70.000er-Messfahrt (Robertos Ansage vom 11.09.)

- [x] **Neuer Roll-out-Prüfbericht (11.09.):** `doku/ROLLOUT-PRUEFBERICHT.md`
      komplett neu geschrieben - Firmenlaufwerk statt OneDrive, aktuelle
      Suiten-Zahl, die 70.000er-Messfahrt mit Aufteilung und allen Zeiten
      zum Nachlesen. Die OneDrive-Ära in dieser Liste ist nach „Erledigt"
      gewandert (Abschnitt „Umzug auf einen Server", mit Gründen
      geschlossen statt gelöscht).

- [x] **Langzeitbestand auf über 70.000 Einträge, ordentlich aufgeteilt
      (11.09.):** Der Auffüller des Generators verteilt die 4.500er-
      Jahresrate jetzt auf Arbeiten (Planung), To-dos und Zeiterfassungs-
      Buchungen statt alles als Backlog-Arbeit zu stapeln. Bestand der
      Messfahrt: 71.084 gesamt (SCHICHT 31.728 · ARBEIT 11.654 ·
      TODO 10.660 · ZEIT 10.648 · TPM 1.647 · R+I 1.647 · NOTIZ 396 ·
      Störberichte 2.704), 15,2 MB. harte-33 (sieben Jahre) blieb
      byte-gleich und grün - der Generator ist rückwärtsverträglich.

- [x] **FUND der Messfahrt + Fix: Notbremse gegen Massenlöschung
      (11.09.).** Oberhalb der ~5-MB-Grenze des Browsers bleibt der
      örtliche Spiegel leer; ein Speichervorgang auf dieser Basis machte
      aus dem vollen Vergleichsstand „68.380 gewollte Löschungen" - die
      Datei verlor GEMESSEN ihren kompletten fachlichen Bestand und
      bekam 68.380 „gelöscht"-Verlaufszeilen. Seit der Notbremse gilt:
      Löschmenge >1000 bei <100 verbleibenden Einträgen = kaputter
      Vergleichsstand, kein Wille - Löschungen verworfen, Bestand bleibt,
      laute Meldung. Neue Wache harte-69 (8 Prüfungen, mit
      Archiv-Räumungs-Gegenprobe); Pflicht-Nachweis gemessen: ohne
      Bremse 5/8 rot (von 1.500 Einträgen überlebt genau 1).

- [x] **GEBAUT (11.09., Robertos „ja bauen"): Jahres-Archiv von Hand
      aufrufbar.** Neuer Knopf „Jahres-Archiv öffnen …" im ⚙ → Verlauf &
      Sicherung: öffnet dieselbe Auslagern-Karte wie die automatische
      Erinnerung, auch unter der Drei-Jahre-Schwelle - für Robertos
      Richtwert „ab 5-8 MB Altbestand gezielt auslagern". Der
      Zwei-Schritt-Schutz bleibt (Entfernen gesperrt, bis die
      Archivdatei heruntergeladen ist). DAZU (Robertos Nachschlag vom
      11.09., „nichts darf in Vergessenheit geraten"): OFFENES WIRD NIE
      ARCHIVIERT - offene Backlog-Arbeiten, offene To-dos und unerledigte
      Termine bleiben beim Auslagern im laufenden Bestand, egal wie alt;
      die Karte zeigt an, wie viele Offene zurückbleiben. Wache: harte-22
      um (H) und (I) erweitert (34 Prüfungen); Rot-Nachweis gemessen:
      ohne den Schutz wanderten offene Arbeit und offenes To-do mit ins
      Archiv (4 Prüfungen rot).

## Der nächste große Bau: Bereich „Berichte" + Zwei-Standort-Betrieb (Meeting vom 10.09.)

Der Geschäftsführung gefällt die App - jetzt kommt die Umstrukturierung,
danach wieder Feinheiten. Konzept mit Roberto in Klärung (Mockups vom
10.09. im Chat), gebaut wird nach seiner Freigabe.

- [ ] **Neuer Programmname: „BTA-Cockpit"** (Betriebstechnische
      Abteilung) - Robertos Ansage vom 10.09. Gilt für Titelleiste,
      Standort-Wahl, Ausdrucke und Doku; darunter die Gruppe
      **Scheurich-Group** (Robertos Korrektur vom 10.09. - NICHT
      „Plant Style Group"; die Logos liegen jetzt in doku/logos/).
      Der Name je Werkstatt bleibt wie gehabt im ⚙ einstellbar.

- [x] **Etappe 1 GEBAUT (10.09.): Hauptbereich „Berichte" + To-do-Liste.**
      Hauptleiste jetzt Übersicht | Berichte | Werkstatt | TPM; im
      Bereich Berichte die Kacheln To-do / Störungen / Backlog (nur
      Bearbeiter) / Zeiterfassung („in Klärung", bleibt erreichbar) mit
      Zählern und Überfällig-Badge. Neue To-do-Liste nach Robertos
      Klarstellung: normale erteilte Aufgaben (Titel, Person, Frist,
      Priorität, „erteilt von", Abhaken mit Stempel), gruppiert
      Überfällig/Offen/Zuletzt erledigt, Filter Alle/Meine/Erledigte;
      Kategorie TODO in der gemeinsamen Datei, Team-Umbenennung zieht
      mit. **Leser sehen NUR noch Übersicht + Berichte** (Werkstatt- und
      TPM-Bereiche für Leser weg - Ansage der GF; die Backlog-Kachel
      bleibt ihnen wie bisher verborgen). Schichtplan + Planung wohnen
      für Bearbeiter im Bereich Werkstatt. 13 Suiten auf den neuen
      Navigations-Weg umgestellt; neue Wache harte-67 (13 Prüfungen).
      Selbst gefundener Fehler: der erste Wurf riss mit einem To-do im
      Bestand die ganze App auf die Fehlerseite (Zugriff auf todayKey
      vor der Deklaration) - behoben, harte-67 lädt mit To-do-Bestand.
      (Der Übersichts-Bereich wird später separat überarbeitet.)
      (3) vom 10.09.: Soendgen ist erstmal NICHT öffentlich aktiviert -
      die Standort-Technik wird vorbereitet, aber Firma 2 bleibt
      verborgen, bis Roberto sie freischaltet; die Wechsel-Frage
      entscheidet er danach. Das Logo schickt Roberto in den Chat.
      Robertos Klärung vom 10.09.: Ein To-do-Punkt ist eine GANZ
      NORMALE erteilte Aufgabe ohne Störungs-/Zeitbezug (neue freie
      Liste: erteilen, zuweisen, Frist, abhaken); Backlog versteht er
      als „Punkte, die längst abgeschlossen sein sollten".
      Vorlagen-Strecke (Start / Berichte-Kacheln / To-do-Liste) am
      10.09. im Chat geliefert - Roberto entscheidet über das Aussehen
      später, erst die Struktur. (2) beantwortet: Schichtplan + Planung
      bleiben im Bereich Werkstatt - bei Soendgen eben blanko. (4) Die
      Backlog-Deutung (Arbeitsvorrat vs. Überfällig-Sammelsicht) ist
      noch offen - die Kachel verlinkt vorerst den bestehenden
      Arbeitsvorrat.
- [ ] **Zwei-Standort-Betrieb** (zweiter Keramik-Standort, gleicher
      Grundaufbau, KOMPLETT getrennte Daten: eigenes Team, eigene
      Anlagen/Rundgänge/Wartungen, eigene JSON-Datendateien - keine
      Vermischung). Empfehlung (siehe Chat vom 10.09.): EINE HTML mit
      eingebauter Standort-Wahl beim ersten Start (am Rechner gemerkt,
      im ⚙ wechselbar), je Standort eigene Datendateien und eigener
      örtlicher Zwischenspeicher - KEINE zweite HTML-Kopie und kein
      separater Launcher (doppelte Updates wären der Preis; eine Datei
      heißt: jeder Fix erreicht beide Standorte gleichzeitig).
      Robertos Antworten vom 10.09.: Firmengruppe = Scheurich-Group
      (Logos geliefert und freigestellt, liegen in doku/logos/),
      Standort 1 = Scheurich (Kleinheubach), Standort 2 = Soendgen Keramik
      (soendgen.de); ALLE Standorte nutzen DASSELBE Firmenlaufwerk -
      also eine Baumstruktur (ein Ordner je Standort) unter dem
      bestehenden App-Ordner. Entscheidung Struktur-Umbau statt
      Neuaufbau ist begründet (Chat 10.09.): Testnetz + gehärteter
      Sync-Kern bleiben erhalten. Zu (5): aktuell darf JEDER Rechner
      über ⚙ → Verlauf & Sicherung wechseln (mit Rückfrage); eine
      Sperre je Rechner ist leicht nachrüstbar, wenn Roberto sie will.

- [x] **Etappe 2 GEBAUT (11.09.): Standort-Technik + BTA-Cockpit.**
      Robertos Freigabe vom 11.09. („mach es richtig … Startseite ist
      super … zweiter Standort = App als Blanko"). Umfang:
      Werkstatt-Wahl beim ersten Start (Scheurich-Group-Hauptlogo,
      „In welcher Werkstatt arbeitest du?", beide Firmen mit Logo;
      Logos eingebettet, App bleibt EINE Datei, jetzt ~906 kB);
      Programm heißt überall BTA-Cockpit (Kopfzeile mit Standort-Zeile
      „Scheurich · Kleinheubach" bzw. „Soendgen Keramik · Adendorf",
      Fenstertitel, Druckköpfe; der eigene Werkstattname im ⚙ sticht
      weiterhin). KOMPLETTE Datentrennung über Namensräume:
      Scheurich behält alle alten Schlüssel/Datenbanknamen
      (Bestandsschutz - laufende Rechner bekommen KEINE Frage, dank
      Altbestands-Erkennung, und verlieren weder Daten noch gemerkte
      Dateiverbindungen), Soendgen bekommt eigene localStorage-Schlüssel
      („bta-soendgen:…"), eigene IndexedDB (gemerkte Dateien +
      Sicherungen getrennt!) und eigene Datei-Vorschlagsnamen
      (soendgen-kalender-daten.json / soendgen-stoerungen.json).
      Soendgen startet BLANKO: keine Scheurich-Anlagen, -R+I-Punkte,
      -Kostenstellen, -Link-Kürzel (neutral „BTA"). Die Datendateien
      tragen jetzt eine Standort-Kennung; ein **Standort-Wächter** in
      der Dateischicht weist die Datei der falschen Werkstatt mit
      klarer Meldung ab (Dateien ohne Kennung = Scheurich-Erbe,
      verbinden normal). Feiertage folgen dem Bundesland des Standorts
      (Scheurich = Bayern, Soendgen = NRW ohne Heilige Drei Könige /
      Mariä Himmelfahrt - der alte Blocker „Feiertage für Standort 2"
      ist damit für NRW gelöst; frei pflegbare Feiertage bleiben als
      Ausbau). Wechseln im ⚙ → Verlauf & Sicherung (mit Rückfrage,
      App lädt neu). NEUE WACHE harte-68 (20 Prüfungen): Frage nur auf
      frischen Rechnern, Blanko-Start, Namensraum-Trennung in beide
      Richtungen, Datei-Wächter samt Gegenprobe Alt-Datei, Feiertage.
      Pflicht-Nachweis der Hausregel erbracht und GEMESSEN: gegen einen
      Bau ohne Trennung ist harte-68 rot (13/20, alle 7 Trennungs- und
      Wächter-Prüfungen schlagen fehl).

- [ ] **⚙-Vollständigkeit: „App einfach übergeben" (Robertos Maßstab vom
      11.09.).** Der Werkstattmeister soll ALLES selbst einpflegen
      können. Gemessener Stand (Code-Durchsicht 11.09.):
      SCHON PFLEGBAR im ⚙: PitStop-/TPM-Anlagen samt Rotations-Rolle
      (Montags-Rotation 1-4, Taktstraße, B1-flexibel, 2-Monats-Gruppen
      A/B), R+I-Punkte mit Rhythmus (wöchentlich, 14-tägig, Monatstag,
      alle n Monate, jährlich, ohne Rhythmus), Team (Namen, Gewerk,
      Zeiterfassungs-Berechtigung), eigene Schichtarten (Name+Kürzel),
      Anlagenteile, Kostenstellen, Links, OEE-Quelle, Werkstattname,
      Monitor-Bausteine, Benutzerliste.
      NOCH FEST IM CODE (Kandidaten für Etappe 3, Reihenfolge mit
      Roberto): (a) Schichtzeiten (Früh 06-14, Spät 14-22, Nacht 22-06)
      an mehreren Stellen fest; (b) die GRUND-Schichtarten samt Farben;
      (c) Schicht-Auswahl im Störbericht fest auf Früh/Spät/Nacht;
      (d) der Rotations-Anker (Montag 05.01.2026 = Slot 1 der
      Montags-Rotation) fest - je Standort einstellbar wäre nötig,
      sobald Soendgen eine eigene Rotation fährt; (e) Feiertage nur
      als Bundesland-Automatik (BY/NW), nicht frei pflegbar;
      (f) eine AUTOMATISCHE Schichtrotation des Teams (wer rollt wann
      durch Früh/Spät/Nacht) gibt es noch gar nicht - der Schichtplan
      wird von Hand geführt; Robertos Wunschliste vom 11.09. nennt
      „Schichtrotationen" ausdrücklich.

- [ ] **Standort-Zeile in der Kopfleiste („Scheurich · Kleinheubach"):
      bleibt vorerst.** Auf der Startseite sind die Ortsnamen auf Robertos
      Ansage raus (11.09.); ob die kleine Zeile oben in der Kopfleiste
      auch wegkommt, sagt Roberto noch - bis dahin bleibt sie als
      Verwechslungs-Schutz im laufenden Betrieb stehen.

- [x] **Speicherweg-Tempo + zwei Funde (Robertos „12 Sekunden sind mir zu
      lang" vom 11.09.).** Drei Ergebnisse: (1) MESSFEHLER der Messfahrt
      behoben - feste Warte-Puffer steckten mit in der Stoppuhr (in den
      „12 s Neuladen+Wiederverbinden" z. B. 9 Puffer-Sekunden); seit der
      ehrlichen Uhr: Neuladen + Wiederverbinden 3,7 s, Verbinden 3,1 s,
      Störungs-Datei < 0,1 s. (2) Speicherweg beschleunigt: die Datei
      wird je Speichervorgang nur noch EINMAL zerlegt statt dreimal
      (Sperren-Blick liest nur den Dateikopf, Nachkontrolle vergleicht
      Byte für Byte); Speichern EIN Bearbeiter bei 71.000 Einträgen:
      6,8 s. (3) FUND dabei: Verlorenes Update bei exakt gleichzeitigem
      Speichern (savedAt nur ms-genau → Sperre konnte blind sein;
      Heil-Blick kam einmalig zu früh) - behoben über eindeutige
      Schreibmarke je Schreibaktion + dreistufige Heil-Kette
      (1,2/4/10 s); exakt gleichzeitige Schreiber sind binnen ~11 s
      beide sicher in der Datei. Neue Wache harte-70 (9 Prüfungen);
      Rot-Nachweis gemessen: ohne Heil-Kette 5/9 (jede Runde verliert
      dauerhaft). Eine Regression eines Zwischenstands wurde von der
      Messfahrt gefangen, bevor irgendetwas ausgeliefert war.

- [x] **Berichte-Startseite GEBAUT (14.09.): Halbkreis-Score +
      bereichsweite Suche.** Robertos Ansagen vom 14.09. in Reihe:
      Score-Kacheln wie in der Übersicht, dann „als Halbkreis-Diagramm
      mit klein ‚X von Y' darunter", dann „GENAU der filigrane,
      animierte Halbkreis aus der Übersicht", dann die Streichungen
      (Zeiterfassung und Störungen bekommen KEINE Score-Kachel) und
      „baue es bitte erstmal direkt". Gebaut nach V1-Aufbau (Vorlagen
      V1-V3 waren im Chat; V2/V3-Elemente auf Zuruf nachrüstbar):
      Oben DREI Halbkreise der echten HalbkreisQuote-Komponente, je
      Bereich gefärbt (Überfällige To-dos blau „X von Y offenen",
      Backlog orange „X von Y (Jahr)" - Jahres-Nenner, damit der Bogen
      bei Langzeit-Beständen nicht nichtssagend auf null steht -,
      Erledigt diese Woche grün „X von Y fälligen" über To-dos +
      Backlog + behobene Störungen; Backlog-Bogen nur für Bearbeiter).
      Darunter EINE Suche über den ganzen Bereich mit Art- und
      Status-Pillen; beim Tippen weichen die Kacheln der Trefferliste
      (neueste zuerst, gedeckelt auf 120 mit Hinweis), „Suche leeren"
      bringt sie zurück. Treffer-Klick springt in den Bereich; beim
      Störungs-Treffer mit vorgefüllter Nummer direkt zum Bericht -
      FUND dabei: die Störungs-Suche durchsuchte die Berichtsnummer
      gar nicht (obwohl der Code-Kommentar es versprach), jetzt tut
      sie es. Gerechnet und gesucht wird nur bei aktiver Suche - der
      blanke Start bleibt bei 70.000 Einträgen frei von Suchkosten.
      GEMESSEN bei 71.084 Einträgen (tests/suchtempo-berichte-70k.js,
      ehrliche Stoppuhr bis zur gezeichneten Trefferliste, 150-ms-
      Tippdämpfung inklusive): Berichte-Start öffnen 1,1 s, Suche
      0,3-0,4 s je Wort (auch bei 4.462 Treffern), Suche leeren 0,3 s,
      Filter-Pille ohne Suchwort 0,2 s - die 2,0 s der alten
      Störungs-Volltextsuche sind klar unterboten.
      NEUE WACHE harte-71 (16 Prüfungen: Zahlenpaare der
      Bögen, Kacheln-Weichen, Art-/Status-Filter, Berichts-Sprung,
      Leser ohne Backlog); Rot-Nachweis gemessen: gegen den Bau ohne
      die Startseite fallen die Score-Prüfungen und der Lauf bricht am
      fehlenden Suchfeld ab. Noch von Roberto: ob die Zahlenpaare der
      drei Bögen so bleiben, und ob ein Zeitraum-Filter dazukommt.

- [x] **Drei Ansagen vom 14.09. GEBAUT: Untermenü-Zeile + Zurück-Pfeil,
      Leser-Rücksprung, neue Rhythmen.** Robertos Ansagen (mit Bild):
      (1) KOPFZEILE: Die Unterreiter des aktiven Hauptbereichs stehen
      jetzt in einer EIGENEN Zeile unter den Haupt-Tabs (oben war die
      Reihe auf schmalen Bildschirmen abgeschnitten - das Bild zeigte
      „BERSICHT"). Links davor ein ZURÜCK-Pfeil mit kleinem
      Ansichts-Verlauf (30 Schritte): er holt die vorige Ansicht
      zurück, auch über Bereichsgrenzen (Werkstatt -> Zurück landet
      wieder in Berichte -> Störungen); ohne Verlauf ist er ausgegraut.
      (2) LESER-RÜCKSPRUNG: In der Leseransicht springt die App nach
      15 Minuten ohne Eingabe (Maus, Tastatur, Rad, Touch) automatisch
      auf die Übersicht - ein Werkstatt-Bildschirm bleibt nicht
      tagelang auf einer Unterseite hängen. Jede Eingabe setzt die Uhr
      zurück; Bearbeiter werden bewusst NICHT umgeworfen.
      (3) NEUE RHYTHMEN für R+I-Punkte: „Wochentag im Monat" (jeden
      ersten/zweiten/dritten/vierten/LETZTEN Montag…Sonntag - Robertos
      Beispiel „jeden ersten Montag im Monat") und „Alle X Wochen"
      (2-26, fester Wochentag, ab Ankerdatum). Für TPM-PitStops die
      neue Rolle „EIGENER RHYTHMUS": eine Anlage läuft damit außerhalb
      der Montags-/Takt-Rotation und bekommt dieselbe Rhythmus-Auswahl
      wie die R+I-Punkte (alle Arten außer „ohne Rhythmus"); ihre Tage
      rechnet dieselbe Logik samt Wochenend-/Feiertags-Ausweichen, und
      Robertos Regel „nie zwei TPM am selben Tag" gilt weiter (ein
      Rhythmus-PitStop am Montags-Slot weicht auf den nächsten freien
      Werktag aus - gemessen: 1. Montag 07.09. gehört TS 480, Presse
      P1 rückt auf den 08.09.). Ein echter Eintrag ersetzt bei
      Rhythmus-Anlagen (wie bei R+I) nur den Slot seiner Woche.
      NEUE WACHE harte-72 (18 Prüfungen: datumsgenaue Rhythmus-Rechnung
      über den neuen Testzugang __wkRhythmusTest inkl. 5-Freitage-Monat
      und Zeitumstellung, Plan-Kalender, ⚙-Auswahl, Zurück-Pfeil über
      Bereichsgrenzen, Leser-Rücksprung mit Uhr-Reset, Bearbeiter
      bleiben unberührt). Rot-Nachweis gemessen: gegen den Bau von
      heute Morgen bricht der Lauf sofort ab (kein Testzugang, keine
      Leiste). Damit ist aus der Etappe-3-Inventur der Punkt
      „PitStop-Termine nur über die feste Rotation" ein Stück
      abgeräumt; Rotations-Anker, Schichtzeiten und die automatische
      TEAM-Schichtrotation bleiben offen.

- [x] **Leser-Schichtplan GEBAUT (15.09.): eigener Haupt-Tab zwischen
      Übersicht und Berichte.** Robertos Ansage vom 15.09. - sie
      übersteuert für den Schichtplan die Regel vom 10.09. („Leser nur
      Übersicht + Berichte", Ansage der GF): Leser können den
      Werkstattschichtplan jetzt wieder NACHSCHAUEN. Nur ansehen:
      die Zellen sind für Leser stumm (kein Auswahl-Fenster, doppelt
      gesichert), der Hinweistext sagt „nur ansehen", der
      Bearbeiter-Tipp (⚙/Planung) ist ausgeblendet; Planung, Backlog,
      Werkstatt- und TPM-Bereich bleiben für Leser tabu (die
      Sicherheits-Klammer lässt zusätzlich zu Übersicht/Berichte nur
      noch SCHICHTPLAN durch). Der „➜ Schichtplan"-Link in „Heute da"
      funktioniert damit auch für Leser. Der Drucken-Knopf steht
      Lesern im Schichtplan zur Verfügung (Aushang drucken ist Lesen).
      Drei Alt-Wachen trugen noch die 10.09.-Erwartung („Schichtplan
      für Leser unsichtbar") und wurden auf die neue Ansage
      umgeschrieben (harte-10, harte-15, Smoke); harte-72 um vier
      (S)-Prüfungen erweitert (Tab da, Matrix „nur ansehen", stumme
      Zelle, Gegenprobe Bearbeiter-Zelle öffnet die Auswahl) - 22/22.
      Die Leser-Vorschau-Bilder im Chat laufen seither mit
      Generator-Daten („mit Leben", Robertos Ansage) statt mit
      Mini-Beispielen.

- [x] **Zellen-Notiz im Schichtplan GEBAUT (16.09.): „wie bei Excel".**
      Robertos Ansage mit Excel-Bild: Bearbeiter können eine
      Schichtplan-Zelle mit einer Notiz versehen. Umsetzung: Das
      Zellen-Menü (Klick auf die Zelle) hat unten „📝 Notiz anheften …"
      bzw. „Notiz ändern …" - es öffnet den BEKANNTEN Notiz-Dialog der
      Planung, denn gespeichert wird in derselben Datenart (PLANNOTIZ,
      Person + Tag): eine Notiz aus dem Schichtplan steht damit
      automatisch auch in der Planung und umgekehrt. Neu am Datensatz:
      ein „verfasser"-Stempel (der angemeldete Benutzer), damit der
      Kasten wie der Excel-Kommentar den Urheber fett zeigt. Anzeige:
      kleines ROTES ECK oben rechts an der Zelle (wie Excel), beim
      Draufzeigen ein GELBER Kasten („Roberto: Dies ist ein Test");
      mehrere Notizen je Zelle erscheinen untereinander. Leser SEHEN
      Eck und Kasten (nur ansehen), können aber nichts anheften -
      ihre Zellen bleiben stumm.
      Robertos Nachschärfung vom 16.09., beides umgesetzt:
      (1) Die Schichtplan-Notizen sind eine EIGENE Datenart
      (SCHICHTNOTIZ), GETRENNT von den Planungs-Notizen - eine
      Planungs-Notiz erscheint nicht mehr im Schichtplan und umgekehrt;
      nur der Dialog ist geteilt. (Die wenigen am 16.09. vor der
      Trennung angehefteten Zellen-Notizen zählen als
      Planungs-Notizen und stehen jetzt in der Planung.)
      (2) „Heute da" auf der Übersicht markiert Personen, die am
      heutigen Tag eine Schichtplan-Notiz tragen: dasselbe rote Eck
      neben dem Namen, beim Draufzeigen derselbe gelbe Kasten.
      harte-72 wacht mit acht (N)-Prüfungen (anheften -> SCHICHTNOTIZ
      im Bestand, gelber Kasten, „Notiz ändern", Leser sehen den
      Kasten, Planungs-Notiz bleibt draußen, Heute-da-Markierung) -
      28/28.

- [x] **Speichern-Hänger BEHOBEN (16.09.): Dialoge schließen sofort,
      die Datei schreibt im Hintergrund.** Robertos Fund: „beim Klick
      auf Speichern muss ich erst aus dem Popout raus klicken, damit
      er weg geht." Ursache GEMESSEN: Der Speichern-Klick wartete auf
      die komplette Datei-Speicher-Kette (Sperren-Blick, Schreiben,
      Schutzpause, Nachkontrolle - bei 70.000 Einträgen ~7 s), obwohl
      die Änderung längst im laufenden Bestand und im örtlichen
      Spiegel gesichert war und der Rückgabewert, den die Dialoge
      auswerten, schon immer NUR an der lokalen Sicherung hing.
      Umbau im Speicher-Unterbau (storage.js): set() kehrt nach der
      lokalen Sicherung zurück; in die gemeinsame Datei wird über eine
      Hintergrund-WARTESCHLANGE geschrieben - streng nacheinander (nie
      zwei Schreiber desselben Fensters zugleich, die Klick-Reihenfolge
      bleibt die Datei-Reihenfolge), mit „bin ich noch der
      neueste?"-Wächter, damit ein älterer Hintergrund-Schreiber den
      frischeren Stand nicht zurückdreht. Fehlerbild unverändert (rote
      Warnung), Kollisions-Heilung der Dateischicht unberührt; solange
      die Kette schreibt, warnt der Browser vor dem Schließen des
      Fensters. Der Störungs-Speicherweg bleibt BEWUSST synchron
      (die Berichts-NUMMER wird aus dem frisch zusammengeführten Stand
      vergeben - zwei gleichzeitige Melder; die Störungs-Datei ist
      klein und schnell).
      PFLICHT-NACHWEIS der Hausregel erbracht: neue Wache harte-73
      (7 Prüfungen, Datei künstlich auf 2,5 s je Schreibvorgang
      gebremst) - Rot-Lauf gegen den Bau davor: Masken hingen 3,3-3,4 s
      (2 FAILs); neuer Bau: 48/80 ms, und ALLES landet trotzdem in der
      Datei (auch zwei schnelle Aktionen nacheinander). Sync-Fokus
      zweimal 17/17 (der Test wartet jetzt über den neuen Testzugang
      __wkStorageTest.dateiFertig auf das Ketten-Ende statt auf
      Verdacht), Smoke 27/27.

- [ ] **Bereichswechsel bei Vollbestand beschleunigen (Fund der
      Klickrunde, 11.09.).** Robertos Maßstab: die reine Klick-Zeit des
      Benutzers. Gemessen bei 71.084 Einträgen (tests/klickrunde-70k.js):
      leichte Bereiche 0,1-0,9 s, aber Störungen / Backlog /
      Zeiterfassung / Schichtplan 2-10 s je Klick, schwankend, OHNE
      Aufwärm-Effekt. Kandidaten: Listen nur für den sichtbaren
      Ausschnitt zeichnen (Virtualisierung), Summen/Filter merken
      (Memoisierung), Jahres-Schnitt statt Gesamtliste. Erst messen,
      wo die Zeit je Ansicht wirklich steckt, dann bauen - mit
      Vorher/Nachher-Zahlen aus der Klickrunde.

- [x] **Schichtbericht-Druckvorlage auf das Morgenrunden-Format umgebaut
      (18.09., nach Robertos Freigabe in der Morgenrunde).**
      `buildStoerSchichtberichtHTML` in der App liefert jetzt das
      abgestimmte Ein-Seiten-Blatt: A4 quer, 4-mm-Ränder; schmaler Kopf
      mit fetten Kennzahlen (Anzahl, „X offen" fett – rot bei >0, sonst
      grün, Ausfallzeit); Tagesblick-Zeile Früh/Spät/Nacht (Anzahl +
      Zeit); NEUE eigene Spalte „Störungsursache" (grau, fett, aus
      `s.ursache`); OFFENE Berichte je Schicht-Block ZUERST mit roter
      Kante; Farbe nur in Schicht-Balken und erster Spalte; Ausfallzeit
      als Plakette (gelb, ab 60 min rot, „–" bei 0); leere Schicht als
      „keine Störungen"; kein Bericht über die Seitengrenze zerschnitten.
      Nachgewiesen mit **harte-74** (15 Prüfungen, druckt echtes HTML und
      prüft Tagesblick, Ursache-Spalte, Offene-zuerst, Plaketten,
      Kennzahlen). Zwei PDFs (16.09. und 17.09.) waren zuvor im Chat
      abgestimmt.
- [ ] **Handy-Fassung des Cockpits (Vorlage vom 10.09., Roberto
      entscheidet).** HTML-Vorlage in den Chat geliefert, auf Robertos
      Ansage nachgebessert: Start mit Werkstatt-Wahl (Scheurich/Soendgen mit
      echten Logos, wie die BTA-Startseiten-Vorlage), Kopfzeile
      „BTA-COCKPIT" mit gewählter Werkstatt (antippen = wechseln), alle
      Icons als Strich-Grafiken statt Emojis (alle Bereiche als
      Handy-Bild: Hauptbereiche unten als Daumen-Leiste, Berichte-Kacheln,
      To-do, Störungen zum Aufklappen, Schichtplan, TPM-Plan; ＋-Knopf
      zum Melden/Erfassen; Planung/Backlog auf dem Handy nur ansehen,
      eingeplant wird am PC). Roberto entscheidet nach der Vorlage, ob
      und was gebaut wird. VOR dem Bau zu klären (ungemessen, aber
      absehbar): Wie kommt ein Handy an die Daten? Der heutige Weg
      (Dateizugriff auf das Firmenlaufwerk per showOpenFilePicker) steht
      auf Handy-Browsern nicht zur Verfügung - realistisch wäre eine
      Leser-Fassung, die die JSON über den vorhandenen Ausliefer-Dienst
      (cockpit-server) bezieht, oder WLAN/VPN-Fragen mit der IT (kollidiert
      mit der Grundregel „keine IT nötig" - deshalb zuerst die Frage, WAS
      das Handy können muss: nur nachschauen, oder auch melden?).

## USB-Installations-Stick (Robertos Auftrag vom 17.09.)

Der komplette Stick-Ordner ist gebaut und im Chat geliefert
(`BTA-Cockpit-USB-Stick-ohne-Programm.zip`, 0,7 MB - das Programm-ZIP war
mit 110 MB zu groß für die Chat-Lieferung, der Zettel in `01-Programm`
erklärt die zwei Handgriffe über die Download-Links). Die Quellen liegen
dauerhaft unter **`programm/verteilung/usb-stick/`**: `LIESMICH-ZUERST.txt`,
`Einrichten.cmd` + `werkzeug/cockpit-einrichten.ps1` (fragt Zielordner und
die drei Werkstatt-Pfade ab, entpackt, schreibt `standard-einstellungen.json`
ohne BOM neben die EXE, legt die Desktop-Verknüpfung an - keine Adminrechte),
`02-Einstellungen/` (fertig ausgefüllte Einstellungs-Datei mit allen vier
Pfaden + Erklärung), `03-Anleitung/` (Aufsetz-PDF), `04-Download-Links/`.

- [ ] **BTA-Cockpit-Werkzeug.cmd einmal auf einem echten Windows-Rechner
      durchspielen.** Das Werkzeug (17.09.) ist auf Robertos Ansage in
      zwei Stufen entstanden: erst als Konsolen-Menü, dann („weg von der
      CMD-Umgebung") als **richtiges Fenster-Programm** mit WinForms -
      Bordmittel jedes Windows, nichts zu installieren, keine
      Adminrechte. Ein Fenster mit vier vorbelegten Pfad-Feldern samt
      „Wählen…"-Knöpfen (Ordner-/Datei-Dialoge), fünf Aktions-Knöpfen
      und Verlaufsfeld unten: **Einrichten** (grün; entpackt im
      Nebenlauf, damit das Fenster nicht einfriert, schreibt die
      Vorbelegung ohne BOM, legt die Desktop-Verknüpfung an),
      **Programm herunterladen** (per `curl` vom festen
      `releases/latest`-Link, MB-Anzeige; Fehlschlag → klare Meldung
      mit Ersatzweg), **Verbindung prüfen** (Test-Path auf alle vier
      Pfade + Schreibprobe; „kein Schreibrecht" wird als Leser-Rolle
      erklärt, nicht als Fehler), **Pfade speichern** (ändert die
      GEMERKTEN Pfade in `%APPDATA%\Werkstatt-Cockpit\einstellungen.json`
      mit Sicherungskopie, Cockpit muss zu sein; ohne gemerkte
      Einstellungen wird die Vorbelegung neben die EXE geschrieben),
      **Vom Rechner entfernen** (nur Lokales, doppelte Nachfrage,
      Laufwerk tabu). Auf echtem Windows am 17.09. getestet: Einrichten,
      Entfernen (fand die Alt-Verknüpfung „- KHB"), Pfade speichern und
      Verbindung prüfen liefen; nachgebessert wurden dabei die
      EXE-Erkennung (folgt allen Verknüpfungen, Desktop+AppData, Netz-Start
      grün) und das Lösch-Protokoll (Verknüpfungs-Ziele mitschreiben).
      **Danach (17.09., Robertos Wahl A2/A3/A4/A5 + Design B2) zum
      Reiter-Programm ausgebaut:** Farb-Kopfband mit Logo; drei Reiter
      Einrichten / Selbsttest / Wartung; darunter DAUERHAFT sichtbar der
      Ladebalken und ein Protokoll mit Zeitstempel plus „Protokoll
      speichern…" (jede Aktion schreibt mit - für die Fehlersuche).
      Reiter Einrichten: Standort-Vorlage (Scheurich/Soendgen), die vier
      Pfade, Rechner-Art (Arbeitsplatz / Info-Bildschirm mit Autostart +
      Vollbild). Reiter Selbsttest: fünf Ampel-Zeilen + „Prüfbericht
      speichern…". Reiter Wartung: Update suchen, Verknüpfung reparieren,
      an Taskleiste anheften, Datenordner öffnen, Pfade speichern, Vom
      Rechner entfernen. Diese neue Fassung ist auf Windows NOCH
      UNGETESTET - Roberto klickt sie einmal komplett durch (auch bei
      Skalierung 125 %). Drei ehrliche Kennzeichnungen: (a) der
      **Soendgen-Pfad** in der Standort-Vorlage ist eine ANNAHME - beim
      ersten Soendgen-Rechner den echten Pfad prüfen und in
      `cockpit-werkzeug.ps1` (`$SoendgenOrdnerVorgabe`) fest hinterlegen;
      (b) **Vollbild/Kiosk** braucht die neue `programm/main.js`-Zeile
      (`process.argv.includes("--vollbild")` → `setFullScreen`) - wirkt
      erst ab dem NÄCHSTEN Programm-ZIP-Bau, das Werkzeug schreibt den
      Schalter aber schon in die Verknüpfung (ältere Fassungen ignorieren
      ihn gefahrlos); (c) **an Taskleiste anheften** blockt Windows oft -
      dann kommt der ehrliche Hinweis „Rechtsklick → An Taskleiste
      anheften". Ungemessen bleibt, ob die Werkstatt-Rechner GitHub
      erreichen dürfen (Firmen-Proxy).
- [ ] **Stolperstein Beispiel-JSON:** `programm/standard-einstellungen.beispiel.json`
      im Programm-ZIP hat DREI LEERE Pfade (`werkstatt-kalender-fs:handle`,
      `:folder`, `werkstatt-stoerungen-fs:handle`), während die Aufsetz-PDF
      behauptet, die Datei „zeigt bereits" die Pfade - wer nach PDF
      vorgeht, landet doch bei der Hand-Verbindung. Die Stick-Fassung in
      `02-Einstellungen/` ist fertig ausgefüllt; beim nächsten
      Programm-ZIP-Bau die Beispiel-Datei ebenfalls füllen und die PDF
      angleichen.
- [ ] **Stolperstein Aufsetz-PDF ohne Quelle:** `doku/Werkstatt-Cockpit-Programm-Aufsetzen.pdf`
      liegt nur fertig gerendert im Repo - es gibt keine HTML/Markdown-Quelle,
      Änderungen (z. B. der Einrichten.cmd-Weg als neuer erster Weg) sind
      nicht sauber möglich. Quelle nachbauen, dann PDF neu erzeugen.
- [ ] **GitHub-Release veröffentlichen – der Ein-Link-Weg (Robertos
      Handgriff, beschlossen am 17.09.).** Ziel: eine einzige Datei
      `BTA-Cockpit-Komplettpaket.zip` (der komplette Stick-Ordner samt
      Programm-ZIP) als Release im Projekt – dann heißt ein neuer Rechner
      nur noch Link → entpacken → `Einrichten.cmd`. Die Klick-Anleitung
      mit fertigem Release-Text steht in
      `programm/verteilung/RELEASE-ANLEITUNG.txt` (ZIP am eigenen Rechner
      per Rechtsklick bauen, Dateiname muss exakt stimmen, Tag v1.0,
      hochladen, veröffentlichen, Prüf-Link klicken). Seit dem Werkzeug
      (17.09.) gehören ZWEI Anhänge ins Release: das Komplettpaket UND
      das nackte `Werkstatt-Cockpit-Programm-win64.zip` - letzteres holt
      sich das Werkzeug unter Menüpunkt 2 selbst. Von der Sitzung aus
      nicht machbar: die GitHub-Werkzeuge hier können Releases nur lesen,
      nicht befüllen. `DOWNLOAD-LINKS.txt` trägt den festen
      `releases/latest`-Link bereits als Weg 1.
- [ ] **Stolperstein Download-Adressen am Arbeits-Zweig:** Die drei
      Teil-Adressen (jetzt Weg 2 in `04-Download-Links/DOWNLOAD-LINKS.txt`)
      zeigen auf `claude/jolly-bell-qmnsv0`. Läuft der Zweig irgendwann
      zusammen oder wird umbenannt, laufen sie ins Leere (Hinweis steht in
      der Datei). Mit dem veröffentlichten Release ist das entschärft –
      Weg 1 hängt an keinem Zweig.
- [ ] **Bei Bedarf `tools/stick-bauen.js`:** ein kleiner Bauer, der aus
      den Repo-Quellen (Teile zusammenfügen, PDF und Einstellungs-Dateien
      einsammeln) den kompletten Stick-Ordner samt Programm-ZIP frisch
      erzeugt - dann ist der Stick jederzeit reproduzierbar statt einmal
      von Hand gebaut.

## Zahnrad „Personalisieren" (Robertos Auftrag vom 21.09.)

Zwei Dinge in einem neuen Zahnrad-Reiter, nur für Verwalter:

- [x] **Rechte-Matrix je Benutzergruppe** (gemeinsame Datei, `config|rechte`):
      je Bereich „ausgeblendet / nur ansehen / bearbeiten" für Bearbeiter
      und Leser, Aktionen (Drucken, Monitor, Datensicherung, Zahnrad,
      Störung melden) „gesperrt / erlaubt". Verwalter nie eingeschränkt.
      Standard = Verhalten vor dem 21.09., ein Update ändert nichts. Leser
      bleibt Nur-Leser (Höchststufe „nur ansehen"), Ausnahme Störungen
      (eigene Datei, wie bisher). Härtetest harte-75.
- [x] **Übersicht je Rechner** (localStorage `wk-uebersicht-layout`): fünf
      Layout-Vorlagen (Standard, Morgenrunde, Leitstand, Planung, Schlank),
      zwölf Bausteine einzeln an/aus, vier Abschnitte in der Reihenfolge
      tauschbar. Gilt nur auf dem Rechner, an dem es gesetzt wurde.
- [x] **Anordnen-Modus direkt auf der Übersicht** (Robertos Gedanke vom
      21.09.): „Übersicht direkt anordnen" im Reiter friert die Übersicht
      ein – jede Kachel bekommt einen orangen Rahmen mit Griff, Pfeilen und
      ✕, Kacheln lassen sich ziehen, Kennzahl-Kacheln einzeln schieben,
      Tagesliste/Pinnwand tauschen die Seiten (⇄), Ausgeblendetes steht
      oben als „+"-Chip, Vorlagen-Auswahl in der Leiste. „Fertig" oder Esc
      beendet den Modus. Alles sofort gespeichert, je Rechner.
- [x] **Nachschärfung 21.09.:** Benutzerliste und Rechte-Matrix an EINEM Ort
      – eigener Zahnrad-Reiter „Benutzer & Rechte" (vorher gesplittet in
      Team & Schichten und Personalisieren). Personalisieren behält nur die
      Übersicht. Dazu je Schichtplan-Notiz die Wahl „Sichtbar für": Alle /
      Bearbeiter und Verwalter / Nur Verwalter (Feld `sichtbarFuer` am
      Eintrag; alte Notizen gelten für alle). harte-75 Teil D.
- [ ] **Roberto probiert es am Rechner:** Reiter Personalisieren aufrufen,
      Vorlage „Morgenrunde" am Morgenrunden-Rechner setzen, einem
      Bearbeiter testweise „Planung ausgeblendet" geben und am zweiten
      Rechner nachsehen. Wünsche zu weiteren Vorlagen oder Bausteinen
      hierher.
- [x] **Zwei Prüfstände gehärtet (Fund aus der Suite vom 21.09.):**
      harte-33 wartete nach dem gleichzeitigen Speichern feste 3 s – die
      Hintergrund-Warteschlange braucht unter Last mal länger (alter wie
      neuer Stand je 1 von 3 rot, gemessen). Jetzt wartet der Test auf das
      Eintreffen in der Datei, Obergrenze 25 s bleibt die Prüfung. harte-20
      ließ die Gegenprobe-Seite mit Schreibrecht offen, die dann nach dem
      „Entzug" weiterschrieb; sie wird jetzt vorher geschlossen. Beides
      Testfehler, keine App-Fehler – die App schrieb in allen Fällen richtig.
- [ ] **Bewusst nicht drin:** Rechte je EINZELNEM Benutzer (nur je Gruppe)
      und ein Verwalter-Layout, das für alle Rechner gilt – beides auf
      Zuruf machbar.

## Ansichts-Schalter + Mitarbeiter-Kachel (Robertos Ansage vom 21.09.)

- [x] **Auge = Ansichts-Schalter für den Verwalter:** Menü „Cockpit ansehen
      als Verwalter / Bearbeiter / Leser" plus Nachtmodus. Die Simulation
      greift an der Rechte-Ableitung, alles darunter (readerMode,
      Rechte-Matrix, Notiz-Sichtbarkeit, Klammer) folgt wie einer echten
      Anmeldung; orange Hinweisleiste mit „Zurück zur Verwalter-Ansicht".
      Bearbeiter und Leser behalten das Auge als Nachtschicht-Modus.
      Härtetest harte-78.
- [x] **Kopfzeile ohne Ortsnamen** („Scheurich" / „Soendgen Keramik" statt
      „… · Kleinheubach").
- [x] **Termin-Kachel „Heute · Montag" mit „Anwesende"-Dropdown** (Robertos
      Wahl: zuerst Vorlage 4 Seitenleiste, dann umentschieden auf Vorlage 2
      Dropdown – „macht das Ganze ruhiger"; NICHT die „Heute da"-Kachel).
      Die Terminliste bleibt; rechts im Kopf der Knopf „👷 Anwesende N · x
      offen", sein Menü listet die heute Anwesenden nach Früh/Spät/Nacht
      (laufende Schicht „jetzt") mit „erledigt / gesamt", oben „Termine".
      Abwesende (Schule, Krank, Urlaub) nur grau als „Nicht da". Wahl einer
      Person: Backlog-Arbeiten mit `wer` + `geplant` = heute, To-dos mit
      Frist bis heute oder ohne Frist (spätere als Zeile), Planungs-Notizen
      des Tages – Kästchen hakt ab/auf, Stift öffnet den Dialog, „← zurück
      zu den Terminen". Rechte über die Matrix (Arbeiten/Notizen: Planung,
      To-dos: To-dos). Härtetest harte-79 (34 Prüfungen).
- [x] **Notizen abhakbar** (Robertos Nachschärfung): eine Planungs-Notiz
      („Zu Markus") ist ein Auftrag – abgehakt = erledigt (`status: done`,
      `erledigtAm`, `erledigtVon`), bleibt durchgestrichen stehen; in der
      Planungszelle und im Wochen-Ausdruck mit ✓ statt 📝. In harte-79.
- [x] **Links ans Benutzerkonto** (Robertos Ansage): Feld „Link-Sammlung"
      je Benutzer im Zahnrad „Benutzer & Rechte" (Kürzel, z. B. RC). Mit
      Kürzel sieht der Benutzer im Linkstreifen nur diese Sammlung, ohne
      Umschalter; ein neues Kürzel entsteht mit dem ersten Link. Leer = wie
      bisher. Härtetest harte-80 (Teil A).
- [x] **Störberichte-Datei in der Dateiverwaltung** (Robertos Ansage):
      eigener Abschnitt im Dialog „Gemeinsame Datei" – neu anlegen,
      vorhandene öffnen/wechseln, mit Schreibrecht verbinden, trennen, mit
      Kennkarte; auch für Leser. Die Hinweisleisten im Schichtbuch bleiben.
      Härtetest harte-80 (Teil B).
- [x] **Entschieden (Roberto, 21.09.): KEINE eigenen Dateien für To-dos und
      Zeiterfassung** – es bleibt bei Hauptdatei + Störberichte-Datei.
      Begründung: To-dos schreiben dieselben Leute wie die Hauptdaten;
      für die Zeiterfassung greift keiner der beiden Gründe (Eintragen
      ohne Schreibrecht, engerer Schutz am Laufwerk). Jede weitere Datei
      wäre ein weiterer Verbindungsweg je Rechner. Wieder aufmachen nur,
      wenn sich einer der beiden Gründe ändert.
- [x] **Am Rechner ausprobiert (Roberto, 21.09.):** Termin-Kachel mit
      Dropdown, abhakbare Notizen, Link-Kürzel am Konto, Störberichte-Datei
      im Datei-Dialog – „passt soweit".
- [ ] **Bewusst nicht drin:** Störungen mit Restarbeit in der Personen-Liste
      – ein Störbericht hat keine zuständige Person. Sobald die Restarbeit als
      Arbeit eingeplant ist, steht sie beim Kollegen. Wenn Roberto Störungen
      eine Person geben will: Feld „wer" am Störbericht, auf Zuruf.

## Gruppen-Verwalter (Robertos Ansage vom 21.09.)

- [x] **Scheurich-Verwalter springt frei zwischen den Werkstätten und ist
      in Soendgen Verwalter** („GodMode"): Anmeldung als Verwalter in der
      Leit-Werkstatt stellt einen Pass auf dem Rechner aus
      (`bta-gruppenverwalter`, ohne Namensraum). Kopfzeile: Knopf
      „⇄ Soendgen Keramik" / „⇄ Scheurich". In Soendgen zählt der Pass als
      Verwalter-Anmeldung, ohne dass die Person in deren Liste steht –
      Soendgen sieht in seinen Einstellungen nichts davon. Abmelden nimmt
      den Pass. Härtetest harte-77 (Gegenprobe: Rechner ohne Pass bekommt
      in Soendgen die normale Anmeldung).
- [x] **Mitarbeiter klar getrennt – geprüft:** Team, Benutzer, Rechte,
      Regeln, Anlagen, alle Einträge liegen je Werkstatt in der eigenen
      Datei; Zwischenspeicher und Sicherungen je Standort im eigenen
      Namensraum. harte-77 (3): im Soendgen-Zahnrad steht nur das
      Soendgen-Team.
- [ ] **Stolperstein:** Der Pass braucht eine Benutzerliste in Scheurich
      (sonst gibt es keine „Anmeldung als Verwalter"). Und die
      Soendgen-Dateien müssen auf Robertos Rechner einmal verbunden werden
      (Werkzeug-Vorgabe oder Ordner-Symbol) – danach gemerkt.

## Zahnrad-Ausbau „Regeln & Listen" + „Dieser Rechner" (Robertos Wahl vom 21.09.)

Aus der Ideenliste gewählt: Feiertage (2), eigene Listen (4), Schwellen und
Ziele (5), Rechner-Einstellungen (6), Vorlagen und Pflichtfelder (8).

- [x] **Reiter „Regeln & Listen"** (gemeinsame Datei, `config|regeln`, mit
      „Speichern" übernommen): Bundesland für die gesetzlichen Feiertage
      (Vorgabe: Bundesland des Standorts, alle 16 Länder hinterlegt) und
      eigene freie Tage (Betriebsferien, Brückentage) – gelten wie
      Feiertage in Rotation, R+I und Schichtplan. Fehlerarten und
      Abwesenheitsgründe frei pflegbar, Gewerk-Namen umbenennbar.
      Schwellen: Störung „lang" ab X Minuten (Filter und roter Ausfall im
      Schichtbericht), To-do-Vorwarnung X Tage vor der Frist (⏳ orange),
      TPM-Quote-Ziel (Halbkreis wird darunter orange), OEE grün/orange ab,
      Archiv-Erinnerung ab X Jahren. Textbausteine für Pinnwand und
      Störbericht (Beschreibung, Sofort Maßnahme), zusätzliche
      Pflichtfelder im Störbericht. Ohne Einstellung gilt exakt der
      bisherige Stand. Härtetest harte-76.
- [x] **Personalisieren → „Dieser Rechner"** (localStorage `wk-geraet`):
      Startansicht beim Öffnen, Zoom 80–150 % (über die
      Wurzel-Schriftgröße), Nachtmodus automatisch im Zeitfenster,
      Leser-Rücksprung 1–120 Minuten statt fest 15.
- [ ] **Bewusst nicht drin:** Prioritätsstufen (hoch/mittel/normal sind
      fest verdrahtet und in Auswertungen verbaut), Monitor-Umlauftakt (es
      gibt keinen Umlauf – der Monitor zeigt alles gleichzeitig), Logo auf
      Ausdrucken, Schichtzeiten (Punkt 1 und 3 – auf Zuruf).
- [ ] **Roberto prüft am Rechner:** Bundesland und Betriebsferien setzen,
      eine eigene Fehlerart anlegen, am Hallenrechner Zoom und
      Nachtmodus-Automatik ausprobieren.

## Prüfstand-Durchsicht (Robertos Frage vom 23.09.) – UMGESETZT („mach du es sinnvoll und sicher")

**Ergebnis, gemessen am 23.09. nach dem Aufräumen:** 74 Härtetests in
**25,8 min** (vorher 81 in 43,7 min), alle grün nach einer Korrektur an
harte-81 (der Test hatte sich unbemerkt auf die 30-s-Wartezeit verlassen:
In der Zeit las der Eigen-Abgleich der App einmal und legte die Kennkarte
an, und die Datei alterte über die Kurzblick-Ruhefrist – jetzt macht der
Test beides ausdrücklich: ein Abgleich zum Einpendeln, dann 5,5 s warten).
Echtes Electron-Programm (`pruefe-programm.js`) 35/35. Browser-Reserve 5/5 in 156 s. Größte Gewinne:
harte-75 409 → 86 s, harte-40 223 → 61 s, harte-77 164 → 29 s, harte-42 102 → 28 s. Gestrichen:
harte-7, harte-21, vorschau-, veröffentlichungs-, rollout-, leistungs-test
(Begründung unten). Neue Runner-Zeile in README/CLAUDE.md.

Ursprünglicher Befund:

Gemessen am 23.09. (Stoppuhr je Test, alle 81 nacheinander): **43,7 min
Gesamtlaufzeit**, 80 grün, harte-42 in diesem Lauf rot, allein danach
38/38 (Zeitproblem unter Last, wie harte-77 am selben Tag). Nebensuiten:
Smoke 27/27, Sync-Fokus 17/17, Diagnose 48/48, **Veröffentlichung 7/10
(veraltet)**, **Rollout 1 PASS + Abbruch (veraltet)**, Vorschau-Test lädt
Dateien, die es nicht mehr gibt.

- [x] **Zeitfresser ohne Nutzen:** 26 Stellen in 18 Tests schließen
      Dialoge mit „Schließen anklicken, Fehler verschlucken"; ist der
      Dialog schon zu, wartet Playwright 30 s. harte-75: 409 s Laufzeit bei
      19 s echter Wartezeit (Helfer für 13 Rechner). Vorschlag: Frist 1,5 s
      an diesen Stellen – reine Teständerung, geschätzt 10–15 min weniger
      (ungemessen, bis es umgesetzt ist).
- [x] **Verzichtbar (umgesetzt, harte-23 bleibt):** harte-7 (eine der drei Prüfungen ist
      leer: `count() >= 0`, der Rest steckt in harte-8/42/75); harte-21
      (dieselben vier Fragen wie harte-34, dort gründlicher);
      `tests/vorschau-test.js` (Vorschau-Dateien existieren nicht mehr);
      `tests/veroeffentlichungs-test.js` (schreibt ohne Zeitstempel am
      Speicherweg vorbei; dieselben Fragen beantworten Sync-Fokus,
      harte-13/14/70 grün); `tests/rollout-test.js` (Stand 20.08., kennt
      weder Werkstatt-Wahl noch die Hauptleiste vom 10.09. – Abschnitt H
      „Startpaket aktuell?" ist als `startpaket-bauen.js --pruefen`
      erhalten). harte-23 (Umstieg von der Fassung vor dem 10.08.; 455 kB
      Alt-Fassung im Repo) – nur streichen, wenn nirgends mehr ein Stand
      von vor August läuft.
- [x] **Browser-Reserve statt täglich (`tests/run-browser-reserve.sh`):** harte-27/28/29/30/32 prüfen
      Nutzeraktivierung und tote Verweise des Browser-Dateizugriffs; im
      Programm liefert die Brücke „granted" ohne Nachfrage. Vorschlag:
      eigener Runner `run-browser-reserve.sh`, läuft vor einer Freigabe,
      nicht bei jedem Push (zusammen 155 s).
- [x] **Bleiben, auch wenn teuer:** harte-40 OEE-Excel 223 s (echte
      Excel-Datei, einzige Prüfung der Tabelle), harte-70 Doppel-Speichern
      96 s (12 s echte Wartezeit für die Kollision), harte-41 Programm 80 s,
      harte-33 Sieben Jahre 41 s.
- [x] **Gleichzeitiges Bearbeiten DESSELBEN Eintrags (Sonde 23.09., Robertos
      Frage):** Zwei Bearbeiter ändern denselben Zettel: exakt gleichzeitig
      gewann Anna (Datei, beide Fenster, Verlauf eine Zeile); Bernd 3 s
      später → Bernd gewinnt, beide Fenster zeigen seinen Text nach dem
      nächsten Abgleich. Regel im Code (`mergeEntries`): der jüngere
      Zeitstempel gewinnt den GANZEN Eintrag, kein Feld-für-Feld-Mischen,
      keine Sperre beim Tippen; der Unterlegene bekommt „gespeichert" ohne
      Hinweis (die Kontroll-Lesung akzeptiert eine fremde neuere Fassung).
      Sicher gegen Verlust ist es bei VERSCHIEDENEN Einträgen (harte-3/13/
      14/70, Sync-Fokus). **Robertos Entscheidung: Hinweis – GEBAUT
      (23.09.):** Kollisions-Wächter im Sync-Kern (`pruefeKollisionen`):
      Jedes Fenster merkt sich seine jüngsten Änderungen (Felder, alter und
      neuer Wert, 30 min). Trägt ein eingehender FREMDER Stand meine
      geänderten Felder nicht mehr, zeigt die App oben einen gelben Hinweis
      (Gewinner, Eintrag, Feld für Feld „dein Wert · jetzt") mit „Meine
      Fassung wiederherstellen" und „Verstanden". Kein Hinweis, wenn der
      Kollege auf meiner Fassung aufbaut. Gleiche Millisekunde (Sonde!) gilt
      als Überschreiben, wenn Text und Urheber fremd sind. Gilt für Haupt-
      und Störungs-Datei. Damit „gesehen und bewusst geändert" nicht als
      Überschneidung gilt, trägt jede Änderung seit dem 23.09. das Feld
      `basis` (Stempel der Fassung, auf der sie fußt): Liegt die Basis des
      fremden Stands auf oder nach meiner Fassung, kein Hinweis. Die
      Wiederherstellung fußt bewusst auf der alten Basis, damit der andere
      den Hinweis bekommt. Ältere Programmstände ohne `basis` fallen auf die
      Feld-Regel zurück. Nachweis harte-83 (15 Prüfungen, rot gegen den Bau
      davor); in der vollen Suite war K3 vor der basis-Regel einmal rot
      (Tempo-abhängig) – jetzt eindeutig.
- [ ] **Wird beim To-do-Umbau (Schritt 5) sowieso angefasst (Merkposten):** 20 Tests
      erwähnen den Backlog, vorneweg harte-25 (Backlog-Leiste) und
      harte-67 (Berichte + To-do).

## Sammelstelle: Robertos offene Bearbeitungspunkte (Stand 23.09., „behalte sie, bis ich danach frage")

Kurzliste, Details stehen in den jeweiligen Blöcken darunter:

1. ~~Kachel-Inhalt der Übersicht~~ – **GEBAUT 23.09.** (K1 ▾-Menü + K4 fünf Darstellungen + K5 Tabelle im Zahnrad je Benutzergruppe, harte-84).
2. ~~Gruppen-Vorlagen der Übersicht~~ – **mit 1 gebaut:** Reiter Leser-/Bearbeiter-Übersicht im Zahnrad, Vorlage in der gemeinsamen Datei, Rechner ohne eigene Anordnung folgen ihr.
3. **Termin-Kachel mit Anwesenden noch einmal wählen** – V1–V7 gezeigt (V2 gebaut).
4. **Backlog wird To-do** – Vorlagen P1–P3, alle Kombis erhalten, Backlog nur ausblendbar.
5. **Kacheln/Bereiche/Funktionen ein- und ausblendbar, je Benutzergruppe** (Teil von 2 und 4).
6. **Technischer Einkauf** – Vorlagen E1–E5, offene Fragen; laut Flipchart Toni/Paul.
7. ~~Meeting 23.09.: Whiteboard-Übersicht~~ – **GEBAUT 23.09.** (Vorlage „Whiteboard", fünf Kennzahlen, Whiteboard-Zeile, Einkauf-Kachel, harte-85; Monitor als Tafel = Leser-Übersicht, harte-86). Robertos Handgriff: Leser-Vorlage auf Whiteboard setzen + ⚙ Monitor → „Monitor zeigt die Übersicht".
8. **Robertos Handgriffe:** Release v1.1 anlegen, Programm-Ordner tauschen; Hauptpräsentation durchgehen.
9. **Aufräumen überholter ROLLOUT-Punkte** nach „Erledigt" (Angebot, nicht bestätigt).
10. **harte-23 (Umstieg von der Fassung vor dem 10.08.)** streichen, sobald feststeht, dass nirgends mehr ein Stand von vor August läuft.
11. **Baukasten-Übersicht** (24.09.): Stufe 1 **GEBAUT 24.09.** (harte-90, 17 Prüfungen) – ein 12er-Raster, jeder Bereich mit Zieh-Ecke, ◀ ▶, ▾ Breite; Kennzahlen als Block (Robertos Entscheidung); alte Anordnungen werden übersetzt. Offen: Stufe 2 (▾ Inhalt je Bereich) und Stufe 3 (+ Bereich hinzufügen); Robertos Anordnungen legt er später selbst fest.
12. ~~Kachel-Größe ziehen, Termin-Archiv-Aufklapper, Abstände, Kopfzeile nur Verwalter~~ – **GEBAUT 24.09.** (harte-87/88/89).
13. **Schichtprotokoll-Scan vom 24.09.** (Roberto: „machen wir gleich"): PDF aus dem alten System – Spalten SB-Nr./Datum, Schicht, Status, Abweichung, „Was wurde unternommen und warum?", „Was müssen andere unternehmen?", Infos; Zeilen je Störbericht (z. B. SB 31349 Nacht, Heimsoth Rollenofen, Lichtschranke verstellt). Vermutlich Vorlage für den gedruckten Schichtbericht / Vergleich mit unserem Störungs-Ausdruck – Auftrag folgt.
14. ~~Morgenrunde 24.09.~~ – Roberto meinte den **Schichtbericht der letzten 3 Schichten als PDF** (Berichte → Störungen → Drucken). Der war am Bearbeiter-Rechner durch die Kopfzeilen-Regel weg. **Behoben 24.09.:** Drucken ist wieder je Gruppe wählbar (Standard erlaubt), nur Auge, Zahnrad, Monitor, Import/Export bleiben Verwaltersache (`NUR_VERWALTER_AKTIONEN` ohne DRUCKEN; harte-89/78 angepasst). Stand von gestern als Datei war die Überbrückung. **Volle Suite zum Drucken-Bau: 81/81 grün.** Dazu die PDF „Schichtbericht 23.09." aus dem Scan (13 Berichte) über die Druckvorlage erzeugt und geschickt; die Berichte stehen NICHT in der gemeinsamen Datei – auf Wunsch als Import vorbereiten.
15. ~~Klick auf eine Kachel öffnet ihre Pflegestelle~~ (Roberto 24.09.: „lässt mich die Details dazu bearbeiten, in diesem Fall Unfälle") – **GEBAUT 24.09.** (harte-91, 13 Prüfungen; Kachel = Knopf mit Hinweis im Tooltip): `kachelZiel` je Kennzahl – Unfälle/Kosten ins ⚙ Regeln & Listen mit Sprung zum Abschnitt (`openSettings(tab, sprung)`, nur Verwalter), Störungen/To-dos/Backlog/Zeit in die Berichte, Jetzt da in den Schichtplan, Termine/Quoten in den TPM-Plan; Rechte-Matrix gilt, im Anordnen-Modus eingefroren. **Volle Suite: 82/83 grün**, harte-42 (6) unter Suiten-Last rot (Anmeldung nach 500 ms noch nicht durch), allein 38/38 grün – Prüfstand wartet jetzt auf das Schließen des Dialogs.
16. **Teams in einer Kachel?** (Robertos Frage 24.09.: „Kanal oder Chat oder so etwas Ähnliches") – **Antwort gegeben, Entscheidung offen.** Was ohne IT geht: eine Teams-Kachel mit Sprung-Links (Kanal öffnen, Chat mit Person, vorausgefüllte Nachricht z. B. aus einem Störbericht) – Teams öffnet sich daneben. Was nicht geht: Kanal/Chat *in* der Kachel anzeigen (Teams lässt sich nicht einbetten, Lesen braucht eine App-Freigabe durch die IT). Dazwischen, ungemessen: Nachricht aus dem Cockpit in einen Kanal schicken über einen Workflow-Webhook, den Roberto selbst in Teams anlegt – ob der Firmen-Tenant das erlaubt und ob es aus der Datei heraus funktioniert, muss am Werkstatt-Rechner gemessen werden. Vorlagen T1–T3 auf Wunsch. **Nachfrage Mails (24.09.):** dasselbe Bild – Postfach anzeigen braucht IT, Mail *schreiben* geht ohne (Mail-Link mit Empfänger/Betreff/Text öffnet Outlook, ohne Anhang); Rückweg ins Cockpit nur über die gemeinsame Datei. **Outlook (24.09.):** zusätzlich ohne IT möglich – Termindatei (.ics) aus PitStop/R+I/To-do-Frist, die Outlook als Kalendereintrag mit Erinnerung öffnet (auch als Einladung an Kollegen); ob sie am Werkstatt-Rechner ohne Nachfrage in Outlook landet, ist ungemessen (Dateiverknüpfung).
17. ~~Schichtbericht mit einem Klick~~ (Roberto 28.09.: „bei Störungen oben rechts ein extra Button, der mir die PDF anzeigt – letzte 3 Schichten; montags oder bei Feiertag nach dem Wochenende die letzten 3 Schichten mit Eintrag") – **GEBAUT 28.09.** (harte-92, 13 Prüfungen): Knopf **📄 Schichtbericht** in Berichte → Störungen öffnet das bekannte Blatt sofort (ohne Druck-Dialog, für alle Gruppen). Fällt eine der drei Schichten von jetzt auf Sa/So/Feiertag, zeigt das Blatt die letzten drei Schichten mit Einträgen (Wochenend-Bericht und laufende Schicht zählen mit), dazu ein gelber Hinweis; ohne Einträge in 30 Tagen bleibt das Fenster von jetzt. Gilt auch für das Blatt im Druck-Dialog. harte-74/89 grün. **Nachtrag 28.09. (Roberto: „wer den Button sieht, muss ich wählen können; im Blatt ein Knopf Top 3 mit kleiner Analyse, z. B. TS480 Hubeinleger · 4× letzte 7 Tage, schön groß"):** Rechte-Tabelle hat die Zeile **Schichtbericht** (Aktion, Standard „sehen" für Bearbeiter und Leser); im Blatt oben der Knopf **⚠ Top 3** – drei große Karten, gruppiert nach Anlage · Teil, gezählt über alle Berichte der letzten 7 Tage (rechts „4×" + „letzte 7 Tage" + Ausfall + sieben Tagesbalken; links Störung, Ursache und Analyse: wiederholt sich/einmalig, 30 Tage, offen, häufigste Ursache, zuletzt). Knopf nur am Bildschirm, aufgeklappt druckt es mit (harte-93). **Nachtrag 2 (28.09.):** Wochenend-Hinweis raus, in der Zeile steht jetzt „🔧 Aktuell PitStop: Anlage | Nächster PitStop: Datum · Anlage · danach …" (Roberto: „beide Infos wären wichtig"); Knopf-Symbol ⚠ statt Pokal (Roberto: „widersprüchlich"); das Fenster öffnet in Bildschirmgröße und wird nie schmaler als A4 quer (Robertos Bild: zerdrückte Spalten im schmalen Kästchen). **Nachtrag 3 (29.09., Robertos Bild aus der Morgenrunde 07:52: Blatt begann mit Di Früh, 0 Berichte):** Die **laufende Schicht bleibt draußen** – „die interessiert mich erst morgen früh". Knopf und Druck zeigen die drei zuletzt BEENDETEN Schichten (Dienstagmorgen: Mo Früh, Mo Spät, Mo Nacht); die Montags-/Feiertagsregel zählt ab der zuletzt beendeten Schicht rückwärts. harte-92 (S1/S5/S6) und harte-74 umgestellt.
18. ~~Programm-Stand der Benutzer~~ (Roberto 28.09.: „Verwalter muss in den Einstellungen sehen, welche Benutzer auf unserem letzten Stand sind – alle, die auf Aktualisieren geklickt haben") – **GEBAUT 28.09.** (harte-94, 19 Prüfungen inkl. Datei-Teil): Jeder Rechner meldet beim Start `programmStand[Benutzer] = {fassung, gesehen}` in die gemeinsame Datei (Wächter-Feld wie rechte/regeln, einmal je Fassung, höchstens alle 12 h, keine Verlaufszeile, andere Felder behalten ihren Zeitstempel). ⚙ Benutzer & Rechte zeigt die Tabelle „Programm-Stand der Benutzer": Fassung vom, zuletzt gemeldet, ✓ aktuell / ⚠ veraltet / noch nicht gemeldet, „n von m aktuell". Leser an schreibgeschützter Datei können nichts melden. **Fehler aus der Suite behoben (28.09.):** die Meldung lief zuerst über persistConfig und überschrieb den örtlichen Spiegel (harte-77 rot) – jetzt liest sie den eigenen letzten Stand und ergänzt nur das Feld. **Volle Suite danach: 85/86 grün**, harte-5 (Lasttest) unter Suiten-Last rot, allein 14/14 – wartet jetzt auf den Inhalt statt auf 600 ms.
19. ~~Bearbeiter sieht fremde Links ohne Zuteilung~~ (Roberto 28.09.: „Benutzergruppe Bearbeiter hat meinen Hyperlink, obwohl keiner zugeteilt ist") – **BEHOBEN 28.09.** (harte-95 L1): Bearbeiter/Leser ohne Kürzel in „Link-Sammlung" sehen keinen Linkstreifen; mit Kürzel nur die eigene Sammlung; der Umschalter über alle bleibt dem Verwalter. harte-42 (10) gibt MWerkstatt dafür die Sammlung „MW".
20. ~~Verbinden beim Start langsam, Bearbeiter im Lesemodus~~ (Roberto 28.09.: „auf einigen Rechnern dauert das Verbinden lange … muss schnell und zuverlässig sein") – **URSACHE GEFUNDEN UND BEHOBEN 28.09.** (harte-95 V1–V5): Beim Start wurde die Datei bei JEDEM Verbinden komplett neu geschrieben (Rückschreib-Probe), bei einer großen Datei auf dem Netzlaufwerk Sekunden; starteten zwei Rechner gleichzeitig, scheiterte einer zweimal am belegten Schloss und stufte sich DAUERHAFT auf „nur ansehen" zurück (Modus in IndexedDB gemerkt, bis „Jetzt verbinden"). Jetzt: schreiben nur, wenn das Zusammenführen etwas ändert (örtliche Einträge, fehlender Bau-Stand = einmal je neuer Fassung); die örtliche Sicherung blockiert den Start nicht mehr; ⚙ Verlauf & Sicherung zeigt **„Verbindung beim Start (gemessen)"** (Verweis, Rechte, Lesen mit Größe, Abgleich, geschrieben ja/nein) – damit sagt ein langsamer Rechner, WO er langsam ist (Netzlaufwerk, Rechte, Dateigröße). Nebenfund: saveConfig ließ Standort-Kennung und Schreibmarke im Dateikopf weg – behoben (V5). **Ungemessen bleibt die Zeit auf den Werkstatt-Rechnern selbst – bitte nach dem Update dort im ⚙ ablesen und die Zahlen schicken.**
21. ~~App hängt sich beim Verbinden auf~~ (Roberto 28.09.: „an einem der Rechner … öfter vorgefallen, es muss nun funktionieren") – **URSACHE GEFUNDEN UND BEHOBEN 28.09.** (harte-96): Die Merkliste des Browsers (IndexedDB) war die einzige Stelle im Start ohne Frist – hält ein zweites Fenster derselben App die Datenbank fest („blocked"), wartete `indexedDB.open` stumm für immer, und mit ihm der ganze Start (graues Symbol, nichts geht). Jetzt: „blocked" ist ein Fehler, jede Merklisten-Frage hat 4 s Frist, die App läuft ohne gemerkte Datei weiter und nennt die Merkliste als Ursache („Läuft die App in einem zweiten Fenster?"). Dazu ein Wachhund im Cockpit (30 s um das ganze Wiederverbinden, danach läuft die App mit dem örtlichen Stand weiter und sagt, in welcher Phase es hängt) und ein **Start-Protokoll**: jede Phase wird sofort örtlich vermerkt; blieb der vorige Start hängen, zeigt ⚙ → Verlauf & Sicherung rot, WO („Datei lesen, nach 14 s"). **Bitte auf dem Rechner, der hing, nach dem Update dort nachsehen und die Zeile schicken.**
22. **Neuer Rechner (USB-Stick): „EPERM: operation not permitted, open '…\\werkstatt-kalender-daten.schreibe-45252.json'"** (Robertos Bild 28.09.; im Ordner liegen 0-KB-Zwischendateien `…schreibe-22784.json`) – **Software-Seite behoben 28.09.** (harte-97, 9 Prüfungen; neue Programm-ZIP nötig!): Der Schreibweg des Programms (`programm/atomar.js`) macht jetzt bis zu vier Anläufe je Schritt (Anlegen UND Umbenennen, 150/400/900/1800 ms), räumt die Zwischendatei in jedem Fehlerfall weg, räumt alte 0-KB-Zwischendateien vor dem Schreiben auf und nennt im Fehler den Schritt. Bisher gab es beim Anlegen keinen zweiten Anlauf und die halbe Datei blieb liegen. Dazu prüft die neue **Schreibprobe beim Verbinden** (winzige Probedatei statt 5-MB-Rückschreiben) das Laufwerk gleich beim Start – verweigert es, steht die App sofort auf Schreibschutz mit Grund, statt später beim Speichern zu stolpern. **Ungemessen und nicht per Software lösbar:** WARUM dieser Rechner beim Anlegen einer .json im Ordner EPERM bekommt (Rechte des Windows-Kontos auf dem Ordner, Virenscanner, der neue Dateien festhält, oder ein zweites Fenster). Handgriffe: (1) auf dem Rechner ⚙ → Diagnose starten (Schreibtest im echten Ordner), (2) die 0-KB-Zwischendateien im Ordner löschen, (3) prüfen, ob dort dasselbe Windows-Konto wie an deinem Rechner angemeldet ist, (4) neue Programm-ZIP mit atomar.js auf den USB-Stick. **Nebenfund aus der Suite (harte-38/41):** Der 30-s-Abgleich erkannte fremde Änderungen nur am Zeitstempel `savedAt` – zwei Schreibvorgänge mit gleichem Stempel (fremde Uhren, feste Prüfuhr) galten als „nichts Neues". Jetzt zählt Schreibmarke UND Stempel.
23. ~~Import-Reste: Berichte in der Zukunft, leere Einträge, „ohne Schicht"~~ (Robertos Bilder 28.09.: Störungen bis 30.12.2026, Zeilen mit nur einer Nummer wie 0830–0843, „das alles aussortieren ist heftig") – **BEHOBEN 28.09.** (harte-98, 7 Prüfungen): Das waren Reste des ersten ikom-Imports – Dokumente ohne Anlage und Beschreibung (nur laufende Nummer, deshalb auch ohne Schicht) und Dokumente mit Datum in der Zukunft wurden als Störberichte übernommen. Der Einleser überspringt beides jetzt und nennt es in der Bilanz. Für den Bestand: Karte **„Import-Reste aufräumen"** unter ⚙ → Verlauf & Sicherung zählt leere und zukünftige Berichte, ein Klick des Verwalters entfernt genau diese (echte Berichte, auch von heute, bleiben). Zu den Nummern: die alten 4-stelligen (0830) sind die LFDNR des Altsystems; an echten Berichten stimmen sie.
24. **Suite-Flackern „Zustand nach dem Neustart"** (28.09.): In drei vollen Suiten fielen nacheinander harte-42 (6), 75 (B2) und 76 (G1) um – allein, hintereinander und in einem Teil-Lauf 60–76 immer grün. Diagnose-Suite: nach dem Neustart fehlten ALLE Schlüssel, die Seite 1 in den Browser-Speicher geschrieben hatte, obwohl Seite 1 offen blieb; der Quelltext leert den Speicher nirgends; Speicherplatz, Shared Memory und RAM unauffällig. Befund: der Prüf-Browser (Chromium, file://-Ursprung, flüchtiges Profil) verliert den Ursprungs-Speicher gelegentlich – kein Cockpit-Fehler. Letzte Diagnose-Suite 88/89 (nur harte-42 (6)). Offen: Prüfstände so bauen, dass sie den Speicherverlust erkennen und den Fall als „Umgebung" ausweisen statt rot.
25. ~~Störbericht-Dialog: breiter, Vorbelegung, Pflichtfelder, Bald-Felder, scrollbare Anlagen-Liste~~ (Robertos Bild + Ansage 28.09.) – **GEBAUT 28.09.** (harte-99, 17 Prüfungen; harte-17/37/48/51/76 nachgezogen): Karte 880 px statt 540; Status **Erledigt** vorbelegt, **„Behoben am" raus** (Uhrzeit des Speicherns gilt); Schicht nach Uhrzeit (Früh 6–14, Spät 14–22, sonst Nacht); **Kürzel leer und Pflicht**; Beschreibung Pflicht; Ursache + Maßnahme Pflicht bei Erledigt (bei Offen dürfen sie fehlen – Annahme: die Ursache ist bei einer offenen Störung oft noch unbekannt); Ersatzteile, Fotos, Weiterleiten ausgegraut mit BALD (Foto-Weg am Störbericht kommt als eigener Schritt zurück, harte-51 (F) misst den Bald-Zustand); Anlagen-Liste als eigene, scrollbare Liste (max. 220 px, Tippen filtert, Klick übernimmt) statt der Browser-Liste. **Volle Suite zum Dialog-Bau: 90/91** – nur harte-61 (D2) rot, weil die breitere Karte bei 1000 px Fensterhöhe keinen Überlauf mehr erzeugt; der Prüfstand misst jetzt in einem 560 px niedrigen Fenster (8/8).
26. ~~„Hier passiert dauernd etwas – Schreibe-Dateien"~~ (Robertos Explorer-Bild 28.09.: fünf Kennungen an einem Tag, je zwei 0-KB-Dateien `…schreibe-<Nr>.json` für Kalender- und Störungsdatei) – **GEBAUT 28.09.** (harte-100, 4 Prüfungen): Jede dieser Dateien ist ein fehlgeschlagener Schreibversuch des Programms (Punkt 22) – der alte Schreibweg ließ sie liegen. Das Cockpit räumt sie jetzt **beim Verbinden** über die vorhandene Programm-Brücke weg (auch ohne neue Programm-ZIP): Zwischendateien des eigenen Dateistamms, älter als 10 Minuten; jüngere bleiben (ein anderes Fenster könnte gerade schreiben). ⚙ → Verlauf & Sicherung nennt den Befund je Datei („2 gefunden, 1 weggeräumt, 1 noch da"). Fünf Kennungen = fünf Programmstarts, bei denen das Anlegen der Zwischendatei scheiterte – dieser Rechner bekommt beim Schreiben in den Ordner regelmäßig EPERM (Punkt 22, Handgriffe 1–4 gelten weiter; mit der neuen ZIP werden die Anläufe wiederholt und nichts bleibt liegen). Im Browser-Betrieb gibt es keine Zwischendateien.
27. **„An einem der Rechner hängt die App noch sehr; die Datei verbindet sich nicht direkt, man muss den Schreibzugriff immer wieder neu aufbauen"** (Roberto 28.09.) – **TEILANTWORT, MESSUNG STEHT AUS.** „Schreibzugriff immer wieder neu aufbauen" ist das Bild des **Browser-Betriebs** (HTML-Datei in Edge/Chrome): der Browser vergisst die Schreiberlaubnis auf die Datei beim Schließen und fragt nach jedem Neustart erneut („Jetzt verbinden") – das kann die Software nicht abstellen, es ist eine Sicherheitsregel des Browsers. Als **Programm** (Werkstatt-Cockpit vom USB-Stick) bleibt die Datei von selbst verbunden. Die Leiste „Schreibzugriff neu bestätigen" sagt das jetzt dazu (harte-95 hat die Leiste, Text `[data-browser-hinweis]` nur im Browser). Das „Hängen" selbst ist ohne Messung nicht zuzuordnen (Punkt 21 hat die Merkliste behoben – ob dieser Rechner den neuen Stand überhaupt schon hat, ist unbekannt). **Robertos Handgriffe an diesem Rechner:** (1) sagen, ob dort Programm oder Browser läuft, (2) Update einspielen, (3) nach dem nächsten Start ⚙ → Verlauf & Sicherung öffnen und die vier Zeilen schicken: „Verbindung beim Start (gemessen)", roter Start-Hänger (falls da), „Zwischendateien", und in Benutzer & Rechte den Programm-Stand dieses Benutzers. Erst damit ist klar, ob es Netzlaufwerk, Rechte, Dateigröße oder eine zweite Instanz ist.
28. ~~Berichte speichern teilweise doppelt; Klick auf Speichern schließt das Popout langsam~~ (Roberto 28.09.) – **URSACHE GEFUNDEN UND BEHOBEN 28.09.** (harte-101): Beides war EIN Fehler. Die Maske blieb offen, bis die Störungs-Datei auf dem Netzlaufwerk geschrieben war (Sekunden), und der Speichern-Knopf blieb in dieser Zeit klickbar – der zweite Klick (Ungeduld, „hat er's genommen?") legte denselben Bericht mit neuer Kennung und nächster Nummer noch einmal an; das Zusammenführen behielt korrekt beide. Jetzt: Ein laufendes Speichern sperrt weitere Klicks (Knopf zeigt „Speichert …"), und die Maske schließt, sobald der Bericht örtlich steht – die Datei wird im Hintergrund geschrieben, ein Fehler dort meldet sich wie bisher. Gilt für Neuanlage, Bearbeiten, „Speichern + zur Zeiterfassung" und das Speichern aus dem Konflikt-Dialog. **Die vorhandenen Doppelten** müssen von Hand weg (Bericht öffnen → Löschen; sie sind an gleichem Text und aufeinanderfolgenden Nummern zu erkennen) – auf Wunsch baue ich dafür eine Karte „Doppelte Berichte" ins ⚙ wie bei den Import-Resten. **Volle Suite zu diesem Bau: 93/93 grün** (erste Suite des Tages ohne Flackern – auch harte-42 (6), 75 (B2), 76 (G1) aus Punkt 24 hielten).
29. **Echtbetrieb Störberichte ab 28.09.** (Roberto: „Ab heute erfassen die Mitarbeiter der Werkstatt über zwei PCs Störberichte – die ersten Tests waren gut und positiv"). Das ist der erste Tag mit zwei gleichzeitig schreibenden Rechnern an der Störungs-Datei im Werkstatt-Alltag. Was in den ersten Tagen zu beobachten ist: doppelte Berichte (Punkt 28 – erst mit dem Stand c852c7a auf beiden Rechnern ausgeschlossen), Nummern-Kollisionen bei gleichzeitiger Meldung (Regel rückt einen weiter, harte-17), Zwischendateien im Ordner (Punkt 26), Startzeiten im ⚙. **Robertos Rückmeldung kommt am 29.09. früh** (Programm oder Browser am hängenden Rechner, ⚙-Zeilen, Zahl der Doppelten).
30. ~~Programm-ZIP 1.2 bauen~~ (Robertos „Ja" zur Sofort-Liste vom 29.09., Punkt 1) – **GEBAUT 29.09.:** `Werkstatt-Cockpit-Programm-win64.zip`, 115.584.828 Bytes (Electron 33.4.11, Version 1.2.0). Im Paket geprüft: `atomar.js` mit Anläufen und Aufräumen, `main.js` nutzt `schreibeAtomar` und hat `stat`, App-HTML = Stand c852c7a (Doppelklick-Sperre, Zwischendateien-Aufräumen, Schichtbericht, Programm-Stand). Teil-Dateien in `programm/verteilung/` (Teil 1 60.817.408 Bytes, Teil 2 54.767.420 Bytes, zusammengesetzt byte-gleich per SHA-256 `fa55caa2…`). Zettel angeglichen: LIESMICH 1.2, RELEASE-ANLEITUNG v1.2 / 29.09., DOWNLOAD-LINKS, HIER-FEHLT-NOCH-DAS-PROGRAMM. **Echtes Electron (`pruefe-programm.js`): 35/35** – ein erster Lauf stürzte beim Werkstatt-Klick ab, weil ein Electron aus einem überlappenden Aufruf noch lief (Prüfstand räumt jetzt im Absturzfall selbst auf und druckt das Electron-Protokoll). **Robertos Handgriffe:** Release v1.2 nach RELEASE-ANLEITUNG (Komplettpaket + Programm-ZIP), Programm-Ordner auf beiden Werkstatt-PCs und dem neuen Rechner tauschen – Daten und gemerkte Pfade bleiben. Erst damit wirken EPERM-Anläufe und das Ende der 0-KB-Reste.
31. ~~⚙-Karte „Doppelte Störberichte"~~ (Sofort-Liste 29.09., Punkt 2) – **GEBAUT 29.09.** (harte-102, 9 Prüfungen): Karte unter ⚙ → Verlauf & Sicherung neben den Import-Resten. Doppel = gleicher Tag, gleiche Schicht, Anlage, Text und Kürzel, binnen 10 Minuten zweimal gemeldet (das Bild des Doppelklicks aus Punkt 28); je Gruppe bleibt der vollständigste Bericht (mehr gefüllte Felder), bei Gleichstand die kleinere Nummer. Die Karte listet die Gruppen mit „bleibt Nr. … / weg: …", der Knopf des Verwalters entfernt genau die Kopien. Nicht als Doppel gewertet: gleicher Text mit mehr als 10 Minuten Abstand, anderes Kürzel, Berichte ohne Meldezeit.
32. ~~Nachtmodus-Knopf für Bearbeiter und Leser~~ (Sofort-Liste 29.09., Punkt 3) – **GEBAUT 29.09.:** Mond-Knopf 🌙 oben rechts für alle, die nicht Verwalter sind (auch „Nur ansehen"); reine Anzeige, kein Recht, deshalb ohne Matrix-Zeile. harte-78 (6) und harte-89 (K2/K3) auf den neuen Stand.
33. ~~Prüfstände gegen das Suite-Flackern~~ (Sofort-Liste 29.09., Punkt 4; Punkt 24) – **GEBAUT 29.09.:** harte-42 (6), harte-75 (B2), harte-76 (G1) prüfen nach dem Neustart zuerst, ob der zuvor bestätigte Schlüssel (Benutzer / Layout / Gerät) im Browser-Speicher noch da ist. Fehlt er, hat der Prüf-Browser den Ursprungs-Speicher verloren – die Prüfung wird als **„UMGEBUNG | … nicht wertbar, übersprungen"** ausgewiesen statt rot, die Zählung bleibt sauber. Ein echter Cockpit-Fehler (Speicher da, Verhalten falsch) bleibt rot. **Erste Suite mit dem Wächter (29.09., 95 Härtetests): 94/95** – der Wächter griff zweimal (harte-42 (6) und harte-76 (G1) als UMGEBUNG statt rot); harte-42 brach danach an (7) am offenen Anmelde-Dialog ab, deshalb holt der Prüfstand im Umgebungsfall jetzt die Anmeldung auf Seite 2 nach (aeb6cee; allein 38/38). Kein einziger echter FAIL in der Suite. Der Speicherverlust des Prüf-Browsers unter Suiten-Last ist damit zum zweiten Mal an einem Tag belegt – er bleibt ein Umgebungsbefund, kein Cockpit-Fehler.
34. ~~Backlog-Alter als Kennzahl~~ (Whiteboard 23.09.; Sofort-Liste 29.09., Punkt 5) – **GEBAUT 29.09.** (harte-103, 6 Prüfungen): Kennzahl **„Backlog-Alter (> 48 h / 7 / 14 Tage)"** im Katalog (Gruppe To-dos & Team; Zahl, Ampel, Top 3): Liegezeit offener Backlog-Arbeiten seit der Aufnahme; große Zahl = älter als 14 Tage, Nebenzeile alle drei Stufen, Ampel grün keine / gelb bis 2 / rot, Top 3 = die drei ältesten mit „seit N Tagen"; Klick öffnet den Backlog. Kein Rechner bekommt die Kachel ungefragt – sie wird über ▾ oder die ⚙-Tabelle gewählt.
35. ~~USB-Installations-Stick 1.2 fertig machen~~ (Roberto 29.09.: „kannst du mit mir den neuen Installations-USB-Stick fertig machen?") – **GEBAUT 29.09.** FUND dabei: Stick und Werkzeug trugen seit dem 17.09. den Dateinamen `kalender-daten.json`, die echte Hauptdatei heißt `werkstatt-kalender-daten.json` (Robertos Explorer-Bild vom 28.09., von ihm am 29.09. bestätigt) – ein per Stick eingerichteter Rechner hätte auf eine nicht vorhandene Datei gezeigt. Berichtigt in `02-Einstellungen/standard-einstellungen.json`, `PFADE-ERKLAERT.txt`, im Werkzeug (`$DatenDateiName`) und in `programm/standard-einstellungen.beispiel.json` (Stolperstein „Beispiel-JSON" damit erledigt; Soendgen-Namen auf die App-Vorschläge `soendgen-kalender-daten.json` / `soendgen-stoerungen.json` gestellt). **Ersatzweg im Werkzeug** (Robertos Wahl): „Programm herunterladen" versucht erst das Release, dann die zwei Teil-Dateien vom Arbeits-Zweig und setzt sie selbst zusammen (Byte-Kopie, wie Zusammenfuegen.cmd) – der Stick ist damit ohne Release vollständig nutzbar. **Aufsetz-PDF hat jetzt eine Quelle** (`tools/aufsetzen-pdf.html` + `tools/render-aufsetzen.js`, 3 Seiten: Werkzeug-Weg, Rechner mit alter Fassung tauschen, Hand-Weg, „Wenn etwas klemmt" inkl. EPERM/0-KB-Reste und Start-Hänger; Stolperstein „PDF ohne Quelle" erledigt). **Stick-Bauer** `tools/stick-bauen.js` (Stolperstein erledigt): prüft die Quellen (Teil-Größen im Zettel, Dateinamen, Klammern im Werkzeug, Stand) und baut `programm/ausgabe/BTA-Cockpit-USB-Stick/` + `…-ohne-Programm.zip` (145 kB, Chat-tauglich) und mit `--mit-programm` das `BTA-Cockpit-Komplettpaket.zip` (110,4 MB, Teil-Dateien zusammengesetzt und byte-gleich geprüft). Zettel auf 1.2 / 29.09. **Auf echtem Windows getestet (Roberto, 29.09.):** Stick ersetzt, „Programm herunterladen" holte die ZIP über den Ersatzweg (Teil-Dateien) auf den Stick, „Einrichten" tauschte das Programm auf Robertos Rechner auf 1.2, Verbindung stand sofort. **ERSTE ECHTE MESSUNG von einem Werkstatt-Rechner (Punkt 20/21 erfüllt):** Gemeinsame Datei gesamt 787 ms (Verweis 125 · Rechte 9 · Lesen 110 ms bei 4,6 MB · Abgleich 219 · nichts zu schreiben), Störungs-Datei 683 ms (4,3 MB); keine Zwischendateien-Zeile = keine Reste im Ordner. Kennkarte: werkstatt-kalender-daten.json 7.285 Einträge 4,6 MB, werkstatt-stoerungen.json 2.908 Einträge 4,3 MB. **NEBENFUND:** beide Dateien stehen kurz vor der ~5-MB-Grenze des örtlichen Spiegels (localStorage) – der Punkt „Örtlicher Spiegel in IndexedDB" (Gedankenspiel 21.09.) wird damit vom Langzeit- zum Nahzeit-Thema; ebenso lohnt das Jahres-Archiv für 2025 und älter (⚙ → Jahres-Archiv öffnen). **Release:** von hier aus nicht möglich (GitHub-Antwort: „Creating, editing, or deleting releases is not permitted for this session type") – Robertos Handgriff nach RELEASE-ANLEITUNG, beide ZIPs liegen fertig in `programm/ausgabe/` (nach `node tools/stick-bauen.js --mit-programm`).
36. ~~Kachel „Tagesleistung“ statt „To-dos · Monat“, Heute-Liste heißt „Tagesplan“~~ (Robertos Skizze 01.10.: Tabelle Soll # · Ist # · Erfüllungsgrad %; Wahl: Vorlage A mit dem Halbkreis aus B im Erfüllungsgrad, Überschrift nur „Tagesleistung“) – **GEBAUT 01.10.** (harte-104, 6 Prüfungen): neue Kennzahl `tagesleistung` (Katalog „Termine“, Formen Tabelle/Halbkreis/Zahl) mit neuer Darstellung „Tabelle (Soll · Ist · Grad)“; Soll = alles, was heute im Tagesplan steht (Plan-Punkte TPM/R+I, Termine, To-dos mit Frist heute), Ist = davon erledigt, Ampel grün ab 80 %, gelb ab 50 %; Klick springt zum Tagesplan. Die Whiteboard-Kachel `k-wbtodo` zeigt sie – **gespeicherte Layouts mit „To-dos Soll/Ist“ werden beim Laden umgeschrieben** (sonst bliebe die alte Kachel auf jedem Rechner, der das Whiteboard einmal gewählt hat; T1 misst genau das). Die Heute-Liste heißt „Tagesplan · Donnerstag, 01.10.“ (harte-75/76/79 nachgezogen). „To-dos Soll / Ist“ bleibt im Katalog für eigene Kacheln. Die Tagesplan-Liste selbst wird später überarbeitet (Robertos Ansage).
37. ~~Tagesleistung zweite Runde (Robertos Bild 01.10.: „Format passt gar nicht“)~~ – **GEBAUT 01.10.** (harte-104 jetzt 9 Prüfungen, harte-85/86/91 nachgezogen): Tabellen-Kachel als echtes Raster – Köpfe Soll · Ist · Erfüllungsgrad in EINER Zeile mit Linie darunter, Werte-Zeile fester Höhe, Zahlen und Bogen schließen unten bündig ab (gemessen: Zahl-Unterkante = Bogen-Unterkante, T7), dritte Spalte breit genug für „Erfüllungsgrad“ (nicht mehr abgeschnitten), Soll/Ist stehen auch ohne Erfüllungsgrad (0 · 0 · –); **dritte Runde:** die Fußzeile („grün ab 80 %, gelb ab 50 %“) ist auf Robertos Wunsch ganz raus, Ampelregel bzw. Ziel stehen nur noch im Tooltip der Kachel. **Vierte Runde:** Überschriften aller Kennzahl-Kacheln einheitlich dunkel und fett (Roberto: „alle einheitlich schwarz, deutlicher“; T8 misst die Farbe). **TPM-Erfüllungsgrad** im selben Layout: Whiteboard-Kachel `k-wbtpm` ist jetzt Tabelle (Überschrift „TPM-Erfüllungsgrad · Okt“, Soll = geplante, Ist = erledigte Termine), die Darstellung „Tabelle“ gibt es für alle Quoten und „To-dos Soll / Ist“; gespeicherte Layouts von vor dem Umbau werden einmalig umgeschrieben (`wbStand` 2 im Layout – wer danach bewusst Halbkreis wählt, behält ihn). **Tagesplan-Überschrift mit Datum und Uhrzeit**: „Tagesplan · Donnerstag, 01.10. · 10:42 Uhr“, tickt alle 30 s. Offen: Robertos abgebrochener vierter Punkt („zusätzlich: d…“) – nachgefragt.
38. ~~Kachel „Unfälle“ umbenennen und Ampel~~ (Roberto 01.10.): Überschrift „BG-meldepflichtige Unfälle“ mit Jahreszahl (in der Zeile oder darunter, je nach Platz); unterste Zeile „Ziel 0 · N Tage unfallfrei“ bleibt grün, solange kein Unfall erfasst ist; beim ersten meldepflichtigen Unfall wechseln Zahl und untere Zeile auf Rot. Drei Vorlagen gezeigt, **Robertos Wahl: B** (Jahr als zweite Zeile) – **GEBAUT 01.10.** (harte-104 T10, harte-85 A2 misst Rot mit Unfall): Überschrift „BG-meldepflichtige Unfälle“, Jahreszahl darunter, Zahl und Zeile „Ziel 0 · N Tage unfallfrei“ grün ohne Unfall, rot ab dem ersten; Katalogname „BG-meldepflichtige Unfälle (Jahr)“, Hinweis im ⚙ angepasst.
39. ~~Kachel „Backlog“ als Tacho~~ (Robertos Skizze 01.10.): Halbkreis mit fünf Farbbändern (dunkelgrün → hellgrün → gelb → orange → rot), Zeiger, Skala 0 (fest) links · Zielwert (Vorgabe 200) oben · Obergrenze (Vorgabe >1000) rechts; „Aktueller Stand“ = offene Backlog-Arbeiten heute. Zielwert und Obergrenze als neue Felder in ⚙ Regeln & Listen → Schwellen & Ziele (`regeln.schwellen.backlogZiel`, `backlogObergrenze`), die 0 ist fest. Drei Vorschläge gezeigt, **Robertos Wahl: A mit dem schmalen Ring aus B** – **GEBAUT 01.10.** (harte-104 T9/T11, harte-85/86/91 nachgezogen): neue Kennzahl `backlogOffen` („Backlog offen (Tacho)“) mit Darstellung „tacho“; Whiteboard-Kachel `k-wbbacklog` umgestellt, gespeicherte Layouts werden einmalig umgeschrieben (`wbStand` 3); Felder „Backlog-Tacho Zielwert/Obergrenze“ im ⚙ Schwellen & Ziele (Vorgabe 200/1000). Robertos Hinweis „Zahlen überlappt“: die Zahl steht UNTER dem Bogen, Skalentexte mit Luft zum waagerechten Zeiger (T9 misst Zahl unter Bogen, alles in der Kachel).
40. ~~Bögen einheitlich, Backlog-Tacho größer~~ (Roberto 01.10.: „die beiden Tachos TPM und Tagesleistung nicht dieselbe Größe … Zahlen des Backlogs zu klein … einheitlich und ruhig“) – **GEBAUT 01.10.**: Tagesleistung und TPM nutzen dasselbe Raster, ihr Bogen füllt die dritte Spalte (bis 116 px) und ist damit immer gleich groß; Soll/Ist-Zahlen 2,4 rem. Alle Kennzahl-Kacheln haben jetzt denselben Aufbau: Titel oben, Inhalt mittig im Rest der Kachel (Tabelle, Tacho, Zahl, Halbkreis). Tacho 164 px breit, Zahl 2,1 rem. Gemessen bei 1100/1600/1920 px Fensterbreite: Köpfe ganz ab 1600 px; bei 1100 px wird „Erfüllungsgrad“ mit „…“ gekürzt (Bogen schrumpft mit, nichts steht über den Rand).
41. ~~Kachel „Kosten“ → „Budget <Jahr>“~~ (Robertos Skizze 01.10.): zwei Tachos nebeneinander, **IH** (Instandhaltungsbudget) und **INVEST** (Investbudget), in €; Skala 0 bis Budget, Budgetwerte im ⚙ (Verwalter). Ist-Werte kommen später aus einer Excel-Tabelle, Abgleich 1× am Tag. Drei Vorlagen gezeigt, **Robertos Wahl: B** (zwei Ringe wie Tagesleistung/TPM) – **GEBAUT 01.10.** (harte-104 T12/T13, harte-85 A2/B1/C1, harte-86/91 nachgezogen): Kennzahl `budget` mit Darstellung „budget“, Kopf IH | INVEST mit Linie, je Ring mit Prozent, darunter Ist und „von <Budget>“ (ab 10.000 € in T€), Ring rot über 100 %. Felder im ⚙ „Budget (IH · Invest)“: die bisherigen „Jahresbudget/Bisher ausgegeben“ sind jetzt der IH-Topf (eingetragene Werte bleiben gültig), neu „Invest-Budget“ und „Invest ausgegeben (Ist)“. Whiteboard-Kachel k-wbkosten umgestellt, gespeicherte Layouts einmalig umgeschrieben (`wbStand` 4). **Offen:** Ist-Werte 1× am Tag aus der Excel-Tabelle (Tabelle und Spalten von Roberto, Weg wie bei der OEE-Kachel).
42. **Beobachten: harte-4 „Bestand-Eintrag verloren“ einmal rot** (Suite 01.10. für Stand 2a93ee5, in 57 Läufen davor nie). Gemessen danach: standalone 28/28; sechs parallele Läufe unter Last 6× 28/28; die App schreibt den Eintrags-Speicher beim Start nie von selbst (5 Zeitpunkte); ein sehr früher Import bei 1×/6×/20× gedrosseltem Prozessor lässt den Bestand stehen (9×). **Ursache ungeklärt.** Tritt er wieder auf: Log sichern, Reihenfolge der Importe und Zeitpunkt des Neuladens im Test mitschneiden. Volle Suite für den Budget-Stand aa88e22 (01.10. nachmittags): **96/96, harte-4 grün.** **02.10. mittags:** zweimal hintereinander standalone rot (gegen den gepushten Bau 3361a65, der 40 min vorher in der Suite 97/97 grün war), dritter Lauf 28/28 – also zeitabhängig/wettlaufartig, nicht vom jeweiligen Bau abhängig. Bleibt auf Beobachtung; Verdacht: Timing zwischen `page.reload()` und dem Setzen des Bestands in localStorage. **Messung 09.10. (harte-70 Doppel-Speichern, Rot in den Suiten 05.–09.10. je einmal „Bearbeiter A“):** je fünf Einzelläufe – neuer Bau dfd01d8: 5× 9/9; alter Bau e8b4d4a: 4× 9/9, 1× 8/9 (R2). Die Zeitfrage liegt nicht am Bau des Tages; sie tritt auch standalone etwa in einem von zehn Läufen auf. Bleibt auf Beobachtung; Verdacht: das 12-s-Heilfenster des Tests ist unter Last zu knapp – prüfen, ob die Heil-Kette (1,2/4/10 s) im Test 14 s bekommt oder eine vierte Stufe braucht. **Messung 09.10. nachmittags (Prüfumgebung langsamer, Suite-Lauf 101/102 mit harte-70 6/9):** aktueller Bau a51a3ba fünf Einzelläufe 7/9, 9/9, 9/9, 8/9, 8/9; Bau dfd01d8 von 11:38 unter denselben Bedingungen 8/9, 8/9, 9/9, 9/9, 9/9 – gleiche Rate, also die Umgebung, nicht der Code. **Entscheidend:** dieselbe Prüfung mit 24 s statt 12 s Wartezeit dreimal 9/9 – die Änderung geht NICHT verloren, sie heilt unter Last nur später als 12 s. Folge: das Zeitfenster des Tests ist zu knapp für eine langsame Umgebung; Vorschlag: Test wartet bis zu 24 s und meldet die gemessene Heilzeit.
43. **Server-Werkzeug: Windows-Programme nie als harten Abbruch** (01.10., 13:04, neuer Server): „Einrichten“ brach beim Rechte-Setzen ab – icacls meldete „*BTA-Verwalter: Die Struktur der Sicherheitskennung ist unzulässig“ (Stern = SID-Vorsatz), und unter `ErrorActionPreference = Stop` war die stderr-Zeile das Ende des Laufs. **Behoben:** `Native-Ruhig` (icacls, net) ohne Abbruch, Gruppen-Namen ohne Stern, Zählzeile „Rechte gesetzt: n von 13“; unter pwsh gemessen (Fehlercode und Text kommen an, keine Ausnahme). **Lehre:** Schritt 0 war am Morgen neu und ohne echten Lauf – alles, was nur auf Windows läuft, braucht vor dem Einsatz einen Probelauf auf dem Server (Vorschau reicht nicht, sie ruft icacls nicht auf). Offen: Ampel-Texte im Prüfen-Reiter werden bei langen Meldungen abgeschnitten (nur Anzeige, Protokoll vollständig).
44. **Vorfall 01.10., 13:38: alte App-Datei an Roberto geschickt.** Meine Arbeitsumgebung wurde um 11:26 neu aufgesetzt; die Arbeitskopie stand danach auf dem Stand vom 30.09. (b6e7813), alle Pushes waren unberührt auf dem Branch (f2903df). Ich habe die HTML aus der zurückgesetzten Arbeitskopie verschickt (1.098.160 Bytes = Bau vom 30.09.), Roberto hat sie korrekt auf den Server getauscht und die alten Kacheln gesehen. **Behoben:** Arbeitskopie auf den Branch zurückgesetzt, die richtige Datei (1.109.854 Bytes, Stand aa88e22) geschickt und auf dem Server getauscht. **Lehre / Regel:** vor dem Versenden einer HTML Größe und Inhalt gegen den gepushten Stand prüfen (`git show origin/<branch>:Werkstatt_Kalender_TPM.html | wc -c`, `grep -c` auf ein neues Merkmal) – nicht die Arbeitskopie blind nehmen. Nebenbefund: der Neubau der HTML ist nicht byte-gleich (5 Zeilen, Tailwind-Reihenfolge) – unschädlich, aber der im Repo liegende Bau ist der maßgebliche.
45. ~~Programm-ZIP 1.3 bauen (Schritt 20, Server-Weg)~~ – **GEBAUT 01.10.:** `Werkstatt-Cockpit-Programm-win64.zip` 115.597.872 Bytes (Electron 33, Version 1.3.0), App-HTML aa88e22, `main.js` mit Server-Weg (`programm:server-url` → `http://<server>:8765/app/`, Warteseite alle 10 s). Teile 60.817.408 / 54.780.464 Bytes, SHA-256 `82ea4bb3…` byte-gleich. Electron-Prüfstand 41/41. Zettel angeglichen: LIESMICH 1.3, RELEASE-ANLEITUNG v1.3 (mit Server-Weg-Absatz), DOWNLOAD-LINKS, HIER-FEHLT, LIESMICH-ZUERST. **Robertos Handgriff:** Release v1.3 anlegen (Komplettpaket + Programm-ZIP anhängen) – Anleitung in `programm/verteilung/RELEASE-ANLEITUNG.txt`. Danach Programm-Ordner auf den Rechnern tauschen; „Server-Weg einschalten“ erst am Umschalttag.
46. **Sicherung außerhalb des Servers** – **Robertos Auskunft 01.10.: die IT sichert alle Daten täglich extern.** Damit ist der Kern erledigt. Gute Kombination: der Dienst schreibt jede Nacht um 02:00 eine in sich stimmige Kopie nach `C:\BTA\BTA-Sicherung`, die IT-Sicherung nimmt diese Datei mit (eine laufende SQLite-Datei mit `-wal` allein wäre beim Kopieren nicht sicher stimmig). **Offen nur noch:** bei der IT einmal bestätigen lassen, dass der NEUE Server V-BTACOCKPIT-1 (seit 01.10.) schon im Sicherungsplan ist und `C:\BTA` dabei ist – und einmal eine Datei aus der IT-Sicherung zurückholen lassen (Probe).
47. **Werkstatt-Schlüssel setzen** (vor dem Umschalttag): ohne Schlüssel kann jeder im Firmennetz an den Dienst schreiben. Einstellung im Dienst + Rechner-Werkzeug „Server-Weg einschalten“ mit Schlüssel.
48. ~~IT einbinden~~ – **Robertos Auskunft 01.10.: die IT kennt den Server und das Vorhaben.** Bleibt nur: das Notfallblatt (`05-Server\LIESMICH-NOTFALL.txt`) der IT einmal geben, damit bei Neustart/Updates klar ist, dass die Aufgabe `bta-cockpit-dienst` von selbst startet.
49. **Vertretung** – **Robertos Auskunft 01.10.: Vorhaben und Aufträge entstehen fast immer im Gespräch mit seinem Vertreter; er könnte mit etwas Lernphase einspringen.** Vorschlag für die Lernphase: einmal gemeinsam am Server Prüfen → Sicherung jetzt → Status-Seite, einmal am PC Rechner-Werkzeug Einrichten + Server-Weg. Langfristig weiter sinnvoll: die 18.800-Zeilen-Datei in Bausteine aufteilen, damit Änderungen übersichtlicher werden.
50. **Datenschutz klären** (Einschätzung 01.10.): Zeiterfassung, Anwesenheit, Schichtplan sind Personendaten. Einmal mit Betriebsrat / Datenschutzbeauftragtem anschauen, bevor der Server Regelbetrieb ist.
51. **Notfall einmal üben** (nach dem Umschalttag): Server aus → was macht die Schicht (Notfallzettel), Server zurück → Sicherung einspielen, Zeit messen.
52. **Server-Weg auf Robertos PC testen – Schritte 1–3 ERLEDIGT 02.10.:** App-Datei 1095 kB auf dem Server getauscht (Schichtbericht mit Datum), Programm 1.3 vom Stick eingerichtet (09:58, 5 s, Selbsttest grün), Server-Weg eingeschaltet → Programm verbunden mit `http://v-btacockpit-1:8765`, Kalender-Version 9, 4 ms (10:02). Noch: Eintrag im Programm ↔ zweites Fenster (Browser) live prüfen. Ursprünglicher Plan: – Roberto musste unterbrechen. **Schritt 1 (noch nicht gemacht):** Cockpit schließen → vom Stick `BTA-Cockpit-Werkzeug.cmd` → oben grün „Programm-ZIP liegt bereit“ / „Cockpit ist eingerichtet“ → Reiter Einrichten, Pfade wie vorausgefüllt (W:), Arbeitsplatz, Autostart/Vollbild AUS → „Einrichten“ → Protokoll „Entpacke …“, „Desktop-Verknüpfung angelegt“, „Fertig eingerichtet“ → Cockpit starten: neue Kacheln, noch über W:. **Schritt 2:** Cockpit schließen → Werkzeug Reiter Wartung → Kasten Server-Weg, Adresse `http://v-btacockpit-1:8765` steht vom Stick drin, Schlüssel leer → „Server-Weg einschalten“ → Protokoll „Server antwortet: Fassung 0.3.0“, Ja → „Server-Weg EIN“ → Cockpit starten: kommt vom Server, Server-Karte zeigt V-BTACOCKPIT-1. **Hinweis:** der Server hat den W:-Stand vom 01.10., 13:33 – auf Wunsch vorher/nachher zweiter Import (wiederholbar). Zurück jederzeit mit „Server-Weg ausschalten“. Danach: Umschalttag planen (46/47 vorher klären).
53. ~~Schichtbericht (Morgenrunde): drei Knöpfe + TPM-Tacho im Kopf~~ (Robertos Bild 02.10.): ① PitStop-Quote letzte 3 Monate, ② PitStop, ③ Auswahl-Liste, dazu TPM-Quote des Monats als Tacho. Vier Vorlagen gezeigt, **Robertos Wahl: A mit zwei Änderungen** – Tacho links neben der Überschrift, Knöpfe rechts vor dem Stand; Knöpfe NICHT schwarz („verschwindet im Bericht“), sondern farbig mit Unterkante, Haupt-Knopf gefüllt, die anderen umrandet, „Top 3“ in derselben Farbe. Farbe: **Orange** (Robertos „A“ = erstes Muster). **GEBAUT 02.10.** (harte-105, 11 Prüfungen; harte-92/93/89 grün): Tacho „TPM-Quote <Monat>“ fällig bis heute (TPM + R+I), Knöpfe „📈 TPM-Quote 3 Mon. · NN %“ (gefüllt, klappt drei Monatsbalken + Summe auf; **Robertos Änderung 02.10.: PitStop + R+I zusammen, nur die letzten drei abgeschlossenen Monate, der laufende Monat bleibt draußen** – der steht im Tacho), „🔧 PitStop“ (heute · nächste 7 Tage · liegengeblieben 60 Tage, rot) und „⚠ Top 3“ (umrandet). Knöpfe im Druck unsichtbar, Tacho druckt mit. **Auswahl ③ = Datumsauswahl** (Roberto 02.10.: „so kann man sich alte Zusammenfassungen anschauen“) – **GEBAUT 02.10.** (harte-105 K7, im echten Blatt-Fenster gemessen): 📅-Feld im Kopf; ein früherer Tag zeigt das Blatt der Morgenrunde an diesem Tag (07:00, gleiche Schicht-Wahl inkl. Montag/Feiertag), Tacho, 3-Monats-Quote, PitStop und Top 3 auf diesen Tag bezogen; orangener Hinweis „Nachschau … Erledigt/offen zeigt den Stand von heute“; „↺ Heute“ zurück. Technik: das Blatt fragt über `window.opener.__wkSchichtberichtFuer(datum)` – im gespeicherten Blatt ohne offenes Cockpit erscheint ein Hinweis statt des Wechsels. **Volle Suite für Stand 86875e9: 97/97** (1.727 Prüfungen). Link zum ausführlichen 3-Monats-Blatt aus dem Blatt heraus nicht gebaut (das Blatt ist ein eigenes Fenster ohne Draht zur App). Offen: Inhalt der Auswahl-Liste (angenommen: Zeitraum letzte 3 Schichten / 24 h / Woche). **Wichtig zur TPM-Quote:** die bisherige Monatsquote zählt auch die noch kommenden PitStops des Monats als „nicht erledigt“ (02.10.: 4 von 38 = 11 %) – für die Morgenrunde wird „fällig bis heute“ vorgeschlagen (4 von 5 = 80 %). Knopf ① kann das vorhandene 3-Monats-Blatt (`buildDiagrammQuartalHTML`) öffnen.
54. ~~BEFUND Server-Weg 02.10.: OEE-Kachel rot („Tabelle prüfen“)~~ – **GEBAUT 02.10. als allgemeiner Weg für Excel-Quellen** (Robertos Ansage: „in Zukunft immer öfter Excel-Daten lesen – nicht vernachlässigen“). Kein OEE-Sonderweg, sondern **Excel-Quellen auf dem Server:** Dienst 0.4.0 hält je Standort eine Kopie der Tabellen (`C:\BTA\BTA-Scheurich\quellen\`, Wege `GET/POST/DELETE /api/<standort>/quellen[/<name>]`, Stand = Änderungszeit der Vorlage, Schlüsselpflicht beim Einspielen, nur .xlsx/.xlsm/.xls/.csv, kein Pfad). **Browser und Monitor** lesen die Kopie; das **Programm** (Brücke) liest vom Laufwerk und spielt die Datei auf den Server, sobald sie dort fehlt oder älter ist (Zubringer – ein Rechner mit W:-Zugriff genügt; der gemerkte OEE-Ordner aus der Datei-Fassung gilt weiter, nichts neu wählen). Unverändert: nur `stat`, kein Lesen der ganzen Mappe im Minutentakt (vorher las die Datei-Fassung sie jede Minute komplett). Fehlt die Kopie noch, sagt die Kachel das (Tooltip) statt stummem Rot; ⚙ → OEE erklärt Kopie und Zubringer. **Rot-Nachweis:** `tests/server/pruefe-quellen-am-server.js` gegen den alten Bau rot (Q1–Q4 „Tabelle prüfen“, keine Kopie), neuer Bau 8/8; `pruefe-dienst.js` 40/40 (Q1–Q8 neu); `pruefe-app-am-server` 15/15; harte-40 34/34; **volle Suite 97/97 (1.696 Prüfungen).** Status-Seite zeigt die Quellen mit Stand. **Robertos Handgriffe:** Stick-ZIP (Dienst 0.4.0) → am Server „Einrichten“ wiederholen (tauscht den Dienst, Datenbanken bleiben) → App-Datei tauschen → am PC im Programm F5: OEE-Kachel grün, Status-Seite nennt die Quelle. **Derselbe Weg steht für die Budget-Excel (Punkt 41) bereit** – dort fehlt nur noch der Leser für die Ist-Werte.
55. **Werkzeug-Knopf „Dienst tauschen“** (Robertos Frage 02.10.: „muss das mit der ZIP nun immer bei jedem Umbau gemacht werden?“ – Antwort: nein, nur bei Dienst-Änderungen; App-Umbauten laufen über „App-Datei tauschen“). Damit ein Dienst-Update ohne ganze Stick-ZIP geht: Knopf im Server-Werkzeug, der nur `dienst.js`/`db.js` nach `C:\BTA\BTA-Programm\Dienst` kopiert, die Aufgabe neu startet und die Fassung prüft – ohne Ordner/Gruppen/Rechte/Firewall. Dazu Versand nur der zwei Dateien statt der ZIP.
56. **VORFALL 02.10., 10:06 – 2.905 Einträge auf dem Server „gelöscht“ (Version 10, 5.812 Änderungen) – URSACHE GEFUNDEN, BEHOBEN.** Messung (Sicherung 02:00 gegen Export v14): weg sind 2.903 **ikom-Alt-Störberichte** (Import 09./10./28.09.) + 2 Test-Störungen, alle **in der Kalender-Datei** statt in der Störungs-Datei, ohne Kategorie und Name (≈ 2,9 MB der 4,6 MB!). Die App zeigt sie nie (Lade-Filter: Kategorie + Name als Text); beim ersten Speichern im Server-Betrieb (Zettel, 4 min nach Umstellung) ging der Bestand ohne sie zurück → Speicherschicht: 2.905 Löschungen + 2.905 Verlaufszeilen. Im Datei-Betrieb blieb das verborgen, weil der 30-s-Abgleich sie vor dem ersten Speichern wieder in den Arbeitsstand mischt; der Server meldet nur echte Änderungen. Die alte Notbremse (>1000 weg UND <100 bleiben) griff nicht (4.406 blieben). **Behoben:** `stampEntries` nimmt im Kalender nie einen Eintrag in die Löschmenge, den die App nicht darstellen kann (`istFremderEintrag`, Störberichte ausgenommen – dort gibt es Kategorie/Name nicht); die Server-Notbremse meldet sich jetzt laut. **Rot-Nachweis:** `pruefe-app-am-server.js` C13 (150 sichtbare + 1.200 fremde, Speichern aus dem gefilterten Stand): alter Bau 1.200 gelöscht, neuer Bau 0; harte-69 8/8, harte-17 15/15; **volle Suite 97/97 (1.696 Prüfungen).** **Server:** Rückweg (Werkzeug → „Sicherung einspielen…“, 02:00-Kopie) oder stehen lassen – entscheidet Roberto; vor dem Umschalttag kommt ohnehin der frische W:-Import. **OFFEN – Robertos Entscheidung:** Die 2.905 fremden Einträge sind Ballast in der Kalender-Datei auf W: (seit 09.09.; die Störungs-Datei hat die Berichte vermutlich selbst – Prüfung über die Störungs-Sicherung steht aus). Ein ausdrücklicher Aufräumweg (Zahnrad → Verlauf & Sicherung → „Fremde Einträge aufräumen“, mit Zählung und Rückfrage, oder tools-Skript) würde die Datei um ~2,9 MB verkleinern und das 5-MB-Problem entschärfen. Wie kamen sie dorthin? Noch ungeklärt (ikom-Import schreibt über persistStoer in die Störungs-Datei – Verdacht: Programm 09.09. ohne verbundene Störungs-Datei).
57. ~~Tagesplan für den Werkstatt-Monitor umbauen~~ (Roberto 04.10.: Personen-Auswahlmenü zu unübersichtlich; alle Termine auf einmal, je Zeile Uhrzeit und Wer) – fünf Vorlagen geschickt, **Robertos Wahl: A1 mit Spaltenfolge Art · Anlage/Ort · Was · Uhrzeit · Wer · Erledigt, „alles flexibel anpassbar, Zuteilungen landen in der Planung“. GEBAUT 05.10.:** Tabelle statt Menü, nach Schicht gruppiert (aus der Uhrzeit, sonst aus der Schicht der zugeteilten Person; ohne beides „Ohne Uhrzeit · noch niemandem zugeteilt“ unten), innerhalb der Gruppe nach Uhrzeit, „ganztags“ dahinter; laufende Zeile orange („jetzt“ = Uhrzeit erreicht, bis Ende bzw. eine Stunde); Erledigtes durchgestrichen; Kopf mit Punkte/erledigt/anwesend; Abwesende grau darunter; Termin-Archiv-Aufklapper unverändert. **In der Zeile änderbar:** Wer (Auswahl, Anwesende zuerst), Uhrzeit von–bis (Klick auf die Zeit öffnet zwei Felder, ✓ schließt), Haken; Klick auf Anlage/Ort öffnet den Dialog. **Neue Felder** `uhrzeit`/`uhrzeitBis` (TPM, R+I, Termin, Arbeit, To-do, Notiz) und `wer` für TPM/R+I/Termin – auch in den Dialogen (Termin/PitStop-Dialog: Uhrzeit von/bis + Wer; Arbeit: Uhrzeit; To-do: Uhrzeit neben der Frist). **Planung:** zugeteilter PitStop/R+I steht in der Zelle der Person (Chip mit Uhrzeit), der Wartungsplan-Chip trägt das Kürzel; Chip auf eine Personen-Zeile desselben Tags ziehen = zuteilen. Kurze Termin-Notiz (≤ 32 Zeichen) gilt als Ort und steht in Spalte 2. Rechte wie zuvor (Arbeiten/Notizen PLANUNG, To-dos TODO, Rest Schreibrecht). **Tests:** harte-79 neu (34 Prüfungen; gegen den alten Bau rot), harte-104/-55 an die Tabelle angepasst. **Volle Suite 05.10.: 96/97 (1.696 Prüfungen) – einziger roter Punkt harte-70 (R2, zwei Fenster speichern exakt gleichzeitig: Änderung A nach dem 12-s-Heilfenster noch nicht in der Datei; Schlussprüfung „Kein Bestand verloren“ GRÜN, d. h. sie kam danach an – Langsamkeit unter Suite-Last, kein Verlust; standalone danach 3× 9/9; Speicherweg von diesem Umbau unberührt; bleibt wie Punkt 42 auf Beobachtung).** **Robertos Ansage 05.10.: „Tagesleistung zählt alles“** → Soll = jede Zeile der Tabelle (PitStop/R+I, Termine, To-dos, Arbeiten, Notizen; Sichtbarkeit wie in der Tabelle), Ist = davon erledigt (harte-104 angepasst). Die Übersicht im Vollbild-Monitor zeigt dieselbe Tabelle.
58. ~~OEE im Schichtbericht~~ (Roberto 06.10.) – drei Vorlagen, **Robertos Wahl: C (Anlagen-Kacheln mit Schicht-Balken), offen zu Beginn, PitStop-Knopf links neben die Quote. GEBAUT 06.10.:** `leseOeeSchichten` in xlsx.js liest aus der Pivot je Anlage den Block Gutm. · OEE_M · OEE%n, die Tag-Zeile und die Schichtzeilen FRÜH/MITTAG/NACHT (MITTAG = Spät; die Schichtzeile erbt den Tag der Zeile darüber), rechts den Gesamt-Block. Im Schichtbericht: Block `#oeeblock` (offen) mit einer Kachel je Anlage – drei Schicht-Balken + Tageswert, Ampel wie im Blatt (rot < 60, gelb < 80), Klick auf die Kachel zeigt Gutmenge / Soll; Gesamt-OEE der Schicht als Marke im Tagesblick; Knopf „📊 OEE · Tag xx %“ klappt zu/auf; ohne OEE-Quelle alles weg; Tag ohne Zeilen → Hinweis. PitStop-Knopf links neben dem Tacho. Tests: harte-106 neu (11; alter Bau rot), harte-105 K3 angepasst. **Volle Suite 06.10.: 99/99 (1.713 Prüfungen).** Offen: Zuordnung Störungs-Anlage ↔ Excel-Spalte für Chips in den Störungszeilen (Vorlage B) – nicht gewählt.
59. ~~OEE-Kachel rot nach Programmstart~~ (Roberto 06.10., zweimal angemahnt) – **GEBAUT 06.10. ohne Robertos Tooltip-Messung, dafür mit allen drei Ursachen abgedeckt:** (1) Schonfrist zwei Minuten nach dem Start, solange die Tabelle in der Sitzung noch nie gelesen wurde → grau „OEE wird gelesen“ (Grund im Tooltip) statt rot; (2) nach jedem Fehlschlag Nachlese nach 10 s (höchstens sechs Mal) statt Minutentakt – auch bei halb geschriebener Mappe; (3) Ereignis `werkstatt-shared-quellordner`, sobald der gemerkte Quellordner wiederhergestellt ist → sofort lesen. Eine schon gelesene Tabelle, die verschwindet, bleibt sofort rot (harte-40 (6)). harte-107 neu: alter Bau rot sofort und grün erst nach 30 s, neuer Bau grau und grün nach 11 s. Bleibt es trotzdem rot: Tooltip-Text schicken.
60. **Tagesplan kompakt** (Roberto 05.10.: „so viel nicht übersichtlich, nimmt zu viel Platz weg“ – 20 Planungs-Notizen ohne Anlage/Uhrzeit, 11 Anwesende, Tabelle ≈ 700 px). **Vier Ideen geschickt 05.10.** (K dichte Tabelle 481 px · P je Person mit Zeitleiste 329 px · Z zweispaltig 329 px · H Personen-Kärtchen 387 px), Empfehlung P. In jedem Fall: gleiche Aufträge zusammenlegen, leere Spalten automatisch weglassen, andere Schichten/Erledigtes einklappen, Art als Farbstreifen. **Entscheidung offen.**
61. ~~Neuer Reiter „Aufnahme“ – Kombination aus allen Vorlagen~~ (Roberto 06.10.; **Freigabe Stufe 1+2 am 06.10.: „ja Freigabe“; Bilder landen heute in Downloads; Handy im Firmen-WLAN „kann ich versichern“**). **GEBAUT 06.10. (Stufe 1 + 2):** Hauptbereich **Aufnahme** mit Unterreitern **Eingang** (Karten + sechs Zielspalten, Ziehen oder Knopf), **Durchblättern** (großes Bild, „Was ist zu sehen?“, Anlage mit Erkennung aus der Notiz, Tasten 1–6, Pfeile) und **Tagesfilm** (Stundenraster, Sortiertes blass mit Ziel). Ziele: Arbeit/To-do/Störung öffnen den gewohnten Dialog mit Bild vorbelegt (Speichern schließt die Aufnahme ab, Abbrechen hinterlässt nichts – keine Waisen), Zettel direkt (für alle), Akte = AUFNAHME-Eintrag done mit Anlage (Abschnitt „Bilder aus der Aufnahme“ in der Anlagen-Akte), Weg = Rückfrage (Handy) bzw. nur Gedächtnis (Datei). **Datenmodell:** Kategorie `AUFNAHME` (name = Anlage, note, fotos-Verweise, wer, zeit, quelle handy/pc, zielWunsch; sortiert = status done + ziel + zielId + sortiertAm/-Von). **Eingangsordner** (`app/src/eingangsordner.js`, unabhängig von sharedfile/server-client): Programm = Pfad über die Brücke (auch eingefügt), Browser = showDirectoryPicker (startet bei Downloads), nur lesen, letzte 14 Tage (7/30/90), Sortiertes je Rechner gemerkt (Schlüssel Name|Größe|Zeit, Deckel 3000). **Handy** `/app/?ansicht=aufnahme`: eigene schlanke Ansicht statt Cockpit (Name/Anmeldung, Kamera + Galerie, Ziel-Vorschlag, Notiz, Anlage, „Ab ins Cockpit“, „Heute aufgenommen“ live, Werkstatt-Schlüssel), Foto über den Foto-Weg des Dienstes, Puffer im Tab mit 10-s-Nachsenden. **Rechte:** neuer Schlüssel AUFNAHME (Bearbeiter bearbeiten, Leser aus). To-dos tragen jetzt Fotos (📷-Knopf in der Liste). **Tests:** harte-108 neu (38 Prüfungen; alter Bau rot), `pruefe-app-am-server.js` C14/C15 neu (Handy → Server 81 ms, PC sieht Karte mit Bild, Sortieren am PC live am Handy 197 ms, Verbindungsloch: Nachsenden 9,9 s nach Server-Neustart, nichts doppelt; alter Bau rot). **Suite 06.10.: 100 Tests grün** – im Durchlauf einmal harte-67 (B2) rot (To-do nach „Speichern“ binnen 10 s nicht im Speicher – Zeitfrage unter Suite-Last, der Test kennt das seit 28.09.; standalone danach 3× 13/13); der Durchlauf brach bei Test 89 durch einen Neustart der Prüfumgebung ab, die restlichen 12 Tests liefen einzeln grün. **Nicht gemessen:** ob Chrome/Edge den Downloads-Ordner selbst per Dialog freigibt (Blockliste für Systemordner) – siehe Punkt 62. **Ursprüngliche Einschätzung (Stufenplan):** Rahmen: Roberto privates Android, Mitarbeiter Firmen-iPhones (mitdenken), Bilder kommen heute per WhatsApp an den PC; Bereiche ohne Firmen-WLAN (Außenlager). **Einschätzung 06.10. (Stufenplan):** Stufe 1 ohne IT – Reiter Aufnahme (A Eingangskorb + B Durchblättern, D Tagesfilm als Nachschau) + **Eingangsordner am PC** (WhatsApp-Desktop-Downloads o. ä.; das Programm liest neue Bilder mit Aufnahmezeit ein) → deckt auch Außenlager ab, Notiz geht verloren. Stufe 2 ohne IT – **Handy-Browser über den Server** (`/app/?ansicht=aufnahme`, „zum Startbildschirm“), Android und iPhone, Foto + Notiz + Anlage am Ort; Puffer im offenen Tab bei kurzem WLAN-Loch (Grenzen messen). Stufe 3 EINE IT-Frage – **HTTPS-Zertifikat für v-btacockpit-1** → echte Offline-Aufnahme (Service Worker, Nachsenden im WLAN) und saubere Browser-Sicherheit; dazu VPN auf den Firmen-iPhones für mobile Daten. **Nicht:** Server ins Internet, Cloud-Artefakt (Fotos auf fremdem Dienst), eigene App im Store. Vorlagen `vorlagen-aufnahme.html`.
62. **Aufnahme – Messungen an Robertos PC (offen):** (a) Browser-Fassung: Downloads-Ordner im Ordner-Dialog wählen – klappt es oder meldet Chrome „Systemordner“? Dann Unterordner `Downloads\Eingang` oder die Programm-Fassung (Pfad einfügen). (b) Handy: `http://v-btacockpit-1:8765/app/?ansicht=aufnahme` am Android und an einem Firmen-iPhone – Kamera öffnet sich? „Zum Startbildschirm“? Dauer bis die Karte am PC steht. (c) WhatsApp-Bilder tragen kein EXIF-Datum → Aufnahmezeit = Speicherzeit am PC (bewusst so, im Tooltip/Doku gesagt). (d) HEIC-Originale vom iPhone zeigt Chrome nicht – über WhatsApp kommen sie als JPG; direkt kopierte HEIC bleiben im Eingang unsichtbar (Endungsfilter) – Hinweis in der Oberfläche fehlt noch.
63. **Aufnahme Stufe 3 (IT-Frage, wenn Roberto will):** HTTPS-Zertifikat für v-btacockpit-1 → Service Worker: Aufnahmen überleben geschlossenen Tab/Neuladen, echtes Offline im Außenlager mit Nachsenden im WLAN; Kamera-API ohne Dateidialog; VPN auf den Firmen-iPhones für mobile Daten. Bis dahin: Außenlager über WhatsApp → Downloads → Eingang (Stufe 1).
64. ~~Aufnahme über mobile Daten OHNE IT – Robertos Idee 06.10.~~ („second Cockpit fürs Handy, lädt Bilder in OneDrive, Textdatei neben dem Foto, Zwischenprogramm holt sie auf den Server und räumt die Cloud“; Robertos Auftrag 06.10. abends: „bau mir eine App … rein für mich und meinen Vertreter“). **GEBAUT 06.10.:** (1) **Aufnahme-Zettel** `handy/aufnahme-zettel.html` – eine Seite ohne Server: Kürzel + Anlagen unter ⚙, Foto (Kamera/Galerie, auf 1600 px eingedampft), Notiz, Anlage, Ziel → je Foto `JJJJ-MM-TT_HHMM_Kürzel_xxxx.jpg` + gleichnamige `.json` (format bta-aufnahme-v1, zeit mit Ortszeit-Versatz, wer, anlage, ziel, notiz, foto) → Web Share mit Dateien; ohne Teilen-Funktion Speichern-Knöpfe; „Heute abgelegt“ je Handy. (2) **Begleitdatei im Eingang:** `.json`/`.txt` neben dem Bild füllt Karte und Eintrag (Notiz, Anlage, Kürzel, Ziel-Vorschlag, echte Aufnahmezeit); Begleitdateien erscheinen nie als Karten. (3) **Einzug** (Programm-Fassung, Schalter im Reiter): neue Bilder sofort als Aufnahme (Kennung `aufn-datei-<Stamm>`, quelle einzug) mit Foto in die Ablage, danach Bild + Begleitdatei aus dem Ordner löschen – erst nach Kontroll-Lesung und bestätigtem Eintrag; Fehler → „Einzug angehalten“, Datei bleibt; zwei PCs auf demselben Ordner ohne Doppel; große Originale eingedampft (Pixelmaß). **Tests:** harte-109 (26 Prüfungen: Zettel, Begleitdatei, Einzug, Fehlerfall, zweiter PC; gegen Bau 52e7ae2 rot), harte-108 38/38; **volle Suite 06.10. abends: 100/101** – einziger roter Punkt wieder harte-70 R2 (Zeitfrage unter Suite-Last wie am 05.10., „Kein Bestand verloren“ grün, standalone danach 3× 9/9; bleibt auf Beobachtung wie Punkt 42). **Nicht gemessen:** Teilen auf echtem Android/iPhone in OneDrive (Prüfstand mit nachgebautem Teilen), Sync-Dauer OneDrive → Firmen-PC, iPhone-Start der Seite aus „Dateien“, Einzug auf dem Server selbst (OneDrive braucht eine angemeldete Sitzung – offen, Schritt für Schritt klären). **Ursprüngliche Einschätzung:** Technisch der richtige Weg, weil er das Firmennetz umgeht: **Stufe A (schon gebaut):** Cloud-App am Handy mit Kamera-Upload → der synchronisierte Cloud-Ordner am Firmen-PC wird Eingangsordner → Fotos aus dem Außenlager stehen ohne Server im Eingang (Notiz/Anlage fehlen, am PC nachtragen). **Stufe B (Bau nach Freigabe):** „Aufnahme-Zettel“ – eine eigenständige kleine Handy-Seite (Foto, Notiz, Anlage, Ziel), die eine Bilddatei mit sprechendem Namen `JJJJ-MM-TT_HHMM_Anlage_Ziel_Notiz.jpg` erzeugt und per „Teilen“ an OneDrive/Dropbox/WhatsApp gibt; der Eingang liest Uhrzeit, Anlage, Ziel und Notiz aus dem Dateinamen (gilt dann auch für von Hand benannte Dateien). Kein Login, keine Cloud-Schnittstelle. **Offen:** Firmenregeln (Firmenfotos in privater Cloud? Firmen-OneDrive auf den iPhones?), welche Cloud am Firmen-PC angemeldet ist, iPhone: lokale HTML-Seite öffnen (ungemessen), Sync-Dauer am Firmen-PC (ungemessen).
65. ~~Briefkasten im Internet – eigenes Konto und eigener Dienst~~ (Robertos Fragen 06.10. abends; **Robertos Entscheidung: „Ja ich habe da Internet. Eigener Briefkasten ist mein Favorit“**). **GEBAUT 06.10. nachts:** `briefkasten/kern.js` (Wege /status, /einwurf, /liste, /abholen/:id; Einwurf- und Abhol-Schlüssel getrennt; 3 MB, 7 Tage Haltefrist, CORS), `briefkasten/briefkasten.js` (Node, Ordner-Ablage), `briefkasten/worker.js` (Cloudflare-Worker mit KV, aus dem Kern gebaut – `worker-bauen.js --pruefen` im Stick-Bau), `briefkasten/LIESMICH-BRIEFKASTEN.md` (zehn Klick-Schritte). **Dienst 0.5.0:** liest `briefkasten.json` neben den Einstellungen (bleibt beim Werkzeug-Einrichten stehen; Vorlage `server/briefkasten.beispiel.json`), holt im Takt (30 s) ab: Foto → `fotos/` mit Kontroll-Lesung, Eintrag AUFNAHME `aufn-bk-<id>` (quelle briefkasten, Begleitangaben), dann DELETE – nie doppelt, Fehler hält an und steht auf der Status-Seite (Abschnitt „Briefkasten“), `POST /api/:standort/briefkasten` holt sofort, `/zettel` liefert den Aufnahme-Zettel. **Zettel:** ⚙ Briefkasten-Adresse + Einwurf-Schlüssel + „Verbindung prüfen“, Knopf „Einwerfen“, **Warteschlange in der IndexedDB** (überlebt Schließen/Neuladen; Nachsenden beim Öffnen, bei Netzwechsel, alle 20 s), Heute-Liste mit ⏳/✓/⚠. **Tests:** `pruefe-briefkasten.js` 38/38 (Kern, Worker-Attrappe, HTTP, Ende-zu-Ende, ohne Netz, Fehlerfall; Rot-Nachweis gegen Dienst 0.4.0), `pruefe-dienst.js` 40/40, harte-109 26/26; **volle Suite 06./07.10. nachts: 101/101 grün** (Durchlauf zweimal durch Neustart der Prüfumgebung unterbrochen, Rest einzeln nachgelaufen). **Gemessen:** Einwurf 72 ms, Abholung 2,0 s (Takt 5 s), Nachsenden 3,1 s. **LIVE GEMESSEN 07.10. (Roberto, Schritt für Schritt 1–10):** Cloudflare-Konto + Worker `bta-briefkasten.roberto-ciraci.workers.dev` (Code eingefügt, KV `bta-briefkasten` als ABLAGE gebunden, zwei Secrets) → `/status` = `{"dienst":"bta-briefkasten","fassung":"0.1.0"}`; Stick 0.5.0 auf dem Server eingerichtet (neun Ampeln, Fassung 0.5.0, Scheurich v19 4405/2933 unverändert); `briefkasten.json` neben den Einstellungen → Status-Seite „Briefkasten … **erreichbar**“ – **Node kommt vom Server direkt ins Internet, kein Proxy**; App-Datei getauscht (1161 kB, Stand 07.10. 11:37 – damit auch Schritt 3 vom 02.10. erledigt), `/zettel` liefert den Zettel; Probe vom Zettel am Server (Datei-Aufruf): Einwurf 11:58 → Abholung 11:58, Version 19 → 20, Einträge 4405 → 4406, Briefkasten leer. **Robertos Funde 07.10.:** „Heute abgelegt“ ohne Bildvorschau → behoben (96-px-Vorschau je Eintrag im Browser-Speicher); To-do aus der Aufnahme angelegt, aber „beim Anklicken des To-dos wird das Bild nicht angezeigt“ → behoben: der To-do-Dialog hat jetzt denselben Foto-Bereich wie Arbeit und Störung (ansehen, Großansicht, anhängen, ✕ entfernen; harte-108 39/39, harte-67 13/13). **HANDY ÜBER MOBILE DATEN GEBAUT 07.10. (Roberto: „passt ich habe ein android“):** Briefkasten-Kern **0.2.0** liefert den Aufnahme-Zettel selbst unter `/zettel` (und `/`) aus – der Worker trägt ihn eingebettet (`worker-bauen.js` bettet `handy/aufnahme-zettel.html` als Text ein, `--pruefen` wacht darüber; Node liest ihn von der Platte). Warum: Eine Datei aus „Dateien“ öffnet Chrome auf Android als `content://`-Herkunft ohne verlässlichen Speicher, Kamera/Teilen/„Zum Startbildschirm“ brauchen https. Der so geöffnete Zettel **erkennt seine Herkunft** als Briefkasten-Adresse (nur wenn dort `bta-briefkasten` antwortet) und **übernimmt einen Einrichtungs-Link** `#kuerzel=RC&schluessel=…` (auch als QR-Code; der Teil hinter # geht nie zum Server und wird sofort aus der Adresszeile entfernt; auch bei Raute-Wechsel auf offener Seite). `pruefe-briefkasten.js` **46/46** (acht neue (H)-Fälle; Rot-Nachweis: Kern 0.1.0 antwortet auf `/zettel` mit 404 – gemessen), harte-109 26/26. **LIVE GEMESSEN 07.10. nachmittags (Roberto, Android):** worker.js neu eingefügt → `/zettel` am PC zeigt den Zettel mit selbst eingetragener Adresse; QR-Code (Einrichtungs-Link mit Kürzel RC + Einwurf-Schlüssel) mit der Handy-Kamera gescannt → Zettel eingerichtet, „Zum Startbildschirm“ angelegt; **Probe-Foto über mobile Daten (WLAN aus): „Einwerfen“ bis zur Karte am PC ≈ 40 s** (Takt des Abholers 30 s) – „hat geklappt“. Damit ist der ganze Weg Handy → Internet-Briefkasten → Werkstatt-Server → Reiter Aufnahme am echten Gerät nachgewiesen. **Noch nicht gemessen:** iPhone; Zettel-Kopie neben der App am Server ist noch der alte Stand (unwichtig, das Handy nimmt den Zettel vom Briefkasten). Stick 0.5.0 (`$DienstFassungStick`), LIESMICH-SERVER, Bauplan Abschnitt 13, SERVER-AUFBAU-Block, ANLEITUNG Punkt 5. **Nächste Schritte für Roberto (einzeln):** (1) Cloudflare-Konto + Worker nach LIESMICH, (2) Stick-ZIP 0.5.0 auf dem Server auspacken → Einrichten, (3) `briefkasten.json`, (4) Status-Seite „erreichbar“?, (5) Zettel am Handy → Probe. **Ursprüngliche Einschätzung:** Alle Cloud-Wege sind derselbe Bauplan (Handy wirft ein, PC/Server holt ab und leert); entscheidend ist nur, ob der Abholer einen angemeldeten Sync-Client braucht (OneDrive/Dropbox-Programm → am Server unpraktisch) oder eine einfache ausgehende Internet-Abfrage reicht (E-Mail-Abruf, eigener Briefkasten-Dienst). **Empfehlung:** Stufe 1 jetzt – eigenes OneDrive-Konto nur für den Werkstatt-Eingang (nicht privat, für Roberto + Vertreter), Zettel + Einzug am PC (Punkt 64, kein Bau). Stufe 2 danach – **eigener Briefkasten-Dienst** (unser Code, Mini-Hoster im Internet, nur Transit: Zettel wirft Foto + Begleitdatei ein, der BTA-Dienst auf v-btacockpit-1 holt alle 30 s ab und löscht sofort; Dienst 0.5.0 mit Abholer, Zettel bekommt „Einwerfen“-Knopf neben „Teilen“). Alternative mit gleicher Wirkung: E-Mail-Briefkasten (Teilen an eigene Adresse, Abruf per IMAP, Mail löschen). Claude-Artefakt ungeeignet (keine Abhol-Schnittstelle für den Dienst, Daten bei Anthropic). **Messung zuerst (entscheidet alles):** Kommt v-btacockpit-1 ins Internet (`https://www.google.de` im Server-Browser)? Ohne Internet am Server bleibt Stufe 1 die Lösung. Offen: Hoster-Wahl (kostenlose Stufe, EU-Standort), Zugangsschlüssel je Werkstatt, Größe/Bandbreite je Tag (Fotos ≈ 300 kB).

66. ~~Automatisches Einsortieren aus der Aufnahme~~ (Robertos Idee 07.10., **Freigabe 07.10.: „ja freigeben und bauen“**). **GEBAUT 07.10. (Dienst 0.6.0):** `autoEinsortieren` im Abholer – Regeln (a)–(e) wie vorgeschlagen (Akte / To-do `todo-bk-<id>` / Pinnwand `notiz-bk-<id>`; Arbeit, Störung nie; bekannte Anlage = Name in der Anlagenliste, Groß/Klein egal), Aufnahme + Ziel-Eintrag in **einer** Änderung, `sortiertVon: "automatisch"`, Schalter `regeln.aufnahme.auto` (⚙ Regeln & Listen → „Aufnahme – automatisch einsortieren“, Standard alle drei an; `db.konfigWert`), Status-Seite „davon … automatisch einsortiert“. **App:** Karte zeigt „To-do · automatisch“ + Knopf „↩ Zurück in die Aufnahme“ (Ziel-Eintrag weg, Aufnahme offen, Bilddatei bleibt – beide zeigen auf dieselbe Datei). **Tests:** `pruefe-briefkasten.js` **55/55** (neun (A)-Fälle inkl. Schalter aus, nochmal abholen, PC-Tagesfilm + Zurück; **Rot-Nachweis gemessen: gegen Dienst 0.5.0 sind sechs (A)-Fälle rot, 48/55**), `pruefe-dienst.js` 40/40, harte-108 42/42 (Zahnrad-Schalter neu); **volle Suite 07.10. nachmittags: 100/101** – einziger roter Punkt harte-70 R1 (Doppel-Speichern, „Bearbeiter A“ nach 12 s nicht in der Datei; dasselbe Bild wie 05./06.10., Zeitfrage unter Suite-Last, Punkt 42), danach standalone 3× 9/9. Stick 0.6.0, LIESMICH-SERVER, Bauplan Abschnitt 13, ANLEITUNG, SERVER-AUFBAU. **Robertos Schritte:** Stick-ZIP 0.6.0 am Server → Werkzeug „Einrichten“ (Dienst tauschen, Daten bleiben) → App-Datei tauschen → Probe vom Handy mit Ziel To-do + Anlage aus der Liste + Notiz → To-do steht ohne Sortieren da. **Ursprüngliche Einschätzung:** (Robertos Idee 07.10. nach dem Meilenstein Handy → Briefkasten → PC: „Bilder, die klar einsortierbar sind, automatisch einsortieren; die nicht eindeutigen bleiben in der Aufnahme, bis man sie händisch zugeteilt hat – geht sowas?“). **Einschätzung:** Ja – aber „klar“ kann nicht aus dem Bild kommen (keine Bilderkennung, keine Cloud-KI, keine IT), sondern nur aus dem, was der Zettel mitschickt: Kürzel, Anlage, Ziel-Vorschlag, Notiz. Eindeutig heißt: **Ziel gewählt + Anlage gewählt und im Cockpit bekannt** (Name aus der Anlagenliste). **Vorschlag der Regeln:** (a) **Akte** + bekannte Anlage → sofort in die Akte (reines Ablegen, nichts kann schiefgehen); (b) **To-do** + bekannte Anlage + Notiz → offenes To-do mit Foto und Notiz; (c) **Pinnwand-Zettel** + Notiz → Zettel an die Pinnwand; (d) **Arbeit** und **Störung** bleiben immer händisch (brauchen Datum/Dauer bzw. Zeiten/Ursache – falsch automatisch angelegt wäre schlimmer als eine Minute Sortieren); (e) alles ohne Ziel, ohne/unbekannte Anlage → bleibt im Eingang/Durchblättern („Galerie“). **Ort:** im **Dienst beim Abholen** (ein Ort, nie doppelt – Kennung `todo-bk-<id>`, dieselbe Idempotenz wie `aufn-bk-<id>`; am PC wären mehrere Cockpits gleichzeitig ein Doppel-Risiko), die Aufnahme wird dabei als sortiert markiert (`sortiertVon: "automatisch"`). **Sichtbar und rücknehmbar:** Tagesfilm zeigt „automatisch → To-do“ und bietet **„Zurück in die Aufnahme“** (löscht das erzeugte To-do, öffnet die Aufnahme wieder); Regeln als Schalter im Zahnrad (je Ziel an/aus), Standard: Akte und Zettel an, To-do an, Arbeit/Störung aus. **Nicht:** Erraten der Anlage aus der Notiz für die Automatik (nur als Vorschlag beim Durchblättern, wie heute). **Tests:** Rot-Nachweis im `pruefe-briefkasten.js`/`pruefe-dienst.js` (Einwurf mit Ziel TODO + bekannter Anlage → To-do da, Aufnahme sortiert; ohne Anlage → bleibt offen; zweimal abholen = ein To-do). **Entscheidung offen:** Regelsatz (a)–(e) so freigeben?
67. **QR-Code mit Anlagenliste** (07.10.): Der Einrichtungs-Link kann `anlagen=TS480|B2|…` tragen – ein QR-Code je Werkstatt mit Kürzel, Schlüssel **und** Anlagen, damit der Vertreter die Auswahl nicht abtippt. Kein Bau nötig (Zettel kann es schon), nur erzeugen, wenn Roberto will. Offen: iPhone-Messung (Vertreter/Firmen-iPhones): Safari „Zum Home-Bildschirm“, Kamera, Speicher.

68. ~~Vorfall 07.10. 21:04 – Cloudflare sperrt die Briefkasten-Ablage („KV daily operation limit exceeded“)~~ (Robertos zwei Mails, 08.10. früh: „Was haben die zwei Mails zu sagen?“). **Ursache (gemessen an den Zahlen):** Der kostenlose Tarif erlaubt 100.000 Lesezugriffe, aber nur **1.000 Listen am Tag**; der Dienst zog in jedem 30-s-Takt `/liste` = 2.880/Tag → 90 % um 20:00, Sperre 21:04 bis 02:00 (00:00 UTC). Mein Planungsfehler: Fotos gezählt, leere Nachfragen nicht. Nichts verloren, nichts kostet; Eingeworfenes lag sicher und wurde nach 02:00 abgeholt. **GEBAUT 08.10. (Robertos Freigabe „Ja bauen bitte“):** Kern **0.3.0** – jeder Einwurf setzt eine **Marke** (Kennung des letzten Einwurfs, ein KV-Schlüssel `marke` bzw. Datei `_marke.txt`), neuer Weg `GET /neu` (Abhol-Schlüssel, ein Lesezugriff); Kennungen innerhalb einer Millisekunde jetzt per Laufzähler sortierbar. Dienst **0.6.1** – im Takt nur `/neu`, Liste nur bei neuer Marke, nach Fehler, auf Anforderung oder alle `listeAlleSek` (600, in `briefkasten.json`); alter Briefkasten ohne `/neu` (404) wie bisher; Status-Seite „N Nachfragen, davon M Listen (Cloudflare: 1.000 Listen am Tag frei)“. **Rechnung danach:** ≈ 150 Listen + Einwürfe am Tag; Grenze jetzt die Schreibvorgänge: 3 je Einwurf → **rund 300 Fotos am Tag**, darüber bezahlter Tarif (5 $/Monat). **Tests:** `pruefe-briefkasten.js` **60/60** ((M): zwei leere Takte ohne Liste, Einwurf → genau eine Liste, Abholung 4,0 s bei Takt 5 s; **Rot-Nachweis gemessen: Dienst 0.6.0 → drei (M)-Fälle rot, 56/60**), `pruefe-dienst.js`. LIESMICH-BRIEFKASTEN: Fehlertabelle + Abschnitt „Was es kostet“; Bauplan 13; Stick 0.6.1 (ersetzt 0.6.0, das nie eingespielt wurde). **Robertos Schritte 08.10.:** worker.js 0.3.0 einfügen → `/status` zeigt 0.3.0 → Stick 0.6.1 „Einrichten“ → App-Datei → Probe (Punkt 66). **Sofortmaßnahme bis dahin:** `taktSek` 120 in `briefkasten.json` (720 Listen/Tag). **EINGESPIELT, gemessen aus der Laptop-Unterhaltung (Punkt 72):** Worker `/status` = 0.3.0 (28.10., 12:40; wer ihn eingefügt hat, nicht gemessen) · Dienst 0.6.1 am 29.10. 06:33 über das Werkzeug aus `C:\BTA\BTA-Programm\Installation\BTA-Cockpit-USB-Stick` (Stick-Kopie war schon byte-gleich mit dem Repo; neun Ampeln grün, Vorschau sauber, `dienst.js` byte-gleich, `briefkasten.json` unberührt, Status-Seite „4 Nachfragen, davon 1 Listen“ – die Marke wirkt) · App-Datei 29.10. 06:36 direkt über die Freigabe getauscht (alte 1.189.331 Bytes als `Werkstatt_Kalender_TPM.vor-2026-10-29-06-36.html` aufgehoben, neue 1.226.085 Bytes byte-gleich mit dem gepushten Stand, `/api/status` und `GET /app/` bestätigen 1.226.085). **Offen bleibt nur die Probe vom Handy (Punkt 66).**

69. ~~Übergabe an die Vertretung („Urlaubsvertretung“)~~ (Roberto 09.10.: „für den Backlog eine Art Funktion: listet alle von mir ausgewählten Punkte auf – offene Störungen, To-dos, Backlog mit Fotos, Notizen zum Eintragen; muss digital existieren und zum Ausdrucken sein, mit Abhak-Funktion – zeig mir mal Vorlagen“). **Vorlagen geschickt 09.10.:** [`doku/vorlage-uebergabe-vertretung.html`](doku/vorlage-uebergabe-vertretung.html) – A **Mappe** (Kopf mit Zeitraum/Vertreter, Abschnitte je Art, Kästchen, Foto-Miniatur, Spalte „erledigt am / Bemerkung“; Empfehlung als Standard-Ausdruck), B **Kompakt-Checkliste** (eine Zeile je Punkt, Fotos als Anhang mit Nummern), C **Karten mit großem Foto**, D **Digital** (Mappe mit Fortschritt und Live-Haken, Druck aus derselben Mappe). **Bauidee:** Kästchen „für die Übergabe“ an jeder Zeile in Backlog/To-do/Störungen/Pinnwand + Notizfeld nur für die Mappe; Mappe = eigener Eintrag (Kategorie UEBERGABE: zeitraum, vertreter, ersteller, punkte [{art, id, text-Schnappschuss, foto}], notizen, haken je Punkt mit wer/wann/bemerkung) in der gemeinsamen Datei; Haken geht live an alle Rechner; erledigt im Cockpit = automatisch abgehakt; „Neu während der Vertretung“ als Rückmeldung; Druckansicht (A4, @media print) mit Kästchen. Rechte: Verwalter/Bearbeiter. **Robertos Wahl 09.10.:** „Mappe finde ich gut, lass die Bemerkung raus und erledigt am auch, dafür lieber etwas größere Bilder. Kompakte Checkliste ist auch cool, also beide Funktionen. D als Funktion gefällt mir auch gut.“ **GEBAUT 09.10.:** Berichte → Kachel und Reiter **Übergabe**; Mappe = Eintrag UEBERGABE (name, von, bis, vertreter, ersteller, status, punkte als Schnappschuss {art, refId, nr, text, anlage, bis, zusatz, fotos, erledigt{wer, am}}, neu[]); „Punkte wählen“ (alles Offene aus Störungen, To-do, Backlog, Pinnwand; schon Vorhandenes ausgegraut), „+ Notiz“ (Art FREI), Haken mit wer/wann (live über die gemeinsame Datei), **automatisch** abgehakt, wenn der Ursprung im Cockpit erledigt ist (Kästchen dann gesperrt, Grund steht dran), „Was während der Vertretung neu dazukam“, Mappe abschließen, Kopf ändern, Punkt entfernen. **Druck** über das vorhandene Druckfenster: „Mappe“ (A4 hoch, Abschnitte je Art, Kästchen ✓ wo erledigt, Bilder 90 px, ohne Bemerkung/erledigt-am) und „Kompakt-Checkliste“ (eine Zeile je Punkt, Kürzel STÖR/TODO/BACK/ZETTEL/NOTIZ, Bilder als nummerierter Anhang). Rechte-Schlüssel **UEBERGABE** (Bearbeiter bearbeiten, Leser sehen). **Tests:** harte-110 (18 Prüfungen: Mappe, Auswahl, Schnappschuss mit Foto, Notiz, Haken/Weg, automatisch, beide Blätter mit Bildern, Neu dazukam; **Rot-Nachweis gemessen: alter Bau ohne Kachel → rot ab (1)**). Doku: ANLEITUNG Berichte, README 102 Härtetests. **Nachtrag 09.10. (Roberto, mit Bildern aus der Planung: „Falls es schon Notizen in der Planung gibt, muss ich die auch in das Übergabe-Protokoll übernehmen können, sonst schreibe ich doppelt. Zusätzlich muss ich eine Notiz anklicken und daraus einen To-do-Punkt erstellen können“) – GEBAUT:** (a) **Planungs-Notizen in der Mappe:** eigene Art PLAN („Notizen aus der Planung“), die Auswahl bietet alle Planungs-Notizen ab heute mit Person und Tag (Vergangenes nicht); auf dem Blatt stehen Tag und Person dran. (b) **Notiz → To-do:** im Notiz-Dialog der Planung der Knopf „📋 To-do daraus erstellen“ – öffnet den To-do-Dialog vorbelegt (Text als Titel, Person als Zuständiger, Tag als Frist, Bemerkung „aus der Planungs-Notiz vom …“); die Notiz bleibt in der Planung stehen. harte-110 jetzt 22 Prüfungen. **Nachtrag 2 (Roberto 09.10., Bild des To-do-Dialogs: „brauche nicht nur Bis wann, sondern von – bis, da es To-do-Punkte gibt, die mehrere Tage andauern“) – GEBAUT:** To-do-Feld `von` (Dialog „Von – bis wann“, Bis nie vor Von), Liste zeigt „09.10.2026 – 11.10.2026“ statt nur „bis“ (ohne Von wie bisher), Mappe und Blätter nennen den Zeitraum, „To-do daraus erstellen“ belegt Von und Bis mit dem Tag der Notiz vor; Überfällig/Vorwarnung rechnen weiter mit Bis. harte-110 23 Prüfungen (mehrtägiges To-do), harte-67 13/13. **Nachtrag 3 (Roberto 09.10., Bild der Planung: „wenn ich aus einer Notiz ein To-do mache, muss die Notiz in der Planung automatisch zu einem To-do werden; außerdem brauchen wir neben dem Backlog-Knopf einen für To-dos“) – GEBAUT:** (a) **To-dos stehen in der Planung:** ein To-do mit Zuständigem und Von/Bis erscheint als blauer Chip „📋 …“ in der Zelle der Person an jedem Tag des Zeitraums (erledigt: „✓“ grau); Klick öffnet den To-do-Dialog, Ziehen auf eine andere Person/Tag setzt Zuständigen und Tag um. (b) **Notiz → To-do ersetzt die Notiz:** Speichern löscht die Planungs-Notiz, der To-do-Chip steht in derselben Zelle (Person = Zuständiger, Tag = Von/Bis). (c) **Knopf „☑ To-do (n)“** neben „📋 Backlog“: Schwebefenster mit den offenen To-dos (Suche, „+ Neues To-do“), per Ziehen auf Person + Tag einplanen, zurück ins Fenster = Tag entfernen. harte-110 27/27 (Zelle 07./08.10. zeigt den Chip, 09.10. nicht; Knopf „To-do (3)“, Fenster mit drei Zeilen), harte-52/59/67 grün. **Nachtrag 4 (Roberto 09.10., Bild des Auswahl-Dialogs mit 130 Backlog-Zeilen: „zusätzlich benötige ich hier ein paar Filter“) – GEBAUT:** Filterzeile im Dialog „Punkte für die Mappe wählen“: Suchwort (Anlage, Text, Nr, Person), Art-Knöpfe (Alle / STÖR / TODO / BACK / PLAN / ZETTEL), Anlage-Auswahl, Person-Auswahl (Zuständiger, Melder, Notiz-Person), „nur hohe Prio“, Zähler „n von m“, „Filter weg“; je Abschnitt „alle n wählen“ für die sichtbaren, noch nicht enthaltenen Punkte. Filter werden beim Öffnen zurückgesetzt. harte-110 29/29. **Nachtrag 5 (Roberto 09.10., Bild der Mappe: „die Bilder in der Mappe muss man anklicken können, Format ruhig noch ein Tick größer“) – GEBAUT:** Bilder in der Mappe 100 × 72 px (vorher 60 × 44), bis zu drei je Punkt, Klick öffnet die Foto-Großansicht (Escape/Pfeile wie überall); auf dem Blatt „Mappe“ 110 px statt 90 px hoch. harte-110 31/31. **Nachtrag 6 (Roberto 09.10. nachmittags): „Die Druckvorlage soll dem Vertreter wirklich helfen: PitStop-, R+I- und Termine der Woche, die Wochentermine immer ganz oben, Montag bis Freitag, kompakt, nicht nach Art sortiert; darunter die sonstigen Aufgaben zum freien Verteilen; Kopfzeile nur auf Seite 1; übersichtlich – zeig mir Beispiele.“ **Vorlagen geschickt 09.10.:** [`doku/vorlage-uebergabe-druck.html`](doku/vorlage-uebergabe-druck.html) – A **Tagesliste oben + eine Aufgabenliste nach Dringlichkeit** (Empfehlung), B **Wochenraster Mo–Fr + Abschnitte je Art**, C **Checkliste pur mit Bild-Anhang**. **Bauidee:** Der Terminblock kommt AUTOMATISCH aus dem Kalender für den Zeitraum der Mappe (PitStop/R+I aus kalenderEntries, Regeltermine, To-dos mit Von/Bis, Arbeiten mit „geplant für“, Planungs-Notizen) – nichts davon muss in die Mappe gelegt werden; je Woche ein Block Mo–Fr (Sa/So nur mit Inhalt); darunter die gewählten Punkte ohne festes Datum; Kopfzeile nur Seite 1, Folgeseiten mit Seitenzahl; Erledigtes bleibt angehakt sichtbar. **Robertos Wahl: „Bitte setze A um. Wirklich übersichtlich, fließender Übergang von Blatt zu Blatt, Notizfeld nur auf der letzten Seite.“ GEBAUT 09.10.:** „Mappe drucken“ = Vorlage A – Kopf nur oben, je Woche ein Terminblock Mo–Fr (Sa/So nur mit Inhalt) **automatisch aus dem Kalender** für den Zeitraum der Mappe (PitStop/R+I mit Person und Uhrzeit, Regeltermine, To-dos mit Von/Bis an jedem Tag „Beginn/läuft/bis“, Arbeiten „geplant für“, Planungs-Notizen; Erledigtes durchgestrichen mit ✓; Bild eines Mappen-Punkts klein am Chip), darunter EINE Aufgabenliste nach Dringlichkeit (Störungen, To-dos mit Frist, hohe Prio, To-dos, Backlog, Planung, Pinnwand, Notizen) mit den gewählten Punkten ohne Datum im Zeitraum (datierte stehen nicht doppelt), keine erzwungenen Seitenwechsel (nur Zeilen/Blöcke nicht teilen), „neu dazukam“ + Notizfeld einmal ganz am Ende. „Kompakt-Checkliste“ = dieselbe Gliederung mit Kästchen je Tag, Bilder nummeriert im Anhang. Ohne Zeitraum nimmt die Mappe heute + 13 Tage. harte-110 32/32 (Terminblock KW 42 Di–Fr / KW 43 Mo–Fr, To-do an drei Tagen, Aufgabenliste ohne Doppel, Notizfeld am Ende). **Volle Suite 09.10. abends: 102/102 grün** (harte-70 diesmal 9/9). **Nachtrag 7 (Roberto 10.10. nach dem ersten echten Ausdruck „Roberto Urlaub“, 37 Punkte: „To-dos, Notizen und Backlog einfach nach unten in die Liste; oben eine Tabelle Mo–So mit Terminen, PitStop und R+I; der Rest steht einfach unten – wir planen eh über die Planung, der Druck ist zum Auflisten und Abhaken“) – GEBAUT:** Terminblock je Woche jetzt **Montag–Sonntag, nur PitStop, R+I und Regel-/Einzeltermine** (To-dos, Arbeiten, Planungs-Notizen nicht mehr automatisch im Block – das hatte bei 37 To-dos mit Von/Bis jeden Tag zugepflastert); darunter **„Aufgaben – zum Abhaken“ mit ALLEN gewählten Punkten je einmal** nach Dringlichkeit (Frist/Zeitraum, Person der Planungs-Notiz, hohe Prio als Angabe; Foto klein in der Zeile). Kompakt-Checkliste gleich. harte-110 32/32 (12 Tage Di 13.–Sa 24., Wochenende grau, nur Kalender im Block, sechs Aufgabenzeilen je einmal). Volle Suite 10.10. nachts: 101/102 – einziger roter Punkt harte-108 (6) „Nach dem Neuladen bleibt die Datei weg“ (Zeitfrage beim Neuladen des Reiters unter Suite-Last, in allen Läufen zuvor grün; standalone danach 3× 42/42). **Nicht gebaut (bewusst):** Kästchen „für die Übergabe“ direkt in den Listen – die Auswahl aus der Mappe heraus deckt es ab; nachrüstbar, wenn Roberto es im Alltag vermisst.

70. ~~Planungs-Druck: „Fehler im System, man kann es drucken, aber die Hälfte fehlt“~~ (Robertos Vertreter 09.10., Foto von Bildschirm und Ausdruck der Planung KW 42). **Ursache (nachgestellt):** Das Druckblatt der Planung ist eine eigene Vorlage (`buildPlanungPrintHTML`) und zeigte je Person nur Arbeiten und Notizen – die der Person **zugeteilten PitStop-/R+I-Punkte** (am Bildschirm die vielen „PitStop B3“-Chips) und die **To-dos** fehlten komplett. **BEHOBEN 09.10.:** Zeile wie am Bildschirm – Zuteilungen (mit Uhrzeit, erledigt ✓ grün), Arbeiten, Notizen, To-dos (📋, an jedem Tag von–bis). Härtetest 15 prüft es jetzt mit fester Woche (PitStop, erledigter R+I, Arbeit, Notiz, To-do an zwei Tagen) und liest `APP_PFAD`; **Rot-Nachweis gegen Bau b9504a2 gemessen**; volle Suite 09.10. abends 102/102. Hinweis an den Vertreter: Der Druck passt das Blatt auf eine A4-Seite ein (Verkleinerung bis 45 %) – bei sehr vollen Wochen wird die Schrift klein; das ist gewollt (ein Blatt am Aushang), kann aber auf Wunsch auf zwei Seiten verteilt werden.

71. ~~Störungsliste: Nacht-Berichte nach Mitternacht standen unter dem falschen Tag~~ (Roberto 28.10., 06:22, Bild: drei Nacht-Berichte 05:09–05:14 unter „Mi., 28.10.“ – „die Nacht-Einträge gehören noch zum 27.10.“). **Ursache:** Beim Erfassen war das Datum immer der Kalendertag (heute), auch nach Mitternacht in der Nachtschicht; die Liste „nach Datum und Schicht“ gruppierte nach diesem Datum. Der Schichtbericht rechnete die Nacht schon richtig dem Vortag zu – zwei Regeln nebeneinander. **BEHOBEN 28.10.:** ein Helfer `stoerSchichtTag` (Nacht + Meldezeit 0–6 Uhr + Datum = Kalendertag der Meldung → Vortag; trägt der Bericht den Vortag schon, bleibt es) für Liste, Schichtbericht-Zeitfenster und -Blatt; **Vorbelegung beim Erfassen:** zwischen 0 und 6 Uhr Schicht Nacht und Datum = Vortag, mit Hinweis „Nacht = Tag des Schichtbeginns“ unter dem Datumsfeld. Bestehende Berichte werden nicht umgeschrieben – die Anzeige rechnet sie richtig ein. harte-111 neu (Liste, Schichtbericht, Vorbelegung 05:20 und 06:22, kein doppeltes Zurückrechnen; Rot-Nachweis gegen Bau d360ef9). Die Demo-Störungen (`tools/demo-stoerungen.js`, Beispieldatei im Archiv) trugen bei neun Nacht-Berichten noch den Kalendertag – auf den Schichttag gestellt; harte-26 rechnet seine Erwartungen jetzt aus den Daten. **Volle Suite 28.10. früh: 102/103** – der eine rote Punkt war harte-26 mit den alten Demo-Daten (vor der Korrektur), danach standalone 15/15; harte-70 9/9.

72. ~~Bauen und Einspielen aus EINER Unterhaltung auf dem Firmenlaptop~~ (Roberto 28.10.: „einen Chat, der Zugriff auf alles hat und wo ich drin bauen kann, ohne dass ich auf dem Server oder auf meinem Firmenlaptop Dateien schieben muss“). **EINGERICHTET 28./29.10., alles gemessen:** Git, Node, npm fehlten auf dem Laptop (kein Admin) → Repo als Zip von GitHub nach `C:\Users\rciraci\BTA-Cockpit` (308 Dateien), Node v22.23.3 portabel nach `C:\Users\rciraci\BTA-Werkzeuge\node` (Zip 35.574.076 Bytes, SHA-256 gegen SHASUMS256.txt geprüft), MinGit 2.56.0.4 portabel nach `C:\Users\rciraci\BTA-Werkzeuge\git` (SHA-256 gegen die Freigabeseite geprüft); beides ohne PATH-Eintrag. `npm install` 15 s (87 Pakete), `npm run build` 6 s → 1.226.085 Bytes mit Merkmal, aber 10 von 948 Zeilen anders als der gepushte Stand (Minifizierer, bekannte Falle) – deshalb liegt im Repo-Ordner weiter die gepushte HTML. **Server heißt `v-btacockpit-1`** (10.253.64.131; `v-btacockpit-01` aus Übergabe und Start-Text löst nicht auf) – Freigabe `\\v-btacockpit-1\BTA`, Status-Seite und Worker-`/status` erreichbar. Alle drei Einspiel-Schritte sind aus dieser Unterhaltung heraus erledigt (Punkt 68). **Git hinter dem Firmen-Proxy:** `proxy.scheurich.de:80` bricht TLS mit eigener „Proxy CA“ auf; Gits Windows-Weg (Schannel) scheitert an der Sperrlisten-Abfrage (`CRYPT_E_NO_REVOCATION_CHECK`, auch mit `best-effort`, auch Windows-curl). Lösung ohne Schwächung: `http.sslBackend openssl` + `http.sslCAInfo` auf eine PEM-Datei mit den 61 Wurzeln aus dem Windows-Zertifikatspeicher (`C:\Users\rciraci\BTA-Werkzeuge\git-ca\`), nur in `.git/config` – Fetch läuft. W: (`\\scheudc1\PSG_Gruppe`) ist mit Robertos Konto les- und schreibbar (Vollzugriff auf dem Kalender-Ordner; der Schreibtest selbst wurde von der Desktop-App abgelehnt). **Noch offen aus diesem Punkt:** 75 (Stick-Bauer unter Windows), 76 (Push braucht ein GitHub-Token), 77 (W: wird noch beschrieben). Ursprünglicher Text: Stand 28.10.: Die Entwicklungs-Unterhaltung läuft in der Cloud und erreicht Robertos Rechner nicht (gemessen: kein Ankoppel-Werkzeug, keine Sitzung auf seinem PC in der Liste). Dateien kamen deshalb bisher als Anhang; ein Probelauf mit der Desktop-App zeigte: **die geschickten Stände waren nie in Downloads angekommen** (App-Datei dort noch vom 09.07., Worker 0.2.0, Stick-Zip vom 01.10.). **Zielbild:** eine Code-Unterhaltung der Desktop-App **auf dem Firmenlaptop** („Dieser Computer“) mit einem Klon des Repos als Arbeitsordner – dort liest sie `CLAUDE.md` und diese Liste von selbst, baut (`cd app && npm run build`), legt die App-Datei direkt nach `\\v-btacockpit-01\BTA\BTA-Programm\App`, bereitet den Stick vor und begleitet Cloudflare im Browser. **Voraussetzungen, noch ungemessen:** Git und Node auf dem Laptop ohne Adminrechte verfügbar (portables Node liegt im Stick-Ordner `05-Server`); `npm install` im Ordner `app` lädt die Bau-Werkzeuge (Vite) herunter; die Härtetest-Suite braucht Chromium (Playwright lädt es ohne Adminrechte, Laufzeit auf dem Laptop offen). **Erster Schritt:** neue Unterhaltung mit leerem Ordner, Prüfung `git --version`, `node --version`, Erreichbarkeit `\\v-btacockpit-01\BTA` und `http://v-btacockpit-01:8765/status` – erst danach klonen. Hausregeln gelten dort genauso: ein Schritt je Nachricht, messen statt behaupten, nichts überschreiben ohne Ja, Schlüssel nie in Dateien. **Robertos Entscheidung 28.10. mittags: „Ich möchte dann nur noch in der anderen Unterhaltung arbeiten, komplett – sie braucht alle Erinnerungen und Daten.“** Deshalb am 28.10. geschrieben: [`doku/UEBERGABE-SITZUNG.md`](doku/UEBERGABE-SITZUNG.md) (Stand, Einspiel-Schritte, Fundorte, Bauweg, Test-Einschränkung, Fallen), Verweis ganz oben in `CLAUDE.md`, damit jede neue Unterhaltung sie zuerst liest; Bau-Befehl in `app/package.json` kopiert mit Node statt `cp` (läuft so auch unter Windows; Bau geprüft, 1.226.085 Bytes). **Grenze, gemessen 28.10.:** 108 Test-Dateien tragen feste Linux-Pfade (`/home/user/WerkstattKalender`, `/opt/pw-browsers/chromium`) – die Suite läuft auf dem Laptop nicht, siehe 73.

73. ~~Testsuite tragbar machen (Folge von 72).~~ **GEBAUT 29.10., ABGESCHLOSSEN 30.10.: zweiter voller Lauf auf dem Laptop 103/103 grün in 34 min** (Protokoll `tests/protokolle/2026-10-30-05-19-hardness.log`). Erster Lauf am 29.10.: 100/103 in 192 min – die Zeit kam vom parallel gestarteten (dann abgebrochenen) Hintergrundlauf und vom Sophos-Erstscan des frischen Chromium, die drei roten waren Windows-Ursachen im Test, korrigiert (unten). Weg: `tests/umgebung.js` (Repo über den eigenen Ort, `file://` über `pathToFileURL`, Browser aus `tests/browser/` per `PLAYWRIGHT_BROWSERS_PATH` oder `PW_CHROMIUM`, `APP_PFAD` für den Rot-Nachweis wie bisher, `tmpOrdner()` statt fester `/tmp`-Pfade), `tools/tests-tragbar-machen.js` (schreibt die sechs Muster mechanisch um: 117 von 119 Dateien, 409 Ersetzungen, 1 Stelle von Hand in harte-65, meldet Unbekanntes als Handarbeit), `tests/suite-laufen.js` + `run-hardness-tests.js` + `run-browser-reserve.js` (Node statt Bash, Zeitzone Europe/Berlin, Zusammenfassung wie gewohnt, Namensteile als Filter), `tests/browser-holen.js` (Chromium 149 nach `tests/browser/`, 102 s, in `.gitignore`). **Rot-Nachweis:** harte-1 vor dem Umbau rot (Browser-Pfad), danach grün. **Die drei Windows-Funde, alle im Test, nicht in der App:** harte-97 A4 – die Dateisystem-Attrappe verglich Pfade mit `/`, `path.join` liefert unter Windows `\` (Attrappe gleicht jetzt an); harte-90 B3/B4 – die Zieh-Ecke der Tagesliste liegt mit Windows-Schriften unterhalb der 1000 px, Mausbewegungen außerhalb des Fensters treffen nichts (Test rollt sie erst ins Bild); harte-110 (7) – der zweite Klick auf „To-do (3)“ scheitert an Playwrights Stabilitätsprüfung (30 s), obwohl acht Messungen dieselbe Position zeigen (`transition: all`; Test klickt erzwungen, der erste Klick prüft die Bedienbarkeit). **Fallen auf dem Weg:** Die Sandbox der Desktop-App täuscht Schreibzugriffe unter `AppData` nur vor – der erste Chromium-Download unter `%LOCALAPPDATA%\ms-playwright` war für Robertos Terminal unsichtbar (deshalb `tests/browser/`); Sophos hielt die frische 203-MB-Datei einmal für Minuten fest („Executable doesn't exist“, danach ohne Zutun grün); Node braucht hinter dem Proxy `NODE_EXTRA_CA_CERTS` auf die PEM aus Punkt 72. **Ungemessen:** die Server-Prüfstände `tests/server/pruefe-*.js` und die Browser-Reserve unter Windows (umgeschrieben, nicht gelaufen); `pruefe-programm.js` (Electron/xvfb) und `pruefe-sicherung.sh` bewusst nicht angefasst. Bash-Skripte bleiben für die Cloud liegen. Ursprünglicher Text: Alle `tests/hardness/harte-*.js`, `tests/server/pruefe-*.js` und die Lauf-Skripte sollen das Repo über ihren eigenen Ort finden (`path.join(__dirname, …)`) und Chromium über `PW_CHROMIUM` bzw. die Playwright-Vorgabe statt über `/opt/pw-browsers/chromium`; die Shell-Skripte brauchen ein Windows-Gegenstück (`.cmd` oder Node). Ziel: `node tests/run-hardness-tests.js` läuft auf Robertos Laptop ohne Adminrechte (Playwright lädt Chromium ins Benutzerprofil). Bis dahin: Sync-/Speicher-/Verbindungs-Änderungen nur mit Rot-Nachweis in einer Cloud-Unterhaltung auf demselben Repo; reine Oberflächen-Änderungen vom Laptop aus bauen und einspielen, Test als „ungemessen“ eintragen und nachholen. Laufzeit der vollen Suite auf dem Laptop: ungemessen (in der Cloud rund 1,5–2 Stunden).

74. **Abriss statt Neubau – der Weg zur einfachen Struktur (Roberto 29.10.: „Wenn wir heute neu anfangen müssten, mit allen Erkenntnissen: auf welche Bauabschnitte würdest du verzichten, was einfacher in der Struktur?“).** Auswertung in [`doku/NEUANFANG-AUSWERTUNG.md`](doku/NEUANFANG-AUSWERTUNG.md): Die eine Ursache aller Störfälle war „viele Rechner schreiben eine Datei“; mit heutigem Wissen ist der Server Tag 1. **Weglassen** (gemessen): Datei-Weg über W: (2.657 Zeilen + 120 Stellen im Cockpit), Electron-Hülle (696), Arbeitsplatz-Skripte (3.130), PC-Stick-Werkzeug (1.046), Browser-Speicher-Modus, Kennwort-Konten, Excel im Browser (555), OneDrive-/Eingangsordner-Weg (297), drei Speicherschichten statt einer, die 20.621-Zeilen-Einzeldatei, die Doku-Vielfalt. **Behalten:** Oberfläche, Server-Kern, Briefkasten, Hausregeln. **Einfacher:** eine Wahrheit (Server), Tabellen je Art mit Ereignis-Protokoll, Module je Bereich, Anmeldung ohne Kennwort, Tests überall lauffähig und unter 20 Minuten, Einspielen in einem Befehl, von der IT genau drei Dinge (DNS/HTTPS, Windows-Dienst, Firewall). **Vorgehen:** kein Neubau der Oberfläche, sondern Etappen R0 Umschalttag → R1 Suite tragbar (73) → R2 Datei-Weg entfernen → R3 Hülle/PC-Stick entfernen → R4 Anmeldung → R5 Excel am Server → R6 Module → R7 Tabellen → R8 HTTPS-Zettel; jede Etappe mit Rot-Nachweis, Freigabe je Etappe durch Roberto. Aufwände ungemessen. Start-Text für die neue Unterhaltung: [`doku/START-PROMPT.md`](doku/START-PROMPT.md).

75. ~~Stick-Bauer unter Windows~~ **GEBAUT 30.10. mit Roll-out 79:** Zip über `tar.exe -a` (Windows) bzw. `zip` (Linux) ohne Shell, PowerShell-Parser über `powershell.exe`/`pwsh` direkt, `--mit-node` über `curl` + ZipFile; prüft jetzt das eine Werkzeug (drei Skripte, Starter, verbindungsweg.txt, alte Werkzeuge weg). `--pruefen` auf dem Laptop: alle Prüfungen grün inkl. echtem Parser. Ursprünglicher Befund (28.10. aus Punkt 72): `node tools/stick-bauen.js --mit-server` baut den Stick-Ordner und die Dienst-Dateien byte-gleich, bricht dann aber mit Exit 1 ab, weil der Zip-Schritt `/bin/bash` und `zip` braucht (beides fehlt auf dem Laptop); die PowerShell-Parser-Prüfung meldet „UNGEMESSEN“, obwohl `powershell.exe` da ist (sie sucht nur über bash). Umbau: Zip über Node oder `tar -a -cf` (auf Windows 11 vorhanden), Parser-Prüfung über `powershell.exe -NoProfile`, `--mit-node` ohne curl/unzip. Bis dahin reicht der Stick-Ordner `programm/ausgabe/BTA-Cockpit-USB-Stick/` – die Kopie auf dem Server unter `BTA-Programm\Installation` ist seit dem 08.10. aktuell.

76. **Push vom Laptop braucht eine GitHub-Anmeldung** (Befund 29.10.): Fetch läuft (Punkt 72). MinGit bringt den Git Credential Manager mit (`credential.helper manager` in `.git/config`): beim ersten `git push` öffnet sich ein GitHub-Anmeldefenster im Browser, Roberto meldet sich selbst an, die Berechtigung liegt danach im Windows-Tresor seines Kontos – nie in einer Datei, nie im Repo, nie in der Roll-out-Liste. Erster Push aus der Laptop-Unterhaltung: noch ungemessen (steht an).

77. **W: wird noch beschrieben** (gemessen 28.10.): `werkstatt-kalender-daten.json` auf W: hat Speicherstand 28.10. 14:30, `werkstatt-stoerungen.json` 14:03 – mindestens ein Cockpit läuft also noch über die Datei statt über den Server (der Server hat Scheurich v28, 4408 Einträge). Vor dem Umschalttag (46/47/50/51, Etappe R0 aus Punkt 74) klären, welcher Rechner das ist (Rechner-Werkzeug → Server-Weg), sonst laufen zwei Datenstände auseinander. Außerdem liegt auf W: noch eine App-Datei vom 10.10. (1.226.380 Bytes, Vorgänger-Bau) – nicht verteilen.

78. **Abgabe in einem Befehl (Roberto 30.10.: „wir müssen an den Stand kommen, wo ich hier nur noch Änderungen schreibe und alles andere passiert so gut wie automatisch“).** **GEBAUT 30.10.:** `tools/abgabe.js` – bauen → Größe und `--merkmal` prüfen → Härtetests (`--tests harte-70,harte-111` oder `voll`) → `--einspielen` (App-Datei nach `\\v-btacockpit-1\BTA\BTA-Programm\App`, alte als `vor-<Zeit>`, byte-gleich geprüft, Status-Seite muss dieselbe Größe sehen) → `--commit "…"` → `--push`; bricht beim ersten roten Befund ab, baut nie, solange Chromium-Prozesse einer Suite laufen, warnt, wenn die Roll-out-Liste nicht im Commit ist; `--nur-pruefen` zeigt den Ablauf ohne Wirkung. **Nachtrag 30.10. (Robertos Frage „zwei Wege zum Programm – tauschst du eigenständig?“):** `--einspielen` legt die Datei jetzt auch in den **Update-Ordner des Datei-Wegs** = Kalender-Ordner auf W: (`Werkstatt_Kalender_TPM - <Zeit>.html`, erst `.teil`, dann umbenannt; nichts wird überschrieben oder gelöscht). Die Programm-Hülle prüft dort alle 5 min, meldet „Neue Version verfügbar“, **ein Klick am Rechner übernimmt** – das bleibt so, damit die App niemandem unter der Hand wechselt. **Gemessen 30.10.:** W:-Datendateien werden 06:11/06:31 geschrieben, Server „verbunden: 0“, Version 28 = Importstand 01./02.10. – die Werkstatt arbeitet vollständig über W:, der Server hat alte Daten; bis zum Umschalttag (R0, Punkte 46/47/50/51/77) ist W: der echte Weg. Vorher lag dort nur der Bau vom 10.10. (1.226.380 Bytes). Dazu schreibt `tests/suite-laufen.js` jetzt jeden Lauf nach `tests/protokolle/<Zeit>-<Ordner>.log` plus Kurzzeile `LETZTER-LAUF.txt` (Anlass: der zweite volle Lauf vom 29.10. lief drei Stunden in einem Terminal-Reiter, der über Nacht verschwand – Ergebnis weg, Lauf wiederholt). **Nächtlicher Lauf (Roberto 30.10.: „Täglich nachts um 02:00 Uhr laufen lassen“):** Aufgabe `BTA-Cockpit Haertetests` in der Windows-Aufgabenplanung des Laptops, Benutzer rciraci, nur wenn angemeldet (gesperrt reicht), weckt aus dem Standby, holt verpasste Starts nach, Zeitlimit 3 h; startet `node tests\run-hardness-tests.js` im Repo-Ordner, Ergebnis in `tests/protokolle/LETZTER-LAUF.txt` – die Unterhaltung liest es morgens selbst. Ohne Adminrechte angelegt (Register-ScheduledTask, Befehl in der Übergabe Abschnitt 5). Probestart aus der Aufgabenplanung 30.10. 10:46 gemessen: Zustand Running, vier Chromium-Prozesse, Protokoll `2026-10-30-09-46-35-hardness.log` wächst. **Was bleibt Handarbeit, bewusst:** der Text in dieser Liste und die Entscheidung, welche Tests zu einer Änderung gehören (Rot-Nachweis) – das macht die Unterhaltung, nicht ein Skript. **Noch nicht automatisch:** Dienst-Tausch am Server (Punkt 55) und Worker-Deploy bei Cloudflare (Browser-Klick von Roberto).

79. **Ein Werkzeug für alles auf dem USB-Stick (Roberto 30.10.: „ein Werkzeug für alles und so einfach wie möglich … muss an einem fremden Rechner das Programm fertig installiert aufsetzen können, auch jemand ohne Vorkenntnisse“).** **Gemessen 30.10.:** Stick D: trägt den Stand 01.10. (zwei Werkzeuge mit zusammen sieben Reitern, `server-werkzeug.ps1` vom 08.10. mit Dienst 0.6.1, Programm-ZIP 115 MB, Ordner `BTA-Cockpit-USB-Stick-Alt` daneben). Ein neuer Rechner braucht heute sieben Entscheidungen (Werkzeug wählen, Standort, vier Pfade, Rechner-Art, Einrichten, Bestätigen, SmartScreen). **Vorlagen geschickt 30.10.:** [`doku/vorlage-werkzeug-eins.html`](doku/vorlage-werkzeug-eins.html) – **A Assistent** (drei Schirme: erkennen → eine Frage „Wofür ist dieser Rechner?“ → grüner Haken; Fachliches hinter „Mehr…“; am Server eigene Fragen), **B Startseite mit Kacheln** (grüne Kachel für den Laien, Prüfen/Update/Server daneben), **C Ampel-Tafel** (je Zeile eine Ampel, ein Knopf „Alles einrichten, was fehlt“). Gemeinsam: ein Doppelklick, Werkzeug erkennt Rechner/Server selbst, tut nur das Fehlende, keine Fachbegriffe, ohne Internet einsatzfähig, Protokoll; Datei-Weg bis zum Umschalttag, danach Server-Weg per Schalter im Stick. **Robertos Wahl 30.10.: „A und C“ – für beide Wege (Firmenlaufwerk und Server) und den Server selbst. GEBAUT 30.10.:** `BTA-Werkzeug.cmd` → `werkzeug/bta-werkzeug.ps1` (Einstieg; fensterlos `-OhneFenster [-Tue <Aktion>] [-Ja]` mit JSON-Ergebnis, `-Profil`/`-Stick`/`-Rolle` für Tests, `-AutoSchliessen` für den Fenster-Selbsttest), `bta-kern.ps1` (Lage-Erkennung, Ampel-Tafel, alle Aktionen beider alten Werkzeuge: Rechner einrichten/Verknüpfung/Autostart/Server-Weg/Pfade/Entfernen/Programm laden, Server einrichten/Dienst/Sicherung/Rückweg/App-Datei/Import/Node/Entfernen), `bta-fenster.ps1` (Assistent: Lage → eine Frage als Karten → Haken; „Mehr…“ = Tafel mit Reparatur je Zeile und „Alles einrichten, was fehlt“; am Server erkennt es sich selbst, bietet „Als Administrator neu starten“ und die Server-Karten). Der Verbindungsweg kommt aus `02-Einstellungen/verbindungsweg.txt` (heute `datei`, am Umschalttag `server`), nicht aus einer Frage an den Laien; die Vorbelegung neben der exe trägt immer die Datei-Pfade und beim Server-Weg zusätzlich `programm:server-url`. **Prüfstand** `tests/pruefe-werkzeug.js` (W1–W9, 19 Prüfungen, 27 s auf dem Laptop, Attrappen-Stick + Test-Profil, Fenster öffnet und schließt sich selbst; Rot-Nachweis: vor Roll-out 79 gibt es die Datei nicht). Die zwei alten Werkzeuge sind aus dem Stick-Ordner entfernt (Git-Historie), LIESMICH-ZUERST und LIESMICH-SERVER neu. **Stick D: bespielt 30.10. (Robertos Ja):** vier alte Werkzeug-Dateien entfernt, 18 Dateien aus `programm/ausgabe/BTA-Cockpit-USB-Stick` kopiert, alle byte-gleich, Programm-ZIP unverändert (115.597.872 Bytes, SHA 82EA4BB3…), Ordner `BTA-Cockpit-USB-Stick-Alt` unangetastet; Werkzeug vom Stick fensterlos gestartet: erkennt Rechner, Stick, W:, Server 0.6.1. **Server-Kopie `C:\BTA\BTA-Programm\Installation\BTA-Cockpit-USB-Stick` erneuert 30.10. (Robertos Ja):** gleiche Schritte, 18 von 18 byte-gleich, keine Fremddateien, Dienst lief währenddessen weiter (0.6.1). **Am Server gemessen 30.10. (Roberto, Schritt für Schritt, Bilder):** Schritt 1 erkennt den Server (V-BTACOCKPIT-1 als serviceBTA, Administrator, Dienst 0.6.1 = Stick), Schritt 2 zeigt die vier Server-Karten, Vorschau „Dienst tauschen“ läuft 0–6 durch mit „nichts veraendert“, Tafel zeigt die Server-Ampeln grün – dabei fiel die neunte Zeile „Letzte Sicherung“ unter den Rand (Zeilenabstand 32 px, Fläche 240 px): korrigiert auf 26 px, Stick D: und Server-Kopie nachgezogen (byte-gleich). **Erste echte Server-Aktion aus dem neuen Werkzeug 30.10. 13:16 (Roberto, Karte „Sicherung jetzt“ → Ausfuehren):** grüner Haken in Schritt 3, Protokoll „scheurich … (14140 kB) + Export, soendgen … (64 kB) + Export, Sicherung fertig“; vom Laptop nachgemessen: Status-Seite `letzteSicherung` 12:16:15Z „auf Anforderung“, sechs neue Dateien in `C:\BTA\BTA-Sicherung` (sqlite 14.479.360 Bytes + Kalender-/Störungs-Export je Standort). „Dienst tauschen“ echt: nicht nötig (Dienst ist 0.6.1), bleibt bis zum nächsten Dienst-Roll-out ungemessen. Schritt für Schritt messen (bisher nur Rechner-Teil und Fenster gemessen), ~~Aufsetz-PDF in 03-Anleitung neu erzeugen~~ (NEU 06.11., Roberto: „PDF zum Drucken“: `tools/aufsetzen-pdf.html` für das eine Werkzeug neu geschrieben – Wo liegt es: W: oder Stick · die drei Klicks · wenn etwas nicht klappt · Tafel · Server, zwei Seiten A4; `tools/render-aufsetzen.js` läuft über `tests/umgebung.js` auf dem Laptop; PDF 106 kB in `doku/` und auf Stick, Server-Kopie, W:), **die Messung, die zählt: fremder Rechner, Kollege ohne Vorkenntnisse, Stoppuhr.**

80. **Werkstatt-Schlüssel am Server setzen (zum Umschalttag).** Robertos Frage 30.10.: „benötigt jeder Rechte für diesen Server oder langt das Programm auf dem Rechner?“ – Antwort: Programm genügt, der Dienst antwortet jedem im Firmennetz auf Port 8765, Rollen regelt die App-Benutzerliste; Server-Konto und Freigabe brauchen nur Roberto/Vertreter/Werkzeug. **Befund (gelesen 30.10.):** `einstellungen.json` auf dem Server hat kein `schluessel` – damit darf technisch jeder Rechner im Netz schreiben (`dienst.js` prüft `X-BTA-Schluessel` nur, wenn einer gesetzt ist; Lesen bleibt frei). Zum Umschalttag: Schlüssel in `einstellungen.json` setzen (Werkzeug schreibt die Datei beim Einrichten neu – dort ein Feld dafür ergänzen oder von Hand, dann Dienst neu starten), auf jedem Rechner über das Werkzeug „Mehr … → Werkstatt-Schlüssel“ eintragen (landet als `bta-server:schluessel` in den Rechner-Einstellungen). Der Schlüssel selbst steht nie im Repo und nie auf dem Stick.

81. **Umschalttag im Hintergrund (Roberto 30.10.: „können die Mitarbeiter ihre Programmversionen auf dem Desktop liegen lassen und die Umstellung passiert im Hintergrund – sie bekommen nur den gewohnten grünen Aktualisieren-Knopf?“).** **Gemessen 30.10.:** (a) `server-client.js` schaltet die App auf den Server, sobald `bta-server:url` im Browser-Speicher steht oder `?server=` in der Adresse – unabhängig von der Hülle; der Dienst erlaubt Anfragen von jeder Herkunft (CORS). (b) Die Brücke bietet `merke(schluessel, wert)` – die App kann `programm:server-url` in die gemerkten Einstellungen der Hülle schreiben, die Hülle 1.3 lädt beim nächsten Start vom Server. (c) Die Programm-Fassung steht in der exe (Dateiversion, Laptop: 1.3.0); das Werkzeug zeigt sie jetzt in der Tafel und erneuert zu alte Programme (< 1.3) über dasselbe Verzeichnis. **Antwort: Ja, der Hintergrund-Weg geht – mit einem Bau (R0):** Eine Umschalt-Datei `umschalten-auf-server.json` im Update-Ordner auf W: (`{"server": "http://v-btacockpit-1:8765", "ab": "<Datum>", "schluessel": "<optional>"}`). Die App liest sie beim Start in der Programm-Fassung (Brücke `lese`), wenn sie noch über die Datei läuft: setzt `bta-server:url` (+ Schlüssel) im Browser-Speicher, schreibt `programm:server-url` über `merke`, zeigt einmal „Die Werkstatt ist auf den Server umgestellt – Cockpit bitte neu starten“ und lädt neu. Ab dann Server; der Update-Ordner spielt für diesen Rechner keine Rolle mehr. Alte Hüllen (1.1/1.2) laufen so ebenfalls am Server (App-seitig), bekommen Updates weiter über W: – oder werden vom Werkzeug erneuert. **Rot-Nachweis:** neuer Härtetest mit Brücken-Attrappe (`__d_lese` liefert die Umschalt-Datei; alter Bau ignoriert sie, neuer Bau merkt die Adresse und meldet sich); Server-Prüfstand `pruefe-app-am-server.js` bleibt grün. **Ablauf am Umschalttag (nichts geht verloren):** 1. abends alle Cockpits schließen; 2. am Server Werkzeug → „Import von W:“: Vorschau, dann Import (idempotent; Nachweis Eintrag für Eintrag; Kennkarte vergleichen); 3. Werkstatt-Schlüssel setzen (Punkt 80); 4. `verbindungsweg.txt` auf `server`, Stick verteilen (`node tools/stick-verteilen.js --bauen`); 5. Umschalt-Datei in den Update-Ordner legen, neue App-HTML dazu (Abgabe); 6. morgens: grüner Balken → App übernimmt → Hinweis → Neustart → Server; 7. W:-Datendateien nicht löschen, sondern umbenennen (`…json.vor-umschaltung`) – damit kein altes Cockpit mehr schreibt und die Rückfallebene bleibt; 8. Tafel auf jedem Rechner zeigt „Verbindung: Server-Weg“ – wer gelb ist, bekommt einmal das Werkzeug von W:. **Aufräumen alter Fassungen:** passiert dabei von selbst – die Hülle tauscht nur die App-HTML im Profil, zu alte Programme erneuert das Werkzeug über dasselbe Verzeichnis, Desktop-Verknüpfungen bleiben gültig. **Robertos Freigabe 02.11.: „Ja, R0 bauen“. GEBAUT 02.11.:** `server-client.js` → `pruefeUmschaltDatei()` (liest `<Update-Ordner>/umschalten-auf-server.json` über die Brücke, nur Programm-Fassung, nur solange die App über die Datei läuft; prüft `ab`; fragt `/api/status` des genannten Servers mit 5-s-Frist – ohne Antwort keine Umstellung; merkt `bta-server:url` (+ Schlüssel) im Browser-Speicher und `programm:server-url` (+ `bta-server:schluessel`) über `merke` in der Hülle; `"server": "aus"` = Rückweg, nur wenn der Rechner über den Browser-Speicher am Server hängt). App: Vollbild-Hinweis `data-umschaltung` („Die Werkstatt ist auf den BTA-Server umgestellt … lädt in wenigen Sekunden neu“ bzw. „wieder über die gemeinsame Datei“), Neuladen nach 4 s. Vorlage `02-Einstellungen/umschalten-auf-server.beispiel.json` auf dem Stick, Erklärung in VERBINDUNGSWEG-ERKLAERT. **harte-112-umschalten** (13 Prüfungen, Brücken-Attrappe + eigener Test-Server: U1 ohne Datei nichts, U2 Hinweis + Speicher + merke + Neuladen, U3 `ab` morgen nichts, U4 toter Server nichts, U5 Rückweg, U6 Browser-Fassung liest nichts; **Rot-Nachweis gemessen 02.11.: gegen den gepushten Bau 16b4635 sechs Prüfungen rot (7/13), neuer Bau 13/13**). Bau 1.229.054 Bytes, Merkmal `data-umschaltung`. Ohne Umschalt-Datei verhält sich die App wie bisher – die Datei kommt erst am Umschalttag in den Update-Ordner (Ablauf oben, Punkte 1–8).

82. **Nächtlicher Testlauf schläft ein (gemessen 02.11.).** Die Aufgabe „BTA-Cockpit Haertetests“ (02:00) lief am 31.10. und 02.11. nicht durch: Ereignisprotokoll zeigt keinen Weckvorgang um 02:00 (Weckzeitgeber greifen am Laptop offenbar nicht), die Aufgabe holt den Lauf morgens beim Aufwachen nach (31.10. 17:49, 02.11. 05:35), und der nächste Standby (02.11. 06:13) bricht die Suite ab (Ergebnis 0xC000013A, Protokoll endet mitten in harte-105 bzw. harte-108, `LETZTER-LAUF.txt` bleibt auf dem 30.10.). Der Lauf vom 30.10. 11:20 (Probestart) endete 102/103 mit harte-14 D rot – lief parallel zum Werkzeug-Prüfstand (Chromium-Last), standalone-Nachlauf steht aus. **Vorschlag:** Laufzeit auf 12:00 (Laptop sicher wach), dazu ein Wrapper, der Windows während des Laufs wachhält (`SetThreadExecutionState`, ohne Admin). Alternative: Suite auf dem Server laufen lassen. **Robertos Wahl 02.11.: „Auf dem Server“. GEBAUT 02.11.:** `tools/pruefstand-sync.js` kopiert alles Nötige vom Laptop nach `C:\BTA\BTA-Tests\WerkstattKalender` (verfolgte Dateien ohne die Programm-Teile, playwright-core, nur der Headless-Browser: 733 Dateien, 308 MB, erster Lauf 48 s; danach nur Geändertes, SHA-256 je Datei; `PRUEFSTAND.txt` nennt Zeit und Commit); die **Abgabe ruft den Sync nach jedem Push selbst** – auf dem Server läuft nie ein Stand, den es im Repo nicht gibt. Im Werkzeug (Server-Teil): Tafelzeile 10 „Naechtlicher Testlauf (Pruefstand)“ (grau = keine Dateien, gelb = Aufgabe fehlt, grün/rot = letzter Lauf aus `LETZTER-LAUF.txt`) und Knopf „Nachtlauf der Tests einrichten (03:00)“ → Aufgabe `BTA-Cockpit Haertetests` auf dem Server (täglich 03:00 nach der 02:00-Sicherung, Konto SYSTEM, Zeitlimit 3 h, Node aus dem Dienst-Ordner, holt Verpasstes nach) und startet sie einmal zur Probe. Ergebnis morgens über die Freigabe lesbar. **Am Server 02.11. (Roberto):** erster Klick legte die Aufgabe an, der Probestart kam aber nicht hoch (kein Protokollordner, Grund nicht sichtbar – aus der Ferne darf der Laptop die Aufgabenplanung des Servers nicht abfragen). Darum im Werkzeug nachgerüstet: Tafelzeile 10 zeigt das letzte Aufgabenergebnis (0 / „noch nie gelaufen“ / Fehlercode), Knopf „Probestart“ startet die Aufgabe, wartet 20 s auf den Protokollordner und startet Node sonst direkt mit Diagnose-Ausgabe. Zweiter Versuch 07:38: „Probestart laeuft: Zustand Running, Protokollordner angelegt“ – über die Freigabe gemessen: Suite läuft unter SYSTEM, erste fünf Tests grün, keine Fehler. **Headless-Chromium unter SYSTEM auf dem Server: läuft.** Dabei zwei Fundstücke: Tafel bei zehn Zeilen wieder abgeschnitten (jetzt 23 px je Zeile); `pruefstand-sync.js` überspringt seitdem den Sync, solange auf dem Server ein Protokoll ohne Gesamt-Summary jünger als 3 min ist (kein Dateitausch unter laufenden Tests). **Erster voller Lauf auf dem Server 02.11. 07:38–08:18: 104/104 grün in 39,7 min** (Laptop: 34 min). Laptop-Aufgabe „BTA-Cockpit Haertetests“ danach entfernt – der Nachtlauf ist jetzt der Server um 03:00, Ergebnis unter `\\v-btacockpit-1\BTA\BTA-Tests\WerkstattKalender\tests\protokolle\LETZTER-LAUF.txt`. **ABGESCHLOSSEN 02.11.**

83. ~~Schichtplan für 2027, fortlaufend, Jahr als Kachel~~ (Roberto 05.11., Bild des Schichtplans November 2026: „der Schichtplan muss für 2027 erweitert werden, bitte fortlaufend, vielleicht kann man das Jahr oberhalb des Plans als kleine Kachel zum Anklicken einfügen“). **Befund:** Die Pfeile liefen schon über Jahresgrenzen, aber die Matrix zeigte immer genau einen Kalendermonat; Feiertage nur des angezeigten Jahres. **GEBAUT 05.11.:** Die Matrix beginnt am Montag der Woche, in der der 1. des gewählten Monats liegt, und läuft neun Wochen (63 Spalten) durch – über Monats- und Jahresgrenzen; neue Monatszeile über der KW-Zeile (Abschnitt je Monat, gewählter Monat dunkel, Name läuft beim Scrollen mit), Feiertage aus beiden Jahren (1.1.2027 = Neujahr), KW 52 → 53 → 1 durchlaufend. Jahres-Kacheln neben „Heute“ (dieses Jahr + zwei folgende, `data-schichtplan-jahr`): Klick springt in den Januar, beim laufenden Jahr in den aktuellen Monat; die Kachel des angezeigten Jahres ist markiert. Drucken bleibt monatsweise. **harte-113** (11 Prüfungen: Kacheln, 63 Spalten ab 26.10., Monatszeile, KW-Lauf, Jahreswechsel mit Neujahr, Kachel 2027, Schicht am 04.01.2027 setzen, „Heute“ zurück; **Rot-Nachweis gemessen 05.11.: gegen den Bau davor J1–J2 rot, dann Abbruch, neuer Bau 11/11**); die neun Tests mit Matrix-Bezug (harte-1/9/12/13/14/46/49/52/72) weiter grün. Volle Suite über die Abgabe.

84. **Schichten fortschreiben ins Jahr 2027** (Roberto 06.11., zwei Bilder des Schichtplans: „Die Schichten Früh / Spät / Spät mit Bereitschaft / Nacht / Bereitschaft am Wochenende müssen für alle Mitarbeiter kontinuierlich weiter gehen im selben Schema für 27“). **Gemessen 06.11. in den W:-Daten (nur gelesen):** 2684 SCHICHT-Einträge, davon 2663 als Tag (scope `tag`), nur 21 als Woche – der Plan lebt also tageweise; letzter Eintrag 31.12.2026, für 2027 nichts. Je Person läuft ein fester Takt, meist 12 Wochen (Balles, Becker, Giaquinta, Tiano, Yakar, Roberto), bei Kranich, Kilic, Ott, Wiesner 10 Wochen; Bereitschaft steht als `Bereits.` an Sa/So. Dazwischen Urlaub/Krank/Schule/Mainsite, die nicht zum Takt gehören; Weihnachten 2026 ist von Hand frei gelassen (25.12., 1.1.). **GEBAUT 06.11.:** `app/src/schichtmuster.js` (reine Rechenlogik, ohne React): `periodeErkennen` vergleicht Tag für Tag jede Woche mit der Woche p Wochen später – nur dort, wo beide Seiten eine Schema-Schicht tragen (leere Tage und Abwesenheiten sagen nichts), kürzester Takt mit ≥ 75 % Treffern und ≥ 20 Vergleichen gewinnt; `vorlageBauen` nimmt je Takt-Position und Wochentag die Mehrheit der letzten vier bekannten Durchläufe (Gleichstand: der jüngste) und macht aus Mo–Fr immer eine ganze Woche (Mehrheit ≥ 3 Tage, sonst leer); `fortschreibenFuer` schreibt ab der Woche nach der letzten Schema-Schicht (frühestens ab heute – ein Sommer-Urlaub 2027 blockiert nichts) bis zum Datum, überschreibt nie, lässt Feiertage frei. Im Schichtplan (nur mit Schreibrecht): Knopf **„↻ Schichten fortschreiben …“** → Dialog mit Datum (Vorgabe 31.12. des Folgejahres), je Person Takt, Trefferquote, Schema als Kürzel-Zellen, Start, Zahl neuer Einträge, Häkchen zum Abwählen; Übersprungene mit Grund („noch keine Schichten“, „kein gleichmäßiges Muster“, „zu wenig Wochen“); „N Einträge jetzt eintragen“ → ein `persist`, Fertig-Meldung. **Vorschau mit den echten W:-Daten (Bild `doku/bilder/schichten-fortschreiben-vorschau.png`):** 10 Personen erkannt, 1245 neue Einträge bis 31.12.2027; übersprungen: Xaver (Mainsite-Wochen), Azubis (Schule), M. Odenwald (zu wenig), Namen ohne Schichten. **Zu prüfen von Roberto vor dem Klick:** M Yakar – die Weihnachtswoche (KW 53: Früh) ist gegenüber seinem 12er-Takt um eine Woche verschoben, der Vorschlag macht ab KW 1 „Spät mit B, Nacht“ weiter; Roberto selbst bekommt aus seinen Daten nur Früh/Spät mit B und ein Bereitschafts-Wochenende. Einzelne Tage lassen sich danach wie immer per Klick ändern. **harte-114** (13 Prüfungen: Knopf, Dialog mit Takt 12 / Übersprungene, Vorschau = geschrieben, Takt-Tage 11.01./16.01./18.01./08.03./15.03., Takt-Lücke leer, Fronleichnam frei, 01.03. Urlaub bleibt, 2026 unverändert, keine doppelten Ids, Azubi ohne 2027, Rechenlogik direkt; **Rot-Nachweis gemessen 06.11.: gegen den Bau 3436226 F1 rot und Abbruch, neuer Bau 13/13**). Volle Suite über die Abgabe. **Noch nicht gedrückt:** das Eintragen in die echten Daten macht Roberto selbst im Cockpit (ein Klick, vorher die Vorschau lesen).

85. **Ticketsystem: Meldungen an die Werkstatt ohne Cockpit** (Roberto 23.11.: „wie würde ein Ticketsystem aussehen? Benötigt jeder dafür unsere App oder geht das auch einfacher, kleiner?“ – dann: „Vorlage zeigen. Zur Info, dieses System läuft so: Abteilungsleiter melden darüber alles, nicht nur Anlage, sondern auch z. B. ‚Defektes Fenster‘ etc. Also QR-Codes benötigen wir nicht. Außerdem möchte ich ungern, dass Daten ins Netz gehen“). **Antwort:** Die App braucht nur die Werkstatt. Melder bekommen eine einzige kleine Seite im Browser, ausgeliefert vom BTA-Server im Haus (`http://v-btacockpit-1:8765/melden`) – kein Programm, kein Kennwort, kein Internet, kein Briefkasten/Cloudflare, kein QR. Ein Ticket ist im Kern ein To-do mit Nummer, Melder, Art, Ort, Eile und Stand; „Annehmen“ macht daraus ein To-do in der Planung (das automatische Einsortieren aus Punkt 66 zeigt, dass der Dienst das kann). **Vorlage geschickt 23.11.:** [`doku/vorlage-ticket-melden.html`](doku/vorlage-ticket-melden.html) – drei Reiter zum Durchklicken: (1) Melden: sechs Kacheln (Anlage/Maschine, Gebäude, Strom/Licht, Wasser/Heizung/Luft, Auftrag/Umbau, Sonstiges), Wo, Was ist los, Eile (Sofort / Diese Woche / Wenn Zeit ist), Foto, grüner Knopf, danach Nummer; (2) Meine Meldungen: Karten mit Stand (Neu, Angenommen, In Arbeit, Rückfrage, Erledigt), Zuständigem und Antwort der Werkstatt; (3) Tickets im Cockpit: Tabelle, „Sofort“ oben, Annehmen für eine Person, Rückfrage, Erledigt, rote Zahl am Reiter. **Gemessen an der Vorlage (Headless-Chromium):** leeres Abschicken nennt die fehlenden Angaben, Probe-Meldung „Defektes Fenster“ bekommt Nr. 2026-0147, steht in (2) und (3), Annehmen ändert den Stand in beiden, keine Skriptfehler, keine einzige Netzanfrage, bei 390 px Breite kein seitliches Rollen; Bilder `doku/bilder/ticket-1-melden.png`, `ticket-2-meine.png`, `ticket-3-werkstatt.png`. **Voraussetzungen / ungemessen:** (a) Tickets liegen am Server – die Werkstatt sieht sie erst nach dem Umschalttag (Punkt 81); (b) ob die PCs der Abteilungsleiter den Server auf Port 8765 erreichen, ist ungemessen (Probe: an einem solchen PC `http://v-btacockpit-1:8765/status` öffnen); (c) mit Werkstatt-Schlüssel (Punkt 80) braucht die Melde-Seite einen eigenen Weg, der nur Tickets anlegen und die eigenen lesen darf. **Entscheidungen offen (einzeln abfragen):** Kacheln so?; wer darf melden (Name + Abteilung frei eingeben und merken, oder feste Liste der Abteilungsleiter); sieht jeder nur die eigenen Meldungen oder alle seiner Abteilung; Benachrichtigung bei „Sofort“ (Monitor/Übersicht). Noch nichts gebaut außer der Vorlage. **Richtung bestätigt 23.11.** (Roberto: „passt als Richtung, den Rest schauen und bearbeiten wir später“) – der Punkt ruht, bis Roberto ihn wieder aufruft; dann zuerst die Erreichbarkeits-Probe (b), danach die Entscheidungen einzeln. **(b) gemessen 23.11., 14:06:** Roberto hat die Probe an einem Kollegen-PC machen lassen (Bild aus dem Chat) – die Status-Seite `http://v-btacockpit-1:8765/status` kommt dort an (Fassung 0.6.1, App 1212 kB). Gemessen ist damit EIN fremder PC; die übrigen Abteilungsleiter-PCs sind ungemessen (gleiche Probe, wenn es so weit ist). **GEBAUT 24.11.** (Roberto: „lass es uns bauen“) – noch NICHT am Server eingespielt. **Was gebaut ist:** (1) Dienst **0.7.0** (`server/dienst.js`, `server/db.js`): eigene Tabelle `tickets` (bewusst NICHT im Abgleich der Einträge – kein Ticket kann Version, Konflikt oder Export berühren), Nummer je Jahr in derselben Transaktion, Wege `POST/GET /api/<standort>/tickets` (Melder ohne Werkstatt-Schlüssel, erkannt an der Browser-Kennung im Kopf `X-BTA-Melder`; „eigene“ = dieselbe Kennung), `…/<nr>/antwort` (Melder), `POST …/<nr>` (Werkstatt, mit Schlüssel falls gesetzt, 409 bei Konflikt), `…/<nr>/foto`; Bremse 30 Meldungen je Rechner in zehn Minuten; Fotos in `ticket-fotos` des Standorts; Status-Seite mit Abschnitt „Tickets“. Damit ist Voraussetzung (c) erledigt. (2) Melde-Seite `melden/ticket-melden.html`, vom Dienst unter `/melden` (Soendgen: `/melden/soendgen`) ausgeliefert – liegt neben der App-Datei, `tools/abgabe.js --einspielen` legt sie dort ab (kein Dienst-Neustart für Änderungen an Kacheln/Texten). Name, Abteilung und Kennung merkt sich der Browser; kein Kennwort. Fällt der Server aus, bleibt der Text im Formular („NICHT angekommen“); kam nur die Antwort nicht an, sieht die Seite erst in den eigenen Meldungen nach, bevor ein zweites Ticket entsteht. (3) Cockpit: Reiter **Tickets** (`app/src/tickets.jsx`) mit roter Zahl; spricht direkt mit dem Dienst, **auch solange die Werkstatt über W: arbeitet – Voraussetzung (a) entfällt, Tickets brauchen den Umschalttag nicht.** Annehmen legt über den gewohnten Weg (persist) ein To-do an („Ticket <Nr>: …“, bei Sofort Prio hoch, Foto in der Foto-Ablage); Rückfrage, Erledigt, Wieder öffnen; Konflikt-Hinweis; gelber Balken, wenn der Server nicht antwortet. Rechte-Matrix: neue Zeile „Tickets“ (Bearbeiter bearbeiten, Leser aus). Den Server findet der Rechner über `ticket-server.json` im Update-Ordner auf W: (Muster der Umschalt-Datei) oder von Hand (Verwalter); ohne Adresse sieht nur der Verwalter den Reiter. **Gemessen 24.11.:** `tests/server/pruefe-tickets.js` 43/43 (Schnittstelle T1–T16, Status S1, Melde-Seite im Chromium B1–B9: kein Abruf an eine fremde Adresse, 390 px ohne seitliches Rollen); Rot-Nachweis gegen Dienst 0.6.1: T1 ff. rot. `tests/hardness/harte-115-tickets-im-cockpit.js` 13/13; Rot-Nachweis gegen den Bau vor 85 (1.240.888 Bytes): K1 rot. `pruefe-dienst` 40/40 und `pruefe-briefkasten` 60/60 gegen 0.7.0. Bilder vom echten Stand: `doku/bilder/ticket-echt-1-melden.png`, `-2-meine.png`, `-3-cockpit.png`. **Ungemessen:** echte Abteilungsleiter-PCs (welcher Browser dort läuft, ob er sich Name und Kennung merken darf); Programm-Hülle am Werkstatt-PC gegen den echten Server (im Test: Chromium mit `?ticketserver=`); Fund der `ticket-server.json` über die Brücke der Hülle (gleiches Muster wie die Umschalt-Datei, aber nicht eigens gemessen). **Einführung läuft seit 24.11.** (Roberto: „lass uns das Ticketsystem gleich einführen“). Abgabe 24.11. 07:19: Suite 107/107 (35,4 min), App 1.258.216 Bytes am Server (alte als `vor-2026-11-24-06-19`) und im Update-Ordner auf W:, Melde-Seite 30.353 Bytes neben der App, Commit aba8e2c. **E1 erledigt 24.11.:** Stick gebaut und an D:, Server-Kopie und W: verteilt (je 5 Dateien neu, 15 gleich, nichts entfernt); in der Server-Kopie `dienst.js`, `db.js`, `bta-kern.ps1` byte-gleich mit dem Repo, Fassung 0.7.0. Der Rückweg zu 0.6.1 liegt in Git (Commit eee1336, `server/dienst.js` 46.906 Bytes = die Datei, die bis dahin am Server lief). **E2 erledigt 24.11., 09:58:** Roberto hat die Remotedesktop-Sitzung geöffnet (Konto `SCHEURICH\serviceBTA`) und die Windows-Rückfrage „Als Administrator“ selbst bestätigt; die Klicks im Werkzeug liefen über die Bildschirm-Steuerung vom Laptop (Weiter → Karte „[D] Dienst tauschen auf Fassung 0.7.0“ → Ausfuehren → Rückfrage zeigte Dienst-Ordner `C:\BTA\BTA-Programm\Dienst`, Port 8765, Standorte „Scheurich, Soendgen Keramik“ → Ja). Werkzeug: „Erledigt – Dienst 0.7.0 antwortet auf Port 8765“. **Nachgemessen vom Laptop 09:59:** `/api/status` Fassung 0.7.0, gestartet 09:58:40; Scheurich Version 28, 4408 Einträge, 2933 Störberichte (Stand vor dem Tausch in dieser Sitzung nicht eigens gemessen – die Datenbank-Datei fasst der Tausch nicht an), Soendgen leer; Tickets 0/0/0 je Standort; `/melden`, `/melden/scheurich`, `/melden/soendgen` je 200 ohne übrig gebliebene Platzhalter; Status-Seite mit Abschnitt „Tickets“; `GET /api/scheurich/tickets` → 200 mit leerer Liste; „Fehler der letzten 24 Stunden“ leer (Punkt 86 wirkt); Briefkasten aktiv und erreichbar (`briefkasten.json` vom 07.10. unverändert); im Dienst-Ordner `dienst.js` 60.259 und `db.js` 28.508 Bytes, `einstellungen.json` neu geschrieben 09:58. **Beachten:** Ohne Werkstatt-Schlüssel (Punkt 80) kann jeder Rechner im Hausnetz die Werkstatt-Liste der Tickets lesen und Tickets ändern – wie heute schon bei den Einträgen am Server. **E3 erste Hälfte erledigt 24.11., 10:04** (Roberto: „Ja, Probe senden“): Probe-Meldung vom Laptop über die echte Melde-Seite `http://v-btacockpit-1:8765/melden` (Melder „Roberto (Probe)“, Abteilung Werkstatt, Kachel Sonstiges, „Wenn Zeit ist“). Seite: „✓ Meldung 2026-0001 liegt bei der Werkstatt“, Karte unter „Meine Meldungen“ mit Stand Neu. Unabhängig nachgemessen: `GET /api/scheurich/tickets` liefert 2026-0001 (Stand neu, Zahlen 1/1/1), Status-Seite Scheurich 1/1/1, Soendgen 0; Version der Einträge unverändert 28 mit 4408 Einträgen – das Ticket hat den Abgleich nicht berührt. Das Probe-Ticket bleibt stehen (löschen gibt es nicht; nach der Cockpit-Probe auf „Erledigt“ setzen). **E3 zweite Hälfte offen:** das Ticket im Cockpit sehen – Roberto als Verwalter: Reiter Tickets → Adresse `http://v-btacockpit-1:8765` eintragen → merken; misst zugleich die Programm-Hülle gegen den echten Server (bisher ungemessen). **E3 zweite Hälfte erledigt 24.11., 10:23 (Robertos Bild aus der Programm-Hülle am Laptop):** nach Eintippen der Adresse und „Merken“ zeigt der Reiter Tickets die rote 1 und die Zeile 2026-0001 (Roberto (Probe), Werkstatt, „Wenn Zeit ist“, Stand Neu), Fußzeile „Stand 24.11. 10:23 Uhr · Server v-btacockpit-1:8765“, oben die Melde-Adresse `http://v-btacockpit-1:8765/melden`; gemeinsame Datei dabei verbunden (Ordner-Symbol grün). Damit ist die Programm-Hülle gegen den echten Server gemessen (lesen). **Noch ungemessen:** Schreiben aus der Hülle (Annehmen, Rückfrage, Erledigt) am echten Server und der Fund der `ticket-server.json` über die Brücke. **Vor E4:** das Probe-Ticket im Cockpit auf „Erledigt“ setzen (misst den Schreibweg), damit die Werkstatt-Rechner nicht mit einer roten 1 für eine Probe starten. **Schreibweg gemessen 25.11., 06:23 (Server abgefragt, W:-Datei nur gelesen):** Roberto hat seit dem 24.11. im Cockpit weitergearbeitet – 2026-0001 (Probe) erledigt 24.11. 10:54; 2026-0002 „Licht geht nicht“ (Sofort), gemeldet 24.11. 10:54 von einem Kollegen aus der Logistik (**erste echte Meldung von einem fremden Rechner**), erledigt 11:53; 2026-0003 und 2026-0004 von Roberto selbst gemeldet (12:03/12:05), 2026-0004 am 25.11. 06:21:47 „zugeteilt an L Becker, angenommen“. Das zugehörige To-do steht in der W:-Daten-Datei (`ticketNr 2026-0004`, „Ticket 2026-0004: Heizkörper wird nicht Warm“, wer L Becker, erteilt von Roberto, Datei geschrieben 06:21:48) – Annehmen → To-do über den gewohnten Speicherweg funktioniert am echten Bestand. Melde-Seite im Browser des Laptops zeigt 2026-0001 als „✓ Erledigt“. Zahlen am Server 4 gesamt / 2 offen / 1 neu; Einträge am Server unverändert Version 28, 4408. Ein Fehler in 24 h: „Briefkasten (Takt): fetch failed“ 24.11. 14:25 (einmal, Briefkasten danach wieder erreichbar; hat mit den Tickets nichts zu tun). **Weiter ungemessen:** Rückfrage und Antwort des Melders am echten Server; Fund der `ticket-server.json` über die Brücke (kommt mit E4). **„Wie eilig?“ ist von der Melde-Seite weg (Roberto 25.11., Bild der Melde-Seite: „wie eilig muss weg“).** Entscheidung damit gefallen: Der Melder stuft nicht ein. **Gebaut und eingespielt 25.11., 06:26:** `melden/ticket-melden.html` ohne die drei Knöpfe, ohne Eile-Marke in „Meine Meldungen“ (28.961 Bytes; alte am Server aufgehoben als `ticket-melden.vor-2026-11-25-05-26.html`, 30.353 Bytes; kein Dienst-Neustart). Weil Dienst 0.7.0 die Angabe verlangt („Wie eilig fehlt“ → 400), schickt die Seite immer `eile: "woche"` mit (der bisher vorbelegte Wert). **Gemessen:** `pruefe-tickets` 45/45 mit neuer Prüfung (B10); **Rot-Nachweis mit der alten Seite (`MELDE_SEITE=…`): 43 PASS, 2 FAIL – beide (B10)**; am echten Server liefert `/melden` die neue Seite (keine Eile-Auswahl, Überschriften Worum/Wo/Was/Foto). Am echten Server nicht eigens abgeschickt (kein weiteres Probe-Ticket) – derselbe Dienst-Code lief im Prüfstand. **Cockpit ohne Eile (Roberto 25.11.: „Ja, ganz weg“) – GEBAUT 25.11.:** in `app/src/tickets.jsx` Spalte „Eile“, Eile-Marke, rote Zeile bei „Sofort“ und die Sortierung nach Eile entfernt (jetzt: neue Antworten der Melder oben, dann die jüngste Meldung zuerst); `ticketAlsTodo` setzt keine Prio mehr. Im selben Bau der kleine Punkt vom 24.11.: das Adressfeld des Verwalters ist mit `http://v-btacockpit-1:8765` vorbelegt, „Merken“ sofort bedienbar (abgerufen wird weiter erst nach dem Klick). **harte-115 jetzt 15 Prüfungen; Rot-Nachweis gemessen 25.11. gegen den Bau davor (1.258.216 Bytes): 11 PASS, 4 FAIL – (K2) Reihenfolge, (K2) Spalte „Eile“, (K3) Prio, (K10) Adressfeld; neuer Bau (1.257.919 Bytes) 15/15.** **Abgabe 25.11., 07:22:** Suite 107/107 (35,8 min); App 1.257.919 Bytes am Server byte-gleich (alte als `Werkstatt_Kalender_TPM.vor-2026-11-25-06-22.html`), Status-Seite sieht sie; im Update-Ordner auf W: als `Werkstatt_Kalender_TPM - 2026-11-25-0622.html`; Commit bbec41f gepusht, Prüfstand gleichgezogen. Die Werkstatt-Rechner bekommen den Stand beim nächsten Start. **Melde-Seite: Kachel „Anlage / Maschine“ raus, Kacheln größer und sortiert (Roberto 25.11., Bild der Melde-Seite: „WO? benötigt zusätzlich ein Dropdown und Anlage muss raus, dafür die Kästchen etwas größer und sortiert“).** **Gebaut und eingespielt 25.11., 07:23:** fünf Kacheln nach dem Abc (Auftrag / Umbau, Gebäude, Strom / Licht, Wasser / Heizung / Luft, zuletzt Sonstiges), oben drei, unten zwei breitere; Höhe 117 statt 93 px (gemessen), Bild und Schrift größer; im Platzhalter von „Wo?“ steht keine Anlage mehr. Am Server 29.409 Bytes (vorige als `ticket-melden.vor-2026-11-25-06-24.html`). `pruefe-tickets` 47/47 mit neuer Prüfung (B11); **Rot-Nachweis mit der vorigen Seite: 45 PASS, 2 FAIL – beide (B11)**. Bilder vom echten Server: `doku/bilder/ticket-echt-1-melden.png` (1180 px) und `ticket-echt-1-melden-handy.png` (390 px, zwei Spalten, „Sonstiges“ über die ganze Breite). **Offen: Dropdown bei „Wo?“** – das Textfeld bleibt (Roberto: „die Funktion, händisch etwas einzutragen, darf trotzdem nicht weg“): links der Bereich aus einer festen Liste in der Seite (letzter Eintrag „Anderer Ort“), rechts der freie Text; im Ticket steht „Bereich · Text“. Das Cockpit kennt keine Liste von Hallen/Bereichen (nur 17 Anlagen, 150 Kostenstellen) – zwei Vorschläge aus den Kostenstellen liegen bei Roberto (A kurz: Außengelände, Beschichtung, Dreherei / Presserei, Lager / Versand, Masseaufbereitung, Öfen, Sortiererei / Verpackung, Sozialräume / WC, Verwaltung / Zentrale, Werkstatt; B genauer mit 17 Bereichen); ungeklärt, was „V3“ in der Meldung 2026-0002 bedeutet. **Dropdown GEBAUT und eingespielt 25.11., 13:32** mit Robertos Liste (zwölf Bereiche, nach dem Abc sortiert): Außengelände, Berreshalle, Beschichtung, Dreherei, Lager / Versand, Masseaufbereitung, Ofenhalle, Sortiererei, Sozialräume / WC, Verwaltung, Werkstatt, Zentrale – davor „Bereich wählen …“, zuletzt „Anderer Ort“. Links das Dropdown, rechts das Textfeld (Handybreite: untereinander). Im Ticket steht „Bereich · Text“, oder nur der Bereich, oder nur der Text – das Handeintragen allein geht weiter; „Anderer Ort“ ohne Text ist keine Ortsangabe. Die Liste steht als `BEREICHE` (je Standort) in `melden/ticket-melden.html`; Soendgen hat keine Liste und bekommt nur das Textfeld. Textfeld auf 95 Zeichen begrenzt, damit Bereich + Text unter die 120 Zeichen des Dienstes passen. Am Server 32.064 Bytes (vorige als `ticket-melden.vor-2026-11-25-12-32.html`). `pruefe-tickets` 52/52 mit fünf Prüfungen (B12); **Rot-Nachweis mit der vorigen Seite: 48 PASS, 4 FAIL – alle (B12)**. Am echten Server nachgemessen: Dropdown mit genau diesen 14 Einträgen; Bilder `doku/bilder/ticket-echt-1-melden.png` und `-handy.png` neu. Am echten Server nicht abgeschickt (kein weiteres Probe-Ticket). **Am echten Server benutzt, abgelesen 30.11.:** Ticket 2026-0009 vom 27.11., 08:50 (Abteilung Fakturei, fremder Rechner) trägt den Ort „Lager / Versand · Fahrerraum“ – Dropdown plus Handeintrag kommen so an wie gebaut. **Folge-Arbeit, offen:** (2) Dienst: `eile` nicht mehr verlangen – kommt mit dem nächsten Dienst-Tausch mit (kein eigener Servertermin), dann schickt die Seite nichts mehr. **Aufgefallen an Robertos Bild 24.11.:** Im Kasten „dieser Rechner kennt den BTA-Server noch nicht“ steht die Adresse nur als grauer Beispieltext im leeren Feld – das sieht aus wie schon ausgefüllt, „Merken“ bleibt aber grau. **Kleiner Bau, erledigt am 25.11. mit dem Bau „Cockpit ohne Eile“ (Feld vorbelegt, harte-115 K10) – ursprünglicher Plan:** das Feld für den Verwalter mit `http://v-btacockpit-1:8765` vorbelegen (abgerufen wird weiterhin erst nach „Merken“ – die Tests treffen den echten Server damit nicht) oder den Beispieltext klar als Beispiel kennzeichnen; Prüfung in harte-115 dazu. Nach E4 braucht das Feld kaum noch jemand, deshalb ohne Eile. **E4 erledigt 27.11., 06:28** (Roberto: „ja freischalten“): `ticket-server.json` (45 Bytes, `{ "server": "http://v-btacockpit-1:8765" }`) neu in den Update-Ordner auf W: gelegt (lag vorher nicht dort, nichts überschrieben). **Gemessen vom Laptop:** über denselben Pfad gelesen, den das Programm am Laptop als Update-Ordner kennt (`//SCHEUDC1/PSG_Gruppe/…/Werkstatt_Kalender`), Adresse gültig, `/api/status` antwortet (0.7.0; Scheurich 8 Tickets, 3 offen, 2 neu). **Ungemessen:** dass ein Werkstatt-Rechner den Reiter danach wirklich von selbst zeigt (der Laptop kennt die Adresse schon von Hand) – Rückmeldung von einem Werkstatt-PC nach dessen nächstem Start abwarten: Reiter „Tickets“ da, ohne dass jemand eine Adresse eintippt; den Reiter sehen nur Benutzer mit Schreibrecht. **Nutzung laut Robertos Bild 25.11., 13:30:** acht Tickets, darunter Meldungen von zwei weiteren Kollegen (Versand, Beschichtung) von deren Rechnern. **E5 offen:** Text und Link für die Abteilungsleiter (Entwurf an Roberto 27.11.). **Vorschläge zum Reiter Tickets (Roberto 27.11.: „wie können wir diese Seite weiter optimieren?“) – liegen bei Roberto, noch nichts gebaut:** (1) zwei Blöcke statt einer Liste: „Neu – zu verteilen“ oben, darunter „In Arbeit“ nach Person, je Zeile das Alter („seit 2 Tagen“), Liegengebliebenes markiert; (2) To-do abgehakt → Ticket schließt sich selbst und der Melder sieht „Erledigt“; (3) Suchfeld und Filter nach Person und Bereich; (4) Fehl- und Probemeldungen verwerfen (nur Verwalter; heute lässt sich nichts löschen, z. B. 2026-0006 „Test“); (5) Kachel „Neue Tickets“ in der Übersicht / am Monitor; (6) Verlauf je Ticket aufklappbar (wer hat wann was getan); (7) kleine Auswertung: Meldungen je Bereich und Art, Dauer bis erledigt. **Vorlage zu (1), (2), (4) geschickt 30.11.** (Roberto: „Erst Vorlage zeigen“): [`doku/vorlage-tickets-reiter.html`](doku/vorlage-tickets-reiter.html) – eine Datei mit Beispieldaten zum Durchklicken: Block „Neu – zu verteilen“ (das Älteste oben, Alter je Zeile, rot ab 3 Tagen), Block „In Arbeit“ nach Person, gestrichelter Probe-Knopf „To-do abhaken“ (Ticket schließt sich, Meldung nennt Person und Melder-Sicht), „Verwerfen …“ mit Grund (Probe / Test, Doppelt gemeldet, Gehört nicht zur Werkstatt), Filter „Verworfen“, „Zurückholen“. **Gemessen an der Vorlage (Headless-Chromium, 8/8):** Start 4 neu / 3 in Arbeit bei 2 Personen, rote 4; Annehmen verschiebt zur Person; To-do abhaken schließt; Verwerfen nimmt aus der Zählung, Grund steht in der Liste, Zurückholen geht; kein seitliches Rollen bei 1400 px, keine Skriptfehler, keine einzige Netzanfrage. Bilder `doku/bilder/vorlage-tickets-1-start.png`, `-2-verwerfen.png`, `-3-danach.png`. **Entscheidungen offen (einzeln abfragen):** ab wie vielen Tagen rot (Vorlage: 3); To-do abgehakt = gleich schließen oder nur vorschlagen; was der Melder bei „verworfen“ sieht. **Zu beachten beim Bau:** (2) ändert, was beim Abhaken eines To-dos passiert – der Speicherweg des To-dos bleibt, dazu kommt ein Aufruf an den Dienst; fällt der Dienst aus, darf das Abhaken nicht scheitern (Test dafür, der ohne die Absicherung rot ist). (4) braucht den Stand „verworfen“ im Dienst (0.7.1, Server-Termin) – dabei gleich `eile` nicht mehr verlangen. **GEBAUT 30.11.** (Roberto zur Vorlage: „Passt, bauen“) – mit den Werten der Vorlage: rot ab 3 Tagen, To-do abgehakt schließt sofort, der Melder liest „Von der Werkstatt geschlossen“ mit Grund; alle drei bleiben änderbar (`LIEGT_AB_TAGEN`, `VERWERF_GRUENDE` in `app/src/tickets.jsx`). **(a) Dienst 0.7.1** (`server/db.js`, `server/dienst.js`): Stand „verworfen“ mit Grund (zählt nicht als offen, bleibt 60 Tage in der Werkstatt-Liste, „zurückgeholt“ im Verlauf; schreibt der Melder zu einem verworfenen Ticket etwas, kommt es zurück zur Werkstatt), `eile` keine Pflicht mehr, die Liste nennt `kann: ["verwerfen"]`; Datenbank-Schema unverändert. `pruefe-tickets` 59/59 (neu T17, T18, B13); **Rot-Nachweis gegen Dienst 0.7.0: 51 PASS, 7 FAIL (T3, T17, 5× T18)**; `pruefe-dienst` 40/40 und `pruefe-briefkasten` 60/60 gegen 0.7.1. **(b) Melde-Seite:** verworfenes Ticket als „Von der Werkstatt geschlossen“ mit Grund und „Stimmt nicht? Etwas nachtragen …“; **Rot-Nachweis mit der Seite vom Server: 58 PASS, 1 FAIL (B13)**. **(c) Cockpit** (`app/src/tickets.jsx`): Block „Neu – zu verteilen“ (das Älteste oben, Zahl, „davon N seit 3 Tagen oder länger“), Block „In Arbeit“ nach Person, Alter je offener Zeile, roter Rand ab 3 Kalendertagen ohne Zuteilung; „Verwerfen …“ nur für den Verwalter, nur bei „Neu“ und nur wenn der Dienst es kann; Filter „Verworfen“, „Zurückholen“. **(d) To-do abgehakt → Ticket zu – bewusst NICHT am Abhaken aufgehängt:** Der Speicherweg des To-dos ist unverändert (kein Aufruf an den Dienst beim Abhaken, ein Server-Ausfall kann also kein Abhaken verhindern). Stattdessen vergleicht der Ticket-Abruf (`useTickets`) bei jedem Stand: To-do abgehakt und `erledigtAm` jünger als die letzte Änderung am Ticket → Ticket wird geschlossen, Verlauf „<Name> (To-do abgehakt)“, grüner Hinweis im Reiter. Wirkt egal an welchem Rechner abgehakt wurde; zwei Rechner gleichzeitig → einer gewinnt, der andere bekommt den Konflikt-Stand. Ein von Hand wieder geöffnetes Ticket schnappt nicht wieder zu (Zeitvergleich). **Grenze:** Geht die Uhr des abhakenden Rechners gegenüber dem Server nach, kann der Vergleich ausbleiben – dann bleibt wie bisher der Hinweis „To-do ist abgehakt – Ticket noch schließen“. **harte-115 jetzt 20 Prüfungen (neu K12 Alter mit vorgestellter Uhr, K13 Verwerfen, K14 To-do schließt / wieder geöffnet bleibt offen); Rot-Nachweis gegen den Bau vom 25.11. (1.257.919 Bytes): 14 PASS, 6 FAIL (K2, K3, K12, K13, 2× K14); neuer Bau 1.263.906 Bytes 20/20.** Gegenprobe: neuer Bau gegen den ALTEN Dienst 0.7.0 (so steht es am Server bis zum Tausch) – Blöcke und Annehmen gehen, kein „Verwerfen …“, kein Filter „Verworfen“, keine Skriptfehler. Bild vom neuen Reiter: `doku/bilder/ticket-echt-3-cockpit.png`. Stick-Quelle auf 0.7.1 (`bta-kern.ps1`, beide LIESMICH). **Abgabe 30.11., 08:45:** Suite 107/107 (35,8 min); App 1.263.906 Bytes am Server byte-gleich (alte als `Werkstatt_Kalender_TPM.vor-2026-11-30-07-45.html`) und im Update-Ordner auf W: (`Werkstatt_Kalender_TPM - 2026-11-30-0745.html`); Melde-Seite 32.610 Bytes am Server (alte als `ticket-melden.vor-2026-11-30-07-45.html`); Commit 390d662 gepusht, Prüfstand gleichgezogen. **Stick verteilt 30.11., 08:47** an D:, Server-Kopie und W: (je 5–6 Dateien neu, nichts entfernt); in der Server-Kopie `dienst.js` (60.820 Bytes), `db.js` (29.528) und `bta-kern.ps1` byte-gleich mit dem Repo. **Am echten Server nachgemessen 08:47:** Dienst weiter **0.7.0**, sieht die neue App; `/melden` liefert die neue Seite; die Ticket-Liste nennt noch kein `kann` – im Cockpit gibt es deshalb bis zum Tausch kein „Verwerfen …“ (Blöcke, Alter und „To-do schließt Ticket“ wirken sofort). **OFFEN: Dienst-Tausch auf 0.7.1 am Server** (Werkzeug als Administrator → Weiter → Karte „[D] Dienst tauschen auf Fassung 0.7.1“ → Ausfuehren → Rückfrage prüfen: Standorte „Scheurich, Soendgen Keramik“, Port 8765 → Ja); danach vom Laptop messen: `/api/status` 0.7.1, Ticket-Liste mit `kann: ["verwerfen"]`, Tickets unverändert (30.11.: 9 gesamt / 4 offen / 3 neu). Rückweg zu 0.7.0: Git-Commit 207465d (`server/dienst.js` 60.259 Bytes). **Dienst-Tausch ERLEDIGT 30.11., 10:07:** Roberto hat die Remotedesktop-Sitzung geöffnet und die Windows-Rückfrage „Als Administrator“ selbst bestätigt; Klicks im Werkzeug über die Bildschirm-Steuerung vom Laptop. Am Server stand noch das Werkzeug-Fenster vom 24.11. („Erledigt – 0.7.0“) – geschlossen und NICHT weiterbenutzt (alter Stand im Speicher), Werkzeug neu gestartet: „Dienst laeuft, Fassung 0.7.0 (der Stick bringt 0.7.1)“ → Karte „[D] Dienst tauschen auf Fassung 0.7.1“ → Rückfrage zeigte Dienst-Ordner `C:\BTA\BTA-Programm\Dienst`, Port 8765, Standorte „Scheurich, Soendgen Keramik“ → Ja → „Erledigt – Dienst 0.7.1 antwortet auf Port 8765“; Werkzeug-Fenster danach geschlossen. **Nachgemessen vom Laptop 10:07:48:** Fassung 0.7.1, gestartet 10:07:26; Scheurich Version 29, 4408 Einträge, 2933 Störberichte – gleich wie um 09:51 vor dem Tausch; 9 Tickets (4 offen, 3 neu, 0 verworfen), alle neun Nummern mit unverändertem Stand; Liste nennt `kann: verwerfen`; `/melden` und `/status` 200; Briefkasten erreichbar, keine Fehler; `dienst.js` und `db.js` im Dienst-Ordner byte-gleich mit dem Repo. Damit erscheint „Verwerfen …“ im Cockpit des Verwalters beim nächsten Abruf. **Ungemessen:** ein echtes Verwerfen am Server (keine passende Meldung offen – 2026-0006 „Test“ ist schon erledigt) und „To-do abgehakt → Ticket zu“ am echten Bestand (2026-0007 liegt bei L Becker; zeigt sich, sobald das To-do abgehakt wird). **Einspielen – ein Schritt je Nachricht:** (E1) Stick-Kopie am Server auf 0.7.0 bringen (`node tools/stick-verteilen.js --bauen`), (E2) am Server Werkzeug → Einrichten → Kontrolle Status-Seite „Fassung 0.7.0“ und Abschnitt „Tickets“, (E3) Probe-Meldung über `/melden` vom Laptop, (E4) `ticket-server.json` (`{ "server": "http://v-btacockpit-1:8765" }`) in den Update-Ordner auf W: – erst danach sehen die Werkstatt-Rechner den Reiter, (E5) Link für die Abteilungsleiter. **Bewusst einfach gehalten / später:** „Meine Meldungen“ hängt am Browser (anderer PC oder gelöschte Browserdaten = leere Liste, die Tickets selbst bleiben bei der Werkstatt); keine Benachrichtigung außer der roten Zahl; Tickets erscheinen nicht auf dem Monitor und nicht in der Übersicht; kein Ausdruck, keine Auswertung. Die vier offenen Entscheidungen oben (Kacheln, wer meldet, eigene/Abteilung, Hinweis bei „Sofort“) sind mit dem Stand der Vorlage gebaut und bleiben änderbar.

86. **Status-Seite: „Fehler der letzten 24 Stunden“ zeigt ältere Fehler** (aufgefallen 23.11. am Bild zu Punkt 85, nachgemessen vom Laptop: um 14:07 standen dort zwei Briefkasten-Fehler vom 20.11. 19:07 und 21.11. 12:23). Ursache in `server/dienst.js` Zeile 101: alte Fehler werden nur aussortiert, wenn ein NEUER Fehler geschrieben wird – beim Lesen wird nicht gefiltert. Harmlos (der Briefkasten war zum Messzeitpunkt „erreichbar“, letzter Takt 14:07), aber die Überschrift stimmt nicht. **Bau:** beim Lesen filtern (`fehlerLetzte24h()` gibt nur Einträge jünger als 24 h zurück), Prüfstand-Fall dazu. Kommt mit dem nächsten Dienst-Roll-out mit, kein eigener Servertermin. **GEBAUT 24.11.** in Dienst 0.7.0 (zusammen mit Punkt 85): `fehlerLetzte24h()` filtert beim Lesen; Prüfung (S1) in `tests/server/pruefe-tickets.js` mit gestellter Uhr (Fehler nach 2 h noch da, nach drei Tagen weg). Wirkt am Server erst nach dem Einspielen von 0.7.0 (Punkt 85, Schritt E2). **Am Server seit 24.11., 09:58** (Dienst 0.7.0; `fehlerLetzte24h` um 09:59 leer gemessen).

87. **Dienst tauschen ohne Sitzung am Server** (aufgekommen 24.11. bei der Einführung der Tickets; Roberto zu Schritt E2: „mach du es“). **Gemessen 24.11. vom Laptop (Konto `scheurich\rciraci`):** die Aufgabe `bta-cockpit-dienst` lässt sich von hier nicht abfragen oder steuern (`schtasks /S` → „Zugriff verweigert“), PowerShell-Fernzugriff ebenso („Zugriff verweigert“, WinRM selbst antwortet); der Dienst-Ordner `\\v-btacockpit-1\BTA\BTA-Programm\Dienst` ist von hier **beschreibbar**. Folge: Die App-Datei und die Melde-Seite spielt die Abgabe allein ein, aber jeder Dienst-Tausch braucht heute eine Sitzung am Server (Werkzeug als Administrator). Die Sperre wird nicht umgangen (auch nicht über die nächtliche Test-Aufgabe, die als SYSTEM läuft). **Idee, nicht gebaut:** Der Dienst tauscht sich selbst – er prüft im Takt einen Ordner `Dienst\neu\` auf `dienst.js` + `db.js` + eine Prüfsummen-Datei, hebt die laufenden Dateien auf, übernimmt die neuen und beendet sich; die Aufgabe startet ihn neu (Neustart bei Fehler ist schon eingestellt), antwortet die neue Fassung nicht, kommt die alte zurück. Dann wäre auch der Dienst-Roll-out ein Teil von `tools/abgabe.js`. Vorher klären: Wer darf in den Ordner schreiben (heute jeder mit Schreibrecht auf die Freigabe) – das ist eine Sicherheitsfrage, die Roberto entscheidet. **Heutiger Weg (24.11., so gelaufen):** Roberto öffnet die Remotedesktop-Sitzung und meldet sich selbst an, bestätigt die Windows-Rückfrage „Als Administrator“ selbst; die Klicks im Werkzeug können vom Laptop über die Bildschirm-Steuerung kommen. Dauer vom Start des Werkzeugs bis „Erledigt“ etwa zwei Minuten.

88. **Start am Laptop: „Das Verbinden antwortet seit 30 s nicht (hängt bei: Verweis prüfen)“** (Robertos Bild 24.11., 10:09, Programm-Hülle am Laptop L-RCIRACI, Bau 1.258.216 Bytes, beim Neustart für die Ticket-Probe E3). Folge im Bild: App läuft mit örtlichem Stand im Ansehen-Modus, deshalb auch **kein Reiter Tickets** (der Reiter verlangt Schreibrecht auf die gemeinsame Datei, weil „Annehmen“ ein To-do speichert). „Verweis prüfen“ ist in der Hülle die Schreibprobe (winzige Datei neben der Daten-Datei auf W:, `sharedfile.js` `schreibProbe`). **Gemessen vom Laptop 10:11–10:12 (nach dem Bild):** W: erreichbar; Schreibprobe mit demselben Programm-Code (`programm/atomar.js`) fünfmal 106–165 ms, Entfernen 18–35 ms; Daten-Datei 5.516.261 Bytes lesen 0,75–1,2 s; kein Probe-Rest von heute im Ordner (nur der alte `werkstatt-stoerungen.probe-eni423.json` vom 12.11.); um 10:11 lief kein Cockpit-Programm mehr am Laptop. **Ungemessen: die Ursache um 10:09** – von außen nicht nachstellbar. Zur gleichen Zeit am Laptop: Teams-Besprechung, Remotedesktop-Sitzung zum Server; der Prüfstand-Abgleich war laut Uhr kurz vorher fertig. **Nächster Schritt:** Roberto startet das Cockpit neu; kommt die Meldung wieder, die Start-Messung der App auslesen (welche Phase wie lange) und daraus einen Test bauen, der ohne Abhilfe rot ist. Kommt sie nicht wieder: als Einzelfall stehen lassen, bei Wiederholung zählen (Datum, Uhrzeit, Rechner). **Neustart 24.11. (Robertos zweites Bild):** keine rote Meldung, Ordner-Symbol grün („gerade eben“), alle Reiter samt **Tickets** da – bisher also ein Einzelfall (1× am 24.11., 10:09, L-RCIRACI).

89. **Cloudflare: Mail „Observability pricing changes starting December 1, 2026“** (Roberto 01.12., vier Bilder der Mail: „Was bedeutet das für mich, wo haben wir Cloudflare noch integriert, was muss ich tun?“). **Wo Cloudflare im Projekt steckt (im Repo nachgesehen):** nur im Briefkasten – Worker `bta-briefkasten` (`briefkasten/worker.js`, Adresse `…workers.dev`) mit der KV-Ablage `bta-briefkasten`; er liefert den Aufnahme-Zettel fürs Handy (`/zettel`) und ist der Durchgang für Fotos, die der Dienst am Server alle 30 s abholt (`briefkasten.json` im Dienst-Ordner). Tickets, Melde-Seite, Cockpit, Abgleich über W: und der Server-Weg benutzen Cloudflare NICHT. **Was die Mail sagt:** Protokolle und Traces („Observability“) werden ab 01.12. nach Datenmenge statt nach Ereignissen abgerechnet. Konten ohne „Workers Paid“ bleiben auf „Observability Free“: keine Kosten, 0,5 GB Protokolle je Tag, sieben Tage Aufbewahrung; ist das Tageslimit voll, pausiert nur die Aufzeichnung der Protokolle, der Worker läuft weiter. **Unser Stand:** eingerichtet im kostenlosen Tarif (`briefkasten/LIESMICH-BRIEFKASTEN.md`; die Kontingent-Sperre vom 07.10. gibt es nur dort); `worker.js` schreibt selbst keine Protokollzeilen (kein `console.log`). **Gemessen 01.12., 06:44 am Server:** Briefkasten aktiv und erreichbar, letzter Takt 06:44, seit dem Dienst-Start am 30.11. 2476 Nachfragen / 118 Listen, 0 abgeholt, 0 im Briefkasten, kein Fehler in 24 h. **Bewertung:** nichts zu tun, keine Kosten – solange das Konto im kostenlosen Tarif ist. **Ungemessen:** der Tarif im Cloudflare-Konto selbst und ob „Workers Logs“ am Worker eingeschaltet sind – im eingebauten Browser ist Cloudflare nicht angemeldet, die Chrome-Erweiterung ist nicht verbunden (beides 01.12. versucht). Kontrolle, wenn Roberto mag: dash.cloudflare.com (nicht über den Link in der Mail) → Workers & Pages → Plans: dort muss „Free“ stehen. **Im Konto abgelesen 01.12., 06:52** (Roberto hat die Seiten in seinem Chrome geöffnet, mitgelesen über die Bildschirm-Steuerung – in Browsern nur Ansehen, kein Klick): Konto mit genau EINEM Worker (`bta-briefkasten`, zuletzt geändert vor einem Monat), keine Domain; Seite „Workers & Pages“ zeigt „Requests today 726 / 100,000“, „Observability events today 737 / 200,000“ und einen Knopf „Upgrade“ – das sind die Grenzen des **kostenlosen Tarifs**, bezahlt ist nichts; Startseite: 3.010 Anfragen in 24 h (= der 30-s-Takt des Dienstes, 2.880, plus Listen). „Workers for Platforms“ (25 $/Monat) ist nur ein Kaufangebot, nicht gebucht. **Ergebnis: nichts zu tun, keine Kosten.** Protokolle werden aufgezeichnet (rund 3.000 Ereignisse am Tag, eines je Aufruf); die neue Grenze von 0,5 GB am Tag ist damit weit weg (Abschätzung, nicht gemessen: selbst bei 1 kB je Ereignis rund 3 MB am Tag). Nicht anklicken: „Upgrade“ und „Purchase“. Im Konto wurde nichts verändert. **Wofür das Cockpit Cloudflare heute braucht (Roberto 01.12.: „für was benötigt das Cockpit heute noch Cloudflare“) – gemessen in den Dienst-Protokollen am Server, 62 Tage (01.10.–01.12.):** über den Briefkasten kamen genau **drei Aufnahmen, alle am 07.10.** (Kürzel RC, der Probetag), seitdem keine; dazu zwei harmlose „fetch failed“ (24.11., 27.11.). Für den Alltag heute also: nichts. Der Briefkasten ist nur der Weg für Fotos vom Handy über mobile Daten (Aufnahme-Zettel außerhalb des Hausnetzes); die Aufnahmen landen in der Server-Datenbank, und die Werkstatt arbeitet noch über W: (Umschalttag, Punkt 81) – sie kämen im Cockpit heute gar nicht an. Den Zettel liefert der Dienst im Haus auch selbst aus (`/zettel`), dafür braucht es Cloudflare nicht. **Entschieden 01.12. (Roberto): „Behalten“** – der Briefkasten bleibt eingerichtet, nichts wird abgeschaltet oder gelöscht; er wird mit dem Umschalttag (Punkt 81) nutzbar. Zur Erinnerung, falls es später doch gewünscht wird – Abschalten hieße: `briefkasten.json` im Dienst-Ordner beiseitelegen und den Dienst neu starten (Sitzung am Server), danach den Worker und die Ablage im Cloudflare-Konto löschen (Roberto klickt, in Chrome kann nur mitgelesen werden). **Nebenbei:** Der Briefkasten ist der einzige Teil, bei dem Daten das Haus verlassen (Foto und Begleitdatei im Transit); seit dem Dienst-Start wurde nichts abgeholt – ob er noch gebraucht wird, entscheidet Roberto.

90. **Was wird wirklich benutzt? Auswertung der W:-Daten** (Roberto 01.12.: „Welche Funktionen oder Bereiche empfindest du als nicht sinnvoll in der App“). **Gemessen 01.12. in der W:-Datei (nur gelesen; Einträge je Bereich: gesamt / geändert in 30 Tagen / letzte Änderung):** Schichtplan 3948 / 1303 / 26.11.; Störberichte 5560 gesamt, 480 in 30 Tagen; Planungs-Notizen 708 / 122 / 27.11.; R+I 179 / 25 / 30.11.; TPM 87 / 12 / 30.11.; Backlog-Arbeiten 222 / 4 / 12.11.; To-do 29 / 3 / 25.11.; Pinnwand-Notizen 7 / 2; Schichtnotizen 24 / 0 / 30.10.; **Zeiterfassung 881 / 0 / 09.10.** (alle Einträge vom selben Tag – ein Import, seither nichts); **Übergabe 2 / 1**; **Aufnahme 0**; **Soendgen 0 Einträge**; Einstellung „Anlagenteile“ leer, Feld „Anlagenteil“ in keinem Störbericht der letzten 90 Tage gefüllt, „Noch zu tun“ in 22; im Störbericht sind Ersatzteile, Fotos und Weiterleiten seit September ausgegraut („BALD“). **Grenze der Messung:** Die Datei zeigt, was eingetragen wird – nicht, was nur angesehen wird (Übersicht, Monitor, Auswertungen, Ausdrucke, OEE-Kachel, Links). **Einschätzung an Roberto gegeben (nichts geändert):** fraglich sind Zeiterfassung, Aufnahme samt Handy-Zettel und Briefkasten, Übergabe-Mappe, der zweite Standort in der Kopfzeile und die „BALD“-Felder; das größere Thema ist die Überschneidung der Aufgaben-Listen (To-do, Backlog, Planung, Tickets, „Noch zu tun“, Pinnwand). Vorschlag: nichts löschen, sondern Unbenutztes über die Rechte-Matrix ausblenden und vorher die Kollegen fragen. **Entscheidungen offen (Roberto, einzeln).** **Nachtrag 01.12. – die Rechte-Matrix in der W:-Datei (gelesen):** Für die 6 Bearbeiter und 3 Leser sind Backlog, Übergabe, Aufnahme und Links schon heute ausgeblendet; diese Bereiche sehen nur die 4 Verwalter – die geringe Nutzung dort ist also auch eine Folge der Matrix, nicht nur mangelnden Bedarfs. Die Zeiterfassung dagegen steht für Bearbeiter auf „bearbeiten“ und für Leser auf „nur ansehen“ und wird trotzdem nicht benutzt. **Entschieden 01.12. (Roberto: „Ja, ausblenden“): Zeiterfassung ausblenden.** Weg: im Cockpit ⚙ → Benutzer & Rechte → Zeile „Zeiterfassung“ → Bearbeiter und Leser je auf „ausgeblendet“ (speichert sofort über den gewohnten Weg; Verwalter sehen den Bereich weiter – „Der Verwalter darf immer alles“). Die W:-Datei wird dafür NICHT direkt angefasst. Den Zugriff auf das Cockpit-Fenster für die Bildschirm-Steuerung hat Roberto abgelehnt – die zwei Klicks macht er selbst; Kontrolle danach durch Lesen der W:-Datei (`config.rechte.*.ZEIT` = „aus“). **Umgestellt 01.12., 07:58:** Roberto am Laptop hat den Zugriff auf das Cockpit-Fenster erteilt (vom Handy aus ließ sich die Anfrage nicht bestätigen – zweimal abgelehnt); im Cockpit ⚙ → Benutzer & Rechte → Zeile „Zeiterfassung“: Bearbeiter von „bearbeiten“ und Leser von „nur ansehen“ je auf „ausgeblendet“. **Nachgemessen in der W:-Datei (gelesen, geschrieben 07:58:49):** `ZEIT` = „aus“ für Bearbeiter und Leser; alle übrigen Rechte unverändert; neu steht `TICKETS` ausdrücklich in der gespeicherten Matrix (Bearbeiter „bearbeiten“, Leser „aus“ – dieselben Werte wie die Vorgabe, keine Änderung im Verhalten); 10.533 Einträge, 13 Benutzer, 20 im Team wie vorher. Die 4 Verwalter sehen die Zeiterfassung weiter. Die 881 importierten Zeit-Einträge und die 150 Kostenstellen bleiben in den Daten. **Nebenbei gesehen im echten Cockpit:** der neue Reiter Tickets läuft am echten Bestand (zwei Blöcke, Alter „seit 7 Tagen“ rot, „Verwerfen …“ sichtbar – der Dienst 0.7.1 wird erkannt; eine laufende Rückfrage ohne Zuteilung steht in der Gruppe „Noch niemand zugeteilt – Rückfrage läuft“). **Auch für die Verwalter ausblenden (Roberto 01.12.: „bitte auch für Verwalter ausblenden“) – GEBAUT 01.12.:** Die Rechte-Matrix hat jetzt in der Spalte „Verwalter“ je BEREICH eine Auswahl „bearbeiten / ausgeblendet“ (gespeichert als `config.rechte.verwalter.<Bereich> = "aus"`, ohne Eintrag gilt wie bisher „alles“); Aktionen (Zahnrad, Datensicherung, Monitor …) haben dort keine Auswahl – der Verwalter kann sich nicht aussperren. Wirkt für alle, die ohne Gruppe laufen (Verwalter; ohne Benutzerliste: alle). Der Speicherweg selbst ist unverändert – nur der Inhalt von `rechte` hat eine Gruppe mehr. **Grenze:** Eine ältere Fassung kennt die Gruppe nicht und lässt sie weg, wenn sie Einstellungen speichert; dann ist der Bereich für Verwalter wieder sichtbar, sonst passiert nichts. **Neuer harte-116 (10 Prüfungen):** Auswahl da und nur bei Bereichen, gespeichert, unter Berichte weg, nach Neuladen weg, Bearbeiterin sieht weiter, zurückstellen geht, und über die gemeinsame Datei: Eintrag steht in der Datei, Benutzerliste und übrige Rechte bleiben. **Rot-Nachweis gegen den Bau vom 30.11. (1.263.906 Bytes): V2 rot, dann Abbruch; neuer Bau 1.264.644 Bytes 10/10**; harte-115 20/20 und harte-42 (Benutzergruppen) 38/38 gegen den neuen Bau. **Abgabe 01.12., 08:45:** Suite 108/108 (35,7 min); App 1.264.644 Bytes am Server byte-gleich (alte als `Werkstatt_Kalender_TPM.vor-2026-12-01-07-45.html`), Status-Seite sieht sie (Dienst 0.7.1); im Update-Ordner auf W: als `Werkstatt_Kalender_TPM - 2026-12-01-0745.html`; Commit d29714c gepusht, Prüfstand gleichgezogen. **Umgestellt 02.12., 06:34** (Robertos Cockpit seit 06:17 mit der neuen Fassung, 1.264.644 Bytes): ⚙ → Benutzer & Rechte → Zeile „Zeiterfassung“, Spalte „Verwalter“ auf „ausgeblendet“. **Nachgemessen in der W:-Datei (gelesen, geschrieben 06:34:55):** `rechte.verwalter` = `{"ZEIT":"aus"}`, Bearbeiter und Leser weiter „aus“, alle übrigen Rechte unverändert; 10.536 Einträge, 13 Benutzer, 20 im Team, 150 Kostenstellen. **Im Cockpit gesehen:** unter „Berichte“ stehen noch Alle Berichte, To-do, Störungen, Backlog, Übergabe – kein Reiter und keine Kachel „Zeiterfassung“ mehr. Damit ist die Zeiterfassung für alle ausgeblendet; gelöscht ist nichts, einschalten geht an derselben Stelle. **Kleiner Rest, offen:** Das Suchfeld unter „Alle Berichte“ nennt im grauen Beispieltext noch „Zeiterfassung“; ob die Suche Zeit-Einträge noch findet, wenn der Bereich aus ist, ist ungemessen. **Beim Testen aufgefallen (kein Fall der Werkstatt, nicht behoben):** Im reinen Browser-Speicher ohne gemeinsame Datei schreibt `persistConfig` die Benutzerliste nur mit, wenn sie sich ändert – nach einer anderen Einstellungs-Änderung fehlt sie dort und nach dem Neuladen ist jeder Verwalter. In der gemeinsamen Datei bleibt sie stehen (gemessen 01.12. am echten Bestand: 13 vor und nach dem Umstellen; im Test (D): 2 von 2).

91. **Übersicht je Benutzer anpassen** (Roberto 02.12., Bild der Übersicht: „kann man die Übersicht nicht nur für Gruppen anpassen und die Kacheln, sondern auch für einzelne Benutzer?“). **Stand heute (im Code nachgesehen):** drei Ziele unter ⚙ → Personalisieren – „Dieser Rechner“ (nur der Verwalter, gilt für den einen Rechner, liegt im Browser-Speicher) und je eine Vorlage für die Gruppen Bearbeiter und Leser (gemeinsame Datei, `config.uebersichtVorlagen`). Es gilt: eigene Anordnung des Rechners, sonst die Vorlage der Gruppe, sonst der Standard. Eine Vorlage je BENUTZER gibt es nicht; je Benutzer gibt es bisher nur die Link-Sammlung (Kürzel). **Vorschlag, nicht gebaut:** viertes Ziel „Benutzer …“ im selben Dialog – der Verwalter wählt einen Namen und stellt Bausteine, Reihenfolge und Kacheln für ihn zusammen; gespeichert in der gemeinsamen Datei (`uebersichtVorlagen.benutzer[<Name>]`), wandert also mit dem Benutzer an jeden Rechner; Reihenfolge: Benutzer vor Gruppe, die Rechte-Matrix gilt weiter obendrauf. **Zu klären (einzeln):** Stellt nur der Verwalter ein oder darf jeder seine eigene Übersicht ändern? Geht die Anordnung „Dieser Rechner“ weiter vor (Morgenrunde, Monitor)? **Beim Bau beachten:** wieder nur der INHALT der Einstellungen wächst (Speicherweg bleibt); ältere Fassungen lassen den neuen Teil beim Speichern weg (wie bei `rechte.verwalter`); Härtetest mit Rot-Nachweis, auch über die gemeinsame Datei. **Entschieden 02.12. (Roberto): „Nur der Verwalter“ stellt ein. GEBAUT 02.12.:** unter ⚙ → Personalisieren → „Kennzahlen-Kacheln“ neben den drei Reitern die Auswahl **„Benutzer …“** (alle Namen der Benutzerliste, ✓ bei eigener Übersicht); ohne Vorlage ein Hinweis mit „Von der Gruppe übernehmen“ (wenn die Gruppe eine hat), „Von diesem Rechner übernehmen“, „Mit Standard anlegen“; danach dieselbe Kachel-Tabelle wie bei den Gruppen und „Eigene Übersicht löschen“. Gespeichert als `config.uebersichtVorlagen.benutzer[<Name>]`. **Reihenfolge (mit dem Wert aus dem Vorschlag gebaut, änderbar):** eigene Anordnung des Rechners → Benutzer → Gruppe → Standard; das Auge („Ansicht als …“) zeigt weiter die Gruppe; der Hallen-Monitor weiter die Leser-Vorlage. **Neuer harte-117 (11 Prüfungen):** Auswahl mit allen Namen, Anlegen, Ändern, gespeichert nur für die eine Person, Verwalter sieht die Kachel nicht, die Person sieht sie an einem anderen Rechner, ein Kollege derselben Gruppe nicht, Rechner mit eigener Anordnung geht vor, Bearbeiter ohne Zahnrad, Löschen, und über die gemeinsame Datei (Eintrag in der Datei, Benutzerliste bleibt). **Rot-Nachweis gegen den Bau vom 01.12. (1.264.644 Bytes): U1 rot, dann Abbruch; neuer Bau 11/11.** Nachbartests gegen den neuen Bau: harte-116 10/10, harte-42 38/38, harte-84 26/26, harte-85 28/28, harte-86 10/10, harte-87 19/19, harte-90 17/17. Bild des Dialogs: `doku/bilder/uebersicht-je-benutzer.png`. **Abgabe 02.12., 07:22:** Suite 109/109 (35,9 min); App 1.266.901 Bytes am Server byte-gleich (alte als `Werkstatt_Kalender_TPM.vor-2026-12-02-06-22.html`), Status-Seite sieht sie (Dienst 0.7.1); im Update-Ordner auf W: als `Werkstatt_Kalender_TPM - 2026-12-02-0622.html`; Commit e992956 gepusht, Prüfstand gleichgezogen. Sichtbar nach dem nächsten Start des Programms. **Ungemessen:** eine echte Benutzer-Übersicht am echten Bestand (noch keine angelegt). **Offen / bewusst nicht gebaut:** Die Bausteine (Heute da, Störungen, Pinnwand …) und ihre Reihenfolge lassen sich je Benutzer nur als Ganzes übernehmen („Von diesem Rechner übernehmen“), einzeln ändern lassen sich die Kacheln – genau wie bei den Gruppen-Vorlagen. Wird ein Benutzer umbenannt oder gelöscht, bleibt seine Vorlage unter dem alten Namen liegen (stört nicht, räumt aber niemand auf).

92. **Darstellung „Morgenrunde“ auf der Übersicht** (Roberto 02.12.: „eine neue Darstellung für die Morgenrunde – der Betriebsleiter klickt sich immer durchs Cockpit, bis er die Störberichte der letzten Schichten offen hat – das muss vereinfacht, minimalistisch, mit Kacheln auf der Übersicht geregelt sein“). **Was es schon gibt (im Code nachgesehen):** das Schichtbericht-Blatt (Druckansicht) mit der Regel `stoerSchichtSlots` – die letzten drei ABGESCHLOSSENEN Schichten, die laufende bleibt draußen, nach Wochenende/Feiertag die letzten drei Schichten mit Einträgen; den Kennzahlen-Katalog mit „Offene Störungen“, „Störungen (Anzahl)“, „Ausfallzeit“, „Top 3“; die Layout-Vorlagen „Standard“ und „Whiteboard“; seit 02.12. die Übersicht je Benutzer (Punkt 91). Es fehlt: Störberichte der letzten Schichten DIREKT auf der Übersicht. **Vorlage geschickt 02.12.:** [`doku/vorlage-morgenrunde.html`](doku/vorlage-morgenrunde.html) – eine Datei mit Beispieldaten: fünf Kacheln (je eine für die drei letzten Schichten mit Zahl der Störberichte, Ausfallzeit und „n offen“; „Alle drei Schichten“; „Noch offen“), darunter SOFORT die Störberichte, nach Schicht gruppiert, offene zuerst, dann der längste Ausfall; je Bericht Anlage, Nummer, Uhrzeit, Kürzel, Störung, Ursache, Getan, „Noch zu tun“ (rot), Ausfallzeit, offen/erledigt. Klick auf eine Kachel zeigt nur diese Schicht, zweiter Klick wieder alle. **Gemessen an der Vorlage (im Browser-Bereich, während die Abgabe lief – kein eigener Chromium):** Start 3/2/2 Berichte, zusammen 7 mit 3 h 40 min, 2 offen; Klick „Spät“ → 2 Berichte (1 h 35 min); „Noch offen“ → 2; zweiter Klick → wieder 7. **Nach der Abgabe im Headless-Chromium nachgemessen:** kein seitliches Rollen bei 1400 px, keine Skriptfehler, keine einzige Netzanfrage (die beiden Bilder dieser ersten Fassung sind durch `vorlage-morgenrunde-a/-b/-c.png` ersetzt). **Vorschlag für den Bau:** neuer Übersichts-Baustein „Störberichte der letzten Schichten“ (Kacheln + Liste, rechnet mit `stoerSchichtSlots`) und eine Layout-Vorlage „Morgenrunde“, die nur ihn zeigt; zuweisbar je Rechner, Gruppe oder Benutzer (z. B. nur dem Betriebsleiter). Nur lesend – kein Speicherweg berührt. **Entscheidungen offen (einzeln):** Passt die Vorlage als Richtung? Wer bekommt sie (Benutzer Betriebsleiter oder Rechner im Besprechungsraum)? Soll noch etwas dazu (OEE des Vortags, nächster PitStop)? **Noch nichts gebaut außer der Vorlage.** **Drei Varianten in derselben Datei (Roberto 02.12.: „zeig nochmal 3 Vorlagen“), oben umschaltbar:** **A Kacheln und Liste** (wie zuerst: fünf Kacheln, Berichte am Stück mit Ursache und Getan), **B Drei Spalten** (je Schicht eine Spalte nebeneinander, je Störung zwei Zeilen – Anlage, Ausfall, was los war, „Noch zu tun“ bzw. „✓ getan“ –, darunter eine Zeile „Noch offen“; kein Klick, nichts umzuschalten; die Ursache steht nicht dabei), **C Anlagen-Ampel** (je betroffener Anlage eine Kachel: rot = offen, orange = erledigt ab 60 min Ausfall, grün = erledigt; die schlimmste vorn und aufgeklappt, ein Klick zeigt den Bericht einer anderen). **Leiste über allen drei (Roberto 02.12.: „der aktuelle und nächste TPM-Termin fehlt hier … und was könnte da noch rein?“):** fest „PitStop heute“ und „Nächster PitStop“ (die Werte kennt das Schichtbericht-Blatt schon); dazu die Zeile „Was noch dazu?“ zum An- und Abwählen – vorgewählt (Empfehlung): OEE gestern, Anlage mit den meisten Störungen (30 Tage), Besetzung heute; abgewählt angeboten: R+I-Rundgänge, Tickets, Ausfallzeit im Monat, Unfälle. Alle diese Kennzahlen gibt es im Kachel-Katalog bereits außer „Tickets“ und „OEE gestern“ als Vortageswert. **Gemessen (Headless-Chromium, 9/9):** Leiste mit den zwei festen TPM-Kacheln vorn, An-/Abwählen wirkt; A 5 Kacheln / 7 Berichte / Klick filtert; B drei Spalten auf einer Höhe mit 3/2/2 Berichten und „Noch offen: 2“; C sieben Anlagen-Kacheln in der Reihenfolge rot, orange, grün, erste aufgeklappt, Klick wechselt den Bericht; kein seitliches Rollen bei 1400 px, keine Skriptfehler, keine Netzanfrage. Bilder `doku/bilder/vorlage-morgenrunde-a.png`, `-b.png`, `-c.png`. **Entscheidungen offen:** Variante A, B oder C; welche Zusatz-Kacheln; wer die Darstellung bekommt. **Zweite Runde (Roberto 02.12.: „OEE gestern, die Anlage mit den meisten Störungen der letzten 30 Tage, die Besetzung heute. Unfälle. Finde ich cool, mache dazu neue Vorlagen. In meiner Vorstellung gibt es auf der Übersicht oben eine kleine Übersicht zu OEE, TPM und Unfälle, darunter zwei große Kacheln: Störungen und Störungen letzte 3 Schichten“):** `doku/vorlage-morgenrunde.html` neu geschrieben – A/B/C sind damit abgelöst (stehen in der Git-Geschichte, Commit 7a52c6e). **Aufbau aller drei neuen Varianten:** oben die kleine Leiste mit **OEE gestern**, **TPM · PitStop** (heute und der nächste in EINER Kachel) und **Unfälle** fest, dazu vorgewählt „Meiste Störungen · 30 Tage“ und „Werkstatt heute“ (Besetzung), abwählbar; zusätzlich angeboten TPM-Effizienz, Tickets, Ausfallzeit im Monat. Darunter zwei große Kacheln: **„Störungen · offen“** (alle offenen, auch ältere; Zahl rot, „n aus den letzten drei Schichten · n älter“) und **„Störungen · letzte 3 Schichten“** (Zahl, Ausfallzeit, „n offen“, Aufteilung Früh/Spät/Nacht). **Die Varianten unterscheiden sich darin, wie viel schon IN den Kacheln steht:** **1 Nur Zahlen** (zwei große Zahlen; Klick klappt die Berichte darunter auf, zweiter Klick zu), **2 Mit Vorschau** (links die ersten drei offenen mit „Noch zu tun“, rechts je Schicht eine Zeile mit dem größten Ausfall; Klick zeigt alle mit Ursache), **3 Alles sichtbar** (links schmal alle offenen, rechts breit die drei Schichten als Spalten; kein Klick, die Ursache steht nicht dabei). **Gemessen (Headless-Chromium, 11/11):** Leiste mit den drei festen Kacheln vorn, TPM nennt heute UND den nächsten, Abwählen wirkt; 1: zwei Kacheln je 634 × 266 px, Zahlen 5 und 7, Aufklappen zeigt 7 bzw. 5 Berichte, Zuklappen geht; 2: Vorschauzeilen da, Klick zeigt alle 7; 3: Breiten 423 / 845 px, links 5 offene, rechts Spalten mit 3/2/2; kein seitliches Rollen bei 1400 px, keine Skriptfehler, keine Netzanfrage. Bilder `doku/bilder/vorlage-morgenrunde-1.png`, `-2.png`, `-3.png` (die Bilder `-a/-b/-c` sind entfernt). **Für den Bau zu klären:** „OEE gestern“ und „Unfälle“ gibt es als Kacheln schon (OEE aus der Excel-Tabelle, Unfälle aus der Liste unter Regeln & Listen), „TPM · PitStop heute/nächster“ kennt das Schichtbericht-Blatt; neu wären die zwei großen Kacheln mit ihren Listen. **Entscheidung offen:** Variante 1, 2 oder 3; wer die Darstellung bekommt. **Dritte Runde (Roberto 02.12. zu den Varianten 1–3: „Die Kacheln dürfen nicht so viel Input enthalten / sichtbar klickbar / minimalistisch“):** `doku/vorlage-morgenrunde.html` wieder neu gefasst, EINE Fassung statt dreier (die Varianten 1–3 stehen in der Git-Geschichte, Commit 6aa787e). **Regeln dieser Fassung:** jede Kachel trägt genau eine Überschrift und einen Wert; jede Kachel ist ein Knopf mit Pfeil und Schatten, hebt sich unter der Maus (Rand blau, Pfeil gefüllt); ein Klick öffnet eine eigene Ansicht, „‹ Zurück zur Übersicht“ führt wieder her. **Oben sechs kleine Kacheln:** OEE gestern · PitStop heute · Nächster PitStop · Unfälle 2026 · Meiste Störungen · Werkstatt heute (Klick springt in den passenden Bereich – in der Vorlage nur angedeutet). **Darunter zwei große:** „Störungen offen“ (5) und „Störungen · letzte 3 Schichten“ (7) – nur Überschrift, Zahl, Pfeil. **Nach dem Klick:** je Bericht eine Zeile (Anlage, Uhrzeit bzw. „seit …“, Störung, rechts Ausfallzeit oder „offen“), nach Schicht gruppiert, offene zuerst; Klick auf eine Zeile klappt Ursache, Getan, „Noch zu tun“, Ausfall und Nummer auf. **Gemessen (Headless-Chromium, 11/11):** sechs kleine Kacheln mit je genau zwei Textzeilen; zwei große mit je Überschrift + Zahl (593 × 270 px); alle acht sind Knöpfe mit Zeiger, Schatten und Pfeil; unter der Maus ändern sich Rand, Pfeil und Lage; Klick öffnet die Ansicht mit 7 bzw. 5 Zeilen, vorher keine Ursache sichtbar, Zeilen-Klick zeigt sie; kleine Kachel nennt ihr Ziel; Zurück geht; die ganze Übersicht endet bei 1400 × 900 px auf 514 px – passt ohne Rollen; kein seitliches Rollen, keine Skriptfehler, keine Netzanfrage. Bilder `doku/bilder/vorlage-morgenrunde-1.png` (Übersicht), `-2.png` (rechte Kachel unter der Maus), `-3.png` (Ansicht der letzten drei Schichten mit einem aufgeklappten Bericht). **Entschieden 02.12. (Roberto): „Kacheln etwas schmaler, dann passt es / Bau es“. GEBAUT 02.12.:** neuer Übersichts-Baustein **„Morgenrunde-Kacheln“** (`app/src/morgenrunde.jsx`, gerechnet wird in `WerkstattKalender.jsx`) und die Layout-Vorlage **„Morgenrunde – Kacheln“** (Kennung `morgenkacheln`), die nur ihn zeigt. Die ältere Vorlage „Morgenrunde“ (Störungen oben, Heute da, Kennzahlen, Tagesliste) bleibt unverändert daneben – wer sie gewählt hat, sieht nach dem Update dasselbe. **Neu heißt aus:** kein bestehender Rechner zeigt den Baustein von selbst. **Wo man ihn anschaltet:** ⚙ → Personalisieren → Layout-Vorlagen (für diesen Rechner); im Anordnen-Modus als „+ Morgenrunde-Kacheln“; für eine Gruppe oder EINE Person (Punkt 91) über den neuen Knopf „Morgenrunde – Kacheln anlegen“. **Inhalt wie in der Vorlage:** sechs kleine Kacheln (OEE gestern · PitStop heute · Nächster PitStop · Unfälle <Jahr> · Meiste Störungen · Werkstatt heute), zwei große (Störungen offen · Störungen letzte 3 Schichten), Klick öffnet die Berichte als eigene Ansicht mit „‹ Zurück zur Übersicht“, je Bericht eine Zeile, Ursache/Getan/„Noch zu tun“ erst nach Klick auf die Zeile. **Schmaler:** der Block bleibt bei 1040 px stehen (eine Zahl in `morgenrunde.jsx`, `MAX_BREITE`); gemessen bei 1600 px Fenster: Block 1040, große Kachel 512, kleine 163 px (Vorlage: 593 px). **Regeln, die beim Bau festgelegt wurden (jede eine Zeile im Code, änderbar):** (a) „OEE gestern“ steht nur da, wenn die Excel-Tabelle den gestrigen Tag enthält – sonst der jüngste Tag vor heute mit Datum („OEE · Fr., 27.11.“), ohne Tabelle „–“; (b) „Nächster PitStop“ ist der erste OFFENE nach heute, mit Wochentag (bis 6 Tage voraus) oder Datum; (c) „Meiste Störungen“ zählt Störberichte je Anlage über 30 Tage; (d) „Werkstatt heute“ = Köpfe Früh · Spät · Nacht (dieselbe Zählung wie „Heute da“); (e) die Uhrzeit in der Liste ist die der MELDUNG („gemeldet 07:40“) – wann die Störung begann, speichert das Cockpit nicht; (f) Ausfallzeit in Minuten wie überall im Cockpit (die Vorlage zeigte „1 h 35 min“; Robertos frühere Ansage „durchgängig Minuten“ ging vor – sagen, falls doch Stunden gewünscht); (g) eine Kachel ohne Ziel ist kein Knopf und trägt keinen Pfeil: OEE ohne Tabelle, Unfälle für alle außer dem Verwalter, alles im Anordnen-Modus; (h) ohne Recht auf den Bereich Störungen gibt es die zwei großen Kacheln und „Meiste Störungen“ nicht; (i) „Meiste Störungen“ öffnet die Störberichte und trägt die Anlage ins Suchfeld ein (bleibt dort stehen, bis man es leert). **Nur lesend – kein Speicherweg berührt.** **Neuer harte-118 (23 Prüfungen, Uhr fest auf Mi. 02.12., 06:55):** neu heißt aus (auch bei einer Anordnung von vor dem Update), Vorlage im Zahnrad, nur dieser Baustein, sechs Werte (–, VSM1, TS480 · Fr, 1, VSM2, 2 · 1 · 0), je Kachel genau Überschrift + Wert, große Kacheln 2 und 4 (laufende Frühschicht zählt nicht, der Nacht-Bericht von 02:45 zählt zur Nacht des Vortags), Knopf/Pfeil/Schatten und das Heben unter der Maus (Rand rgb(30, 39, 97)), Breite, Listen-Ansicht mit drei Gruppen und 170 min, Aufklappen, „Zurück“, „seit gestern / seit 4 Tagen“, Sprünge der kleinen Kacheln, für eine Person angelegt und an einem anderen Rechner gesehen (Kollegin derselben Gruppe nicht), Leser ohne Störungs-Recht. **Rot-Nachweis gegen den Bau vom 02.12. früh (1.266.901 Bytes): M2 rot (keine Vorlage), Abbruch; neuer Bau 23/23.** Nachbartests gegen den neuen Bau: harte-75, -84, -86, -87, -91 grün, harte-117 11/11; **harte-85 und harte-90 zählten die Bausteine fest auf** und sahen den neuen am Ende der Liste – Erwartung dort nachgezogen (und „ist aus“ dazugeprüft), danach 28/28 und 17/17. Bilder des echten Baus: `doku/bilder/morgenrunde-gebaut-1.png` (Kacheln), `-2.png` (letzte drei Schichten, ein Bericht aufgeklappt). **Beim ersten Bau gemessen und behoben:** die Überschriften „NÄCHSTER PITSTOP“, „MEISTE STÖRUNGEN“, „WERKSTATT HEUTE“ waren in der schmalen Kachel abgeschnitten – der Pfeil sitzt jetzt unten neben dem Wert, die Überschrift hat die ganze Breite. **Ungemessen:** die OEE-Kachel MIT Excel-Tabelle (der Test hat keine); die Darstellung am echten Bestand; ein Touch-Bildschirm. **Grenze:** Ein Rechner, der noch einen ÄLTEREN Bau offen hat, kennt den Baustein nicht – eine zugewiesene „Morgenrunde – Kacheln“ zeigt dort eine leere Übersicht, bis das Programm neu gestartet ist; speichert ein Verwalter mit altem Bau die Einstellungen, fällt der Baustein aus einer Benutzer-/Gruppen-Vorlage wieder heraus (wie bei `rechte.verwalter`). **Abgabe 02.12., 10:45:** Suite 110/110 (109,0 min – dreimal so lang wie am Morgen mit 35,9 min; Ursache nicht gemessen, der Laptop war währenddessen in Benutzung); App 1.280.276 Bytes am Server byte-gleich (alte als `Werkstatt_Kalender_TPM.vor-2026-12-02-09-45.html`, 1.266.901 Bytes), Status-Seite sieht sie (Dienst 0.7.1); im Update-Ordner auf W: als `Werkstatt_Kalender_TPM - 2026-12-02-0945.html`; Commit 69a7f98 gepusht, Prüfstand gleichgezogen. Sichtbar nach dem nächsten Start des Programms – und erst, wenn die Darstellung jemandem zugewiesen ist. **Entschieden 08.12. (Roberto): der Betriebsleiter als Person – Benutzer „PietroCiraci“ (Gruppe Verwalter).** **Zugewiesen 08.12., 07:28** in Robertos Cockpit (läuft seit 06:02 mit dem Bau vom 02.12., 1.280.276 Bytes) über ⚙ → Personalisieren → „Benutzer …“ → PietroCiraci → „Morgenrunde – Kacheln anlegen“ – also über den Speicherweg der App, nicht an der Datei. **Nachgemessen in der W:-Datei (geschrieben 07:28:12, 5.546.791 Bytes):** `uebersichtVorlagen.benutzer` enthält genau „PietroCiraci“ mit `vorlage: morgenkacheln`, erster Baustein `morgenrunde` / 12, einziger angeschalteter Block `morgenrunde`; Leser- und Bearbeiter-Vorlage noch da, 13 Benutzer, `rechte.verwalter.ZEIT` weiter „aus“, 10.595 Einträge. **Ungemessen:** ob Pietro sie an seinem Rechner sieht. Dafür muss sein Programm den Bau vom 02.12. geladen haben (einmal neu starten) – und sein Rechner darf keine eigene Anordnung haben (siehe Punkt 93). Sieht er sie nicht, hilft sofort: an seinem Rechner ⚙ → Personalisieren → Layout-Vorlage „Morgenrunde – Kacheln“ wählen (gilt dann für diesen Rechner). Die Darstellung am echten Bestand und die OEE-Kachel mit der echten Excel-Tabelle hat noch niemand angesehen. **Geändert 08.12. (Roberto, mit Bild des Schichtbericht-Blatts, zur Liste hinter der Störungs-Kachel: „er muss unsere bekannte Übersicht sehen“):** Die große Kachel **„Störungen · letzte 3 Schichten“ öffnet jetzt das bekannte Blatt „Schichtbericht Störungen“** in einem eigenen Fenster – derselbe Aufruf wie der Knopf „Schichtbericht“ im Störungs-Bereich (`oeffneSchichtbericht`), mit demselben Recht (Rechte-Tabelle, Aktion „Schichtbericht“). Die Liste im Baustein bleibt nur als Ausweichweg für Gruppen ohne dieses Recht. **So verstanden und gebaut (sagen, falls anders gemeint):** „Störungen offen“ öffnet weiter die Liste der offenen Berichte auf der Übersicht – das Blatt zeigt nur die letzten drei Schichten und kennt ältere offene Störungen nicht. **harte-118 jetzt 28 Prüfungen:** Klick öffnet ein Fenster mit „Schichtbericht Störungen“, darin die vier Berichte der drei Schichten und nicht der der laufenden Schicht, die Übersicht dahinter bleibt bei den Kacheln, die Kachel nennt ihr Ziel; die Listen-Prüfungen laufen jetzt mit einer Bearbeiterin ohne Schichtbericht-Recht (kein Fenster, Liste, Aufklappen, Zurück). **Rot-Nachweis gegen den Bau vom 02.12. (1.280.276 Bytes): drei M8-Prüfungen rot (kein Fenster, die Liste geht auf), dann Abbruch; neuer Bau 28/28.** Nachbartests Schichtbericht gegen den neuen Bau: harte-74 15/15, harte-92 13/13, harte-105 15/15, harte-111 9/9. **Abgabe 08.12. 08:15: volle Suite 110/110 grün (37,2 min), Server-App byte-gleich 1.280.428 Bytes (alte aufgehoben als `Werkstatt_Kalender_TPM.vor-2026-12-08-07-15.html`), W:-Update-Ordner `Werkstatt_Kalender_TPM - 2026-12-08-0715.html`, Commit cdb774d, Push und Prüfstand gleichgezogen.** Ungemessen: Anzeige an Pietros Rechner (braucht dort einen Neustart des Cockpits).

93. **Eigene Anordnung eines Rechners lässt sich nicht mehr verwerfen** (gefunden 08.12. beim Zuweisen der Morgenrunde, im Code nachgesehen). Die Reihenfolge ist: eigene Anordnung des Rechners → Benutzer → Gruppe → Standard. Eine eigene Anordnung entsteht, sobald an einem Rechner EINMAL ein Haken, eine Vorlage oder der Anordnen-Modus benutzt wurde (`wk-uebersicht-layout` im Speicher des Rechners) – auch „Auf Standard zurücksetzen“ speichert wieder eine. Die Funktion zum Verwerfen (`uebersichtLayoutVerwerfen`: Eintrag löschen, Rechner folgt wieder Benutzer/Gruppe) steht im Code, wird aber von keinem Knopf aufgerufen. **Folge:** An einem solchen Rechner greift eine Benutzer- oder Gruppen-Übersicht nie, und es gibt keinen Weg zurück außer dem Löschen der Programmdaten. Betrifft vor allem Verwalter-Rechner (nur dort gibt es das Zahnrad). **Vorschlag, nicht gebaut:** unter ⚙ → Personalisieren ein Knopf „Eigene Anordnung dieses Rechners verwerfen – der Rechner folgt wieder der Übersicht des Benutzers bzw. der Gruppe“, sichtbar nur, wenn es eine eigene Anordnung gibt; dazu im Benutzer-Reiter der Hinweis, wenn DIESER Rechner eine eigene Anordnung hat. Härtetest mit Rot-Nachweis (Rechner mit eigener Anordnung → Knopf → Benutzer-Übersicht greift). Nur Speicher des Rechners, kein Speicherweg der gemeinsamen Datei. **Ungemessen:** ob Pietros Rechner eine eigene Anordnung hat.

94. **Fotos und Videos im Störbericht – beim Erfassen und beim Bearbeiten vorhandener Berichte** (Roberto 08.12.: „ich möchte außerdem Fotos oder Videos einfügen in störberichten und auch in vorhandene einfügen können beim bearbeiten“). Nachgesehen 08.12. (nur gelesen, nichts gebaut): Der Foto-Weg ist da und wird an Backlog, To-dos und Pinnwand benutzt (`fotoFeld`, `fotoHinzufuegen`, `fotosVerarbeiten`, `sharedFile.fotoSpeichern` mit Kontroll-Lesung; Bilder auf 1600 px eingedampft als JPG im Unterordner `Fotos` des Datenordners, im Eintrag steht nur der Dateiname). Auch `speichereStoerungInnen` schreibt `fotos` schon mit, und die Ansicht eines Berichts zeigt sie. Gesperrt ist allein das Feld im Dialog „Störbericht erfassen/bearbeiten“ (`data-bald="fotos"`, seit 28.09.; harte-51 (F) misst den Bald-Zustand und muss mit umgestellt werden). Gemessen auf W: am 08.12.: Ordner `Fotos` 28 Dateien, zusammen 5,9 MB, größte 967 kB; frei auf der Freigabe 368,7 GB von 2300 GB. **Fotos:** Feld im Dialog wieder freigeben (neuer Bericht + Bearbeiten), Test mit Rot-Nachweis. **Videos sind neu:** Ein Video lässt sich im Browser nicht eindampfen wie ein Bild, die Datei ginge 1:1 in den Ordner; im Programm läuft das Schreiben als EIN Block über `schreibeBytes` und das Lesen ebenso – bis zu welcher Größe das trägt, ist ungemessen (ein neuer Programm-Rahmen soll dafür nicht nötig werden). Offen: Obergrenze je Video (Robertos Entscheidung), Abspielen in Ansicht und Großansicht, Messung mit großen Dateien am echten Programm, Aufräumen beim Löschen wie bei den Fotos. **Gebaut 08.12. (Roberto: „mache beides aber messen kannst du später … falls das zu lange dauert“):** Im Dialog „Störbericht erfassen/bearbeiten“ steht statt des BALD-Felds der Foto-Bereich `fotoFeld(sDraft, setSDraft, false, true)` – neu und beim Bearbeiten vorhandener Berichte dieselbe Maske. Fotos wie bisher (eingedampft). **Videos:** Auswahl `image/*,video/*`, unverändert übernommen, Name `video-<Datum>-<Zufall>.<Endung des Originals>`, Verweis `{datei, wer, ts, groesse}` in `fotos` (Video wird am Dateinamen erkannt, kein neues Feld-Schema); **Obergrenze `VIDEO_MAX_MB = 100`, vorläufig gewählt, NICHT gemessen**; zu große werden vor jedem Schreiben mit Grund abgewiesen. Kachel „▶ Video“ mit Größe lädt die Datei nicht, erst der Klick (Großansicht mit `<video>`-Spieler, Speicher wird beim Schließen freigegeben; nicht abspielbares Format → Hinweis mit Dateiname). Übergabe-Mappe übernimmt von Störberichten nur Bilder (`bilderVon`). `sharedfile.js`: `fotoSpeichern` kontrolliert Dateien über 8 MB im Programm per Kurzblick (`stat`, Größe laut Laufwerk) statt sie ganz zurückzulesen; ohne Kurzblick Lesen mit Frist nach Größe (1 s je MB, mindestens 15 s), ebenso `fotoLesen`. Fotos unter 8 MB: Weg unverändert. **Tests:** neu `harte-119-stoerbericht-fotos-videos` 22/22 (Foto neu, Foto+Video am vorhandenen Bericht byte-gleich, Kachel lädt nicht, WebM spielt ab, 101 MB abgewiesen, ✕ und Löschen räumen auf, Programm-Brücke mit/ohne Kurzblick); umgestellt harte-51 (F) 31/31, harte-99 (D5) 17/17, harte-110 (+1 Prüfung Mappe) 33/33; Nachbarn harte-37, -53, -57, -58, -61, -109 grün. **Rot-Nachweise:** harte-119 gegen den Bau vor der Änderung (1.280.428 Bytes): (A1) rot (Knopf 0, BALD-Feld 1), Abbruch; gegen einen Bau ohne den Kurzblick-Zweig: (B1) rot (1 volle Lesung, 0 Kurzblicke), 21/22; harte-110 gegen den alten Bau: neue Mappen-Prüfung rot (Video im Schnappschuss), 32/33. Bilder: `doku/bilder/stoerbericht-fotos-videos-1.png`, `-2.png`. **Abgabe 08.12. 09:14: volle Suite 111/111 grün (37,9 min), Server-App byte-gleich 1.283.527 Bytes (alte aufgehoben als `Werkstatt_Kalender_TPM.vor-2026-12-08-08-14.html`), W:-Update-Ordner `Werkstatt_Kalender_TPM - 2026-12-08-0814.html`, Commit 41841ab, Push und Prüfstand gleichgezogen.** **Offen / ungemessen:** (a) **Gemessen 09.12. (mit Robertos Ja): W: nimmt `.mp4` an** – 1-kB-Probedatei `probe-video-2026-12-09-2362e3.mp4` im Ordner `Fotos` über Zwischendatei + Umbenennen angelegt (derselbe Weg wie im Programm-Rahmen), byte-gleich zurückgelesen, wieder gelöscht; Ordner vorher und nachher 28 Dateien, keine Reste. Nur `.mp4` geprüft – `.mov`, `.webm` und andere Endungen sowie große Dateien sind damit nicht gemessen. (b) Bis zu welcher Größe trägt das Schreiben in einem Stück im echten Programm (Zeit, Arbeitsspeicher)? Danach Grenze festlegen. (c) Abspielen von `.mp4`/`.mov` im echten Programm (der Prüfstand-Browser kann nur WebM). (d) Anzeige am echten Bestand.

95. **Fortgeschriebene Schichten 2027 stimmen teilweise nicht** (Roberto 09.12.: „die fortgeschriebenen schichten stimmen teilweise nicht .. z.b kein elektriker ‚Früh‘ oder es fehlen schichten“; betrifft Punkt 84). **Gemessen 09.12. in der W:-Datei (nur gelesen, Stand 05:24 UTC):** 1241 Schicht-Einträge für 2027, davon 1240 mit der Marke `fortgeschrieben: "2026-11-06"` – sie lassen sich also gezielt wiederfinden. Für die 9 Stammleute (5 Mechaniker, 4 Elektriker) × 52 Wochen: **237 von 468 Personenwochen ohne jeden Eintrag** (51 %), 89 Früh, 86 Spät/Spät mit B, 55 Nacht. **In 15 von 52 Wochen steht kein Elektriker auf Früh** (KW 3, 8, 9, 13, 18, 19, 23, 28, 29, 33, 38, 39, 43, 48, 49 – wiederholt sich im 10-Wochen-Takt), in 4 Wochen kein Mechaniker auf Früh, in 4 Wochen niemand auf Nacht, in 2 niemand auf Spät. Zum Vergleich der Plan 2026 (KW 2–51, 50 Wochen): 177 von 450 Personenwochen leer (39 %) plus 75 mit Abwesenheit, 11 Wochen ohne Elektriker auf Früh, 8 ohne Nacht – die Lücken stehen also zum Teil schon im Plan 2026, 2027 sind es mehr. **Ursache im Code (`app/src/schichtmuster.js`):** (1) Fortgeschrieben wird je Person für sich (eigener Takt 10 oder 12 Wochen), ohne auf die Besetzung der Gruppe zu sehen – dass in jeder Woche ein Elektriker auf Früh steht, prüft nichts. (2) Ein leerer Tag gilt als gültiger Schema-Wert („Tagschicht ohne Eintrag“, Annahme vom 06.11., nie von Roberto bestätigt): leere Wochen des Plans 2026 stimmen in der Vorlage mit und werden als leere Wochen weitergeschrieben; aus Urlaub/Krank-Wochen wird ebenfalls leer. (3) Hat eine Takt-Position keine Mehrheit von 3 Tagen, bleibt die Woche leer statt „unklar“ zu melden – so kommt z. B. J Wiesner (2026 fast jede Woche mit Schicht) auf 6 leere von 10 Takt-Wochen. **Offen, von Roberto zu klären (einzeln):** Was bedeutet eine Woche ohne Eintrag – Tagschicht (anwesend) oder fehlende Planung? Welche Besetzung muss je Woche stehen (z. B. immer ein Elektriker Früh/Spät/Nacht)? Gibt es ein festes Gruppen-Schema? Danach: Korrektur der 2027er Einträge (nur die mit Marke, von Hand Geändertes bleibt) und eine Besetzungs-Prüfung in der Vorschau, mit Test und Rot-Nachweis. Nichts geändert, nichts gebaut. **Robertos Antwort 09.12.: Eine Woche ohne Eintrag heißt „Tagschicht, ist da“.** Damit gemessen: 2027 gibt es keine Woche, in der alle Elektriker fehlen (immer mindestens einer auf Früh oder Tagschicht) – „kein Elektriker Früh“ meint also den ausdrücklichen Früh-Eintrag. **Wochenbild im Plan 2026 (KW 2–51, 50 Wochen; E = Elektriker, M = Mechaniker; Urlaub/Krank zählt nicht als Schicht):** Früh E+M in 36 Wochen (nur M 11, nur E 2, E+E+M 1); Spät: M 18, E 13, niemand 19; Spät mit B: M 20, E 19, niemand 10, E+M 1; Nacht: M 26, E 16, niemand 7, E+M 1; häufigste Woche 12× [Früh E+M · Spät M · Spät mit B E · Nacht M], 6× [Früh E+M · Spät – · Spät mit B M · Nacht E], 4× [Früh E+M · Spät E · Spät mit B M · Nacht E]. **Fortgeschrieben 2027 (52 Wochen):** Früh E+M nur in 31 Wochen (nur M 13, nur E 3, E+M+M 3, M+M 1, niemand 1); Spät niemand 9; Spät mit B niemand 9; Nacht niemand 4, doppelt (E+M) 7. **Regel, von Roberto am 09.12. bestätigt („Ja, stimmt“):** je Woche Früh = 1 Elektriker + 1 Mechaniker, Spät = 1, Spät mit B = 1, Nacht = 1, alle anderen Tagschicht. **Wochentabelle 2026 gelesen (wer steht wo):** Die Besetzung ist von Hand um Urlaub und Krankheit herum geplant – eine feste Reihenfolge der Leute je Schicht lässt sich aus den Daten NICHT ablesen (z. B. Mechaniker auf Früh KW 2–13: Balles, Balles, Tiano, Becker, Becker, Giaquinta, Yakar, Tiano, Yakar, Becker, Giaquinta, Becker). Erkennbar: je Person Blöcke „Früh → Spät mit B → Nacht“ und „Früh → Spät“; T Kranich und G Giaquinta stehen 2026 in keiner Woche auf Nacht; Bereitschaft Sa/So hängt an einer Person der Früh- oder Spät-mit-B-Woche. Ein rein automatisches Fortschreiben je Person kann die Regel deshalb nicht treffen. **Wege zur Korrektur, Roberto zur Entscheidung vorgelegt:** (A) Besetzungs-Prüfung im Schichtplan (je Woche anzeigen, was gegen die Regel fehlt oder doppelt ist) plus Lücken-Vorschlag mit Vorschau: freie Plätze mit Leuten aus der Tagschicht besetzen (Gewerk für Früh, niemand doppelt, wer 2026 nie Nacht hatte bekommt keine, gleichmäßig verteilt), nur leere Tage und Einträge mit Fortschreib-Marke anfassen; (B) nur die Besetzungs-Prüfung, Roberto füllt von Hand. **Robertos Entscheidung 09.12.: „Vorschlag mit Vorschau“ (Weg A). Gebaut 09.12.:** neues Modul `app/src/schichtbesetzung.js` (reine Rechenlogik: Woche lesen, Regel prüfen, Vorschlag, Anwenden); im Schichtplan der Knopf „✓ Besetzung prüfen …“ und im Wochenkopf ein gelbes Feld mit Warnzeichen für kommende, schon geplante Wochen mit Verstoß (Klick öffnet den Vorschlag ab dieser Woche); Dialog mit Zeitraum, je Woche „Jetzt / Vorschlag / Besetzung danach“, Häkchen je Woche, Verteilung je Mitarbeiter (neu gegenüber bisher), den Annahmen im Klartext und EINEM Speichern über den normalen Speicherweg. **Auswahl-Regeln:** nur wer in der Woche gar nichts eingetragen hat; Früh passend zum Gewerk, der letzte freie Elektriker/Mechaniker bleibt für Früh; wer eine Schichtart im letzten Jahr (von Hand geplant) nie hatte, bekommt sie nicht; verteilt nach dem Anteil des letzten Jahres; übliche Folge (Früh → Spät mit B → Nacht, Früh → Spät) bevorzugt; bei doppelter Besetzung geht Fortgeschriebenes zurück in die Tagschicht, von Hand Geplantes bleibt immer; Feiertage frei; Bereitschaft Sa/So wird NICHT angefasst. Neue Einträge tragen `fortgeschrieben` und `besetzung` mit dem Tagesdatum – sie lassen sich wiederfinden. **Gemessen 09.12.:** `harte-120` 17/17 (Oberfläche, Gespeichertes, Rechenlogik, gemeinsame Datei mit Lösch-Vermerken). **Rot-Nachweis:** gegen `C:\Users\rciraci\BTA-Werkzeuge\rot-nachweis\app-vor-rollout-95.html` (1.283.527 Bytes) 2 PASS / 15 FAIL; im Bau selbst war „(R) Frischer Plan“ rot, solange der letzte freie Elektriker vor Früh auf Nacht gesetzt wurde. **Probe an den echten W:-Daten (nur gelesen, nichts geschrieben), Zeitraum 04.01.–31.12.2027:** 36 von 52 Wochen verstoßen gegen die Regel, der Vorschlag löst alle 36, 0 bleiben offen; 200 neue Einträge, 50 fortgeschriebene gelöscht; Gegenprobe nach dem Anwenden: 0 Verstöße, von Hand Geplantes und alle anderen Datenarten unverändert. Ausgenommen laut Geschichte: keine Nacht für G Giaquinta und T Kranich, kein Spät für M Kilic. Verteilung danach (Wochen in Wechselschicht 2027): Yakar 38, Ott 37, Becker 31, Wiesner 29, Kranich 28, Balles 28, Tiano 25, Kilic 24, Giaquinta 20 – folgt dem Anteil aus 2026, ob das so gewollt ist, entscheidet Roberto in der Vorschau. **Offen:** (a) Roberto wendet den Vorschlag im echten Cockpit selbst an (das Programm ändert an den Daten nichts von allein); (b) Bereitschaft am Wochenende ist nicht Teil der Regel und wird nicht geprüft; (c) ein Knopf „Vorschlag zurücknehmen“ fehlt – die Einträge sind über die Marke `besetzung` auffindbar; (d) auf zwei Rechnern gleichzeitig angewendet ist ungemessen (läuft über das normale Zusammenführen). **Stand 09.12., nach Robertos Blick auf den Vorschlag: „nein passt nicht wir müssen es glaube anders angehen ich erkläre dir den aufbau des plans mal gleich“.** Die Verteilung nach dem Anteil aus 2026 trifft den Plan nicht. Die laufende Abgabe wurde deshalb angehalten (Suite bei harte-18 abgebrochen): **nichts eingespielt, nichts committet, nichts gepusht** – der Bau mit Knopf und Warnzeichen liegt nur im Arbeitsverzeichnis des Laptops (`app/src/schichtbesetzung.js`, Änderungen in `WerkstattKalender.jsx`, `harte-120`, Anleitung, zwei Bilder). Nächster Schritt: Roberto erklärt den Aufbau des Plans; danach wird die Auswahl-Logik neu gebaut (Prüfung der Regel und Vorschau-Dialog können bleiben), `harte-120` angepasst, erst dann Abgabe. Die Arbeitskopie darf bis dahin NICHT über `abgabe.js` eingespielt werden (es nimmt mit `git add -A` alles mit). **Robertos Erklärung zum Aufbau des Plans (09.12.):** „wir sind im normal fall 5 elektriker und 5 mechaniker es haben zwei immer "Früh" einer "Spät" und einer "Spät +B" (wer spät plus B hat ist abhängig davon welches gewerk nachtschicht hat .. also zb 1 mechaniker nacht bedeutet ein mechaniker auf "Spät" und ein elektriker auf "Spät + B") … (Der rest ist auf Tagschicht)“. Also je Woche: Nacht = 1 (Gewerk X), Spät = 1 aus demselben Gewerk X, Spät + B = 1 aus dem anderen Gewerk, Früh = 2 (ein Elektriker + ein Mechaniker, am 09.12. bestätigt), alle anderen Tagschicht. **Neu gegenüber dem ersten Bau:** die Kopplung Nacht/Spät/Spät + B an das Gewerk – `schichtbesetzung.js` prüft sie noch NICHT. **Vorlage zum Anpassen (Robertos Wunsch, ausdrücklich mit Namen):** privates Artefakt „Schichtplan-Vorlage“, https://claude.ai/artifact/78hhSySdH7M9gQoNKp7MaU – Raster Mitarbeiter × Wochen des Takts mit Prüfzeile je Woche; gespeichert im Artefakt unter `vorlage/aktuell` (dort liest die Sitzung den Stand zurück). Der Ausgangsstand ist eine ANNAHME, von Roberto noch nicht bestätigt: 10-Wochen-Takt je Person „Früh → Spät + B → Nacht → Tag → Tag → Früh mit Bereitschaft Sa/So → Spät → Tag → Tag → Tag“, die Nacht wechselt jede Woche das Gewerk, im Gewerk je zwei Wochen versetzt, Elektriker eine Woche hinter den Mechanikern; Namen in Team-Reihenfolge eingesetzt (die Zuordnung Name ↔ Zeile ist ebenfalls nur ein Platzhalter), der fünfte Elektriker ist leer (im Team stehen derzeit vier). Nächster Schritt: Roberto passt die Vorlage an, danach wird das Fortschreiben auf die Vorlage umgebaut. **Roberto 09.12. zur Vorlage: „sollte okay sein die einteilung ist nur falsch im neuen jahr fängt sie so an“ (Bild des Schichtplans KW 53/2026 bis KW 2/2027).** Der 10-Wochen-Takt gilt damit als bestätigt, die Einteilung wurde aus dem Bild abgelesen und in die Vorlage geschrieben (Woche 1 = KW 1/2027, Montag 04.01.2027). **Stelle im Takt in KW 1/2027** (0 = Früh, 1 = Spät + B, 2 = Nacht, 3–4 = Tag, 5 = Früh mit Bereitschaft Sa/So, 6 = Spät, 7–9 = Tag): Mechaniker Yakar 1, Balles 3, Becker 5, Tiano 7, Giaquinta 9; Elektriker Kilic 0, Wiesner 2, Kranich 4, Ott 6, **fünfter Elektriker 8 – nicht besetzt**. Mit dem Bild verglichen: KW 53, KW 1 und KW 2 stimmen für alle neun, bis auf zwei von Hand geplante Abweichungen (KW 1: Kilic Urlaub, Kranich steht an seiner Stelle auf Früh; KW 53: Tiano ohne Spät). **Die leere fünfte Elektriker-Zeile erklärt Robertos ersten Befund:** ihre Schichten fallen 2027 auf KW 3 Früh, KW 4 Spät + B, KW 5 Nacht, KW 8 Früh mit Bereitschaft, KW 9 Spät und dann alle zehn Wochen wieder (13/14/15/18/19, 23/24/25/28/29, …) – genau dort steht kein Elektriker auf Früh. **Rückprobe am Plan 2026 (nur gelesen, KW 15/2026–KW 2/2027, 41 Wochen):** der Takt mit dieser Einteilung trifft rückwärts nur 136 von 308 Personenwochen (44 %; nur Schicht-Wochen 54 von 226 = 24 %; Ott 29/37 und Wiesner 27/36 gut, die anderen schlecht) – 2026 lief also NICHT durchgehend nach diesem Takt (Balles z. B. im 12-Wochen-Abstand, Yakar mit 17 Nachtwochen). Für 2027 zählt Robertos Vorgabe, nicht der Rückblick. **Offen, bei Roberto angefragt:** wer die Wochen des fehlenden fünften Elektrikers übernimmt. Danach: Fortschreiben auf die Vorlage umbauen (Takt + Stelle je Person statt Raten aus den Daten), die 1240 fortgeschriebenen Einträge 2027 ersetzen (nur mit Marke, über den Speicherweg der App, nach Robertos Ja), Prüfung um die Gewerk-Kopplung Nacht/Spät/Spät + B ergänzen, `harte-120` anpassen. **Robertos Antwort (09.12.):** die Schichten des fünften Elektrikers „bleibt erstmal offen“; „als info T Kranich macht nur eine urlaubsvertretung das habe ich händisch umgetragen aber du erkennst ja die strucktur oder“ – nach dem Takt hätte Kilic in KW 1 Früh, er hat Urlaub, Kranich vertritt. **UMGEBAUT (09.12., gebaut und gemessen, noch NICHT eingespielt):** neues Modul `app/src/schichtvorlage.js`; `schichtmuster.js` (Raten je Person) und `schichtbesetzung.js` (abgelehnter Vorschlag nach Vorjahres-Anteil) sind entfernt, ebenso `harte-114` (prüfte das alte Fortschreiben). Knopf **„↻ Schichten nach Vorlage …“** statt „fortschreiben“/„Besetzung prüfen“. (1) **Vorlage** als Raster Mitarbeiter × Wochen des Takts mit Start-Montag, im Dialog bearbeitbar (Mitarbeiter je Zeile, Schicht je Woche, Takt-Länge, Zeilen dazu/weg, Text ansehen/einfügen im Format der Vorlage-Seite), Prüfzeile je Woche; gespeichert als **ein gewöhnlicher Eintrag** (Kategorie `SCHICHTVORLAGE`) in den gemeinsamen Daten – läuft über denselben Speicher- und Zusammenführ-Weg wie alle Einträge, **keine Namen im Quelltext**. (2) **Eintragen** mit Vorschau je Woche, Abwahl und einem Speichern: geändert werden nur leere Tage und Einträge mit Fortschreib-Marke; wer in einer Woche auch nur einen Tag von Hand hat, dessen Woche bleibt; Feiertage frei; „Früh + WE“ setzt Bereitschaft Sa/So; Zeile ohne Mitarbeiter trägt nichts ein und wird als „offen“ gemeldet; **Urlaubsvertretung** bleibt stehen (steht ein Kollege desselben Gewerks auf genau der Schicht, die jemand wegen von Hand eingetragener Abwesenheit nicht antritt, wird seine Woche nicht angefasst). (3) Regelprüfung mit **Gewerk-Kopplung** (Spät = Gewerk der Nacht, Spät mit B = das andere), Warnzeichen im Wochenkopf öffnet den Dialog ab dieser Woche. **Gemessen an den echten Daten (W:, nur gelesen, 04.01.–31.12.2027, Vorlage = Einteilung aus Robertos Bild):** Vorlage selbst in allen 10 Wochen „passt“; 245 Änderungen in 49 von 52 Wochen (781 Tages-Einträge neu, 457 weg), Wochen mit Verstoß 37 → 25, und diese 25 sind genau die 25 offenen Schichten der unbesetzten Elektriker-Zeile (10 × Früh ohne Elektriker, je 5 × Spät mit B, Nacht, Spät fehlt); KW 1 bleibt wie von Roberto umgetragen (Kilic Urlaub, Kranich Früh) und passt; einzige Abweichung von Hand im ganzen Jahr: KW 1 Kilic. Gegenprobe: zweiter Lauf 0 Änderungen, von Hand Geplantes byte-gleich, andere Datenarten unverändert. Verteilung danach je Person 25–27 Schicht-Wochen (Früh 10–11, Spät 5–6, Spät mit B 5–6, Nacht 5–6). **Erster Rot-Nachweis an denselben Daten:** ohne den Vertretungs-Schutz nahm die Vorschau Kranich die Früh in KW 1 weg (danach „Früh: kein Elektriker“). **Test:** `harte-120` neu, 19 Prüfungen (Oberfläche, Gespeichertes, Rechenlogik, gemeinsame Datei mit Lösch-Vermerken) – 19/19 am neuen Bau, gegen `app-vor-rollout-95.html` 3 PASS / 16 FAIL. **Ungemessen:** Verhalten, wenn zwei Rechner die Vorlage gleichzeitig ändern (sie ist EIN Eintrag – der spätere Stand gewinnt als Ganzes). **EINGESPIELT (09.12., 12:52, Robertos Ansage „spiel es ein, kontrolliere es dann .. gibt es einen weg zurück?“):** Abgabe `a8c82ef`, volle Suite 111/111 grün (38,4 min), gepusht, Prüfstand gleichgezogen. Kontrolle am Server (nur gelesen): App-Datei byte-gleich zum Bau (1.299.860 Bytes, SHA-256 beginnt E5B3CFD0), Merkmal `data-schichtplan-vorlage` vorhanden, alter Knopf `data-schichtplan-fortschreiben` nicht mehr, `http://v-btacockpit-1:8765/app` liefert dieselbe Datei, Status-Seite Dienst 0.7.1 mit 1.299.860 Bytes. **Weg zurück:** Programm – `Werkstatt_Kalender_TPM.vor-2026-12-09-11-52.html` (1.283.527 Bytes) im App-Ordner des Servers zurückkopieren; Daten – das Einspielen ändert keine Daten, das Eintragen hat **keinen** Rückgängig-Knopf, deshalb **vor Robertos Klick eine Kopie der Datendatei anlegen** (zugesagt). **Ungemessen:** der Dialog im eingespielten Programm mit Robertos Anmeldung (nur die Datei wurde geprüft, nicht geklickt). **Noch offen:** Roberto trägt die Vorlage im Programm ein (Text aus der Vorlage-Seite einfügen) und klickt das Eintragen selbst – an seinen Daten wurde nichts geändert. Offen bleibt die fünfte Elektriker-Stelle (25 Schichten 2027). **NEUE ANSAGE (Roberto 15.12., diktiert):** „Wir müssen nochmal den Schichtplan für 27 angehen. Ich möchte, dass Xaver ab März mit einfließt in den Schichtplan für den Elektriker … wir haben uns die Sache sehr verkompliziert. Auch mit der Vorlage und so ist es schwer für mich durchzublicken.“ M Yakar habe „extrem viele Schichten“ – 2026 nur, weil er viel getauscht/übernommen hat; Roberto stand 2026 teilweise selbst mit Früh/Spät im Plan, seine Nachtschichten hat Yakar übernommen, für 2027 ist das mit Yakar NICHT abgesprochen. Aufbau in Robertos Worten: 3-Wochen-Block Früh → Spät mit B → Nacht, 2 Wochen Tag, 2er-Block Früh → Spät, dann „x Wochen Tagschicht“ – das ist genau der gebaute 10-Wochen-Takt (x = 3). Start KW 1 (seine Ansage): Becker im 2er-Block (Früh, KW 2 Spät), Yakar Spät mit B, Kilic Früh als Beginn des 3er-Blocks – deckt sich mit der Einteilung aus dem Bild vom 09.12. Wunsch: einmal zeigen „ohne mich“, einmal mit 5 Mechanikern und 5 Elektrikern (Xaver ab März der 5. Elektriker; Januar/Februar darf Xaver schon eingeteilt werden, „diese verteile ich aber nochmal extra händisch“). Frage: ob 2 Wochen Tag nach dem 3er-Block fair sind oder die Pausen anders sein müssten. **Gelesen am 15.12. (W:, nichts geändert):** Vorlage noch nicht gespeichert, nichts eingetragen; für 2027 stehen vom alten Fortschreiben (06.11.) Yakar mit 39 Schichtwochen, davon **22 Nacht**, Kilic 10 Nacht, Kranich 17 Früh und 0 Nacht – und **Roberto selbst mit 8 Schichtwochen** (4 Früh, 4 Spät mit B; Rolle im Team leer). 2026 von Hand: Yakar 17 Nacht, Roberto 6 Früh/3 Spät/3 Spät mit B, Xaver (Azubi) 10 Früh/10 Spät/3 Spät mit B/1 Nacht. **Nachgerechnet (alle Einteilungen durchprobiert, 5 + 5, Regel wie bestätigt):** Pausen 2/3 (Robertos Vorschlag) gehen, außerdem nur 0/5 und 4/1; 1/4, 3/2 und 5/0 gehen NICHT (Spät muss aus dem Gewerk der Nacht kommen, Spät mit B aus dem anderen – das zwingt die Leute eines Gewerks in den Zwei-Wochen-Abstand). 2/3 ist damit die gleichmäßigste mögliche Aufteilung; jeder hat in 10 Wochen 2 × Früh, 1 × Spät, 1 × Spät mit B, 1 × Nacht, 5 × Tag. Jahresbild 2027 (Soll, mit Xaver, ohne Roberto) an Roberto geschickt. **UMGEBAUT (15.12.):** (a) Azubis und Leute ohne Gewerk lassen sich in jede Vorlage-Zeile wählen und zählen dann mit dem Gewerk der Zeile – für die Prüfzeile, die Vorschau und das Warnzeichen im Wochenkopf (`teamMitVorlage`), ohne dass Xavers Rolle in den Einstellungen umgestellt werden muss; der Vorlage-Text behält seinen Namen. (b) Wer NICHT in der Vorlage steht, verliert beim Eintragen seine fortgeschriebenen Schichten und Bereitschaften (nur Einträge mit Marke; von Hand bleibt) – in der Vorschau als „→ Tag, nicht in der Vorlage“. **Gemessen an den echten Daten (nur gelesen, 04.01.–31.12.2027, Vorlage mit Xaver in der 5. Elektriker-Zeile):** 282 Änderungen in 51 Wochen (913 Tages-Einträge neu, 504 weg), **Wochen mit Verstoß 37 → 0**, 0 Schichten offen; Roberto verliert alle 12 Wochen mit fortgeschriebenen Einträgen (8 Schichtwochen + 4 Wochenend-Bereitschaften); Xaver bekommt 25 Schichtwochen (KW 3 Früh, 4 Spät mit B, 5 Nacht, 8 Früh + WE, 9 Spät, …; vor März sind es KW 3, 4, 5, 8 – die verteilt Roberto von Hand); Verteilung danach je Person 25–27 Schichtwochen, Nacht 5–6 (Yakar 6 statt 22); KW 1 bleibt wie von Hand (Kilic Urlaub, Kranich vertritt); Gegenprobe zweiter Lauf 0 Änderungen, von Hand Geplantes byte-gleich. **Test:** `harte-120` um drei (X)-Prüfungen erweitert (Azubi in der Elektriker-Zeile über Oberfläche und Rechenlogik, Leiter ohne Zeile verliert die fortgeschriebene Früh) – 22/22 am neuen Bau; **Rot-Nachweis** gegen den eingespielten Stand `a8c82ef` (`app-vor-rollout-95-xaver.html`): 16 PASS / 6 FAIL. **Noch offen bei Roberto:** ob der Plan im Bild so passt; danach Vorlage-Text einfügen und eintragen (vorher Kopie der Datendatei). **Nachtrag „Xaver/ohne Roberto“ eingespielt (15.12., 10:05):** Abgabe `f9ffd54`, volle Suite 111/111 grün (39,0 min), Server-App byte-gleich (1.301.015 Bytes), alte als `Werkstatt_Kalender_TPM.vor-2026-12-15-09-05.html`. **ENTSCHEIDUNG ROBERTO (15.12.):** auf die Frage „wie ist es, wenn man mich mit reinberechnet? Wie 26 schon, da war ich ja auch dabei. Und Xaver ab Januar mit reinberechnen“ und nach dem Vergleich beider Varianten: **„mit mir nacht auch erstmal bei mir belassen“** – der Plan 2027 läuft MIT Roberto, seine Nachtwochen (KW 8, 20, 32, 44) bleiben bei ihm, Xaver ist ab Januar der fünfte Elektriker. **Am Plan 2026 nachgemessen (W:, nur gelesen, KW 28/2026–KW 2/2027):** die Mechaniker liefen in einem **12-Wochen-Ring mit Roberto** (Früh → Spät mit B → Nacht, 2 Wochen Tag, Früh + WE → Spät, 5 Wochen Tag; Stelle in KW 1/2027: Yakar 1, Balles 3, Becker 5, Roberto 7, Tiano 9, Giaquinta 11) – Schichtwochen getroffen: Yakar 10/10, Balles 11/12, Becker 10/11, Giaquinta 8/9, Tiano 6/8, Roberto 7/12 (seine Nachtwochen KW 37 und 49 stehen bei Yakar – daher dessen 17 Nächte); Xaver lief schon im 10-Wochen-Ring der Elektriker mit (7/12). Der 10-Wochen-Ring ohne Roberto hätte Balles, Tiano und Giaquinta ab KW 3 aus ihrem Rhythmus geschoben. **Nachgerechnet (alle Einteilungen durchprobiert):** 6 Mechaniker im 12er-Ring + 5 Elektriker im 10er-Ring erfüllen die Regel; Pausen der Mechaniker 2/5 (wie 2026), 4/3, 0/7 oder 6/1, der Elektriker 2/3, 0/5 oder 4/1; ein gemeinsamer Takt für elf Leute geht nicht. Robertos Sprachfrage „5 Wochen Tagschicht nach dem großen Block?“: nein – 5 Wochen gibt es nach dem kleinen Block (2/5). **UMGEBAUT (15.12.):** Takt je Gewerk – `takt: {mech, elek}` in der Vorlage, jede Zeile so lang wie der Takt ihres Gewerks (`wochen` bleibt die größere Länge; alte Vorlagen ohne `takt` gelten für beide), zwei Takt-Regler im Dialog, bei verschiedenen Takten Prüfung über den Umlauf (kgV, hier 60 Wochen) statt je Spalte, Text-Format mit „Takt Mechaniker 12 Wochen, Elektriker 10 Wochen“ und so vielen Kürzeln je Zeile wie der Takt lang ist. **Gemessen an den echten Daten (nur gelesen, 04.01.–31.12.2027, Rechenlogik UND im gebauten Programm):** Vorlage passt in allen 60 Wochen; **141 Änderungen in 51 Wochen** (423 Tages-Einträge neu, 240 weg), Wochen mit Verstoß 34 → 0, 0 offen; Roberto bekommt zusätzlich zu seinen schon fortgeschriebenen Früh/Spät-mit-B-Wochen die Nächte KW 8/20/32/44 und den 2er-Block (KW 11/12, 23/24, 35/36, 47/48); Verteilung danach: Mechaniker 20–23 Schichtwochen (Roberto 20, Yakar 22 mit 5 Nacht statt 22), Elektriker 25–27 (Xaver 25); KW 1 bleibt wie von Hand; zweiter Lauf 0 Änderungen, von Hand Geplantes byte-gleich. **Test:** `harte-120` um drei (Y)-Prüfungen erweitert – 25/25 am neuen Bau; **Rot-Nachweis** gegen den eingespielten Stand `f9ffd54` (`app-vor-rollout-95-takt.html`): 21 PASS / 4 FAIL. **Nachtrag 2 „Takt je Gewerk“ eingespielt (15.12., 10:58, Robertos Ansage „okay mach weiter sobald durch“):** Abgabe `1a93abe`, volle Suite 111/111 grün (37,9 min), gepusht, Prüfstand gleichgezogen; Kontrolle am Server (nur gelesen): App-Datei byte-gleich zum Bau (1.302.834 Bytes), Merkmal `data-vorlage-umlauf` vorhanden, `http://v-btacockpit-1:8765/app` liefert dieselbe Datei; Weg zurück: `Werkstatt_Kalender_TPM.vor-2026-12-15-09-58.html` (Stand Nachtrag 1) bzw. `…vor-2026-12-15-09-05.html` (Stand 09.12.). **Ungemessen:** der Dialog im eingespielten Programm mit Robertos Anmeldung (nur die Datei wurde geprüft). **EINGETRAGEN (15.12., 11:59, Robertos Ansagen „mach du es“ und danach „Ja, eintragen“):** in Robertos laufendem Programm (Werkstatt-Cockpit, neue Fassung war schon geladen) den Vorlage-Text eingefügt (6 Mechaniker mit ihm + 5 Elektriker mit Xaver) – Dialog zeigte „passt in allen 60 Wochen des Umlaufs“ und „141 Änderungen in 51 Wochen · jetzt 34, danach 0“, also dasselbe wie die Messung; vor dem Eintragen Kopie der Datendatei auf dem Laptop (`BTA-Werkzeuge\sicherung\werkstatt-kalender-daten.vor-eintragen-2026-12-15-1122.json`, byte-gleich zum Stand 11:18); dann „Vorlage speichern“ (11:58) und „141 Änderungen in 51 Wochen eintragen“ (11:59), Meldung des Programms „✓ 141 Änderungen in 51 Wochen eingetragen“. **Nachgemessen in der Datendatei (nur gelesen, gegen die Kopie):** 240 fortgeschriebene Schicht-Einträge weg, 373 neu (alle mit Marke `vorlage`), 50 fortgeschriebene geändert; **von Hand geplante Schicht-Einträge 2.718 – davon verändert oder weg: 0; andere Datenarten 6.594 – davon verändert: 0**; Vorlage als ein Eintrag gespeichert (Takt 12/10, 11 Zeilen); erneutes Planen: 0 Änderungen, 0 Wochen mit Verstoß in 2027, einzige Abweichung von Hand KW 1 (Kilic abwesend, Kranich vertritt); Roberto Nacht in KW 8/20/32/44 (18 Tages-Einträge, Feiertage frei); Verteilung 2027: Mechaniker 20–23 Schichtwochen (Roberto 20, Yakar 22 mit 5 Nacht), Elektriker 25–27 (Xaver 25). **Weg zurück:** kein Knopf – nur über die Kopie; einzelne Tage ändert Roberto wie immer per Klick in der Zelle. **Offen bei Roberto:** Gespräch mit Yakar, ob dieser 2027 wieder Nächte übernimmt – bis dahin stehen sie bei Roberto.

96. **Jahres-Schichtplan je Mitarbeiter als PDF zum Ausdrucken** (Roberto 15.12.: „für jeden MA einzeln einen Schichtplan als PDF zum Ausdrucken (Jahresplan) im Querformat, so dass jeder seine Schichten farblich sieht und die Schichten anderer grau (Mache 3 Vorlagen)“). **Stand 15.12.:** drei Vorlagen als Muster gebaut (A4 quer, je eine Seite, am Bildschirmbild und am PDF geprüft: 1 Seite, nichts ragt über das Blatt) und Roberto geschickt – **1 Wochenraster** (eigene Zeile groß und farbig, darunter die Kollegen grau, KW 1–52 in zwei Blöcken), **2 Wochenliste** (je KW: wer hat Früh / Spät mit B / Spät / Nacht; eigener Name farbig, Kollegen grau), **3 Jahreskalender** (Tag für Tag mit Feiertagen und Bereitschaft Sa/So, darunter die Kollegen je Woche grau). Gebaut außerhalb des Programms: ein Skript liest die Datendatei nur (kein Schreiben) und druckt über den Test-Browser; Skript und Muster liegen auf dem Laptop unter `BTA-Werkzeuge\schichtplan-2027\` (PDFs mit Namen bewusst NICHT im Repo). **Robertos Wahl (15.12.):** „Favorit ist 3, aber das unten gefällt mir nicht – die MA müssen auch in die Kacheln oben mit einfließen irgendwie“. Daraufhin zwei Fassungen der Vorlage 3 gebaut und geschickt, das graue Raster unten ist in beiden weg: **3a Wochenband** (unter jeder Woche ein graues Band mit Früh / Spät B / Spät / Nacht und den Nachnamen, eigener Name farbig; eine Woche über den Monatswechsel bekommt ihr Band im größeren Teil) und **3b Kürzel in der Kachel** (in jeder Tages-Kachel grau, wer an dem Tag welche Schicht hat, als Kürzel mit Legende; tagesgenau, dafür 4,4-Punkt-Schrift). Beide für alle elf gebaut und gemessen: je 1 Seite, nichts ragt über das Blatt. Ungemessen: Probedruck am Werkstatt-Drucker (Lesbarkeit der kleinen Schrift). **Robertos Wahl (15.12., mit Bildausschnitt):** „3b gut, aber die Übersicht muss deutlicher sein. Eine Woche muss sich deutlich vom Wochenende unterscheiden. Vielleicht eine Woche komplett schwarz umrandet und das Wochenende ohne Rand“. Umgebaut: Mo–Fr bilden in 3b einen schwarz umrandeten Block (am Monatswechsel schließt der Rahmen dort), Samstag/Sonntag sind graue Felder ohne Rand; Muster geschickt, für alle elf gebaut und gemessen (je 1 Seite, nichts ragt über das Blatt). **Robertos Antwort darauf (15.12.):** „noch ändern .. die Monate deutlicher und generell lass dir was einfallen, wie wir es insgesamt deutlicher bekommen“. Daraus Fassung **3c Wochenblock**: Monat als dunkler Balken links mit Abstand zwischen den Monaten; jede Kachel trägt Wochentag und Datum, die Kalenderwoche steht als schwarze Marke am Montag; die Kollegen stehen je Woche **einmal** im schwarzen Rahmen mit ausgeschriebenem Nachnamen (größere Schrift statt fünfmal dasselbe Kürzel) – weicht ein Tag ab (Vertretung, Feiertag, Monatswechsel), bekommt er ein eigenes kleines Feld, in schmalen Feldern mit Kürzel. Muster geschickt; für alle elf gebaut und gemessen (je 1 Seite, nichts ragt über das Blatt, kein Feld abgeschnitten, keine KW-Marke über Datum oder Schichtkürzel). Ungemessen: Probedruck. **Robertos Antwort auf 3c (15.12.):** „Gefällt mir noch nicht so. Wie ist es, wenn die Monate oben stehen und die Spalten nach unten gehen? Und dann muss der Rahmen den Monatsnamen und die Tage dazu umfassen … vielleicht eine zweite Version, wo das Datum in der Kachel steht“ und gleich danach: „Bleib bei den Kürzeln, wenn es grau ist … die Kacheln so abgetrennt untereinander, nur damit du die ganzen Namen reinbekommst – bleib einfach bei den Kürzeln, sieht nicht so unaufgeräumt aus.“ Daraus Fassung **4 Jahresplaner**: jeder Monat ein Kasten (Name oben, Tage untereinander), jede Tageszeile gleich aufgebaut – links der Tag mit der eigenen Schicht in Farbe, rechts grau die Kollegen als Kürzel immer an derselben Stelle (F | SB / S | N); schwarze Leiste mit Kalenderwoche hält die Arbeitswoche zusammen, Wochenende grau ohne Rand. **4a:** Tageszahl am Blattrand links und rechts, in der Kachel nur der Wochentag; **4b:** Datum in jeder Kachel. Beide Muster geschickt; beide für alle elf gebaut und gemessen (je 1 Seite, nichts ragt über das Blatt, keine Kachel abgeschnitten). Ungemessen: Probedruck (Kürzel 4,6 Punkt). **Robertos Wahl (15.12., mit Bildausschnitt von 4b):** „Das Datum in der Kachel finde ich richtig gut. Wir müssen es noch ein bisschen übersichtlicher machen: das Wochenende mit umranden, es gehört schließlich zur KW … und da, wo man Schicht hat, die Farbe komplett durchziehen in der Kachel.“ Daraus **4c**: Wochenblock von Montag bis Sonntag (Wochenende darin grau), schmaler Abstand zwischen den Wochen, die eigene Schicht färbt die ganze Zeile (Kürzel der Kollegen stehen dann auf der Farbe). Muster geschickt; für alle elf gebaut und gemessen (je 1 Seite, nichts ragt über das Blatt, keine Kachel abgeschnitten). Ungemessen: Probedruck (Kürzel 4,6 Punkt, auf Dunkelgrün/Blau weiß). **Robertos Antwort auf 4c (15.12., mit Bildausschnitt):** „Wir sind fast da, wo ich hin wollte. Nimm die Rundungen an den Ecken raus, sie bringen Unruhe. Die Kacheln der Wochentage und der Wochenenden haben so einen kleinen Absatz drin – es muss alles dazu passen. Und die blaue Umrandung etwas deutlicher, die Linie ist gerade sehr dünn.“ Daraus **4d**: keine Rundungen mehr (gemessen: alle Eckenradien 0); Monatsrahmen 3 Pixel statt 1 (0,8 statt 0,26 mm – der Browser hatte die 0,4 mm auf 1 Pixel abgerundet); **eine** Fläche je Zeile und **eine** Linienfarbe für alle Trennlinien, gleich auf Weiß, Grau, Farbe und Feiertag (vorher drei verschiedene Linien: grau auf Weiß, fast unsichtbar auf dem Wochenend-Grau, weiß auf Farbe – das ist die aus dem Aufbau abgeleitete Ursache des Absatzes, in Robertos PDF-Anzeige nicht nachgemessen). Gemessen (`raster-messen.js` am HTML, aus dem die PDF gedruckt wird): je Monat genau ein Wert für Kachelkante, Kachelbreite, Kürzelfeld links/rechts und Kachelhöhe; für alle elf je 1 Seite, nichts abgeschnitten. Falle dabei: Trennlinien als 0,2-mm-Spalt zwischen den Kacheln fehlten im vergrößerten Bild stellenweise – deshalb feste 1-Pixel-Ränder. Ungemessen: Probedruck und die Anzeige in Robertos PDF-Programm. **Nachtrag 15.12.:** Roberto: „Den schwarzen KW-Balken in derselben Farbe machen wie der Rahmen.“ – KW-Leiste und die Linien über und unter jeder Woche jetzt im Blau des Monatsrahmens (#1E2761), Legende angepasst; für alle elf neu gebaut und gemessen, Muster geschickt. **Nachtrag 2 (15.12., gesprochen, mit Bildausschnitt der KW-Leiste):** „Wie es aussieht, wenn man den blauen Balken durchzieht – aber nur im Bereich des blauen Balkens.“ Als **4e** gebaut: die KW-Leiste läuft von oben bis unten durch, der weiße Spalt zwischen den Wochen bleibt nur bei den Kacheln; 4d (Leiste je Woche unterbrochen) bleibt daneben erzeugbar. Für alle elf gebaut und gemessen, Muster geschickt. **Robertos Wahl 15.12.: 4e** („Durchgezogen sieht besser aus") mit vier Änderungen: Monatsrahmen „nochmal einen Ticken dünner" (3px → 2px), Feiertage „wirklich namentlich … für Bayern" in der Kachel, Legende „Kürzel:" – erst die Schichtkürzel, dann die Namenskürzel, „Kollegen" gestrichen – und kein Urlaub: „Urlaub wird in diesem Plan gar nicht erfasst. Das passiert nur im Cockpit … Das ist der reguläre Jahresplan, den bekommt jeder am Jahresanfang. Alles andere, was geplant wird, wird um diesen Plan herum geplant." Umgesetzt: steht an einem Tag etwas anderes als eine Schicht (Urlaub, Krank, Schule), bleibt die Kachel leer wie Tagschicht, und die Person steht an dem Tag bei den Kollegen nicht als Kürzel. **Verworfen (gemessen):** an Urlaubstagen die Schicht aus der Vorlage zeigen – dann stehen Urlauber und von Hand eingetragene Vertretung zusammen in der Schicht (KW 1: drei Kürzel im Früh-Feld, 8 von 11 Blättern mit abgeschnittenen Feldern). Muster mit den Änderungen geschickt (alle elf: 11 OK, 0 ENG). **Als Knopf im Programm** (Roberto 15.12.: „Das Ganze muss es als Button für Verwalter geben in Cockpit … der sich nennt personalisierten Plan drucken. Ich wähle dann den Mitarbeiter aus und dann wird dieser Plan erstellt in der App und dann kann ich den drucken. Somit können auch Änderungen, die sich … vor Neujahr ergeben, immer neu ausgedruckt werden und ich muss nicht immer neu prompten"): Knopf „Personalisierten Plan drucken" im Schichtplan neben „Schichten nach Vorlage", nur für Verwalter; Dialog mit Mitarbeiter (oder „Alle – je Mitarbeiter ein Blatt" – von mir dazugenommen, damit am Jahresanfang nicht elfmal gewählt werden muss), Jahr, Vorschau, „Am Bildschirm zeigen" und „Drucken"; der Dialog bleibt nach dem Drucken offen. Das Blatt entsteht jedes Mal frisch aus dem Plan, gespeichert wird nichts. Neues Modul `app/src/jahresplan.js` (keine Namen im Quelltext, die Kürzel entstehen beim Aufruf aus dem Team; ein Blatt bekommt, wer Mechaniker oder Elektriker ist oder im Jahr eine Schicht im Plan hat). Stehen mehr Kollegen in einer Schicht, als das Raster fasst, wird das Feld dichter gesetzt statt abgeschnitten; die Kürzel-Zeile der Legende bricht bei einem größeren Team um. Test `harte-121-jahresplan-person.js` (32 Prüfungen: Auswahl, Farbe über die ganze Kachel, Wochen-Eintrag und Tages-Ausnahme, Kürzel samt Ausweich-Kürzel, 13 Feiertage mit Namen, kein Urlaub, nichts abgeschnitten, eine PDF-Seite, „Alle" = 7 Seiten, 2028 mit 366 Tagen, Zeigen/Drucken, nichts gespeichert, Bearbeiter ohne Knopf); Rot-Nachweis gegen `app-vor-rollout-96.html` (1.302.834 Bytes): 28 von 32 rot. Mit den echten Daten (nur gelesen, Stand 15.12. 13:46) aus dem Programm-Modul gebaut: 11 Blätter, 11 OK, 0 abgeschnittene Felder, 11 PDF-Seiten. **Nicht gemessen:** Probedruck am Werkstatt-Drucker (Kürzel 4,6 pt, Feiertagsnamen 4,3 pt), der Knopf im echten Cockpit am Server. **Offen:** (a) Robertos Bestätigung, dass Urlaubstage leer bleiben sollen und nicht die reguläre Schicht aus der Vorlage zeigen – zu sehen an seinem eigenen Blatt: seit am 15.12. um 13:42 für ihn Urlaub in KW 18 und am 10.05.2027 eingetragen wurde, zählt das Blatt 7 statt 8 Früh-Wochen; (b) Probedruck. **Beim Bauen aufgefallen (Daten vom 15.12., 12:30, nur gelesen):** nach dem Eintragen wurde Urlaub von Hand eingetragen – KW 21 (24.–28.05.2027) M Kilic Urlaub, damit Früh ohne Elektriker; KW 20 J Ott Urlaub mit T Kranich als Früh-Vertretung, die Bereitschaft Sa/So 22./23.05. steht noch bei J Ott.

## SERVER – HIER GEHT ES WEITER (Stand 02.10. abends; Roberto: „ich habe vergessen, wo wir aufgehört haben")

**Stand 29.10. (aus der Laptop-Unterhaltung):** Status-Seite zeigt **Fassung 0.6.1**, App **1197 kB, Stand 28.10.**, Briefkasten erreichbar mit Marke – die Tabelle darunter ist Geschichte (02.10.). Nächster Server-Schritt: Probe vom Handy (Punkt 66), dann Umschalttag (Punkte 46/47/50/51, vorher 77 klären).

Fragt Roberto „wie geht es weiter mit dem Server?": **zuerst prüfen, welcher Schritt wirklich ausgeführt ist** – nicht raten, nicht nachfragen, sondern ihn eine einzige Seite öffnen lassen: **`http://v-btacockpit-1:8765/status`** (Browser am PC). Daran liest man alles ab:

| Was auf der Status-Seite steht | Bedeutung | Nächster Schritt |
|---|---|---|
| Kopf „Fassung **0.4.0**" | Schritt 2 (Dienst tauschen) ist erledigt – **war am 02.10., 11:14 bestätigt** (Prüfen-Reiter: neun Ampeln grün) | – |
| Abschnitt „App": **1100 kB** und Stand **02.10. nach 13 Uhr** (oder später) | Schritt 3 (App-Datei tauschen) ist erledigt | weiter mit Schritt 4 |
| Abschnitt „App": **1095 kB**, Stand 02.10. **vormittags** | Schritt 3 ist NICHT ausgeführt | Schritt 3: App-Datei aus dem Chat (Stand `5535241`, 1.126.539 Bytes) → Werkzeug → Wartung → „App-Datei tauschen…" |
| Abschnitt „Excel-Quellen": eine Datei mit Stand | Schritt 4 ist erledigt (ein Programm hat die OEE-Tabelle eingespielt) | Umschalttag planen (Punkte 46/47/50/51) |
| „Excel-Quellen: noch keine" | Schritt 4 steht aus | Schritt 4: an Robertos PC das Cockpit-Programm starten (Server-Weg ist dort eingeschaltet) → F5 → OEE-Kachel zeigt die Zahl → Status-Seite neu laden → Abschnitt „Excel-Quellen" nennt die Datei. Dann zweiter Rechner oder Browser-Tab `…:8765/app/` → dieselbe Zahl aus der Kopie |

Die vier Schritte im Ganzen: (1) Stick-ZIP mit Dienst 0.4.0 auf dem Server auspacken ✔ (02.10., 11:12) · (2) Werkzeug → Einrichten ✔ (11:14, Fassung 0.4.0) · (3) App-Datei tauschen – **Status unklar, oben prüfen** · (4) Beweis am PC: OEE-Kachel + „Excel-Quellen" auf der Status-Seite – offen.

Außerdem offen aus dem 02.10. (Punkt 56): **Störungs-Sicherung** `C:\BTA\BTA-Sicherung\2026-10-02-02-00_scheurich_stoerungen.json` schicken (oder Berichte → Suche **29730**) – belegt, dass die 2.903 ikom-Berichte in der Störungs-Datei liegen und auf dem Server nichts Sichtbares fehlt. Entscheidung Server **so lassen** (Vorschlag) oder Rückweg (Sicherung einspielen). Zahl zur Kontrolle: Status-Seite Scheurich **4.406 Einträge / 2.933 Störberichte** = Stand nach dem Vorfall, unverändert gut.

## Eigener Server – WO WIR STEHEN (29.09. abends): Schritte 1–6 erledigt; ENTSCHEIDUNG: kein Datei-Umzug, der Server bekommt das neue System (Backend + Frontend), bis dahin bleibt alles auf W:

Der Aufbau läuft Schritt für Schritt nach **[`doku/SERVER-AUFBAU.md`](doku/SERVER-AUFBAU.md)** – dort steht oben „Wo wir stehen“ und der nächste Schritt mit fertigen Befehlen. Kurz: Struktur, Gruppen, Rechte und Zugriffstest sind durch. Roberto (29.09. abends): Betrieb bleibt auf `W:` mit dem heutigen Programm, bis das neue System auf dem Server komplett gebaut und getestet ist – „diesmal aus allen Erkenntnissen von Anfang an und richtig“; dann Import, Test, Umschalten. Die Server-Pfade wurden aus Werkzeug, Stick und Aufsetz-PDF wieder entfernt (Stand W:). **Bauplan liegt vor (30.09.): [`doku/BAUPLAN-SERVER-SYSTEM.md`](doku/BAUPLAN-SERVER-SYSTEM.md)** – Leitsätze aus den Erkenntnissen, Architektur, Datenmodell (1:1-Übernahme der Einträge, Version statt Zeitstempel), Schnittstelle, Anmeldung (Windows-Konto Stufe 1/2), Betrieb (Autostart, Port 8765, Sicherung mit geübtem Rückweg), Prüfstände je Etappe, Etappen A–D mit Dauer (3–4 Wochen Sitzungen), fünf Entscheidungen für Roberto. **FREIGEGEBEN 30.09.** (Anmeldung bleibt wie heute; IT sichert das Netz täglich, der Dienst legt nachts eine konsistente Kopie). Entscheidungen 3–5 getroffen: Soendgen von Anfang an, `http://v-btacockpit-01:8765`, Fotos über den Server (auch für Soendgen). **Robertos Wunsch: EIN Werkzeug, das auf dem Server alles anlegt („BTA-Server-Werkzeug", Bauplan Abschnitt 11) – Teil von Etappe A.** Dienst ohne Zusatzpakete (Node-eigene SQLite, gemessen). **Etappe A läuft:** Dienst-Kern GEBAUT 30.09. (`server/db.js`, `server/dienst.js`, ohne Zusatzpakete): zwei Standort-Datenbanken, Versionen statt Zeitstempel, Delta-Stand, Konflikt 409 mit Server-Stand, Grabsteine, Export/Import im heutigen v1-Format (wiederholbar), SSE-Live-Meldung, Sicherung (Datenbank-Kopie + Exporte, Aufräumen), Status-Seite, Protokoll. **Prüfstand `tests/server/pruefe-dienst.js` 23/23** – darunter zwei gleichzeitige Schreiber auf denselben Eintrag (genau ein 200, ein 409, nichts verloren), Import → Export 0 Abweichungen. **Last GEMESSEN (`pruefe-dienst-last.js`, 5/5, 30.09.):** 16.951 Einträge + 1.260 Störberichte (3,4 MB JSON): Import 0,8 s, Vollbestand 360 ms, eine Änderung 40 ms, Delta 4 ms / 246 Bytes; 31.845 Einträge (6,6 MB): Import 1,3 s, Vollbestand 305 ms, Datenbank 15 MB, 200 Änderungen nacheinander im Mittel 2 ms (Max 17 ms); Import→Export je 0 Abweichungen. Zum Vergleich Datei-Fassung 29.09.: Start 787 ms, Lesen 110 ms bei 4,6 MB, Speichern = ganze Datei. **BTA-Server-Werkzeug GEBAUT 30.09.** (`BTA-Server-Werkzeug.cmd` + `werkzeug/server-werkzeug.ps1` auf dem Stick, Bauplan Abschnitt 11): Reiter Prüfen (8 Ampeln), Einrichten (Vorschau ohne Änderung, dann sechs Schritte mit Protokollzeile: Ordner, Node + Dienst kopieren, `einstellungen.json`, Firewall-Regel „BTA-Cockpit-Dienst", Aufgabe `bta-cockpit-dienst` Beim Systemstart / Konto SYSTEM / Neustart 3× je 1 min, Start + `/api/status`), Wartung (Start/Stopp, Status-Seite, Protokoll, Sicherung jetzt, **Sicherung einspielen** = geübter Rückweg, App tauschen, Entfernen), Import als Platzhalter für Etappe B. Konto SYSTEM statt serviceBTA (kein Kennwort zu hinterlegen, Dienst braucht nur `C:\BTA`). Stick-Bauer erweitert: `--mit-server` legt `server/` byte-gleich nach `05-Server/dienst/`, `--mit-node` holt Node v22.23.3 (SHA-256 gegen nodejs.org geprüft, node.exe 83 MB) nach `05-Server/node/`; Prüfungen für Klammern, ASCII und gleiche Node-Fassung im Werkzeug (20/20 grün). Chat-ZIP 170 kB ohne node.exe. **Erster Lauf auf dem Server (Roberto 30.09.): „Fenster blitzt auf, aber es öffnet nichts."** URSACHE GEFUNDEN UND BEHOBEN: In der Startzeile stand `(if (Ist-Admin) {…} else {…})` in runden Klammern – PowerShell liest das als Befehl namens „if" und bricht zur Laufzeit mit „The term 'if' is not recognized" ab (der Parser meldet nichts; nachgestellt mit PowerShell 7.4 hier: exakt diese Meldung). Richtig ist `$(if …)`. Weil die Startdatei das Konsolenfenster versteckt, sah man den Abbruch nicht. **Drei Änderungen:** (1) die Zeile berichtigt; (2) das Skript fängt jeden Abbruch mit `trap` und schreibt ihn nach `werkzeug\server-werkzeug-fehler.txt` plus Meldungsfenster, die `.cmd` öffnet diese Datei im Editor – ein Fehler ist nie mehr unsichtbar; (3) der Stick-Bauer prüft beide Werkzeuge jetzt auf Schlüsselwörter in runden Klammern (Muster) **und**, wenn eine PowerShell da ist, mit dem echten Parser (Syntax + „Schlüsselwort als Befehl"); ohne PowerShell weist er das als UNGEMESSEN aus. **Rot-Nachweis:** gegen den Stand 5f067f3 meldet die Parser-Prüfung 1 Schlüsselwort-Befehl (Zeile 666), der neue Stand 0/0 für beide Werkzeuge. **Zweiter Anlauf (Roberto 30.09., 15:19, als serviceBTA): Fenster öffnet sich, Prüfen läuft** – Admin, vier Ordner und fünf Gruppen grün, Node rot (nicht in der Chat-ZIP), Dienst-Dateien gelb, Aufgabe/Firewall gelb, Dienst antwortet nicht (erwartet). **Zwei Schönheitsfehler im Bild, behoben:** (a) elf statt acht Ampelzeilen – die Titelliste zerfiel, weil in PowerShell das Komma stärker bindet als das Plus (`"Aufgabe '" + $AufgabeName + "'", …` ergibt drei Elemente; nachgestellt); jetzt Text-Einbettung `"…$AufgabeName…"`, und der Parser-Check im Stick-Bauer erkennt „Plus vor Komma" am Syntaxbaum (Rot-Nachweis: alter Stand 2 Treffer in Zeile 162, jetzt 0); (b) unterer Rand abgeschnitten bei 125 % Schrift – Fenster 700 statt 740 hoch; Node-Text gekürzt, damit er in die Zeile passt. **Dritter Anlauf 15:26: acht Zeilen, Rand sichtbar – Reiter Prüfen ist auf Windows Server gemessen.** Nebenbefund: der Server darf ins Internet. Für „Node herunterladen" deshalb ein zweiter Weg über `Invoke-WebRequest` (nimmt die Windows-Proxy-Einstellung mit, `curl.exe` nicht) plus Größenprüfung der ZIP; **Node-Download GEMESSEN 15:31: 35 MB in 36 s über `curl.exe`, Entpacken 6 s, Prüfen zeigt Node grün v22.23.3.** Vor dem Einrichten zwei Absicherungen: (1) `ExecutionTimeLimit` wird nach dem Anlegen direkt auf `PT0S` gesetzt (ab Windows 10/Server 2016 wird die Null-Zeitspanne verworfen und die Aufgabe nach dem Vorgabe-Limit von 3 Tagen beendet – bekannter Haken); (2) Schritt 1b prüft über die SID S-1-5-18, ob SYSTEM Schreibrecht auf `C:\BTA` hat, und setzt es sonst per `icacls` – die Aufgabe läuft als SYSTEM. **Gemessen hier:** die vom Werkzeug erzeugte `einstellungen.json` (Funktion `Baue-Einstellungen` unter PowerShell 7 ausgeführt, Pfade auf einen Testordner umgebogen) bringt den echten `dienst.js` hoch – beide Datenbanken angelegt, `/api/status` antwortet mit Fassung 0.1.0. **EINRICHTEN GEMESSEN 30.09., 15:43 (Roberto, als serviceBTA): Vorschau 15:37 ohne Befund (SYSTEM hat Schreibrecht), Einrichten sechs Schritte in 3 s, Dienst antwortete 1 s nach dem Start, Status-Seite im Browser, keine Fehler – der BTA-Cockpit-Dienst 0.1.0 läuft auf `v-btacockpit-01` mit zwei leeren Datenbanken und startet mit dem Server.** Nebenfund: Status-Seite zeigte Weltzeit (13:43 statt 15:43) → Dienst zeigt jetzt Serverzeit (A14 prüft es), kommt beim nächsten „Einrichten" mit. **Status von Robertos PC GEMESSEN 15:48** (`http://v-btacockpit-01:8765/status` im Chrome – Firewall-Regel und Name funktionieren). **Aufgabenplanung GEPRÜFT 15:55:** kein Zeitlimit (die `PT0S`-Nachbesserung greift), Neustart 1 min / 3-mal, SYSTEM, unabhängig von der Anmeldung. **„Sicherung jetzt" GEMESSEN 15:57:** je Standort Datenbank-Kopie 64 kB + 2 Exporte, sechs Dateien. Nebenfund: Sicherungsname in Weltzeit (`13-57`) → Dienst stempelt Protokoll, Sicherungsnamen und Tageswechsel jetzt in Serverzeit (A12 prüft mit TZ=Europe/Berlin; Rot-Nachweis gegen den alten Stand). **RÜCKWEG GEÜBT 16:01 (Soendgen-Sicherung): 6 s vom Klick bis zum laufenden Dienst – Dienst gestoppt, heutige Datenbank als `cockpit.vor-rueckweg-…sqlite` aufgehoben, Sicherung eingespielt, Dienst neu gestartet, Stand Version 0.** Damit sind die Nachweise von Etappe A erbracht (Bauplan Abschnitt 8); Werkstatt-PC-Aufruf am 30.09. bestätigt. **ETAPPE B – IMPORT GEBAUT 30.09. (Dienst 0.2.0, Werkzeug-Reiter Import; Lauf auf dem Server steht aus):** (1) Dienst: `?nurPruefen=1` zählt (neu/geändert/unverändert/Löschliste/Einstellungen/ohne Kennung), schreibt nichts (B1); **Standort-Wächter** – die Datei trägt „standort“, eine Scheurich-Datei in Soendgen wird mit 400 abgewiesen (B2), `erzwingen=1` überschreibt; **Nachweis** – jeder Import liest sofort zurück und vergleicht Eintrag für Eintrag, Löschliste, Einstellungen (B3), der Vergleicher findet fünf gestellte Abweichungen (B4); Antwort mit Datei-Kopf und Stand vorher/nachher; BOM am Dateianfang wird geschluckt. (2) Werkzeug: Standort, zwei Dateipfade (W: vorbelegt, „…“ wählt), Fotos-Unterordner `Fotos` → `<Standort>\fotos` (nur fehlende/andere Größe), „Nur pruefen“ / „Import“ mit Rückfrage, Protokoll je Datei mit Zeiten, Meldung mit den Zahlen zum Kennkarten-Vergleich; Datei geht per `Invoke-RestMethod -InFile` unzerlegt zum Dienst. **GEMESSEN:** pruefe-dienst 28/28; Last 5/5 – Import 16.951 Einträge 545 ms, 31.845 in 1,5 s; PowerShell-Transport (pwsh 7, 2,8-MB-Datei MIT BOM): Vorschau 202 ms, Import 502 ms mit Nachweis 0 Abweichungen, zweiter Import 294 ms / 0 neu. **FUND dabei:** der erste Bau war 10× langsamer (Import 8,7 s, 71k 35 s) – Vergleicher quadratisch (je id die Liste abgesucht) und Lese-Durchgang außerhalb der Transaktion (17.000 Einzelabfragen mit eigenem Sperr-Aufwand); beides behoben, Last-Prüfstand hat es gezeigt. **Robertos Schritte:** 17a erledigt (0.2.0 läuft); 17b–17d (Vorschau, Import mit echtem W:-Stand, Wiederholung) **warten auf `W:`** – **AUSFALL `scheudc1` seit 30.09., 13:23** (IT-Rundmail: PSG_Gruppe u. a. nicht erreichbar) – die Werkstatt-Cockpits laufen auf dem örtlichen Spiegel, das Zusammenführen holt die Einträge beim Wiederverbinden nach; vor dem Import Kennkarte prüfen (**21:43 geprüft: 7.306 Einträge, keine Doppelten, keine Import-Reste – heil**). **Vorschau GEMESSEN 21:56 (Ersatzweg über `BTA-Programm\Installation`, weil `serviceBTA` `W:` nicht lesen darf):** Kalender 8.263 gelesen in 5,0 s, Störungen 7.567 in 4,8 s, 6 Fotos, nichts verändert. **FUND:** 8.263 ≠ Kennkarte 7.306 – die Datei enthält Verlauf (`log|`) und Einstellungen (`config|`) als eigene Zeilen; Dienst 0.2.1 zählt jetzt wie die Kennkarte (fachlich getrennt von Verlauf/Einstellungen in Vorschau, Meldung, Status-Seite; B1/B3 prüfen es). **Vorschau mit 0.2.1 (22:06): 7.306 fachlich = Kennkarte EXAKT, 942 Verlauf, 15 Einstellungen; Störungen 2.931 fachlich, 4.621 Verlauf. ERSTER ECHTER IMPORT 22:08: 12,2 s, beide Nachweise 0 Abweichungen, 6 Fotos.** **FUND:** danach 7.298 statt 7.306 fachlich – acht Einträge stehen in Datei UND Löschliste (nach dem Löschen neu angelegt); die App lässt den Zeitstempel entscheiden, der Dienst ließ die Löschliste gewinnen → **0.2.2 übernimmt die App-Regel** (Löschmarke ≥ updatedAt = gelöscht, sonst lebt der Eintrag; verworfene und wiederbelebte Einträge werden gezählt; B5, 29/29). **ZWEITER IMPORT MIT 0.2.2 (22:15, 11 s): 8 neu, 8.255 unverändert, „8 nach Löschung neu angelegt (leben)“, Nachweis 0 → 7.306 / 2.931 fachlich = Kennkarte; Störungen reiner Wiederholungsimport (0 neu, Version unverändert). ETAPPE B ERBRACHT.**

**ETAPPE C – APP AM SERVER, ERSTER STAND GEBAUT (30.09. nachts):** neue Speicherschicht `app/src/server-client.js` (Bauplan Abschnitt 2) – dieselben Methoden und Ereignisse wie die Datei-Fassung, dahinter der Dienst: örtlicher Spiegel in IndexedDB (nicht der 5-MB-Zwischenspeicher), beim Start nur das Delta seit der gemerkten Version, Speichern als Bündel mit Basis-Version, 409 → Zeitstempel-Regel wie heute und Kollisions-Hinweis SOFORT, Live-Meldung per SSE statt 30-s-Abgleich, Warteschlange in IndexedDB bei Server-Ausfall (weiterarbeiten, später senden), Werkstatt-Schlüssel im Kopf jeder schreibenden Anfrage (Lücke 1: Dienst weist ohne/falsch mit 401 ab, Lesen frei). Umschalter in `sharedfile.js`: Server-Adresse aus `/app/`-Auslieferung, `?server=…` oder gemerkt → sonst Datei wie bisher (kein Verhalten der W:-Fassung geändert; `baueVerlauf` auf Modul-Ebene gehoben, damit beide Wege dieselben Verlaufszeilen schreiben). `storage.js` liest den Bestand im Server-Betrieb aus dem Spiegel. **Prüfstand `tests/server/pruefe-app-am-server.js` (gebaute App im echten Chromium gegen den echten Dienst) 10/10:** Start 117 ms bis der Spiegel steht (30 Einträge), Speichern mit Verlaufszeile auf dem Server, Live ins zweite Fenster in 5 ms, 409-Konflikt (jüngere fremde Fassung bleibt, Hinweis sofort), Server weg → Warteschlange + rote Meldung → Server da → in 3 s geleert + grüne Meldung, ohne Schlüssel 401 mit Meldung, Störberichte denselben Weg, Neustart ohne Server aus dem Spiegel (32 Einträge). pruefe-dienst 30/30 (B6 Schlüssel). **ZWEITER STAND ETAPPE C (30.09. spät, Dienst 0.3.0):** (1) **Fotos über den Server** – `POST/GET/DELETE /api/<standort>/fotos/<name>` (nur schlichte Dateinamen, Zwischendatei + Umbenennen, Schlüssel Pflicht beim Schreiben; F1), Speicherschicht `fotoSpeichern` mit Kontroll-Lesung wie die Datei-Fassung, `fotoLesen`/`fotoLoeschen` (C10) – der Foto-Weg am Störbericht und am Zettel ist im Server-Betrieb wieder da; (2) **Server-Karte** im Dialog „Gemeinsame Datei“: Adresse, Kalender-/Störberichte-Version, Einträge, letzte Antwort, wartende Änderungen, Werkstatt-Schlüssel eintragen, „Jetzt abgleichen“, Status-Seite (C11; keine Datei-Knöpfe mehr im Server-Betrieb); (3) **Sicherungs-Ampel**: der Dienst kennt die jüngste Sicherung nach einem Neustart aus dem Ordner (A12b), das Werkzeug zeigt als neunte Ampel „Letzte Sicherung jünger als 26 h“ (rot ab 26 h, gelb ohne); (4) grüne Meldung „Server wieder erreichbar“ binnen 3 s nach einem Ausfall – SSE-„hallo“ gleicht sofort ab (C12); (5) **`LIESMICH-NOTFALL.txt`** auf dem Stick (wo die Daten liegen, Dienst prüfen/von Hand starten, Sicherung ohne Werkzeug zurückspielen, Rückweg zur Datei-Fassung über `export.json`, Rechner ohne Server, wen fragen). Damit sind die drei Lücken aus Bauplan Abschnitt 12 geschlossen. pruefe-dienst 32/32, pruefe-app-am-server 15/15, **volle Suite gegen diesen Bau 95/95 (1.667 Prüfungen, 30.09. spät)**. **DRITTER STAND (30.09. nachts): Hülle und Rechner-Werkzeug auf dem Server-Weg.** `programm/main.js`: steht `programm:server-url` in den gemerkten Einstellungen, lädt das Programm `http://<server>/app/` (Schlüssel einmal über die Adresse, die App merkt ihn und nimmt ihn heraus); fällt der Server aus, kommt eine Warteseite, die alle 10 s von selbst neu versucht. **Echtes Electron gemessen (pruefe-programm 41/41):** App vom Dienst mit drei Einträgen, Schlüssel gemerkt, Dienst weg → Warteseite, Dienst da → App zurück. Rechner-Werkzeug (Wartung): „Server-Weg einschalten“ (prüft erst `/api/status`, schreibt Adresse + Schlüssel in die gemerkten Einstellungen, Sicherung daneben) und „Server-Weg ausschalten (zurück zur Datei)“ – am Umschalttag ist jeder Rechner damit ein Klick; auf Windows ungemessen. Die Programm-ZIP muss dafür neu gebaut werden (main.js) – Robertos Release-Handgriff. **01.10.: NEUER SERVER (andere Adresse, einmalig, bleibt Robertos).** Werkzeug angepasst: „Einrichten“ legt als Schritt 0 die Grundlage selbst an (Ordner, fünf Gruppen, Mitglieder aus SERVER-AUFBAU Schritt 4, icacls-Rechte aus Schritt 3/3c, Freigabe `BTA`) – kein Handbetrieb mehr wie am 29.09.; der Servername steht nirgends mehr fest (Server-Werkzeug schreibt `05-Server\server-adresse.txt`, Rechner-Werkzeug liest die Vorgabe von dort, Zettel mit Platzhalter). Daten werden nicht umgezogen, sondern neu von W: importiert. Ablauf N1–N6 in SERVER-AUFBAU. Auf Windows ungemessen. **Noch offen in C:** Entschlackung der Datei-Bausteine (nach D); **Volle Härtetest-Suite gegen den neuen Bau (30.09., 23:30): 95/95, 1.667 Einzelprüfungen, kein Rot, kein UMGEBUNG – der Datei-Weg ist unverändert.** **Robertos erster Blick 22:38: das Cockpit kommt vom Server (`/app/`) mit dem echten Bestand.** FUND dabei: Anmelden tat nichts – unter `http://` ohne Zertifikat fehlt `crypto.subtle` (kein „sicherer Kontext“), die Kennwort-Prüfung brach stumm ab → `sha256.js` (JavaScript-SHA-256, identische Hex-Ausgabe, C9a vergleicht mit Node; C9b meldet sich ohne `crypto.subtle` über den Dialog an; 12/12). **Robertos Testbetrieb 22:48–22:51: Anmeldung klappt, Zettel „Servertest“ steht im zweiten Tab sofort, Status-Seite Version 6 / 7.307 Einträge / 4 Lauscher, keine Fehler – der Kern von Etappe C läuft im Firmennetz.** Der Ausfall ist der Beleg für Leitsatz 1 des Bauplans: der Kalender hängt heute an einem Server, den Roberto nicht in der Hand hat. Danach offen in A: Einrichten, Status von einem Werkstatt-PC, Rückweg protokollieren (SERVER-AUFBAU Schritte 12–15).

## Drei Lücken aus Robertos Frage „richtiges Programm, zukunftssicher?" (30.09. abends; Bauplan Abschnitt 12)

- [ ] **Werkstatt-Schlüssel für die Schnittstelle (Etappe C):** Port 8765 antwortet heute jedem im Firmennetz – die NTFS-Gruppen schützen nur die Dateien. Gemeinsames Geheimnis aus der App-Konfiguration im Kopf jeder Anfrage; Dienst weist Schreiben ohne Schlüssel mit 401 ab (Rot-Nachweis-Test). Stufe 2 (Windows-Konto) bleibt der spätere saubere Weg.
- [ ] **Sicherungs-Ampel + Cockpit-Leiste:** Prüfen bekommt „letzte Sicherung jünger als 26 h" (aus `/api/status`); das Cockpit (Etappe C) eine Leiste „Server nicht erreichbar – arbeite örtlich weiter". Mail/Teams-Alarm nur mit Postausgang der IT.
- [ ] **`LIESMICH-NOTFALL.txt` auf dem Stick:** wo die Daten liegen, Rückweg ohne Werkzeug (Datei kopieren), Export ins heutige JSON-Format (`/api/<standort>/export.json?bereich=…`), Dienst von Hand starten (`node.exe --no-warnings dienst.js einstellungen.json`), wen man fragt.

## Eigener Server (Robertos Nachricht vom 29.09.: „eigenen Server mit 300 GB von der IT bekommen, ich bin dort Admin – was für Vorteile hat das?")

Bild: Windows Server `v-btacockpit-01` (Server-Manager, Rolle Datei-/Speicherdienste, TeamViewer, Chrome), Freigabe `\\v-btacockpit-01\BTA` (im Explorer auch als `BTA (\\10.253.100.31) (M:)`) mit den Ordnern **BTA-Formwerk, BTA-Scheurich, BTA-Soendgen** (angelegt 28./29.09.). Roberto ist Admin auf dem Server. Einschätzung im Chat vom 29.09. gegeben; Entscheidung offen.

- [ ] **Stufe 1 – ohne neue Software, diese Woche (Robertos Handgriffe, ich liefere Anleitungen):**
      (1) **Schattenkopien** auf dem Datenlaufwerk einschalten (Vorgängerversionen im Explorer für jeden Kollegen, mehrmals täglich) + Aufgabenplanung: nächtliche Kopie der JSON-Dateien in einen Sicherungs-Ordner mit Datum – ersetzt die Rechner-Sicherungen als erstes Netz.
      (2) **NTFS-Rechte selbst setzen:** Datenordner je Standort Lesen/Schreiben für die Werkstatt-Gruppe, App-/Update-Ordner NUR Roberto (+ Vertreter) – schließt den Sicherheitspunkt „Schreibrecht auf den App-Ordner eng fassen" ohne IT-Anfrage.
      (3) **Virenscanner-Ausnahme** für den Datenordner prüfen (EPERM-Verdacht aus Punkt 22) – als Admin sichtbar/einstellbar, sofern die Firmen-Richtlinie es zulässt.
      (4) **Umzug der Daten + Update-Ordner** nach `\\v-btacockpit-01\BTA\BTA-Scheurich` – EINMAL, sauber: Datei kopieren, Stick-Einstellungen/Werkzeug-Vorgabe auf den neuen Pfad, je Rechner Werkzeug → „Pfade speichern". Gefahr wie am 03.08. (leere Datei): erst Kennkarte prüfen (7.285 Einträge), dann alte Datei umbenennen, nie zwei lebende Kopien.
      (5) **Komplettpaket auf den Server** statt GitHub (kein Internet, kein öffentliches Repo nötig): Werkzeug bekommt „Weg 0 = Server-Freigabe" vor dem Release – kleiner Bau.
      (6) **Sitzungen/geöffnete Dateien** im Server-Manager (Freigabe- und Speicherverwaltung) zeigen, welcher Rechner die JSON gerade hält – das Werkzeug für die „zweites Fenster"-Diagnose.
- [ ] **Stufe 2 – Server-Fassung des Cockpits (Bau, nach Freigabe, mit Messfahrt):** Ein kleiner Dienst auf dem Server (Node, als Windows-Dienst/Aufgabe, Roberto ist Admin) hält die Daten und liefert die App per HTTP im Firmennetz. Gewinn: EIN Schreiber (der Server) statt Datei-Schloss/Zwischendateien/EPERM; keine 5-MB-Grenze des örtlichen Spiegels (Nebenfund 29.09.: beide Dateien bei 4,6/4,3 MB); Handy-Fassung im WLAN ohne Dateizugriff; Leser-Monitor als Browser-Seite; Kollisions-Regeln zentral; die 71.000-je-Jahr-Frage löst sich serverseitig (Datenbank statt Ganzdatei). Preis: größter Umbau seit dem 10.09. (Speicherweg = API statt Datei, Programm bleibt als Hülle), HTTPS/Zertifikat und Hostname mit der IT, Server-Pflege (Patches, Sicherung des Servers selbst) klären. Vorlage/Plan auf Zuruf.
- [ ] **Backend-Konzept** (Robertos Frage 29.09. abends: „Was wäre ein Must-have, ein richtiges Backend?") – ausgearbeitet in **[`doku/BACKEND-KONZEPT.md`](doku/BACKEND-KONZEPT.md)**: Ursachen-Tabelle der Störfälle (eine Wurzel: viele Schreiber, eine Datei), zehn Must-haves (ein Schreiber, Transaktionen, live statt 30 s, geprüfte Sicherung, klares Verhalten ohne Server, Anmeldung über das Windows-Konto, Status-Seite, Updates ohne Handgriff, Tempo, Parallelbetrieb), Preis und Risiken, Reihenfolge: erst Umzug plus zwei ruhige Wochen, dann Robertos Entscheidung, dann vier Etappen mit Nachweis.
- [x] **Geklärt (29.09.):** BTA-Formwerk „erstmal vergessen" (Ordner gelöscht); Umzug komplett, keine zwei Quellen.
- **Ungemessen:** Geschwindigkeit des neuen Servers gegenüber `scheudc1`. Die heutige Messung (Start 787 ms, Lesen 110 ms bei 4,6 MB) zeigt: das Laufwerk war nie der Engpass – ein Tempo-Gewinn durch den Umzug allein wäre klein; der Gewinn liegt bei Rechten, Sicherung, Diagnose und der Server-Fassung.

## Meeting vom 23.09. – Whiteboard und Flipchart (Vorab-Notiz aus dem Foto, Details folgen von Roberto)

Gelesen aus dem Foto, Unsicheres mit (?) markiert:

**Whiteboard – Skizze einer Übersicht („SIMPTRW"(?)):**
- Kopfzeile mit Kacheln: **Tagesplan** (Soll / Ist / #, To-do), **TPM-Effizienz
  Monat** (Soll / Ist / %), **Unfälle** (Total 2026 / Soll), **Backlog** (Uhr-
  Symbol, Soll), **Kosten** (Tabelle), Symbole Wartung(?) / Instandhaltung(?).
- Großer Block **Tagesplan: Datum – R+I, PitStop, To-do** mit „Neue Störung(?)".
- Darunter drei Kästen: **Schwarzes Brett SK**, **techn. Einkauf SK**
  (# Bedarfsmeldungen; Backlog > 48 h #, > 7 Tage #, > 14 Tage #;
  # Bestellungen / Lieferungen: # offen, # überfällig), **Personal SK**
  (FS / SS / NS = Früh-, Spät-, Nachtschicht).

**Flipchart „Nächste Schritte":**
- ☐ RC: Teams / Claude / BTA-Programm(?) … · ☐ RC … Projektteam
- ☐ Bildschirm Werkstatt erarbeiten – 1.10. – RC
- ☐ PSG / IT: Informationsportal BTA, 100 GB – SK (Core-Team: Roberto,
  Thomas, Stefan, Toni, Paul, Alex)
- ☐ SK Programm · ☐ SK Verwalter · ☐ Nächste Schritte:
  – Bildschirm Werkstatt (%) – Schichtberichte (I, T, A) – TPM (Stefan Lott)
  – Schichtplan (Th. Saedy) – Berichtsfunktionen – techn. Einkauf (Toni / Paul)

**Robertos Erklärung (23.09., nach dem Foto):** Das Whiteboard links ist die
Übersicht für Leser und Bearbeiter – und zugleich die Anzeige des
Werkstattmonitors. Neue Kacheln oben, von links: **To-do-Punkte** (Soll/
Ist mit Tacho bzw. Halbkreis), **TPM-Monatseffizienz**, **Unfälle Total
Jahr**, **Backlog-Statistik** (nur Prozent, live als Tacho), **Kosten**
(Prozent des in diesem Jahr Ausgegebenen – braucht wie der Einkauf noch
Abstimmung). Die **Terminübersicht (Tagesplan) wandert nach oben**, **Heute
da nach unten**; die Pinnwand heißt dort **Schwarzes Brett**; neu ist eine
**große Kachel mit Statistiken des technischen Einkaufs**. Vorlagen U1–U6
geschickt (`mock-uebersicht.html`): U1 Whiteboard 1:1, U2 Monitor dunkel,
U3 Tagesplan als Säule je Schicht, U4 Halbkreis-Wand, U5 Schicht zuerst mit
großer Einkauf-Kachel, U6 Ampel-Zeile. Robertos Rückmeldung: „Gefällt mir,
aber Halbkreise statt Tacho" → alle Vorlagen auf die Cockpit-Halbkreise
(`HalbkreisQuote`) umgestellt und vier weitere geschickt: U7 zwei
Kennzahl-Reihen + Wochenblick Mo–Fr, U8 Monitor blättert alle 20 s zwischen
drei Seiten (Halbkreis-Reihe bleibt stehen), U9 Anlagen-Wand (Farbkachel je
Anlage), U10 Zeitleiste des Tages 06–22 Uhr mit „jetzt"-Linie.
**Entscheidung Roberto (23.09.): U1 Whiteboard.** Nachbesserung gewünscht
und im Mockup umgesetzt: alle fünf Kacheln gleich aufgebaut und zentriert –
Titel oben, großer Halbkreis mit der Prozentzahl in der Mitte, Soll/Ist
(bzw. Ziel/Tage, Erledigt/Gesamt, Budget-Hinweis) darunter, gleiche
Schriftgrößen. Zweite Runde („kleiner, mehr Harmonie"): Kachelhöhe von
158 auf 124 px, eine Schriftskala für die ganze Seite (Titel 10 px,
Nebenzeile 11/13 px, Prozent 16 px, Kopfzeile und Blocktitel gleich),
Abstände im 6-px-Raster. Robertos „Bauen" (23.09.) → **GEBAUT 23.09.**
(harte-85, 28 Prüfungen):
- Vorlage **„Whiteboard"** in den Layout-Vorlagen (Rechner) und als
  Gruppen-Vorlage („Whiteboard anlegen" / „Auf Whiteboard setzen" für Leser
  und Bearbeiter). Feste Kachel-Kennungen `k-wb…`, damit jeder Rechner
  dieselben Kacheln meint.
- Neue Kennzahlen im Katalog: **To-dos Soll/Ist** (Soll = To-dos mit Frist im
  Zeitraum, Ist = erledigt), **Backlog erledigt (live)** (Rechnung wie der
  Berichte-Score, nur als Erledigt-Anteil), **Unfälle im Jahr** (Datumsliste
  im ⚙ Regeln & Listen → Sicherheit; Tage unfallfrei), **Kosten vom
  Jahresbudget** (Budget/Ausgegeben/Stand im ⚙ → Kosten & Budget; ohne
  Budget „Abstimmung Einkauf"). TPM-Quote heißt jetzt **TPM-Effizienz** und
  zeigt Soll/Ist unter dem Bogen.
- Layout-Feld **zeileUnten** („Whiteboard-Zeile"): Tagesliste in voller
  Breite, darunter Abschnitt „Untere Zeile" mit Pinnwand · Technischer Einkauf
  · Heute da. Neuer Baustein **einkauf** (bei bestehenden Layouts AUS – ein
  Update zaubert keine Kachel auf fremde Rechner; Bestandsschutz in harte-85
  D1). Einkauf-Kachel rechnet aus den Störberichten (Bedarf / bestellt /
  > 7 Tage / eingetroffen 30 Tage), Fußzeile nennt die offene Abstimmung.
- Alle Zahl- und Halbkreis-Kacheln: Titel oben, mittig, Halbkreis in
  Kopf-Form größer (100 px) – die Kennzahlen-Reihe füllt die Breite nach
  Kachelzahl (auto-fit), bei sieben Kacheln wie bisher sieben Spalten
  (harte-40 misst weiter sieben). Bewusst ohne CSS-Großschreibung der Titel:
  innerText trüge sie mit, harte-75 liest „Heute fällig" im Klartext.
- **Werkstattmonitor = Leser-Übersicht** (harte-86): Häkchen „Monitor zeigt
  die Übersicht (Tafel)" im ⚙ → Monitor (`config.monitor.uebersicht`, aus im
  Standard, harte-64 zählt weiter sieben Karten-Häkchen). Angehakt zeigt der
  Monitor die Leser-Vorlage mit schmaler Tafel-Leiste (Uhr/Datum/Schicht/
  Beenden) statt Menüleiste; Störungs-Laufband und Pinnwand-Laufschrift
  unten fest; ESC zurück. Damit ist „Bildschirm Werkstatt bis 1.10." vom
  Flipchart technisch da – Roberto muss nur die Leser-Vorlage auf Whiteboard
  setzen und das Häkchen setzen.
- **Nachweis gesamt (23.09., endgültiger Bau):** volle Suite 78/78 grün.

**Robertos Nachbesserungen vom 24.09. – GEBAUT:**
- **Kachel-Größe ziehen** (harte-87, 19 Prüfungen): Ecke wie an den Pop-outs
  (`SchwebeFenster`), rastet auf Spalten (1–4) und Reihen (1–3) des Rasters,
  Nachbarn rücken nach; `kachelDef.breite/hoehe`, Hülle mit grid-span,
  Inhalt skaliert mit der Höhe (`kachelSkala`); Chips „Größe" im ▾-Menü,
  Spalte „Größe" in der Zahnrad-Tabelle (auch Gruppen-Vorlagen). Alte
  Layouts lesen sich als 1×1, Unsinn wird geklemmt.
- **Termin-Archiv als Aufklapper** (harte-88): eine Zeile sammelt
  Liegengebliebenes (rotes Schild) und Archiv (> 1 Woche, < 30 Tage), Klick
  klappt die Termine darunter auf; der Dialog ist weg. harte-55 läuft
  unverändert (gleiche Kennungen).
- **Abstände**: Hauptzeile mit `mb-4`, Pinnwand in der unteren Zeile in
  derselben weißen Karte wie Einkauf und Heute da (harte-88 A5 misst).
- **Kopfzeile nur Verwalter** (harte-89): Drucken, Auge, Zahnrad, Monitor,
  Import/Export nur für `istVerwalter`; Bearbeiter/Leser behalten Ordner und
  Abmelden; `NUR_VERWALTER_AKTIONEN` drückt DRUCKEN/MONITOR/DATEN/ZAHNRAD in
  jeder Matrix auf „aus", die Tabelle zeigt „nur Verwalter (fest)".
  harte-75 A4 und harte-78 (3)/(6) entsprechend umgestellt. Folge: der
  Nachtmodus ist für Bearbeiter/Leser nur noch über die Geräte-Automatik
  (Verwalter stellt sie) erreichbar – bei Bedarf ein eigener Knopf im Ordner-
  Menü, Roberto entscheidet.
- **Nachweis gesamt (24.09., endgültiger Bau):** volle Suite 79/81 im ersten
  Lauf – harte-4 war ein Zeitläufer (allein grün), harte-68 S4b las den
  liegengebliebenen Alt-Eintrag aus der Tagesliste und klappt jetzt zuerst
  das Termin-Archiv auf; danach beide grün → **81/81**.

**Baukasten (Robertos Richtung vom 24.09.) – Bilder B1–B4 gezeigt, Roberto:
„als Block verschiebbar, die Anordnungen lege ich dann später fest". Stufe 1
GEBAUT 24.09.:** `layout.bausteine` = [{id, breite}] im 12er-Raster
(`BAUKASTEN_BEREICHE`, Breiten 3–12), Migration `bausteineAusAlt` aus
reihenfolge/tausch/zeileUnten, Rückweg `reihenfolgeAusBausteinen` für ältere
Stände; Rahmen-Art „baustein" mit Ecke (`bausteinGroesseZiehen`), ▾-Chips,
Zahnrad-Liste „Bausteine"; CSS `.wk-baukasten` stellt unter 880 px alles
untereinander. harte-75/85/86/87/88 nachgezogen, harte-90 neu. Die alten
Felder tausch/zeileUnten bleiben nur zum Übersetzen. Die drei Stufen:
1. **Bereiche wie Kacheln:** Tagesliste, Pinnwand, Einkauf, Heute da,
   Störungen bekommen dieselbe Zieh-Ecke und dieselben Größen-Chips (Breite in
   Spalten eines 4er-Rasters, Höhe frei) – statt der festen Zeilen
   (Hauptzeile/untere Zeile) EIN Raster für alles, Reihenfolge per Ziehen wie
   heute. Whiteboard-Vorlage bleibt als fertige Anordnung.
2. **Inhalt je Bereich wählbar:** ▾ am Bereich wie an der Kachel – z. B.
   Tagesliste „nur Termine / mit Personen / mit Liegengebliebenem", Pinnwand
   „nur Alle-Zettel / alle", Einkauf „Zahlen / Liste".
3. **Bausteine hinzufügen:** „+ Bereich hinzufügen" wie „+ Kachel" – zweite
   Pinnwand, zweite Kennzahlen-Reihe, freier Text, Link-Kachel.
Aufwand grob: Stufe 1 ein Tag mit Tests (Umbau der Abschnitts-Logik,
harte-75/84/85/87 anpassen), Stufe 2 ein halber Tag, Stufe 3 ein halber Tag.
- Umbenennung „Pinnwand" → „Schwarzes Brett" nicht gemacht: der Name steckt
  in Tests und Anleitung, Roberto meinte „die Pinnwand ist das Schwarze
  Brett" – keine Umbenennung verlangt. Bei Bedarf ein Nachmittag.

Noch nicht gebaut (Vorschlag, nicht beauftragt): Backlog-Alter (> 48 h / > 7 /
> 14 Tage) als Kennzahl, Bereich Einkauf (E1–E5).

## Technischer Einkauf (Robertos Meeting vom 23.09.) – Vorlagen geschickt, Entscheidung offen

Ausgangslage im Programm: Störberichte haben „Ersatzteile" + Haken
„nachbestellt" + „eingetroffen", dazu die Liste offener Nachbestellungen
und die Kostenstellen-Liste. Fünf Vorlagen E1–E5 (Scratchpad
`mock-einkauf.html`, Bilder im Chat):

- [ ] **E1 Bedarfsliste:** Bedarf entsteht an Störung, Arbeit oder Zettel
      (Teil, Menge, Anlage, Grund, Melder, Dringlichkeit „Anlage steht");
      eine Liste mit Weg Bedarf → Angefragt → Bestellt → Geliefert →
      Eingebaut, Status als Chip auch im Störbericht.
- [ ] **E2 Spalten (Kanban):** dieselben Bedarfe als Karten, Einkäufer
      schiebt nach rechts; „Geliefert" legt Pinnwand-Zettel für den Melder an.
- [ ] **E3 Bestellanforderung:** ausgewählte Bedarfe → A4-Blatt (Nr. BA-…,
      Kostenstelle, Positionen mit Hersteller-Nr., Unterschriften) oder
      Excel/CSV für SAP/zentralen Einkauf, „Als Text" für die Lieferanten-Mail.
- [ ] **E4 Bestellvorlagen + Artikelkartei:** wiederkehrende Bestellungen
      (Verbrauchsmaterial monatlich, PitStop-Verschleißset, Lager-Minimum)
      per Klick; Kartei mit Hersteller-Nr., Lieferant, Lieferzeit, letzter
      Preis, Lagerort/Mindestbestand, Historie je Anlage (Anlagen-Akte
      Reiter „Ersatzteile" mit „nochmal bestellen").
- [ ] **E5 Einkäufer-Sicht:** Benutzergruppe „Einkauf" mit eigener
      Übersicht (Kacheln offene Bedarfe/dringend, bestellt/nächste Lieferung,
      Bestellwert Monat), Rückfrage-Faden am Bedarf, Rechte über die Matrix.
- [ ] **Offene Fragen:** eigene JSON „werkstatt-einkauf.json" wie die
      Störungen (Einkauf arbeitet werkstattübergreifend Scheurich + Soendgen)?
      Preise pflegen ja/nein? Wer legt Artikel an (Werkstatt oder Einkauf)?
      Anbindung SAP nur per Excel-Export (keine IT nötig)?

## Großer Umbau in Schritten (Robertos Auftrag vom 23.09.) – Vorlagen geschickt, Bau nach Freigabe je Schritt

Robertos Ansage: „sehr langsam, Schritt für Schritt, übersichtlich – bei
Fragen fragen, erst Vorlagen zeigen". Vorlagen (Bildschirmfotos) am 23.09.
im Chat; Bauskripte im Sitzungs-Scratchpad (`mock-*.html`).

- [ ] **Schritt 1 – Termin-Kachel mit Anwesenden noch einmal wählen:** die
      fünf Vorlagen V1–V5 erneut gezeigt (V2 Dropdown ist gebaut), dazu neu
      V6 (zwei Spalten: Termine links, alle Anwesenden mit Punkten rechts)
      und V7 (Personen-Karten mit Fortschrittsbalken). Roberto wählt.
- [ ] **Schritt 2 – Backlog wird To-do:** ein Datensatz „Punkt" statt
      ARBEIT + TODO getrennt; ein Dialog „Neuer Punkt" (Aufgabe / Arbeit an
      einer Anlage) mit Anlage, Anlagenteil, Gewerk, Priorität, Person,
      Frist, Plan-Tag, Azubi/Stillstand/Ersatzteil, Bemerkung, Fotos
      (Vorlage P1). Bereich To-dos mit Reitern Offen / Vorrat (= bisheriger
      Backlog, ausblendbar, nicht gelöscht) / Nach Anlage / Meine /
      Erledigt (P2, P3). Alle Kombis bleiben: Ziehen in den Wochenplan,
      Anlagen-Akte, Störung → als To-do, Pinnwand → zum To-do, Suche,
      Übersicht-Kachel, Rechte-Matrix (BACKLOG-Zeile wird „Vorrat"). Alte
      Bestände (ARBEIT-Einträge) werden beim Laden verlustfrei als Punkte
      gelesen – nichts wird umgeschrieben, bis der Umbau steht.
- [x] **Schritt 3 – Pinnwand (als Erstes gebaut, 23.09.):** Roberto wählte
      Vorlage Z3, wollte aber „alles in einem Dropdown mit Symbolen" und als
      Standard die Gruppe **Nur Verwalter**. Gebaut: Dropdown „Sichtbar für"
      mit 🛡 Nur Verwalter (Standard) · ✏️ Bearbeiter & Verwalter · 👥 Alle
      (auch Leser) · 🔒 Nur ich · 👤 Bestimmte Personen (Benutzer als
      ankreuzbare Chips, Anpinnen erst nach dem Ankreuzen); Gruppen gelten
      aufwärts (Verwalter sieht alles, was Bearbeiter sehen), „Nur ich" und
      „Bestimmte Personen" sieht außer den Angekreuzten nur der Verfasser –
      auch kein Verwalter. Farbe (7 Töne) beim Schreiben und nachträglich am
      Zettel, Sichtbarkeit nachträglich per Dropdown am Zettel (nur Verfasser
      oder Verwalter). **Gültig bis** (Tag): danach hängt sich der Zettel ab,
      bleibt über „N abgelaufene Zettel · anzeigen" einsehbar. Jeder Zettel
      trägt oben rechts sein Schild (z. B. „👤 Max"). Monitor-Laufband und
      Übergabeblatt zeigen **nur „Alle"-Zettel** und nichts Abgelaufenes.
      Auge-Simulation (Leser/Bearbeiter) zeigt genau deren Sicht. Alte
      Zettel: veröffentlicht = Alle, sonst Bearbeiter & Verwalter; das Feld
      `veroeffentlicht` wird für ältere Programmstände mitgeführt.
      Nachweis harte-82 (25 Prüfungen), harte-58 nur im Locator angepasst.
      **Nachtrag (Robertos Rückmeldung zum ersten Stand):** Die Bearbeiter-
      Knöpfe machten die Wand unruhig – jetzt stecken sie hinter EINEM
      ⋯-Knopf je Zettel (Zur Arbeit, 📌, 📺, ×, Sichtbarkeit, Farbe); auf
      der Wand bleiben nur Schild, Text, Verfasser und stille Marken 📌/📺.
- [x] **Schritt 4 – Kachel-Inhalt wählen (GEBAUT 23.09., Robertos Wahl K1 + K4 + K5):**
      ▾-Menü je Kachel im Anordnen-Modus (gruppiert, Darstellung und Zeitraum
      als Chips), 20 Kennzahlen im Katalog, fünf Darstellungen (Zahl,
      Halbkreis, Verlauf, Ampel, Top 3), „+ Kachel hinzufügen", Tabelle im
      Zahnrad mit Reitern Dieser Rechner / Leser / Bearbeiter (Gruppen-
      Vorlagen in der gemeinsamen Datei, `config.uebersichtVorlagen`; das
      Auge zeigt die Gruppen-Vorlage). Alte Layouts („zahlen") lesen sich
      weiter. Nachweis harte-84; harte-75 auf sieben Kachel-Rahmen angepasst.
      Ursprünglicher Plan: im Anordnen-Modus je
      Kennzahl-Kachel ein ▾ mit allen Kennzahlen, die das Cockpit rechnet
      (Termine, Quoten TPM/PitStop/R+I Monat/Jahr, Störungen 30 Tage,
      Ausfallzeit, Anlage mit den meisten Störungen, To-dos, Erledigt diese
      Woche, Stunden diese Woche, Jetzt da, OEE, Uhr, nächster PitStop,
      freier Text) plus „+ Kachel hinzufügen" (Vorlage K1).
- [x] **Schritt 5 – Gruppen-Vorlagen der Übersicht (mit Schritt 4 gebaut, 23.09.; offen bleibt nur das Zurückholen ausgeblendeter Bereiche und Funktionen per +-Chip, das kommt mit dem To-do-Umbau):** Anordnen-Leiste mit
      „Ich gestalte: diesen Rechner | Leser-Übersicht | Bearbeiter-
      Übersicht" – die Gruppen-Vorlage liegt in der gemeinsamen Datei und
      gilt für alle Rechner der Gruppe ohne eigene Anordnung; Zusammenspiel
      mit Rechte-Tabelle (darf) und Rechner-Layout (weicht ab); ausgeblendete
      Kacheln/Bereiche/Funktionen als „+ Chips" zurückholbar (Vorlage K2).
- [ ] **Offene Fragen an Roberto (23.09.):** (a) Termin-Kachel: bei V2
      bleiben oder V6/V7? (b) Soll „Vorrat" als Reiter im To-do-Bereich
      leben oder als eigener Bereich, der nur ausgeblendet ist? (c) Pinnwand
      „bestimmte Person": Zettel auch für den Verfasser sichtbar (ja, so
      vorgesehen)? – **beantwortet 23.09.:** ja, der Verfasser sieht sie;
      (d) Reihenfolge der Schritte: Roberto begann mit der Pinnwand; die
      übrigen (Termin-Kachel, Kachel-Inhalt, Gruppen-Vorlagen, To-do)
      folgen je mit neuen Vorlagen vor dem Bau.

## Gedankenspiel „71.000 Einträge je Jahr statt je 15 Jahre" (Robertos Frage vom 21.09.)

Einschätzung auf Basis der Messfahrt vom 11.09. (71.084 Einträge, 15,2 MB):
Verbinden 3,1 s, Speichern 6,8 s, zwei Schreiber ~11–20 s, leichte Bereiche
0,1–0,9 s, datenreiche Bereiche 2–10 s, örtlicher Spiegel oberhalb ~5 MB
leer. Bei 71.000 je Jahr wäre das der Stand nach EINEM Jahr; nach drei
Jahren ~215.000 Einträge / ~45 MB (Hochrechnung, ungemessen). Das Modell
„eine Datei, bei jedem Abgleich ganz gelesen" trägt das nicht mehr. Die
Kandidaten in Reihenfolge des Nutzens, alle auf Zuruf – jeder mit
Vorher/Nachher-Messung und (bei Sync-Änderungen) mit Test, der ohne die
Änderung fehlschlägt:

- [x] **Abgleich-Kurzblick GEBAUT (21.09., Robertos „bau erstmal den
      Abgleich-Kurzblick"):** Der 30-Sekunden-Abgleich schaut zuerst nur auf
      Größe und Änderungszeit der Datei und liest den Inhalt nur bei
      Abweichung. Zwei Vorsichtsregeln: ohne bekannten Stand wird immer
      gelesen; eine Datei mit Änderungszeit jünger als 5 s wird immer
      gelesen (sekundengenaue Laufwerke, zwei Schreiber kurz nacheinander).
      Die Kennkarte wird erst nach gelungener Lesung übernommen – eine
      kaputte Datei bleibt so erkennbar (Heilung und Meldung wie bisher).
      Programm-Fassung: neue Brücken-Funktion `stat` (Größe + Zeit ohne
      Bytes); ältere Programm-Fassungen ohne `stat` lesen wie bisher voll
      – wirksam wird der Kurzblick dort erst mit der nächsten Programm-ZIP.
      **Robertos Info (21.09.): alle Rechner laufen nur noch als Programm**
      – die verteilte ZIP (`programm/verteilung/WC-Programm-*.teil`,
      USB-Stick `01-Programm`) stammt vom 31.08.; seither geänderter
      Programm-Rahmen: Vollbild-Schalter `--vollbild` (17.09.) und `stat`
      (21.09.). Der Kurzblick wirkt in der Werkstatt also ERST mit einer
      neuen Programm-ZIP → nächster Punkt.
- [x] **Neue Programm-ZIP 1.1 GEBAUT (21.09.):** `Werkstatt-Cockpit-Programm-
      win64.zip`, 115.557.118 Bytes (Electron 33.4.11), im Paket geprüft:
      `stat`-Handler, `stat` in der Brücke, Vollbild-Schalter, aktuelle
      App-HTML (Anwesende-Menü), Beispiel-Einstellungen mit Pfaden, symbol.ico.
      Teil-Dateien in `programm/verteilung/` (Teil 1 60.817.408 Bytes,
      Teil 2 54.739.710 Bytes, zusammengesetzt byte-gleich per SHA-256),
      Download-Zettel und Release-Anleitung auf v1.1 / 21.09. gestellt.
      Gemessen am ECHTEN Electron (`tests/pruefe-programm.js`, 35/35):
      Kurzblick über `stat`, drei Abgleiche ohne Inhalts-Lesung, fremde
      Änderung kommt an; Rot-Nachweis mit dem alten Rahmen: `stat` fehlt →
      rot. FUND dabei: `pruefe-programm` war seit der Werkstatt-Wahl
      (harte-68) beim Update-Balken rot, weil das frische Prüf-Profil erst
      die Werkstatt-Frage zeigte – die Prüfung wählt jetzt wie ein Kollege
      Scheurich; kein Fehler im Programm.
- [ ] **Robertos Handgriffe:** (1) Release v1.1 nach
      `programm/verteilung/RELEASE-ANLEITUNG.txt` anlegen (Komplettpaket +
      Programm-ZIP anhängen), (2) auf jedem Rechner den Programm-Ordner
      gegen den entpackten neuen tauschen – Daten und gemerkte Pfade bleiben
      im Profil. Erst danach wirkt der Kurzblick in der Werkstatt.
      Gilt für Hauptdatei UND Störberichte-Datei (gleicher Baustein).
      Härtetest harte-81 (15 Prüfungen, zählt die ECHTEN Inhalts-Lesungen);
      Rot-Nachweis gemessen: ohne Kurzblick 5 Lesungen bei 5 Abgleichen
      statt 0. Nicht gemessen: die Netzlast auf dem echten Laufwerk – die
      Rechnung (eine Lesung je Änderung statt zwei je Minute je Rechner)
      ist Hochrechnung.
- [ ] **Örtlicher Spiegel in IndexedDB statt localStorage:** die ~5-MB-
      Grenze ist heute schon überschritten; ohne Spiegel fehlt der
      Offline-Puffer („Laufwerk kurz weg") und der Vergleichsstand für die
      Notbremse. IndexedDB trägt hunderte MB.
- [ ] **Datei automatisch segmentieren:** kleine Arbeitsdatei (laufender
      Monat + alles Offene) plus abgeschlossene Monats-/Jahrgangsdateien,
      die nur bei Bedarf gelesen werden (Register, Auswertung, Suche).
      Das Jahres-Archiv von Hand hilft hier nicht, weil schon EIN Jahr zu
      groß ist. Größter Umbau, größter Gewinn: Speichern und Verbinden
      hängen dann an der Arbeitsdatei, nicht am Gesamtbestand.
- [ ] **Anhängen statt Neuschreiben (Journal):** je Speichervorgang nur
      die Änderung ans Dateiende, Verdichtung nachts/beim Start – Speichern
      bleibt konstant kurz statt mit der Datei zu wachsen.
- [ ] **Oberfläche:** Listen nur im sichtbaren Ausschnitt zeichnen
      (Störungen, Backlog, Zeiterfassung, Schichtplan), Ableitungen merken
      (`useMemo` statt Filter je Render), Standardansicht = laufendes Jahr.
      Steht bereits als „Bereichswechsel bei Vollbestand" offen.
- [ ] **Sicherungen ausdünnen:** 30 Stände + 14 Tages-Stände je Gerät sind
      bei 45 MB je Stand ~2 GB je Rechner – Delta-Sicherungen oder weniger
      Stände.
- [ ] **Messlatte vorab:** Messfahrt mit Jahresrate 71.000 im Generator
      (`tools/langzeit-daten.js`, Jahresrate ist Parameter) – erst messen,
      wo die Zeit je Vorgang steckt, dann bauen.

## Hauptpräsentation für beide Firmen (Robertos Auftrag vom 21.09.)

- [x] **Die Vorstellung vom 08.09. auf den heutigen Stand gebracht und als
      Hauptpräsentation für Scheurich UND Soendgen Keramik geführt:**
      `doku/BTA-Cockpit-Hauptpraesentation.pptx` (23 Folien, firmenneutral,
      drei Logos auf Titel und Schluss: Gruppe, Scheurich, SK – Robertos
      Nachschärfung: erst beide Werke zusammen bilden die Scheurich Group). Neu gegenüber dem 08.09.: Tagesliste mit Anwesenden,
      Schichtplan-Folie, Berichte-Folie, Rollen & Rechte mit Ansichts-
      Schalter, Personalisieren & Regeln, mehrere Werkstätten mit Gruppen-
      Verwalter; Zahlen auf den Suitenlauf vom 21.09. (79 Härtetests, 1.400+
      Einzelprüfungen, 71.084 Einträge). Alle Bildschirmfotos neu aus dem
      aktuellen Programm gezogen (`doku/hauptpraesentation/shots.js`), Bau
      mit `build.js`, Validierung bestanden, alle Folien gesichtet.
      Das alte `Werkstatt-Cockpit-Vorstellung.pptx` ist aus dem Ordner
      genommen (bleibt in der Git-Historie).
- [ ] **Roberto geht das Deck durch** – Änderungswünsche folienweise, jede
      Folie ist im Skript benannt (`// ===== 13 Rollen & Rechte`).
- [ ] **Offen:** Das 42er-Deck für den 22.09. zeigt den Stand vom 19.09.
      (ohne Rechte-Matrix, Personalisieren, Gruppen-Verwalter, Anwesende).
      Auf Zuruf mit denselben Bildern nachziehen.

## Vorstellung bei Soendgen Keramik am 22.09. (Robertos Auftrag vom 18.09.)

Termin Dienstag 22.09.2026, 10–13 Uhr, vier Personen (Werkstattleiter SK,
Betriebsleiter, Werkleiter SK). Ziel laut Roberto: Information und
Kennenlernen – kein Verkaufsgespräch. Deck liegt als
`doku/BTA-Cockpit-Vorstellung.pptx` (42 Folien, 7 Kapitel), Bauskripte
und Erklärung unter `doku/vorstellung-bta-cockpit/`.

- [ ] **Roberto geht das Deck komplett durch** (seine Ansage: „gehe ich sie
      komplett durch"). Änderungswünsche folienweise zurück – jede Folie ist
      im Skript einzeln benannt (`// ---- 3.4 Updates …`).
- [ ] **Echte Werkzeug-Screenshots einsetzen (optional):** Die drei
      Werkzeug-Bilder in Kapitel 5 sind aus der HTML-Vorlage gezeichnet,
      keine Windows-Aufnahmen. Ein Bild vom echten Fenster (Reiter
      Einrichten / Selbsttest / Wartung) kann 1:1 getauscht werden.
- [ ] **Live-Prompt am Ende vorbereiten:** Folie 36 kündigt an, dass
      Roberto vor Ort einen Auftrag schreibt. Sinnvoll: vorher einen
      kleinen, klar umrissenen Wunsch aussuchen (Beispiel: ein Feld im
      Druck, eine Farbe), damit das Ergebnis in Minuten sichtbar ist –
      und Laptop mit Internet und Zugriff auf den Chat mitnehmen.
- [ ] **Zahlen im Deck sind Stand 18.09.:** 73 Härtetests, Stresstest
      71.084 Einträge / 15,2 MB, Messzeiten vom 11.09. Ändert sich bis
      Dienstag etwas Wesentliches (neue Suite, neue Messung), Folien 25–27
      nachziehen.

## Erledigt

### Umzug auf einen Server - STICHTAG 10.08. (ABGESCHLOSSEN; OneDrive ist Geschichte)

*Aufgeräumt am 11.09.2026: Der Umzug aufs Firmenlaufwerk ist seit dem
10.08. vollzogen und bestätigt („hat geklappt"), OneDrive wird nirgends
mehr verwendet. Der Abschnitt bleibt als Verlauf erhalten; die einst
offenen Punkte sind unten mit Grund geschlossen.*

**Robertos Ansage vom 07.08.: Die JSON muss raus aus OneDrive.** Der
Daten-Umzug aufs Firmenlaufwerk ist damit gesetzt, nicht mehr nur angedacht.
Die App kann die Datei dort lesen und schreiben – das Laufwerk wird wie
jeder Ordner angesprochen (die OEE-Tabelle kommt heute schon von dort).
Vor dem Stichtag erst mit einer KOPIE der JSON in einem Laufwerksordner
proben; beim Umzug selbst wählt jedes Gerät die Datei einmal neu an –
vorher den vollen Pfad an alle verteilen (der 03.08.-Fall).

**Erste Probe am 10.08. (Roberto, Programm-Fassung):** Kopie der JSON auf dem
Firmenlaufwerk verbunden → App ging auf **Schreibschutz**. Das ist das
ehrliche, erwartete Verhalten, wenn der Schreibversuch am Laufwerk scheitert -
Lesen klappt also schon. Zu klären, in dieser Reihenfolge:

- [x] Schreibschutz-Häkchen der KOPIE geprüft (10.08., Robertos Bild): NICHT
      gesetzt - scheidet aus.
- [x] Neue Datei im Ordner anlegen: GEHT (10.08.) - Ordnerrechte scheiden
      damit als Ursache weitgehend aus.
- [x] **Konsequenz eingebaut (10.08.):** Der Schreibschutz wird nach einem
      Fehlschlag GEMERKT - ein Neustart allein heilt ihn nicht. Und im
      Programm gibt es keine Adresszeile für den Diagnose-Modus
      `?verwalten=1`. Deshalb zeigt die Programm-Fassung jetzt in der
      Schreibschutz-Leiste immer den **technischen Grund** und den Knopf
      **„Schreibzugriff erneut versuchen"** (der Datei-Wechsel-Knopf bleibt
      versteckt - 03.08.-Lehre). Gegenprobe dokumentiert: ohne die Änderung
      2 FAIL (harte-41, Fall 12).
- [x] **Aufgeklärt (10.08., zweites Bild):** Es lief die ALTE App-Fassung
      (Kachel „68,0 % gesamt" kleingeschrieben = Anzeige von vor der
      Pivot-Umstellung), obwohl die neue ZIP installiert war. Ursache im
      Rahmen: Eine früher per Update übernommene `app-aktuell.html` im
      Programm-Profil gewann BEDINGUNGSLOS gegen die eingebaute Fassung -
      eine neue ZIP lief damit nie. Behoben: Es gewinnt die jüngere
      Bau-Zeit (Fassungen ohne Stempel gelten als uralt). Nachweis am
      echten Electron mit Gegenprobe (pruefe-programm 15/15; alter Rahmen:
      FAIL). Achtung: Das ist ein RAHMEN-Fix → einmal ZIP tauschen.
- [x] **Der technische Grund liegt vor (10.08., drittes Bild):**
      `EPERM ... open '\\SCHEUDC1\...\.werkstatt-kalender-daten - Kopie.json.schreibe-44312'`
      – der Server verweigert schon das ANLEGEN der Zwischendatei fürs
      atomare Schreiben, während eine .txt im selben Ordner anstandslos
      geht. Das passt auf eine **Dateityp-Prüfung des Servers** (FSRM):
      unbekannte Endung „.schreibe-44312" + versteckter Punkt-Name →
      abgewiesen. Behoben: Die Zwischendatei trägt jetzt die **Endung des
      Ziels** (`daten.schreibe-4711.json`) und beginnt nicht mehr mit
      einem Punkt (programm/zwischenname.js, pruefe-programm 18/18).
      Wieder ein RAHMEN-Fix → noch einmal ZIP tauschen.
- [x] **BESTÄTIGT (10.08., Roberto): „hat geklappt."** Mit der neuen
      Zwischendatei-Endung schreibt das Programm auf das Firmenlaufwerk -
      der Schreibschutz ist weg. Damit ist am echten Laufwerk bewiesen:
      Das Programm kann die JSON dort **lesen UND schreiben**. Der Weg für
      den OneDrive-Ausstieg ist frei; offen bleibt nur der Stichtag-Umzug
      (Pfad an alle verteilen, jedes Gerät wählt einmal neu an) und die
      `.crswap`-Probe für die Browser-Rechner (Punkt unten).
- [x] **ENTFÄLLT (26.08., Robertos Ansage: keine Browser-Rechner mehr,
      überall läuft das Programm):** ~~Fürs Umziehen der BROWSER-Rechner
      aufs Laufwerk wichtig~~ - Chrome legt beim Speichern `.crswap`-
      Zwischendateien an, die eine Dateityp-Prüfung des Servers abweisen
      könnte. Das Programm schreibt stattdessen über seine eigene
      Zwischendatei mit Ziel-Endung (am echten Laufwerk bewiesen, 10.08.).
      Sollte je wieder ein Browser-Rechner dazukommen, gilt der Punkt
      wieder - deshalb bleibt er hier stehen statt gelöscht zu werden.
- [x] **ERLEDIGT (längst überholt):** Die ZIP wurde seither mehrfach
      getauscht, das Programm schreibt seit dem 10.08. aufs Laufwerk -
      der damalige „nächste Schritt" ist Geschichte. Ursprünglicher Text:
      neue ZIP einspielen (vorher alle
      Cockpit-Fenster schließen - der Zweitstart-Schutz holt sonst das
      alte Fenster nach vorn), Programm
      öffnen → in der Leiste steht der technische Grund → einmal
      „Schreibzugriff erneut versuchen" klicken. Klappt es dann, war der
      erste Fehlschlag vorübergehend (Datei kurz belegt, Virenscanner).
      Steht dort ein Rechte-Fehler (EPERM/EACCES), den Grund hier melden -
      dann ist es doch eine Freigabe-Frage an die IT.

App und Datendateien sollen künftig auf einem Server liegen statt in
OneDrive. Zwei Dinge sind **vor** dem Aufsetzen zu klären, sonst steht die
App hinterher still:

- [x] **ENTFALLEN (26.08.):** Die HTML wird nicht vom Server ausgeliefert,
      sondern über den Update-Ordner verteilt (überall Programm-Fassung).
      Bleibt als Nachschlag, falls je zentral ausgeliefert wird: über
      `https` mit gültigem Zertifikat.** Gemessen am 04.08.2026 in Chromium:
      über `http://<IP>:8080/` ist `window.showOpenFilePicker` **undefined**
      (`isSecureContext = false`), über `localhost` dagegen vorhanden. Ohne
      sicheren Ursprung gibt es keine gemeinsame Datei mehr – jeder arbeitet
      still für sich, genau der Zustand vom 03.08., nur für alle.
      Alternative: Die HTML bleibt lokal beim Ausliefer-Dienst (localhost),
      und nur die **Daten** wandern auf die Server-Freigabe. Das ist der
      billigste Weg und kostet keine Zeile Code.
- [x] **ENTFALLEN (26.08., gleicher Grund - Nachschlag):** Der Ursprung
      wechselt = alle gemerkten Dateiverbindungen sind weg.
      Der Browser merkt sich den Dateiverweis pro Ursprung. Kommt die App
      künftig von `https://server/…` statt von `localhost:8765`, muss
      **jeder** die gemeinsame Datei einmal neu anwählen – der Vorgang, bei
      dem am 03.08. eine leere Datei erwischt wurde. Deshalb: erst die vier
      Punkte oben erledigen, dann umziehen, und den vollständigen Pfad
      vorher an alle verteilen.
- [x] **ENTFALLEN (26.08., gleicher Grund - Nachschlag):** Dateien per
      Klick öffnen braucht weiterhin den lokalen Dienst. Eine
      Seite vom zentralen Server kann keine Laufwerkspfade im Explorer
      öffnen. `cockpit-server.ps1` müsste also bleiben, auch wenn die HTML
      zentral liegt – ob eine `https`-Seite ihn ansprechen darf, ist vor der
      Umstellung zu messen (Chrome behandelt `localhost` gesondert).

**Was der Umzug bringt:** Liegen die Daten auf einer Server-Freigabe statt in
OneDrive, entfallen Konfliktkopien und Sync-Verzug, und die Sicherung läuft
über die Server-Sicherung mit. Die App selbst muss dafür nicht geändert
werden – sie spricht ein eingebundenes Laufwerk genauso an wie den
OneDrive-Ordner.


- [x] **Störbericht-Dialoge aufgeräumt (Robertos Design-Ansage vom
      10.09.):** Die Berichtsnummer steht jetzt groß im Kopf von Ansicht
      UND Bearbeiten-Maske (sie ist die Referenz im Werkstatt-Gespräch).
      Die Bearbeiten-Maske war eine Einspalten-Wurst: Status und Datum
      teilen sich jetzt eine Zeile, Fehlerart + Ausfallzeit (+ Behoben-am)
      stehen nebeneinander, der Bericht (Beschreibung → Ursache →
      Sofortmaßnahme → Ersatzteile → zu planende Maßnahme) läuft
      ununterbrochen durch, und die Fotos samt Freigabe-Hinweis sind ans
      Ende gerückt - vorher rissen sie die Erzähl-Reihenfolge mitten
      auseinander. Trennlinien gliedern die Blöcke. Alle Beschriftungen,
      Platzhalter und Knopfnamen blieben unverändert (Testanker) -
      harte-17/37/61 grün nachgemessen. (10.09.)

- [x] **Anlagen-Akte: neuer Reiter „Ersatzteile" + „Historie" heißt jetzt
      „Termine" (Robertos Auftrag vom 10.09.):** Die Akte zeigt jetzt
      fünf Reiter (Steckbrief / Termine / Arbeiten / Störungen /
      Ersatzteile). Der Ersatzteile-Reiter ist die Teile-Historie der
      Anlage aus dem Feld „Ersatzteile / Material" ihrer Störberichte -
      je Eintrag Datum, Berichtsnummer, Teil, Stand (🛒 nachbestellt /
      ✓ eingetroffen) und die zugehörige Störung; der Reiter zählt
      offene Nachbestellungen, die Akte-Suche filtert mit, und die
      „wichtigen Ersatzteile" aus dem Steckbrief stehen als Kopfzeile.
      Wache: harte-63 (E, jetzt 23 Prüfungen). (10.09.)

- [x] **Alt-Berichte kommen als erledigt an + Ein-Klick-Aufräumer
      (Robertos Ansage nach dem ersten echten Import, 09.09.):** Der
      Einleser nahm den alten Status wörtlich - ~270 längst abgearbeitete
      Störungen standen offen im Cockpit. Jetzt kommen ALLE Alt-Berichte
      als erledigt an (Original-Status NOK/IBWB/BETR und die alte
      „noch zu tun"-Maßnahme bleiben in altSystem nachlesbar). Für die
      schon importierten zeigt die Störungs-Liste einen Hinweis-Balken
      mit „Alle Alt-Berichte auf erledigt setzen" - EIN Klick statt
      270 Handgriffe, greift bewusst NUR ikom-Berichte (ein globales
      „Alle erledigt" würde echte offene Berichte der neuen Erfassung
      abräumen; Behoben-Zeit = alter Melde-Stempel, ehrlich, genauer
      wissen wir es nicht mehr). Wache: harte-66 (Z13, 26 Prüfungen).
      (09.09.)

- [x] **Störbericht → Zeiterfassung (Robertos Wunsch vom 09.09.):** In der
      Berichts-Ansicht gibt es „→ Zeiterfassung", im Anlegen/Bearbeiten
      „Speichern + zur Zeiterfassung" (erst speichern, dann steht die
      Nummer fest). Das Formular öffnet vorbefüllt: Berichtsnummer als
      Verweis, Datum, Schicht, Melder als Mitarbeiter, Tätigkeit
      „Störung behoben: …"; die Kostenstelle wird NUR bei eindeutigem
      Anlagen-Treffer vorgewählt - raten wäre schlimmer als leer lassen,
      falsch verbuchte Stunden fallen erst am Jahresende auf. Wache:
      harte-66 (Z9/Z10, jetzt 18 Prüfungen). (09.09.)

- [x] **Neuer Tab „Zeiterfassung / Schichtbericht" mit Kostenstellen
      (Robertos Auftrag vom 09.09., gebaut nach den Fotos des alten
      ikom-ZE):** Im Bereich Werkstatt erfasst jeder berechtigte
      Mitarbeiter täglich seine Stunden auf Kostenstellen - Aufbau wie das
      alte Formular (Zeiterfassung/Abwesenheit, Datum, Schicht, Mitarbeiter,
      Kostenstelle, Art der Arbeit, Arbeitsdauer, Bemerkung, freiwillige
      Störbericht-Nr.). Abwesenheiten (Krank, Urlaub, Zeitausgleich,
      Dienstreise, Schule, Feiertag, Kurzarbeit, -sonstiges-) laufen in
      keine Kostenstelle. Die 150 Kostenstellen aus Robertos Liste sind
      Startbestand und im ⚙ (Reiter „Kostenstellen") durchsuchbar
      pflegbar; je Team-Mitglied gibt es den ZE-Haken „Berechtigt für
      Zeiterfassung". Jahres-Summen je Kostenstelle mit Gesamtzeile stehen
      im Reiter und gehen als CSV für Excel heraus
      (Kostenstelle;Nummer;Stunden, deutsches Komma). Die Einträge liegen
      als Kategorie ZEIT in der gemeinsamen Datei - Zusammenführen,
      Lösch-Merkliste und Uhr-Wächter greifen unverändert. Wache: harte-66
      (15 Prüfungen, inkl. Neustart-Beständigkeit - der erste Wurf hätte
      Einträge beim Neustart verloren, der Test hält das fest). (09.09.)

- [x] **Ausdrucke kamen teils ohne Farbe aus dem Drucker (Robertos Fund vom
      09.09., aufgefallen im Schichtplan):** Die Druckereinstellung „Farbe"
      war unschuldig - das Chromium-Druckwerk (dasselbe steckt im
      Electron-Programm) lässt Hintergrundfarben beim Drucken standardmäßig
      weg, nur Text und Ränder kommen aufs Papier. Gemessen am Schichtplan:
      0 farbige Pixel im Ausdruck, die Spät-/Nacht-Kürzel dazu weiß auf
      weiß. Jetzt steckt die Farbtreue-Anweisung (`print-color-adjust:
      exact`) in ALLEN 15 Druckvorlagen - danach werden alle Schichtfarben
      gedruckt. Wache: harte-65 (Quell-Wache über jede @page-Vorlage plus
      echter Druck ohne Hintergrundgrafiken; ohne den Fix rot). Verteilung
      wie immer nur über die HTML-Datei, kein ZIP-Tausch nötig. (09.09.)

- [x] **Links-Panel wuchs unter den Bildschirmrand (Robertos Fund vom
      08.09., „prüfe weitere Bereiche"):** Mit vielen Links plus dem
      Symbolraster lag der Speichern-Knopf außerhalb des Fensters - und
      weil das Panel absolut positioniert ist, gab es KEINEN Scrollraum.
      Jetzt hat das Panel eine Höhen-Grenze mit eigenem Rollbalken.
      Nachlese über die Quelle: Alle 21 Dialog-Karten geprüft; sechs ohne
      Höhen-Grenze (Schicht setzen, Plan-Notiz, Tastatur-Spickzettel,
      Anmelden, Archiv-Hinweis, Wiederherstellen-Bestätigung) und die
      zwei Warn-Karten vorsorglich auf dieselbe Grenze (88vh + Rollbalken)
      gezogen; das Export-Menü ist fix und harmlos. Gemessen in harte-61
      (L): niedriges Fenster, 12 Links, Speichern erreichbar - vorher rot.
      (08.09.)

- [x] **Werkstatt-Monitor über das Zahnrad zusammenstellbar (Robertos
      Wunsch vom 08.09.):** Neuer ⚙-Reiter „Monitor" mit einem Häkchen je
      Baustein: Anwesenheit, Heute fällig + Überfällige, Backlog-Zahlen,
      NEU der **Live-Score** (TPM-Quote Monat groß mit Ampel-Farbe +
      Jahr) und NEU das **Termintreue-Diagramm der letzten 12 Monate**,
      dazu Störungs-Laufband und Pinnwand-Laufschrift. Die Auswahl liegt
      in der gemeinsamen Datei - einmal gesetzt, übernimmt jeder
      Monitor-Rechner sie beim nächsten Abgleich von selbst. Standard:
      alles an (Bestände von vorher zeigen unverändert alles); alles
      abgewählt sagt der Monitor ehrlich samt Weg zurück. Gemessen im
      neuen harte-64 (13 Prüfungen; Suite bei 63 Härtetests). (08.09.)

- [x] **Begriffe gerade gerückt: die orange Kategorie heißt PitStop
      (Robertos Klarstellung vom 08.09.):** TPM ist das große Ganze
      (PitStops + R+I zusammen); die geplanten Wartungen heißen im Haus
      PitStops. Alle Bildschirm-Texte und Druckvorlagen umgestellt:
      Kategorien-Etikett, Filter (Alle/PitStop/R+I), Plan-Legende,
      Druck-Umfang („Nur PitStop", „Beide (PitStop & R+I)"), Blatt-Köpfe,
      Anlege-Dialog, Verwalten („PitStop-Anlagen"), Anlagen-Akte,
      CSV-Export, Übersichts-Quote (heißt jetzt ehrlich „TPM"-Quote, weil
      sie PitStops UND R+I umfasst). Der DATEN-Schlüssel category:"TPM"
      bleibt bewusst unverändert - Bestandsdaten, Sync und Merkliste
      dürfen eine Umbenennung nie spüren. Bereich/Reiter „TPM" bleibt
      (das große Ganze). Gemessen in harte-63. (08.09.)

- [x] **Anlagen-Akte im Register: alles zur Anlage gefiltert (Robertos
      Wunsch vom 08.09.):** Der Klick auf eine Anlage zeigt jetzt vier
      Reiter - Steckbrief, Historie (Termine), NEU „Arbeiten" (Backlog
      und eingeplante, offene zuerst, Klick öffnet die Arbeit) und NEU
      „Störungen" (alle Berichte der Anlage mit Nummer, Ausfallzeit,
      Status und der offenen Restarbeit als „Zu tun"). Die Reiter tragen
      Offen-Zähler. DAZU (zweiter Wunsch am selben Tag) ein **Suchfeld in
      der Akte**: filtert Historie, Arbeiten und Störungen über Text,
      Datum, Nummer, Person und Status-Wort; Treffer-Zähler „X von Y",
      ehrliche Kein-Treffer-Meldung, beim Öffnen einer anderen Akte
      startet die Suche leer. Gemessen im neuen harte-63 (20 Prüfungen;
      Suite damit bei 62 Härtetests). (08.09.)

- [x] **Pinnwand-Bilder verschwinden nach dem App-Update (Robertos
      Meldung vom 08.09., „das darf nicht sein"):** Wurzel gemessen: Nach
      einem Update rendert die Pinnwand, BEVOR der Foto-Ordner wieder
      verbunden ist. Der erste Lese-Versuch scheitert - und das Ergebnis
      wurde für immer gecacht: Alle Kacheln blieben dauerhaft „fehlt",
      obwohl die Bilder sicher im Fotos-Ordner liegen. Fix: Fehlversuche
      ohne verbundene Ablage werden bis zu zehnmal im 3-Sekunden-Takt
      wiederholt; „fehlt" heißt es erst, wenn die Ablage erreichbar war
      und die Datei dort wirklich nicht liegt. Beim manuellen
      (Wieder-)Verbinden werden alle Fehlversuche verworfen, die Kacheln
      laden sofort neu. Platzhalter nennen jetzt den GRUND („lädt …",
      „Ordner nicht verbunden", „ZIP zu alt") statt fälschlich „fehlt".
      Gegenprobe nach Hausregel: harte-58 (Z8) stellt das Update-Timing
      nach - ohne den Fix bleibt das Bild für immer weg (rot gemessen),
      mit Fix erscheint es von selbst (23/23). WICHTIG für Roberto: Die
      Bilder der alten Zettel sind NICHT verloren - sie liegen im
      Fotos-Ordner und erscheinen mit der neuen HTML wieder. (08.09.)

- [x] **Planung übersteht Bestände ohne note-Feld (Fund vom 07.09. beim
      Bebildern der Präsentation):** EINE eingeplante Arbeit ohne
      note-Feld (möglich über Import oder fremde/alte Fassungen - die
      App selbst schreibt note immer als Text) ließ die komplette
      Planung auf die Fehlerseite „Etwas ist schiefgelaufen" laufen;
      dasselbe Muster steckte im Backlog-Fenster und im
      Einplanen-Wähler. Alle Stellen abgesichert (leere Notiz statt
      Absturz), Wochen-Druck zeigt statt „undefined" nichts.
      Gegenprobe nach Hausregel: harte-52 (N) ist gegen den Build ohne
      den Fix rot, mit Fix 24/24. (07.09.)

- [x] **Vorstellung und Aufsetz-Anleitung neu (Robertos Auftrag vom
      07.09.):** `doku/Werkstatt-Cockpit-Vorstellung.pptx` komplett auf
      den Programm-Stand gebracht - 16 Folien: Agenda, Problemdarstellung
      → Lösung (Transparenz, Zahlen/Diagramme, jeder Mitarbeiter wird
      abgeholt), frische Bildschirmfotos (07.09., Demo-Daten), Kosten &
      Ersparnis, ehrlicher Kaufsoftware-Vergleich (Licht und Schatten
      beider Wege), Daten-Zukunftssicherheit als Hochrechnung auf
      Robertos Jahresrate von 4.500 Einträgen (gemessene Messfahrt
      36.000+ ≈ 8 Werkstatt-Jahre) mit zwei Gegensteuerungs-Beispielen,
      Ausblick (Ersatzteile/Einkauf), Einstieg über die Master-Kopie;
      Browser-Welt komplett raus. Der Langzeit-Generator
      (tools/langzeit-daten.js) ist auf die 4.500er-Rate hochgestellt -
      die NÄCHSTE Stress-Messfahrt spielt 67.811 Einträge durch (Rate
      gemessen, Lauf auf Robertos Zuruf). NEU dazu
      `doku/Werkstatt-Cockpit-Programm-Aufsetzen.pdf`: bebilderte
      4-Seiten-Anleitung für Laien (Fall A: Master-Kopie in drei
      Schritten; Fall B: Downloads mit kopierbaren Adressen - alle drei
      Links am 07.09. Byte-genau gegen die Ablage gemessen -,
      Zusammenfügen, Vorbelegung, Fehlertabelle). (07.09.)

- [x] **Druckdialog aufgeräumt (Robertos Ansage vom 07.09.):** Zwei Dinge.
      Erstens ist das separate **Jahres-Diagramm entfallen** - der freie
      Zeitraum Jan-Dez liefert dasselbe Blatt plus die
      Anlagen-Aufschlüsselung; harte-45 prüft jetzt ausdrücklich, dass es
      nicht mehr im Angebot steht, und misst die alten Zusicherungen
      (Jahres-Quote, Monats-Quoten, ehrliche Leermonate) am
      Zeitraum-Blatt weiter. Zweitens wählt ab **drei Blättern ein
      Aufklappfeld** statt des Knopf-Stapels (betrifft Auswertung und
      Störungen; bei ein oder zwei Blättern bleiben die Knöpfe) - die
      Erklärung des gewählten Blatts steht unter dem Feld, der Dialog
      bleibt kurz. Fünf Suiten auf das Aufklappfeld umgestellt
      (harte-15/45/48/54/55). (07.09.)

- [x] **Auswertungs-Druck „Letzte 3 Monate": Monate frei wählbar (Robertos
      Wunsch vom 07.09.):** Im Druckdialog gibt es jetzt eine
      Von/Bis-Monatswahl (drei Jahre zurück bis ein Jahr voraus, höchstens
      12 Monate je Blatt - beim Überschreiten rückt die andere Seite von
      selbst nach). Blatt-Kopf, Diagramm, Monats- und Anlagen-Tabelle
      folgen dem gewählten Zeitraum; ab sieben Monaten rückt das Diagramm
      auf kurze Monatsnamen zusammen, ein einzelner Monat geht auch. Ohne
      Wahl bleibt alles beim gewohnten rollierenden „Letzte 3 Monate",
      der Standard-Knopf holt es jederzeit zurück. Gemessen in harte-54
      (jetzt 28 Prüfungen, neu Q7/Q8 - gegen den alten Build schlagen sie
      fehl, dort gibt es die Wahl nicht). (07.09.)

- [x] **Uhr-/Zeitzonen-Härtung des Prüfstands (Robertos Auftrag vom 06.09.:
      „Zur Uhr-Thematik check das nochmal ordentlich"):** Die komplette
      Suite wurde unter drei verstellten Uhren gefahren - Ergebnis je
      **61/61**: (A) Zeitzone Europe/Berlin statt UTC, (B) verstelltes
      Systemdatum 15.01.2027 (per faketime bis in den Browser
      durchgereicht, Durchgriff vorab gemessen), (C) der
      Zeitumstellungs-Tag 25.10.2026 in Berlin-Zeit. Die **App selbst war
      in allen Läufen fehlerfrei** - gefunden wurden zwei Test-Fehler:
      harte-38 verglich gegen einen hart kodierten UTC-Zeitstempel und
      kippte in Berlin-Zeit, obwohl die App exakt richtig stempelte
      (jetzt zonenfest aus der lokalen Fixzeit abgeleitet); harte-15
      Abschnitt 1 lief ohne feste Uhr und kippte beim Monatswechsel
      (feste Uhr nachgetragen, bereits gepusht). Zusätzlich läuft die
      Suite jetzt **standardmäßig in Europe/Berlin** (der Zone der
      Werkstatt-Rechner), damit der Prüfstand dieselbe Wirklichkeit misst
      wie der Betrieb; eine andere Zone bleibt per TZ-Variable wählbar.
      Statische Durchsicht der 21 Tests ohne eigene Uhr-Stellung: alle
      seeden feste 2026-Daten, keine Heute-Abhängigkeit. Keine
      App-Änderung nötig, keine neue HTML. (06.09.)

- [x] **Nachlese zur Kurzform-Falle (Robertos Auftrag vom 31.08.: „prüfe
      direkt weitere Bereiche"):** Alle 1140 Style-Objekte der App wurden
      maschinell auf das Störbericht-Muster durchkämmt (CSS-Kurzform und
      Langform derselben Eigenschaft gemischt). Ein zweiter ECHTER
      Treffer, gemessen und behoben: Die Plan-Kachel verlor beim
      Ein-Klick-Abhaken ihre 4px-Kennfarben-Kante - die Kurzform
      „border" wechselte auf grün und räumte die Langform border-left
      mit ab (Bestand seit der Kennfarben-Einführung am 19.08., nie
      gemeldet). Jetzt nur noch Langformen; die zwei Warn-Karten
      (leere Datei / Bericht geändert) vorsorglich ebenso. Alle übrigen
      Mischungen sind nachweislich harmlos (statisch oder es wechselt
      nur die Langform). Härtetest harte-62: 6/6 - misst die Kachel
      am Bildschirm UND wacht über die Quelle (keine variable
      border-Kurzform neben Langform, kein overflow-Kurzform-Stil an
      Dialog-Karten); Gegenprobe am alten Build: FAIL. Nebenbefund
      beim Suiten-Lauf: harte-15 lief in einem Abschnitt ohne feste
      Uhr und kippte mit dem Monatswechsel zum 01.09. - Uhr
      nachgetragen (58/58), Gesamtbild 61/61.

- [x] **Störbericht-Dialog quoll unten aus der Karte (Robertos Bilder vom
      31.08.):** Fehlerart, Ausfallzeit und „Behoben am" standen frei auf
      dem Hintergrund. Gemessene Wurzel - ein React-Klassiker: Der
      Ansichts-Dialog mischte die CSS-Kurzform `overflow:"hidden"` mit
      der Langform `overflowY:"auto"`. Beim Wechsel Ansicht → Bearbeiten
      recycelt React dieselbe Karte, entfernt das weggefallene
      overflow:hidden (der Browser löscht dabei auch overflow-y) und
      setzt overflowY nie neu, weil es in beiden Objekten „auto" heißt -
      die Karte lief ganz ohne Scroll-Verhalten. Behoben: nur noch
      Langformen im Störbericht-Stil, und die ZiehbareKarte erzwingt beim
      Größenziehen jetzt grundsätzlich overflow-y:auto (Gürtel und
      Hosenträger für alle 21 Dialoge). Härtetest harte-61: 5/5 - misst
      den Recycle-Weg und das Kleiner-Ziehen; Gegenprobe am alten Build
      zeigt exakt „visible" (2 FAIL).

- [x] **Foto-Schreiben nur noch mit Beweis (Robertos Fund vom 31.08.:
      angepinnte Fotos waren nach dem Neustart weg - „Die Bilddatei fehlt
      im Datenordner"):** Am echten Electron ließ sich der Fall NICHT
      nachstellen (Foto überlebt den Neustart, jetzt fest in
      pruefe-programm gemessen, 30 Prüfungen) - auf Robertos Laufwerk muss
      das Schreiben still verschluckt worden sein. Drei Dichtungen:
      (1) **Kontroll-Lesung** in fotoSpeichern - „gespeichert" zählt erst,
      wenn die Datei nachweislich vollständig zurückkommt (dieselbe
      Hausregel wie bei der JSON); scheitert sie, wird KEIN Verweis
      gespeichert. (2) Ein dabei gefundener Melde-Bug: Die rote
      „Foto konnte nicht geschrieben werden"-Warnung wurde vom
      unmittelbar folgenden erfolgreichen Eintrag-Speichern sofort wieder
      weggeräumt (setErr(null)) - niemand sah sie je; die Meldung kommt
      jetzt NACH dem Speichern (Störung, Arbeit und Zettel). (3) Die
      Kennkarte zeigt beim Konflikt-Wächter jetzt den VOLLEN Pfad des
      überwachten Ordners - Robertos Wächter stand auf „Werkstatt", die
      Daten liegen in „Werkstatt_Kalender"; am bloßen Namen sieht das
      niemand. harte-58 jetzt 19/19 (Z7 stellt den verschluckenden
      Ordner nach; Gegenprobe gegen den Build davor: exakt Robertos
      Symptom, 3 FAIL). ZU KLÄREN am Laufwerk: Wo die heutigen
      Zettel-Fotos hingeschrieben wurden (Explorer: Fotos/-Unterordner
      der beiden Ordner ansehen) - siehe Chat vom 31.08.

- [x] **Notiz-Speichern mit Rückmeldung (Robertos Fund vom 31.08.: „der
      speichern button geht nicht anständig, es passiert teilweise
      nichts"):** Gemessen: Gespeichert wurde immer - aber der Knopf gab
      keinerlei Rückmeldung und der Dialog blieb offen, Erfolg sah aus wie
      Ausfall. Jetzt wird der Knopf kurz grün „✓ Gespeichert" und der
      Dialog schließt von selbst; scheitert das Speichern wirklich, bleibt
      er offen (rote Meldung). Dazu ein echter stiller Verlust behoben:
      Wer eine Notiz tippte, dann „Gemacht" klickte und über ✕ schloss,
      verlor die Notiz - die Status-Knöpfe im Termin-Dialog nehmen die
      getippte Notiz jetzt mit (das Ein-Klick-Abhaken auf den Kacheln
      bleibt unverändert). Härtetest harte-60: 7/7 - inkl. Kein-Fehlalarm-
      Probe (bestehende Notiz bleibt bei „Gemacht" ohne Tipperei) und
      Gegenprobe (alter Build: 2 FAIL + Abbruch).

- [x] **Erledigte Arbeiten bleiben in der Planung stehen (Robertos Ansage
      vom 27.08.):** Vorher filterte die Wochenplan-Zelle auf OFFENE
      Arbeiten - „Erledigt melden" ließ den Chip verschwinden, der Tag sah
      aus wie nie geplant. Jetzt bleibt die Arbeit als grüner ✓-Chip in
      der Zelle stehen (Beleg, wer was an dem Tag gemacht hat), hinter den
      offenen einsortiert, nicht mehr ziehbar, Klick öffnet sie wie
      gewohnt. Erledigte ohne Einplanung tauchen weiterhin nirgends auf.
      Auch das Wochen-Druckblatt der Planung druckt sie mit Haken.
      Härtetest harte-59: 8/8 - inkl. des Kernfalls („Erledigt melden" →
      Chip bleibt) und Gegenprobe (alter Build: FAIL).

- [x] **Bilder an der Pinnwand (Robertos Wunsch vom 26.08.):** Beim
      Verfassen eines Zettels hängt „📷 Foto an den Zettel" ein oder
      mehrere Bilder an - gleiche Mechanik wie bei Arbeit und Störung
      (eingedampft in den Fotos/-Ordner, am Zettel nur der Verweis, die
      JSON bleibt klein). Die Vorschau steht direkt auf dem Zettel, Klick
      öffnet die Großansicht - auch für Leser bei veröffentlichten
      Zetteln. „Zur Arbeit machen" nimmt die Fotos als Verweise mit (die
      Dateien bleiben dieselben und werden beim Entfernen des Zettels
      bewusst NICHT weggeräumt); Zettel löschen und Abbrechen räumen
      dagegen sauber auf (keine Waisen). Das Übergabeblatt vermerkt
      „📷 n Foto(s) in der App" am Zettel - drucken kann es die Bilder
      nicht (sie liegen im Datenordner, nicht in der JSON). Härtetest
      harte-58: 16/16 - inkl. Gegenprobe (alter Build: 1 FAIL + Abbruch).

- [x] **Vorbelegung für neue Rechner (26.08., direkt vor Robertos
      ZIP-Tausch eingebaut):** Liegt neben der `Werkstatt-Cockpit.exe`
      eine `standard-einstellungen.json`, übernimmt der Rahmen ihre
      Einträge beim Start - aber NUR für Schlüssel, die am Gerät noch nie
      gesetzt wurden (eine bewusste Wahl wird nie überschrieben; Zeilen
      mit führendem `_` sind Hinweise und werden ignoriert). Damit heißt
      ein neuer oder Leser-Rechner: entpacken, starten, fertig -
      Update-Ordner, Datendatei, Datenordner (Fotos/Wächter) und
      Störungs-Datei sitzen von selbst, ganz ohne ⚙ und ohne
      Bearbeiter-Anmeldung. Eine Vorlage
      (`standard-einstellungen.beispiel.json`) liegt mit im Paket: einmal
      umbenennen, Pfade eintragen - am besten in der Master-Kopie auf dem
      Laufwerk, dann wandert sie mit jedem Entpacken mit. Die ZIP trägt
      selbst KEINE Pfade (bewusst, bleibt überall einsetzbar).
      pruefe-programm am echten Electron: 28 Prüfungen, Gegenprobe der
      Hausregel gegen den alten Rahmen: 3 FAIL. Rahmen-Änderung - in
      derselben ZIP wie die Fotos, also derselbe eine Tausch.

- [x] **Fotos auch in der Programm-Fassung (Robertos Frage vom 26.08.):**
      Der Dialog sagte dort bisher ehrlich ab - die Desktop-Brücke konnte
      keine Unterordner anlegen und keine Bilddateien schreiben. Der
      Programm-Rahmen kann jetzt beides (zwei neue, weiterhin schmale
      Handgriffe: `ordnerAnlegen`, `schreibeBytes` - atomar mit
      Zieldatei-Endung, EPERM-Lehre vom 10.08. gilt für Bilder genauso),
      und die Verweis-Übersetzung reicht es als getDirectoryHandle/
      binäres createWritable durch - derselbe Foto-Weg wie im Browser
      (Eindampfen, Fotos/-Unterordner, Verweis im Eintrag, Löschen räumt
      mit weg). Die Ordner-Freigabe ist im Programm EIN Klick ohne
      Rechte-Nachfragen und übersteht Neustarts. Eine ALTE Programm-ZIP
      erkennt die App an den fehlenden Handgriffen und sagt es ehrlich:
      „Programm-ZIP zu alt". ACHTUNG Rahmen-Änderung → einmal ZIP
      tauschen; die Verteil-Teile in `programm/verteilung/` sind neu
      gebaut (byte-identische Zusammensetzung nachgewiesen). Härtetest
      harte-57: 12/12 (inkl. Gegenprobe: alter Build 1 FAIL + Abbruch);
      pruefe-programm am ECHTEN Electron jetzt 24 Prüfungen - Foto über
      das echte IPC auf die Platte, zurückgelesen, gelöscht.

- [x] **Veraltet-Wächter nach dem Fund vom 26.08.:** Ein Leser-Rechner lief
      wochenlang mit einer alten Programm-Fassung („FertigFassung_1.0") -
      aktuelle Daten aus der gemeinsamen JSON, aber alte Rechenregeln, also
      ein anderer Wartungsplan und andere Termin-Ansichten. Niemand konnte
      das sehen: Die Versionsangabe steckt im ⚙, wo ein Leser nie hinkommt,
      und die aktuelle Pinnwand täuschte Aktualität vor (Daten aktuell ≠
      Fassung aktuell). Jetzt merkt sich die gemeinsame Datei die jüngste
      **Bau-Zeit** aller schreibenden Fassungen (Feld `bauStand`, beim
      Speichern nie rückwärts); eine App, die beim Lesen eine jüngere
      findet als die eigene, zeigt eine bleibende **rote Veraltet-Leiste**
      mit beiden Ständen und dem passenden Klickweg (Programm: grüner
      Update-Balken / Update-Ordner im ⚙; Browser: F5 bzw. alte Kopie
      löschen) - auch und gerade für Nur-Leser. Der Wächter blockiert
      keine Arbeit und schlägt bei Dateien von vor dem Einbau nicht an.
      Härtetest harte-56: 15/15 - inkl. Gegenprobe der Hausregel (gegen
      den Build ohne den Wächter: 6 FAIL). Am betroffenen Rechner bleibt
      einmalig zu tun: aktuelle Programm-ZIP einspielen und den
      Update-Ordner einstellen (siehe Chat vom 26.08.).

- [x] **Regeltermine, Termin-Archiv für Leser und 30-Tage-Räumung (Robertos
      Wünsche vom 24.08.):** (1) Neue Kategorie **„Termin"** im Anlege-
      Dialog (lila) - für Abteilungsversammlung & Co.: freier Titel,
      Wiederholung (einmalig / jede Woche / alle 2 / alle 4 Wochen) mit
      „bis"-Datum (+3 Monate vorgeschlagen, Deckel 60 Folgetermine) und auf
      Wunsch **ein** veröffentlichter Pinnwand-Zettel für die ganze Reihe.
      Termine informieren wie R+I - lila Karte in der Tagesliste, Kachel im
      Plan-Kalender und im Kalender-Fenster - **zählen aber in keine
      Wartungs-Quote** (nachgerechnet am Druckblatt) und tauchen nie unter
      „Liegengeblieben" auf (eine verpasste Versammlung holt niemand nach).
      Im Termin-Dialog: „Ganze Reihe löschen (n Termine)". (2) Das
      **Termin-Archiv sehen jetzt auch Leser** (nur ansehen) - Robertos
      Ansage aus dem Betrieb, sonst listet sich Versäumtes bei ihnen ohne
      Ausweg auf; das überschreibt die Ansage vom 18.08. (3) **Nach 30
      Tagen ist im Archiv Schluss** - aber bewusst zweigeteilt: Vergangene
      REGELTERMINE werden wirklich gelöscht (einmal täglich je Gerät, nur
      mit Schreibrecht - sie zählen in keine Auswertung, ihr Löschen
      verfälscht nichts). Versäumte TPM/R+I-Termine verschwinden dagegen
      nur aus der Archiv-ANZEIGE und bleiben im Bestand - Robertos eigene
      Begründung („Nachvollziehbar ist das ganze ja dann unter TPM") muss
      wahr bleiben: Vier bestehende Härtetests (15/24/33/54) haben beim
      ersten Wurf GEMESSEN, dass echtes Löschen die TPM-Auswertung, den
      Trend und die gedruckten Quoten rückwirkend geschönt hätte - deshalb
      der Umbau auf den Anzeige-Filter, danach alle Suiten grün.
      Härtetest harte-55: 26/26 - inkl. Gegenprobe der Hausregel (gegen
      den Build ohne die Änderung schlägt er fehl) und dem nachgemessenen
      Druckblatt, das Versäumte weiter zählt.

- [x] **Quartals-Übersicht „Letzte 3 Monate" als Druckblatt (Robertos
      Wunsch vom 24.08.):** Der Auswertungs-Druckdialog bietet neben
      Monats- und Jahres-Diagramm jetzt „Letzte 3 Monate" - ROLLIEREND
      laufender Monat plus die zwei davor, auch über die Jahresgrenze.
      A4 hoch: Gesamt-Quote oben, Quote-Balken je Monat mit ⌀-Linie,
      Monats-Tabelle mit Gesamt-Zeile und Aufschlüsselung je Anlage
      (wo hakt es über das Quartal). Umfang-Filter (Beide/TPM/R+I) wirkt
      wie bei den anderen Blättern. Härtetest harte-54: 16/16 - inkl.
      nachgerechneter Quoten, Jahreswechsel-Fall und ehrlicher
      Leermeldung.

- [x] **Alle klassischen Dialoge verschiebbar (Robertos „gehe es an" vom
      24.08., war Vormerkung 0):** Alle 21 mittig liegenden Dialoge tragen
      jetzt eine kleine ⠿-Lasche über dem Kopf (verschieben) und eine Ecke
      unten rechts (Größe ändern). Sie öffnen bewusst weiterhin mittig -
      keine gemerkte Lage, anders als die Schwebe-Fenster. Ein Umbau über
      EINE gemeinsame Grundlage (ZiehbareKarte), die Dialog-Inhalte selbst
      blieben unangetastet; die Lasche liegt außerhalb der Karte und
      überdeckt keinen Knopf. Unterwegs gefunden und behoben: Der
      Loslass-Klick nach dem Ziehen konnte aufs Overlay fallen und den
      Dialog ungewollt schließen. Härtetest harte-53: 14/14; alle 52
      Suiten, Smoke und Rollout danach grün.

- [x] **Schwebe-Fenster + Planung per Ziehen (Robertos Wünsche vom 24.08.):**
      (1) Das 📅 am Tageslisten-Kopf der Übersicht öffnet den TPM/R+I-
      Monatskalender als kleines Fenster (blättern, Klick auf Termin →
      Termin-Dialog) - ohne den Reiter zu wechseln. (2) In der Planung
      öffnet „📋 Backlog" die offenen Arbeiten als Fenster neben dem
      Wochenplan; eine Zeile auf eine Person-Tag-Zelle ziehen weist zu
      (Person + Tag in einem Zug), ein Plan-Chip zurück ins Fenster plant
      aus. (3) Arbeit-Chips im Plan lassen sich zum Umplanen direkt auf
      eine andere Person / einen anderen Tag ziehen. Beide Fenster sind
      an der Titelzeile verschiebbar und an der Ecke in der Größe
      änderbar; Lage und Größe merkt sich das Gerät je Fenster über das
      Neuladen hinweg. Leser sehen keinen Backlog-Knopf und können nicht
      ziehen. Härtetest harte-52: 21/21.

- [x] **Fotos zu Störungen und Backlog-Arbeiten eingeführt (Robertos
      „bauen" vom 21.08., war Vormerkung 3):** Foto-Bereich im Arbeit- und
      im Störbericht-Dialog (am Handy Kamera/Galerie, am Rechner
      Dateiauswahl), 📷-Kennzeichen mit aufklappbarer Vorschau in der
      Backlog-Zeile, Großansicht mit Blättern. Die Bilder liegen als
      Dateien im Unterordner `Fotos/` des Datenordners - im Eintrag steht
      nur der Verweis, die gemeinsame JSON bleibt klein. Handyfotos werden
      auf höchstens 1600 px Kante eingedampft (gemessen: 226 kB → 51 kB).
      Abbrechen hinterlässt keine Waisen, Eintrag-Löschen räumt die
      Dateien mit weg, ohne Ordner-Freigabe bleibt alles stumm.
      Härtetest harte-51: 28/28 - und die Pflicht-Gegenprobe der
      Hausregel: gegen den Build ohne die Änderung schlägt er fehl.

- [x] **Geburtstags-Erinnerung eingeführt (Robertos Wahl „A", 20.08.):**
      freiwilliges 🎂-Feld je Person im ⚙ unter „Team & Schichten"
      (TT.MM. oder TT.MM.JJJJ; mit Jahr steht am Tag das Alter). Am Tag
      selbst zeigt die Übersicht eine dezente, wegklickbare 🎂-Karte samt
      „demnächst"-Vorschau der nächsten 7 Tage; 29.02.-Geborene werden in
      Nicht-Schaltjahren am 28.02. erinnert. Leeres oder unlesbares Feld
      bleibt stumm. Bewusst ohne den 🎂-Kringel im Schichtplan (Variante C
      war Roberto zu viel). Härtetest harte-50: 19/19 - darunter der
      29.02.-Fall in beide Richtungen und die Gegenprobe, dass Quatsch-
      Eingaben („32.13.") nichts auslösen.

- [x] **Zwei Stücke auf Robertos Wunsch wieder ausgebaut (20.08.):** der
      Schicht-Fortschrittsbalken (G5) und das rote Überfällig-Badge am
      TPM-Reiter (Runde 1, Punkt 6). Liegengebliebenes bleibt in der
      TPM-Übersicht („Liegengeblieben") und im Termin-Archiv sichtbar.
      harte-46 und harte-49 prüfen seither das Gegenteil (kein Badge,
      kein Balken).

- [x] **Kreativ-Runde G1-G8 eingeführt (Roberto, 19.08.):**
      (G1) **Eigener Werkstatt-Name** - im ⚙ (Team & Schichten) gesetzt,
      erscheint in der Kopfzeile und auf den Druckköpfen (Schichtbericht,
      Störungs-Monatsblatt, Prüfnachweis, Übergabeblatt); leer = weiterhin
      „Werkstatt-Cockpit". Liegt in den GEMEINSAMEN Einstellungen.
      (G2) **Voller Monat = kleines Fest** - Konfetti-Karte, einmal je
      Monat und Gerät, sperrt bewusst nichts. (G3) **Kennfarbe je
      Anlage** - fester, aus dem Namen abgeleiteter Farbton als linke
      Kachel-Kante und Register-Punkt; die TPM/R+I-Grundfarben bleiben.
      (G4) **Heute-Spalte** im Plan-Kalender (▾-Marke + dezente Tönung,
      nur im laufenden Monat). (G5) **Schicht-Fortschrittsbalken** unter
      der Kopfleiste (Früh gelb, Spät grün, Nacht blau; Titel nennt
      Prozent und Restzeit). (G6) **Störungs-Laufband** im Vollbild-
      Monitor - nur bei offenen Störungen. (G7) **Tastatur-Kürzel**
      N/D/S/H/W/T und ?-Spickzettel; greifen nie in Eingabefeldern.
      (G8) **Wochen-Rückblick** freitags ab 12 Uhr mit den Zahlen der
      Woche, wegklickbar je Woche. Neuer Härtetest harte-49 (27/27).

- [x] **QoL-Runde 3 umgesetzt - „alles bis auf 8" (Roberto, 19.08.):**
      (1) **Anlagen-Steckbrief** im Register (Hersteller, Typ/Baujahr,
      Seriennummer, Standort, Wartungspartner, Ersatzteile; Reiter
      Steckbrief/Historie, ℹ-Zeile im Störungs-Dialog). (2) **Wartungs-
      Checkliste** je Anlage/R+I-Punkt - gepflegt im Steckbrief, abgehakt
      im Termin-Dialog („x von y"), die Haken stehen am Eintrag.
      (3) **Nachbestell-Übersicht**: sammelt „nachbestellt", zeigt
      Wartedauer (⚠ ab 7 Tagen), „eingetroffen" räumt ab. (4) **Schicht-
      übergabe-Blatt** als Druckvorlage im Störungs-Dialog: offene
      Störungen samt „was muss die nächste Schicht tun", heutige Termine,
      nur VERÖFFENTLICHTE Zettel, Stand auf die Minute. (5) **Anlage
      außer Betrieb**: Zeitraum + Grund im Steckbrief, die Rotation lässt
      die Anlage aus, echte Einträge bleiben, der Plan nennt den Grund.
      (6) **Störungs-Häufungs-Hinweis** ab der dritten Störung derselben
      Anlage in 30 Tagen. (7) **CSV-Herausgabe** (Termine + Störungen,
      BOM + Semikolon für deutsches Excel) im neuen Herausgabe-Menü -
      der Rollout-Test mahnte das seit jeher als HINWEIS an. Punkt (8)
      Foto zur Störung ist auf Robertos Ansage VORGEMERKT
      (UPDATE-VORMERKUNGEN.md). Neuer Härtetest harte-48 (31/31);
      harte-6 auf das Herausgabe-Menü umgestellt.

- [x] **QoL-Runde 2 komplett umgesetzt (Robertos „setze ruhig alles um",
      19.08.):** (A) Termin **verschieben** im Dialog - Datumsfeld +
      Knopf, Notiz wandert mit, Rückgängig möglich (der Archiv-Hinweis
      versprach das Verschieben längst). (B) **Notiz-Zeichen ✎** auf der
      Plan-Kachel samt Notiztext beim Draufzeigen. (C) **Rückgängig-
      Leiste** (8 s) nach Abhaken, Löschen und Verschieben - Löschen holt
      unter neuer Kennung zurück, die alte trägt schon eine Löschmarke.
      (D) **Nachtschicht-Modus** über den Auge-Knopf oben rechts
      (Robertos Ansage) - Leuchtdichte-Umkehr per CSS, Wahl bleibt am
      Gerät, Ausdrucke bleiben hell. (E) **Register-Suche** mit
      Trefferzahl. (F) **„Seit deinem letzten Besuch"** auf der
      Übersicht aus dem Verlauf, wegklickbar. (G) **Tages-Sicherung im
      Datenordner**: einmal täglich eine Kopie nach „Sicherungen/"
      über die Konflikt-Wächter-Freigabe, 14 Stände, „Jetzt sichern"-
      Knopf; der Dateiname enthält das Schutzwort „sicherung", damit
      der Wächter sie nie einsammelt. (H) **Feiertags-Hinweis** beim
      Anlegen. Neuer Härtetest harte-47 (36/36) misst alles - samt
      Einmal-am-Tag-Regel, 14er-Ausdünnung und Wächter-Verträglichkeit.

- [x] **OneDrive restlos aus allen lebenden Texten gemerzt (Robertos Ansage
      vom 18.08.):** Die Anbindung gibt es seit dem Umzug aufs Firmenlaufwerk
      (10.08.) nicht mehr - trotzdem sprachen App-Texte, Anleitung, E-Mail-
      Vorlage und Klickanleitung noch von OneDrive, als wäre es der aktuelle
      Weg. Bereinigt: App (Teilen-Dialog, Konflikt-Wächter-Beschreibung,
      Einsammel-Meldung heißt jetzt „Sync-Konfliktkopie"), ANLEITUNG.md
      (Speicherort-Tabelle, Einrichtung, FAQ - neue Antwort „Brauche ich noch
      OneDrive? Nein"), EMAIL-AN-KOLLEGEN.md und Klickanleitung (Explorer-Weg
      über das Firmenlaufwerk), Diagnose-Werkzeug (sichtbare Texte), README,
      regelwerk, PowerShell-Skripte und alle Test-Kommentare. Bewusst NICHT
      angefasst: datierte historische Dokumente (Entscheidungsvorlage GF,
      IT-Anfrage, Rollout-Prüfbericht, Workshop-Folien, Erledigt-Einträge
      dieser Liste) - sie beschreiben den damaligen Zustand und den Umzug;
      sie umzuschreiben wäre Geschichtsfälschung. Ebenfalls unangetastet:
      Chromium-eigene Sprachdateien im Programm-Ordner (`locales/*.pak`)
      und interne Kennungen des Diagnose-Werkzeugs (alte Berichte blieben
      sonst unlesbar).

- [x] **Auswertung als Diagramm + Quote auf jeder Vorlage (Robertos Ansagen
      vom 18.08., dritter Teil):** (1) Die **Monats-Auswertung gibt es auch
      als Diagramm** am Bildschirm - in der Auswertungs-Ausklappleiste, je
      Tag ein Balken (grün erledigt, rot offen), mit Quote im Kopf und
      Tages-Zahlen beim Zeigen mit der Maus. (2) Zwei neue
      **A4-Druckvorlagen**: „Monats-Diagramm" (Balken je Tag + Tages-Tabelle
      mit den Terminen) und „Jahres-Diagramm" (Termintreue-Linie je
      Kalendermonat auf fester 0-100-Skala + Zahlen-Tabelle; leere Monate
      ehrlich „keine Termine" statt 0 %). (3) **Jede Auswertungs-Vorlage
      trägt jetzt leserlich oben „X von Y erledigt · Z %"** - Jahreskalender
      A3, Monatsblatt, Liste/Matrix und die beiden Diagramme; die Legenden
      von Jahreskalender/Monatsblatt benennen die offenen Zustände („TPM
      offen", „R+I offen"). Der Wartungsplan-Druck bleibt bewusst ohne
      Quote - er wird am Monatsanfang ausgehängt, da wäre 0 % keine
      Aussage. (4) Die **„Wartungsplan – Tabelle" ist weg** - am Bildschirm
      unter dem Plan-Kalender wie als zweite Seite des Wartungsplan-Drucks;
      sie wiederholte nur die Kacheln. harte-44 liest seine Prüfzeilen
      seither aus den Kalender-Kacheln (data-plan-datum) statt aus der
      Tabelle. Neuer Härtetest harte-45 (20/20) misst alles Obige.

- [x] **Nachschärfung des verschmolzenen Reiters (Robertos Ansagen vom
      18.08., zweiter Teil):** (1) Der Reiter heißt wieder **„Plan"** -
      oben der Plan-Kalender samt Wartungsplan-Tabelle für den Alltag.
      (2) Darunter sitzt die neue **Ausklappleiste „Auswertung"**
      (Diagramm · Matrix · Druckvorlagen): Aufklappen zeigt die
      Monats-Matrix und das Termintreue-Diagramm; in der Leiste sitzen
      der Monat/Jahr-Umschalter, der Filter Alle/TPM/R+I und der Knopf
      „Druckvorlagen …" (Jahreskalender A3, Monatsblatt, Wartungsplan,
      Liste - jeweils mit Umfang-Wahl). In der Jahres-Sicht ist die
      Leiste immer offen. (3) Leser: Versäumte Termine verschwinden für
      sie nach spätestens einer Woche ganz - der Termin-Archiv-Knopf ist
      nur noch für Bearbeiter/Verwalter sichtbar; nachvollziehbar bleibt
      Versäumtes im TPM-Plan und im Archiv. Angepasste Suiten: harte-24
      (Leser sehen die Auswertung jetzt nach Aufklappen), harte-33,
      harte-44, rollout-test.

- [x] **Plan-Reiter in die Auswertung verschmolzen (Robertos Ansagen vom
      18.08.):** (1) Die Werkstatt-Regel „nie zwei TPM-Wartungen am selben
      Tag" gilt auch beim Zusammenspiel von echten und errechneten
      Terminen: Belegt ein verschobener Eintrag den errechneten Tag einer
      anderen Anlage, weicht der ERRECHNETE Termin auf den nächsten freien
      Werktag aus (harte-44 Fall 6, vorher rot). (2) Der eigene
      Plan-Reiter ist weg - „im Sinne der Sache sind Plan und Auswertung
      dasselbe": Der Plan-Kalender (orange TPM, blau R+I, ✓ erledigt,
      Abhaken per Klick, Wartungsplan-Tabelle) steht jetzt OBEN in der
      Monats-Auswertung, darunter Monats-Matrix und Termintreue-Trend.
      Der frühere Eingabe-Tageskalender der Auswertung ist mit ihm
      verschmolzen (ein Raster statt zwei; das „+" je Tag für freie
      Einträge lebt im Plan-Kalender weiter, nur für Bearbeiter).
      (3) Leser dürfen jetzt in die Auswertung (sonst verlören sie den
      Plan ganz) - nur ansehen, ohne „+", Register bleibt zu. Der
      bisherige Plan-Druck (Kalender + Tabelle) heißt jetzt „Wartungsplan"
      im Druck-Dialog der Auswertung. harte-44: 12/12.

- [x] **Plan zeigt die Wirklichkeit, nicht nur die Rechnung (Robertos
      Fund vom 18.08.: „Plan und Auswertung zeigen teilweise verschiedene
      Termine am selben Tag - in der Auswertung passt es"):** Die
      Auswertung zeigt die echten Kalender-Einträge (auch verschobene und
      von Hand angelegte); der Plan-Reiter rechnete den Rotations-Plan
      aber stur neu und ignorierte diese Einträge. Jetzt gilt im Plan
      (und damit auch in der Übersicht, die dieselbe Rechnung nutzt):
      Ein echter TPM-/R+I-Eintrag ersetzt den errechneten Slot seiner
      Anlage - TPM je Monat (jede Anlage hat in der Rotation genau einen
      Wartungstermin), R+I je Woche (die laufen mehrfach). Errechnet
      wird nur, wofür kein echter Eintrag existiert; der frei werdende
      Tag bleibt frei (kein Nachrücken, sonst spränge der restliche
      Plan). Neuer Härtetest harte-44 (Verschieben TPM + R+I,
      Erledigt-Anzeige, keine Doppel): 4 Prüfungen ohne die Änderung
      rot, mit ihr 9/9.

- [x] **Selbstheilung einer kaputt geschriebenen Hauptdatei (Robertos
      Vorfall + Ansage vom 17.08.: „die App muss selbständig heilen
      können"):** Der Abriss um 09:03 hinterließ die Hauptdatei halb
      geschrieben (880 KB, eingefroren) - und ALLE Wege waren blockiert,
      weil jedes Schreiben erst liest und das Lesen „unvollständig"
      wirft; sogar das Wiederherstellen aus der Sicherung lief in diese
      Sperre (Sackgasse, gemessen mit Sonde). Robertos Rettung an dem
      Tag: kaputte Datei umbenennen + „Neue gemeinsame Datei anlegen"
      mit altem Namen (vorher per Sonde verifiziert).
      Jetzt eingebaut: Liest ein Rechner mit Schreibrecht die Datei
      ZWEIMAL in Folge als unvollständig, birgt er die noch lesbaren
      Einträge aus dem Fragment, führt sie eintragsweise mit dem
      örtlichen Stand zusammen und schreibt die Datei gesund neu -
      grüne Meldung statt roter Sackgasse, ohne einen Klick. Ehrlich
      benannt: Die Lösch-Merkliste der kaputten Datei geht dabei
      verloren (kürzlich Gelöschtes kann wieder auftauchen, steht in
      der Meldung). Leser heilen nicht (kein Schreibrecht) - ihre
      Meldung nennt jetzt die BESCHÄDIGTE DATEI statt fälschlich das
      Laufwerk. harte-43 um den kompletten Fall erweitert (Bergung,
      Merge, grüne Meldung; 5 Prüfungen ohne die Änderung rot, mit ihr
      13/13).

- [x] **Klebende Fehlermeldung nach Laufwerksabbruch behoben (Robertos
      Fund vom 17.08., zweiter Teil):** „Gemeinsame Datei konnte nicht
      gelesen werden (Laufwerk erreichbar?)" blieb stehen, obwohl das
      Laufwerk längst wieder da war (das Programm erkannte gleichzeitig
      die Aktualisierung vom selben Laufwerk). Ursache: Die Meldung kam
      aus dem Wiederherstellen des gemerkten Zugriffs beim Start, und
      dieser Pfad setzte das Heilungs-Flag des Abgleichs nicht - der
      nächste erfolgreiche Abgleich gab deshalb nie Entwarnung.
      Regelkonform mit Test belegt: **harte-43-entwarnung.js** stellt den
      Ablauf im Programm-Modus nach (Neustart bei unlesbarem Laufwerk →
      Meldung → Laufwerk zurück → Abgleich) und schlug OHNE die Änderung
      fehl („Meldung klebt"); mit Änderung 7/7. Die Suite zählt jetzt
      42 Härtetests (42/42 nach dem Fix). (Robertos Fund vom
      17.08.):** Die Warnung „Datei unvollständig" empfahl noch, auf den
      „nächsten OneDrive-Abgleich" zu warten - seit dem Umzug aufs
      Firmenlaufwerk ist die häufigste Ursache aber ein kurzer
      Netzwerk-Aussetzer. Text nennt jetzt das Laufwerk („kurz warten,
      bis das Laufwerk wieder erreichbar ist, erneut speichern").
      Dazu bereinigt: Titel des Datei-Fensters („Firmenlaufwerk" statt
      „Firmenlaufwerk / OneDrive"), Erklärtext, Konflikt-Wächter-Kasten
      (Hinweis: auf dem Firmenlaufwerk entstehen keine Konfliktkopien,
      der Wächter bleibt für den Fall der Fälle), Diagnose-Zeile.
      Wichtig fürs Verhalten (Robertos Frage): Bei einem
      Laufwerksabbruch muss NICHTS neu verbunden werden - die App
      probiert automatisch weiter, lokal bleibt alles gesichert, der
      nächste erfolgreiche Abgleich führt eintragsweise zusammen.
      harte-35 auf den neuen Wortlaut nachgezogen, Suite 41/41.

- [x] **Termin-Archiv für Versäumtes (Robertos Ansage vom 17.08.):**
      Versäumte TPM-/R+I-Termine bleiben höchstens EINE Woche unter
      „Liegengeblieben" in der Übersicht. Was älter ist, wandert in das
      neue **Termin-Archiv** (Knopf unter der Liegengeblieben-Liste),
      getrennt nach TPM und R+I, je Eintrag mit Datum und „vor X Tagen".
      Wichtig: Das ist nur eine andere Sicht - die Einträge bleiben
      offen, zählen im Prüfnachweis weiter als versäumt und öffnen sich
      per Klick zum Erledigen oder Verschieben. Die Kachel „Überfällig"
      zählt wie die Liste nur noch die frische Woche; der Archiv-Knopf
      trägt seinen eigenen Zähler. Suite danach: 41/41.

- [x] **Störungen: Liste, Vorschau, Schichtbericht (Robertos Ansagen vom
      13.08.):** (1) Die Tages-Gruppen im Schichtbuch sind beim Öffnen
      immer zugeklappt - erst nur die Tage untereinander, neuester oben.
      (2) Die Druck-Vorschau ist in allen Bereichen deutlich größer
      (Blatt passt sich an Bildschirm und Format an, statt fester
      430 px). (3) Neuer „Schichtbericht - letzte 3 Schichten" hinter
      dem Drucken-Knopf im Störungs-Bereich: alle Störungen der
      laufenden und der zwei vorigen Schichten (Früh 06-14, Spät 14-22,
      Nacht 22-06; die Nacht zählt zum Tag ihres Beginns) mit Summe der
      Ausfallzeit - wahlweise über „Drucken" aufs Papier oder über
      „Am Bildschirm zeigen" als Ansicht für den Monitor (von dort
      liefert Drucken → „Als PDF speichern" die PDF).
      **Nachschärfung nach drei gezeigten Varianten (Robertos Wahl):**
      Tabellen-Protokoll in A4 quer, angelehnt an das alte
      Schichtprotokoll (Nr., Abweichung, Was wurde unternommen, „Was muss
      die nächste Schicht tun?", Status, Melder), Schichten fest in der
      Folge Früh → Spät → Nacht, Zeilen leicht in der Schichtfarbe
      hinterlegt (Früh gelblich, Spät grünlich, Nacht bläulich).
      **Dazu neu: „Monats-Auswertung"** als zweite Druckvorlage im
      Störungs-Bereich (A4 hoch, Monat per Kachel wählbar): Kennzahlen,
      Balkendiagramm „Störungen je Tag" und die Anlagen-Liste - beides
      bewusst nach ANZAHL statt Ausfallzeit gereiht („die Zeit variiert
      zu stark", Ausfallzeit steht als Zusatz daneben), darunter alle
      Störungen mit Ausfall bzw. offen als Notizen-Liste. Suite nach dem
      Umbau: 41/41.

- [x] **Stressprobe 15 Jahre (Robertos Frage vom 12.08.: „zukunftssicher?"):**
      `tests/stress-15-jahre.js` - Messfahrt mit 36 098 Einträgen + 2 682
      Störberichten über 2011-2026 (7,1 MB), Ergebnis 17/17. Gemessen:
      Verbinden 5-11 s, gleichzeitiges Speichern zweier Bearbeiter ~10 s
      (beide Änderungen da, nichts verloren), Reiterwechsel 0,2-0,6 s,
      Volltextsuche und Auswertung über 15 Jahrgänge unter 1,5 s,
      Prüfnachweis ~2,6 s, Tippen bei 6-fach gedrosselter CPU flüssig
      (0,26 s Verzug auf 18 Zeichen). **Ehrlicher Befund:** Oberhalb von
      ~5 MB (ab etwa 10-12 Jahrgängen) passt der volle Bestand nicht mehr
      in den Browser-Zwischenspeicher - die örtliche Zweitschrift enthält
      dann nur noch die eigenen frischen Änderungen (die überleben
      Neuladen + Wiederverbinden, gemessen), aber Offline-LESEN nach einem
      Browser-Neustart ohne Laufwerk geht dann nicht mehr. Der eingebaute
      Schutz davor ist die „Aufräumen empfohlen"-Erinnerung (kam bei 15
      Jahrgängen) samt Auslagern alter Jahrgänge.
- [ ] **Anleitung ergänzen (klein):** ein Absatz, dass oberhalb ~5 MB
      Bestand die örtliche Zweitschrift entfällt (Folge: kein Offline-Lesen
      nach Browser-Neustart, solange das Laufwerk weg ist) und das
      Auslagern alter Jahrgänge das behebt.

- [x] **Workshop-Foliensatz für den 26.08. (Robertos 3-h-Termin):**
      `doku/Werkstatt-Cockpit-Workshop.pptx` - 13 Folien für die ersten
      15-20 Minuten, als **Einführung für alle** (nicht als GF-Vorlage).
      Holt Laien ab (Vorher/Nachher, Technik in einem Bild), zeigt fünf
      Funktionen bildlich (echte Bildschirmfotos mit Beispieldaten), dann:
      Rollen inkl. Vertretungsregel (Vertretung = gleichberechtigter
      Verwalter), eigene Folie „Was passiert mit unseren Daten?" (alle
      Datenverlust-Prüfungen), Testzahlen, Kosten (50 h × 24,50 € ≈
      1 225 €) und Ersparnis nach Jahren hergeleitet (Jahr 1 ≈ 20 000 €,
      ab Jahr 2 ≈ 12 000 €/Jahr, Zahlen wie in der Entscheidungsvorlage,
      Quellen [1]-[3]). Auf Robertos Ansage entfernt: die „was es bewusst
      NICHT kann"-Box (nichts davon wurde je versucht) und der
      Mehr-Standort-Punkt (Schwesterwerk bekäme eine eigenständige
      Ausgabe - steht jetzt so auf der Abschluss-Folie). Sprechernotizen
      auf jeder Folie. Die Entscheidungsvorlage (MD + PDF) wurde zuvor um
      einen Quellen-Abschnitt ergänzt - jede Preisaussage hat einen Beleg.
- [x] **Tempo-Nachschärfung (10.08., Robertos „teilweise noch nachhängend"):**
      Gemessen an 6-fach gedrosselter CPU (wie ein Werkstatt-PC, 6000+
      Einträge): **Jeder Tastendruck** in Pinnwand-Zettel und Suchfeldern
      kostete eine Vollzeichnung der ganzen Oberfläche (~60-90 ms je
      Zeichen; 20 von 20 Anschlägen träge, 1366 ms Gesamtverzug). Ursache:
      alle Eingabefelder hingen am Zustand der einen Riesen-Komponente.
      Behoben durch **Tipp-Inseln**: Zettel-Verfasser mit eigenem Zustand,
      vier Suchfelder (Pinnwand, Störungen, Backlog, Planungs-Auswahl) mit
      150-ms-Denkpause. Nachher: 3 von 20 Anschlägen leicht träge, 73 ms
      Gesamtverzug (−95 %). Zusätzlich: Hintergrund-Abgleiche als „nicht
      dringend" (unterbrechbar durch Klicks), unveränderte Stände behalten
      ihre Referenz (Einträge per Kennung+Zeitstempel-Fingerabdruck, OEE-
      Leerlauf). Ehrlich vermerkt: Der Grundpreis einer echten fremden
      Änderung (~250 ms Vollzeichnung auf schwacher CPU) bleibt - er sinkt
      erst mit dem nächsten Schritt.
- [ ] **Nächster Tempo-Schritt (falls es weiter spürbar hakt):** die
      Oberfläche in eigenständige Bausteine aufteilen (Schichtplan-Matrix,
      Planung, Übersicht, Störungsliste je als eigene Komponente mit
      Memo-Grenze) - dann zeichnet eine fremde Änderung nur noch die
      betroffene Ansicht. Größerer Umbau, gehört in eine ruhige Woche,
      nicht in den Release-Abend. Auch die Störungs-Maske und weitere
      Formulare können Tipp-Inseln werden, falls dort Tippen zäh ist -
      Roberto sagt, wo es hakt.

- [x] **Monats- und Jahresdiagramm hinter der OEE-Kachel (07.08.).** Ein
      Klick auf die Kachel zeigt jetzt zuerst den **Monatsverlauf**
      (Tageswerte des jüngsten Monats) und den **Jahresverlauf**
      (Monatsmittel). Auf Robertos Ansage („ein Punkt-Linien-Diagramm ist
      besser, in etwa so wie bei TPM") als **Punkt-Linien-Kurve** im Stil
      der Termintreue-Kurve – erste Fassung waren Balken. Punkte in den
      Ampelfarben der Excel-Legende (rot < 60 ≤ gelb < 80 ≤ grün),
      Schwellen 60/80 gestrichelt, beschriftet nur erster/letzter/
      höchster/tiefster Wert. Gespeist aus den Tageszeilen der Tabelle;
      Monatsmittel sind **ungewichtet** und das Blatt sagt das dazu. Steht
      der Pivot-Filter nur auf einem Monat, weist ein Hinweis auf den
      Jahresfilter in Excel (harte-40, Fall 12)
- [x] **⚙-Dialog aufgeräumt: vier Reiter statt einer langen Rolle (07.08.).**
      „Anlagen & R+I" (Anlagen, R+I-Punkte, Anlagenteile), „Team &
      Schichten" (Team, Schichtarten, eigener Name), „OEE" und „Verlauf &
      Sicherung" (Änderungsverlauf, Programm-Updates, Sicherungen).
      Speichern/Abbrechen und der Versionsstand bleiben in jedem Reiter
      sichtbar. Die betroffenen Suiten klicken jetzt zuerst den Reiter
      (harte-2, harte-9, harte-40, harte-41, rollout)
- [x] Klickanleitung als PDF, eine Seite, mit echten Bildschirmfotos
- [x] Autostart ist eine echte Wahl – „nein" nimmt ein früheres „ja" zurück
- [x] Zahnrad als festes Symbol der Verknüpfung (`shell32.dll,314`)
- [x] Startpaket-ZIP wird gebaut statt von Hand gepackt (`tools/startpaket-bauen.js`)
- [x] Linkbereich angelegt, je Kürzel eine Sammlung, nur für Bearbeiter
- [x] Linkbereich als Streifen unter der Menüleiste – ein Klick pro Link,
      auf der Übersicht (gemessen: eine Zeile, unter 46 px). In den übrigen
      Reitern ist er weg, dort nahm er nur Platz weg
- [x] Störberichte tragen eine Nummer (Jahr + laufende Zahl), Filterleiste
      links mit den Begriffen des alten Schichtbuchs, rote Kante bei offenen
- [x] Doppelte Nummern werden gemeldet und auf Klick bereinigt – der Fall
      entsteht, wenn zwei Leute in derselben Sekunde melden
- [x] Linkfeld startet beim Öffnen der App immer zugeklappt
- [x] Sammelknopf „Alle Berichte löschen" wieder entfernt – seine einmalige
      Aufgabe (Testdaten) ist erledigt
- [x] Schichtplan wochenweise drucken, quer, ein Blatt je KW (Aushang)
- [x] Planungs-Ausdruck auf Hochformat und das Zeilen-Layout des Bildschirms
      umgestellt (vorher eine Tagesmatrix mit Kacheln)
- [x] TPM & R+I als Jahreskalender fürs Board, A3 quer – ein gewöhnlicher
      Wandkalender: die Monate oben als Spalten, darunter die Tage 1–31,
      der Name steht waagrecht im Tag und wird bei Bedarf hinten gekürzt.
      Helle Monatsbeschriftung statt schwarzer Balken, und zur Wahl stehen
      „Beide", „Nur TPM" und „Nur R+I"
- [x] Drucken fragt erst nach: Umfang (beide / nur TPM / nur R+I) und Blatt
      (Jahreskalender A3 quer, einzelner Monat A4 hoch, Liste wie am
      Bildschirm)
- [x] **Ein** Drucken-Knopf, oben rechts, in jedem Bereich mit Ausdruck –
      vorher lagen sie verstreut in den Werkzeugleisten (Schichtplan,
      Planung, Prüfnachweis). Im Dialog stehen die passenden Möglichkeiten
      des Bereichs und **daneben eine Vorschau des echten Blattes**
- [x] Der Planungs-Ausdruck zeigt **Montag bis Freitag** und passt auf
      **eine** A4-Seite, gut leserlich. Das Blatt misst sich selbst und
      verkleinert sich nur, wenn es muss (gemessen: sechs Personen ohne jede
      Verkleinerung bei 11 px Schrift, neun Personen bei 7,9 px wirksam;
      vorher waren es 1563 px auf 1047 px Platz, also zwei Seiten)
- [x] Jeder Eintrag trägt seinen letzten Urheber mit sich, nicht nur die
      Verlaufszeile – die altert nach 90 Tagen heraus und fasst ab vier
      Änderungen zusammen. Im Störbericht steht „zuletzt geändert von …".
      Geprüft ist dabei vor allem der gefährliche Fall: fremde Einträge
      bekommen beim eigenen Speichern KEINEN neuen Zeitstempel, sonst würde
      der zuletzt Speichernde beim Zusammenführen alles verdrängen
- [x] Zwei an einem Störbericht: Beim Speichern wird nachgefragt, wenn ihn
      inzwischen jemand anderes geändert hat – mit Namen, Zeit und dem Inhalt
      der anderen Fassung. Vorher hätte der spätere Zeitstempel stumm
      gewonnen. Vor dem Speichern wird dafür einmal frisch nachgesehen, statt
      auf den 30-Sekunden-Takt zu warten
- [x] **Falsch gehende Uhr kostet keine Arbeit mehr.** Gemessen am 05.08.:
      Ein Rechner mit 40 Minuten Rückstand verlor seine Änderung beim
      Zusammenführen spurlos – ohne Hinweis, weil die Kontroll-Lesung eine
      fremde neuere Fassung als Bestätigung durchgehen ließ. Jetzt trägt jede
      Änderung einen Stempel über dem der Fassung, auf der sie beruht; dazu
      ein bleibender Hinweis auf die falsche Uhr (harte-38)
- [x] **Zwei Fenster löschen sich nicht mehr gegenseitig die Arbeit weg.**
      Gemessen am 05.08.: Beide Fenster teilen den Zwischenspeicher; aus dem
      Unterschied dazu leitete die App ab, was gelöscht wurde – ein frischer
      Eintrag des anderen Fensters bekam prompt eine Löschmarke und war
      danach auf ALLEN Geräten weg. Jetzt merkt sich jedes Fenster seinen
      eigenen Stand (harte-39, mit Gegenprobe für echte Löschungen)
- [x] **Der Konflikt-Wächter fasst keine Sicherungen mehr an.** Er erkannte
      jede Datei, die mit dem Namen der Hauptdatei plus Bindestrich anfing,
      als OneDrive-Konfliktkopie – und eine erkannte Kopie wird nach dem
      Einsammeln **gelöscht**. Eine von Hand angelegte
      `werkstatt-kalender-daten-2026-08-05.json` wäre damit weg gewesen.
      Jetzt zählt nur noch ein Anhang, der wie ein Gerätename aussieht;
      alles mit Datum oder Wörtern wie „Sicherung"/„Kopie" bleibt liegen
      (harte-16, Gegenprobe: drei Sicherungen wurden ohne die Änderung
      gelöscht)
- [x] **OEE live aus einer Excel-Tabelle, als Kachel auf der Übersicht.**
      Gelesen wird die `.xlsx` ohne fremde Bibliothek – Chrome packt das ZIP
      selbst aus, das XML liest der eingebaute Parser. Die Tabelle liegt auf
      dem Firmenlaufwerk in einem eigenen, **rein lesenden** Ordnerzugriff
      (getrennt vom Datenordner); gespeichert wird in der gemeinsamen Datei
      nur der **Dateiname** und die Spaltenzuordnung, denn ein Ordnerzugriff
      lässt sich nicht weitergeben – den wählt jeder Arbeitsplatz einmal
      selbst. Gezeigt wird das Mittel **aller Anlagen der letzten 24
      Stunden** mit Vergleich zu den 24 Stunden davor; ein Klick öffnet die
      Anlagenübersicht, schlechteste Anlage oben. Neu gelesen wird jede
      Minute und beim Zurückklicken in die App, aber nur wenn Excel die Datei
      wirklich angefasst hat. **Geschrieben wird nie** (harte-40 prüft das
      mit). Fehlt die Datei oder hinkt die Tabelle hinterher, steht das in
      der Kachel – keine stille Null und keine alte Zahl, die wie eine
      frische aussieht
- [x] **Alle Kacheln der Übersicht haben exakt dieselben Maße.** Die Uhr lag
      über zwei Kachelbreiten und war damit die einzige mit einem anderen
      Maß. Jetzt: sieben Kacheln, je eine Spalte, gemessen 169,7 × 98,7 px –
      dafür ist die Uhr auf Zifferblatt, Uhrzeit, Schicht-Schild und
      Übergabezeit eingedampft
- [x] **Eine Uhr, die vorgeht, leert nicht mehr die Lösch-Merkliste.** Die
      Merkliste steht in der gemeinsamen Datei – wer sie kürzt, kürzt sie für
      alle. Gekürzt wurde nach „jetzt minus 180 Tage", also nach der Uhr des
      einzelnen Rechners: Ein Gerät mit falschem Jahr (leere Knopfzelle)
      leerte sie komplett. Gemessen: Danach brachte ein lange abgemeldetes
      Gerät einen vor 100 Tagen gelöschten Eintrag zurück. Bezugspunkt ist
      jetzt der frühere von beiden – eigene Uhr oder jüngste Löschmarke –,
      damit geht jeder Uhrfehler in die ungefährliche Richtung (harte-38)
- [x] **Die lokalen Sicherungen reichen jetzt über den Tag hinaus.** Gemessen
      an einem simulierten Arbeitstag (alle zwei Minuten eine fremde
      Änderung, 8 Stunden): Die 30 Plätze reichten am Feierabend nur noch
      **58 Minuten** zurück – ein Fehler, der erst am nächsten Morgen
      auffällt, hatte kein Netz mehr. Zusätzlich zu den 30 jüngsten bleibt
      jetzt je Kalendertag der letzte Stand, 14 Tage lang. Im Verwalten-
      Dialog werden auch alle angezeigt (vorher nur die 15 jüngsten – die
      Tagesstände wären unerreichbar gewesen), und die Zahl daneben zählt
      nur noch echte Einträge statt Einstellungen und Verlaufszeilen
      mitzuzählen (harte-9)
- [x] **Import:** Einträge ohne Kennung bekommen eine, statt beim
      Zusammenführen spurlos zu verschwinden (dort wird nach Kennung
      gearbeitet – was keine hat, fällt heraus, gemeldet wurde trotzdem
      „importiert"). Und die Rückfrage vor dem Ersetzen sagt jetzt, dass es
      über die gemeinsame Datei **alle Kollegen** trifft, nicht nur den
      eigenen Rechner
- [x] Dateien öffnen sich direkt über den Ausliefer-Dienst
- [x] 126 Symbole für die Links in sieben Themengruppen, darunter Zahlen und
      Farbpunkte zum Kennzeichnen (Halle 1, Linie 3, roter Bereich)
