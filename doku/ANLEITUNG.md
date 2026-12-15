# Werkstatt-Cockpit – Zusammenfassung & Anleitung

Stand: 28. Juli 2026

Dieses Dokument fasst zusammen, **was die App kann**, **wie sie technisch aufgebaut ist**
und **wie man sie einrichtet und benutzt** – für Roberto (Werkstattleiter), den
Vertreter und alle, die mitlesen oder mitarbeiten.

---

## Inhalt

1. [Was ist die App?](#1-was-ist-die-app)
2. [Wie ist sie aufgebaut? (Technik in Kürze)](#2-wie-ist-sie-aufgebaut-technik-in-kürze)
3. [Einrichtung](#3-einrichtung)
4. [Rollen & Rechte](#4-rollen--rechte)
5. [Die Bereiche im Detail](#5-die-bereiche-im-detail)
6. [Störberichte (Schichtbuch)](#6-störberichte-schichtbuch)
7. [Nachweise, Verlauf und Archiv](#7-nachweise-verlauf-und-archiv)
8. [Datensicherheit – warum nichts verloren geht](#8-datensicherheit--warum-nichts-verloren-geht)
9. [Updates einspielen](#9-updates-einspielen)
10. [Alte und neue Version gleichzeitig](#10-alte-und-neue-version-gleichzeitig)
11. [Grenzen](#11-grenzen)
12. [Häufige Fragen](#12-häufige-fragen)

---

## 1. Was ist die App?

Das **Werkstatt-Cockpit** (`Werkstatt_Kalender_TPM.html`) ist ein einziges HTML-Programm,
das komplett **im Browser** läuft – ohne Installation, ohne Anmeldung, ohne eigenen Server.
Es bündelt die tägliche Werkstattorganisation an einem Ort:

- **Übersicht (Cockpit)** – Kennzahlen, Uhr mit Schichtanzeige, was heute ansteht,
  offene Störungen, Pinnwand
- **Schichtplan** – Früh/Spät/Nacht je Person; die Matrix läuft seit 05.11.
  fortlaufend über Monats- und Jahresgrenzen (neun Wochen ab dem Montag vor dem
  1. des gewählten Monats, Monatszeile oben), die Jahres-Kacheln 2026/2027/2028
  neben „Heute“ springen in den Januar des Jahres. **„↻ Schichten nach
  Vorlage …“** (seit 09.12., nur mit Schreibrecht; ersetzt das Fortschreiben vom
  06.11., das den Takt je Person aus den Daten geraten hat): Der Plan folgt einer
  **Vorlage**, die der Werkstattleiter selbst festlegt – ein Raster Mitarbeiter ×
  Wochen des Takts mit dem Montag, an dem Woche 1 beginnt; nach der letzten Woche
  beginnt der Takt wieder vorn. Regel je Woche: **Früh mit einem Elektriker und
  einem Mechaniker, eine Nacht, Spät aus demselben Gewerk wie die Nacht, Spät mit B
  aus dem anderen Gewerk** – alle anderen Tagschicht (eine Woche ohne Eintrag heißt
  „ist da“). Die Prüfzeile unter dem Raster zeigt je Woche „passt“ oder was fehlt.
  ![Vorlage](bilder/schicht-vorlage-1.png)
  **Takt je Gewerk** (seit 15.12.): Mechaniker und Elektriker haben je einen
  eigenen Takt („Takt Mechaniker − 12 Wochen +“, „Takt Elektriker − 10 Wochen +“).
  Mit sechs Mechanikern (der Werkstattleiter läuft mit) ist es ein 12-Wochen-Ring
  – 3er-Block, 2 Wochen Tag, 2er-Block, 5 Wochen Tag –, mit fünf Elektrikern ein
  10-Wochen-Ring. Sind die Takte verschieden, prüft die Prüfzeile den ganzen
  Umlauf, bis beide Gewerke wieder wie am Anfang stehen (12 und 10 → 60 Wochen),
  und nennt die erste Woche, die nicht passt.
  Im Raster: Mitarbeiter je Zeile wählen, Schicht je Woche wählen (Tag, Früh,
  Früh + WE = Früh mit Bereitschaft Sa/So, Spät, Spät mit B, Nacht), Takt kürzer
  oder länger, Zeilen dazu oder weg. **Eine Zeile ohne Mitarbeiter** (z. B. die
  fünfte Elektriker-Stelle) trägt nichts ein – ihre Schichten meldet die Vorschau
  als „offen“. **Azubis und Mitarbeiter ohne Gewerk** stehen in jeder Zeile unter
  „Azubis und weitere“ zur Wahl und zählen dann mit dem Gewerk der Zeile (seit
  15.12.: ein Azubi, der schon als fünfter Elektriker mitläuft, braucht keine
  andere Rolle in den Einstellungen). „Als Text ansehen / einfügen …“ zeigt die Vorlage als Text
  (`Name (Mechaniker): F B N T T FW S T T T`; so viele Kürzel wie der Takt des
  Gewerks Wochen hat) und übernimmt einen eingefügten
  Text. „Vorlage speichern“ legt sie in die gemeinsamen Daten.
  Teil 2 „In den Plan eintragen“: Zeitraum wählen, die Vorschau zeigt je Woche die
  Änderungen, was von Hand geplant ist und bleibt, was offen ist und ob die Woche
  danach nach der Regel besetzt ist. Häkchen je Woche zum Abwählen, **ein**
  Speichern für alles Gewählte.
  ![Vorschau und Eintragen](bilder/schicht-vorlage-2.png)
  **Von Hand Geplantes bleibt immer**: Hat jemand in einer Woche auch nur einen
  Tag von Hand (Urlaub, Tausch, Vertretung), bleibt seine ganze Woche unberührt.
  Geändert werden nur leere Tage und Einträge, die das Cockpit selbst
  fortgeschrieben hat; Feiertage bleiben frei. **Wer nicht in der Vorlage steht**,
  verliert beim Eintragen seine fortgeschriebenen Schichten und Bereitschaften
  (die Vorschau zeigt „→ Tag, nicht in der Vorlage“); was von Hand eingetragen
  ist, bleibt auch bei ihm. **Urlaubsvertretung**: Tritt
  jemand seine Schicht wegen Urlaub nicht an und steht ein Kollege desselben
  Gewerks schon auf genau dieser Schicht, bleibt dessen Woche ebenfalls stehen.
  Wochen, die gegen die Regel verstoßen, tragen im Wochenkopf ein gelbes Feld mit
  Warnzeichen (nur kommende, schon geplante Wochen; ein Klick öffnet den Dialog ab
  dieser Woche)
- **Planung** – Arbeitsverteilung je Tag/Person (Excel-KW-Stil)
- **Backlog** – Sammlung offener Arbeiten mit Prioritäten
- **TPM-Plan & R+I** – wiederkehrende Wartungen und Inspektionen
- **Prüfnachweis** – druckfertiger Jahresnachweis der R+I-Punkte zum Vorlegen
- **Pinnwand** – Notizen für alle (z. B. Übergabe an den Vertreter)
- **Störberichte** – digitales Schichtbuch Instandhaltung / Nachdokumentation (Kapitel 6)
- **Werkstatt-Monitor** – Vollbild-Anzeige für einen Hallenbildschirm
- **Auswertung** – Ausfallzeiten, Störungshäufigkeit, Mechanik/Elektrik, Fehlerart,
  **Trend der Termintreue über zwölf Monate**
- **Verlauf** – wer hat wann was geändert (letzte 90 Tage)

---

## 2. Wie ist sie aufgebaut? (Technik in Kürze)

Die App ist **serverless / lokal-first**:

| Teil | Was es ist | Wo es liegt |
|------|-----------|-------------|
| **App** | Oberfläche **und** die ganze Logik | `Werkstatt_Kalender_TPM.html` auf dem **Firmenlaufwerk** |
| **Daten** | die eigentlichen Einträge (Kalender, Schicht, Backlog …) | `werkstatt-kalender-daten.json` auf dem **Firmenlaufwerk** |
| **Störungen** | eigene, für alle beschreibbare Datei | `werkstatt-stoerungen.json` auf dem **Firmenlaufwerk** |
| **Sync** | alle greifen direkt auf denselben Ordner zu | das **Firmenlaufwerk** (`\\SCHEUDC1\…`) – kein Abgleich nötig |

Es gibt **keinen Backend-Server**. Die JSON-Dateien sind der gemeinsame Datenspeicher
(quasi eine einfache „Datenbank in Dateiform"), das Firmenlaufwerk ist der „Fileserver".
Die gesamte Zusammenführungs- und Sicherheitslogik steckt in der App.

> **Voraussetzung:** Die gemeinsame Nutzung braucht **Microsoft Edge oder Google Chrome**
> (Desktop). In Firefox/Safari funktioniert die Datei-Anbindung nicht.

---

## 3. Einrichtung

### 3.1 App-Datei bereitstellen (einmalig)

Die `Werkstatt_Kalender_TPM.html` an einen Ort legen, den alle öffnen können – den
gemeinsamen Ordner auf dem Firmenlaufwerk. (Die HTML wird nur
*geöffnet/gelesen*, nie beschrieben – deshalb ist das Laufwerk hier unproblematisch.)

**Geöffnet wird sie nicht mehr direkt per Doppelklick, sondern über einen kleinen
Ausliefer-Dienst auf dem eigenen Rechner.** Grund: Chrome merkt sich seit Version 147
den Dateizugriff nicht mehr, wenn eine Seite als Datei (`file://…`) geöffnet wird – die
Daten-Datei müsste dann nach jedem Neuladen neu herausgesucht werden. Über
`http://localhost:8765/` bleibt die Verbindung erhalten wie früher.

Einrichtung je Arbeitsplatz, etwa fünf Minuten:

1. `arbeitsplatz/Werkstatt-Cockpit-Start.zip` entpacken, Ordner `Cockpit` auf den Rechner legen
   (Desktop oder `C:\Werkstatt`) – **nicht** in den Netzwerkordner, dort sind keine
   Rechte nötig.
2. Doppelklick auf `Cockpit starten.cmd`.
3. Desktop-Verknüpfung darauf anlegen, umbenennen in „Werkstatt-Cockpit",
   unter Eigenschaften → *Ausführen* auf **Minimiert** stellen.
4. Dieselbe Verknüpfung nach `shell:startup` kopieren, dann startet der Dienst
   beim Anmelden von allein.
5. **Alte Verknüpfung auf die HTML-Datei löschen**, sonst öffnet jemand versehentlich
   wieder die Variante, die sich nichts merkt.

Vollständige Beschreibung samt Fehlerbildern: `arbeitsplatz/Anleitung-Arbeitsplatz.md`.

> **Beim ersten Start über die neue Adresse ist der lokale Speicher leer.** Das ist
> harmlos – erst die Dateien verbinden (3.2 und 3.3), dann steht alles wieder da.
> Nur der **eigene Name** muss neu eingetragen werden (3.4): Er ist absichtlich
> geräteweise gespeichert und kommt nicht aus der gemeinsamen Datei.

### 3.2 Daten-Datei verbinden (einmalig pro Gerät)

1. App öffnen → oben rechts das **Ordner-Symbol** → **„Vorhandene Datei öffnen …"**
2. Die `werkstatt-kalender-daten.json` im gemeinsamen Werkstatt-Ordner auf dem Laufwerk auswählen.
3. Der Browser merkt sich die Datei. Nach einem Browser-Neustart einmal auf
   **„Jetzt verbinden"** klicken – ein Klick, fertig.

Gibt es noch keine Daten-Datei, legt der erste Nutzer sie über **„Neue Datei anlegen …"**
im selben Ordner an.

> **Rote Leiste: „Dieser Browser gibt die gemerkte Datei nicht mehr frei"**
>
> Diese Leiste erscheint nur, wenn die App noch **direkt als Datei** geöffnet wird
> (`file://…`) – auf einem Arbeitsplatz, der nach 3.1 eingerichtet ist, kommt sie
> nicht vor. Ab Chrome 147 ist ein gemerkter Dateiverweis dort unbrauchbar: Der
> Browser antwortet auf ihn überhaupt nicht mehr, weder mit einer Freigabe noch mit
> einer Ablehnung.
>
> - **Sofort weiterarbeiten:** in der roten Leiste auf **„Datei auswählen …"** klicken
>   und dieselbe Datei erneut wählen. Es geht nichts verloren.
> - Steht danach *Schreibschutz*, den zweiten Knopf **„Mit Schreibrecht verbinden …"**
>   nehmen: dieselbe Datei wählen, **„Ersetzen"** bestätigen. Der Inhalt wird vorher
>   gelesen und zusammengeführt, nicht überschrieben.
> - **Dauerhaft behoben** ist es mit dem Ausliefer-Dienst aus 3.1.
>
> Beide Öffnungsarten dürfen nebeneinander laufen – sie lesen und schreiben dieselben
> Dateien. Wo PowerShell gesperrt ist, bleibt der alte Weg also benutzbar, nur mit dem
> zusätzlichen Klick nach jedem Neuladen.

### 3.3 Störungen-Datei verbinden (einmalig, eigene Datei)

Die Störungen liegen **bewusst in einer eigenen Datei**, die **alle** bearbeiten dürfen –
auch reine Leser der Hauptdaten.

1. **Einmal anlegen (macht Roberto):** Reiter **Störungen** → **„neu anlegen …"** →
   im **selben Werkstatt-Ordner** als `werkstatt-stoerungen.json` speichern.
2. **Rechte prüfen (IT-Freigabe):** diese Datei braucht **Schreibrecht für alle** (auch für die,
   die die Hauptdaten nur ansehen dürfen).
3. **Auf jedem Gerät verbinden:** Reiter **Störungen** → **„Störungen-Datei öffnen …"** →
   die Datei auswählen. Wird danach dauerhaft gemerkt.

> Diese Datei nur **ein einziges Mal** anlegen. Bei App-Updates nichts neu machen.

Seit dem 21.09. stehen dieselben Wege auch in der **Dateiverwaltung** (Ordner-Symbol
oben rechts → Dialog „Gemeinsame Datei"), im Abschnitt **Störberichte-Datei**:
neu anlegen, vorhandene öffnen (auch zum Wechseln auf eine andere Datei), mit
Schreibrecht verbinden und trennen – mit Kennkarte der verbundenen Datei
(Einträge, Größe, letzte Änderung). Der Abschnitt steht auch Lesern offen.

### 3.4 Namen eintragen (einmalig pro Gerät, wichtig)

**⚙ → „Dein Name (dieses Gerät)"**, z. B. `R. Ciraci`.

Der Name wird als Urheber in den **Verlauf** geschrieben und bei Störberichten als
Bearbeiter vorgeschlagen. Er bleibt auf dem jeweiligen Gerät und wandert nicht in die
gemeinsame Datei. **Wer keinen Namen einträgt, erscheint im Verlauf als „Unbekannt"** –
damit ist der Verlauf für diesen Arbeitsplatz wertlos. Zwei Minuten Aufwand pro PC.

> Ist die **Benutzerliste** eingerichtet (Kapitel 4), entfällt dieser Schritt:
> Die Anmeldung trägt den Benutzernamen automatisch als Gerätenamen ein.

### 3.5 Konflikt-Wächter (optional, empfohlen)

Nur relevant, falls die Datei je in einem per Cloud synchronisierten Ordner liegt –
auf dem Firmenlaufwerk entstehen keine Konfliktkopien. Sync-Programme legen bei
zeitgleichen Änderungen Kopien an (`…-PCNAME.json`). Der **Konflikt-Wächter** sammelt
solche Kopien automatisch ein und führt ihren Inhalt zusammen. Einrichtung: im Dialog
**Gemeinsame Datei** den Ordner einmalig freigeben. Danach läuft es von selbst.

### 3.6 OEE aus einer Excel-Tabelle (optional)

Auf der Übersicht kann eine Kachel den **OEE-Wert direkt aus einer
Excel-Tabelle** anzeigen. Einmal eingerichtet, gilt das für alle – die
Einrichtung steht in der gemeinsamen Datei.

**Einrichten:** ⚙ → Reiter **OEE** → **„Ordner wählen …"** (der Ordner auf
dem Firmenlaufwerk, in dem die Tabelle liegt – oder den Pfad einfach in die
Zeile einfügen) → Datei und Tabellenblatt wählen → **„OEE-Quelle übernehmen"**.

Zwei Dinge sind dabei getrennt:

- Der **Ordner** gilt für *dieses Gerät*. Ein Ordnerzugriff lässt sich nicht
  weitergeben – er gilt nur in dem Browser, der ihn erteilt bekommen hat.
  Jeder Arbeitsplatz wählt ihn also einmal selbst; nach einem Browser-Neustart
  genügt ein Klick auf „wieder freigeben".
- **Dateiname und Spaltenzuordnung** stehen in der gemeinsamen Datei und
  gelten *für alle*. Das wird einmal eingerichtet, nicht an jedem Rechner.

Liegt die Tabelle ausnahmsweise im Datenordner, genügt dessen Freigabe – dann
wird dort gesucht, und der zweite Ordner entfällt.

**Im Server-Betrieb** (Cockpit über den BTA-Server) lesen alle Rechner die
Tabelle als **Kopie auf dem Server**. Dorthin bringt sie ein Cockpit-*Programm*,
das Zugriff auf das Laufwerk hat und den Ordner gewählt hat – das genügt an
einem einzigen Rechner; es spielt die Datei nur ein, wenn Excel sie geändert
hat. Browser und Monitor brauchen keinen Ordner. Fehlt die Kopie noch, sagt die
Kachel das im Tooltip („liegt noch nicht auf dem Server …“). Der Dienst
schreibt nie in die Tabelle; die Status-Seite des Servers nennt die Quellen mit
dem Stand der Vorlage.

Die Spalten erkennt die App an den Überschriften (*Datum, Uhrzeit, Anlage,
Schicht, OEE, Verfügbarkeit, Leistung, Qualität*); jede Zuordnung lässt sich
darunter von Hand ändern. **Auch Pivot-Tabellen werden verstanden:** Ein über
mehrere Zeilen verteilter Kopf wird zusammengesetzt („Gesamt:" über „OEE%n"
ergibt *Gesamt: OEE%n*), bei mehreren OEE-Spalten gewinnt die Gesamt-Spalte,
und Zwischenzeilen (FRÜH/MITTAG/NACHT) zählen nicht doppelt. **Hat die
Tabelle eine GES-/Gesamtergebnis-Zeile, zeigt die Kachel genau diese Zahl** –
das ist die Zahl, die zählt; der Zeitraum ist dann der in Excel gefilterte.
Der jüngste Tag steht zur Einordnung im Tooltip und in der Übersicht.

**Was die Kachel zeigt:** ohne Summenzeile das Mittel über **alle Anlagen der
letzten 24 Stunden**, dazu den Pfeil zum Vergleich mit den 24 Stunden davor.
Ein **Klick auf die Kachel** öffnet die Auswertung: **Monatsverlauf**
(Tageswerte des jüngsten Monats) und **Jahresverlauf** (Monatsmittel) als
Punkt-Linien-Kurve wie bei der TPM-Termintreue, die Punkte in Ampelfarben
– und darunter, sofern die Tabelle je Anlage
liefert, jede Anlage mit ihrem Wert, die schlechteste oben, denn die ist der
Grund hinzuschauen. Steht der Pivot-Filter nur auf einem Monat, ist der
Jahresverlauf entsprechend kurz – für das volle Bild in Excel den Filter auf
das ganze Jahr stellen.

Für „letzte 24 Stunden" braucht jede Zeile einen Zeitpunkt. Die App nimmt in
dieser Reihenfolge: eine **Uhrzeitspalte**, eine **Uhrzeit im Datum**, sonst
den Beginn der genannten **Schicht** (6 / 14 / 22 Uhr, dieselben Grenzen wie
im Schichtplan). Steht in der Tabelle nur ein Datum, wäre ein
24-Stunden-Fenster geraten – dann zeigt die Kachel den jüngsten Tag und
schreibt den Tag auch dazu.

Fehlt eine OEE-Spalte, wird sie aus *Verfügbarkeit × Leistung × Qualität*
gerechnet. Gemittelt wird **ungewichtet** über die Anlagen – ohne Laufzeit
oder Stückzahl je Zeile wäre jede Gewichtung erfunden.

- **Gelesen** wird jede Minute und immer, wenn man aus Excel in die App
  zurückklickt – aber nur, wenn Excel die Datei wirklich geändert hat.
- **Geschrieben wird nie.** Die Tabelle gehört jemand anderem; der Ordner wird
  ausdrücklich nur *lesend* angefragt, die App kann auf dem Laufwerk nichts
  verändern.
- **Hinkt die Tabelle hinterher** – steht in den letzten 24 Stunden nichts
  darin –, sagt die Kachel das („veraltet") und nennt in der Übersicht, wie
  viele Stunden der jüngste Eintrag zurückliegt. Eine alte Zahl darf nicht wie
  eine frische aussehen.
- Fehlt die Datei oder passt die Zuordnung nicht, sagt die Kachel das
  ausdrücklich. Es erscheint **nie** eine erfundene Zahl.
- Prozente dürfen als `0,87` oder als `87` in der Tabelle stehen, Datumsangaben
  als echtes Datum oder als Text (`05.08.2026`, `2026-08-05`).

---

## 4. Rollen & Rechte

Es gibt **zwei Ebenen**, und beide müssen schreiben erlauben:

**Ebene 1 – die Datei-Rechte** (Laufwerksrechte der IT).
Wer die Daten-Datei nur ansehen darf, kann auch mit Tricks nichts speichern –
das ist das echte Schloss.

**Ebene 2 – die Benutzerliste in der App** (⚙ → **Benutzer & Rechte**, eigener
Reiter seit dem 21.09., nur für Verwalter). Sie ist freiwillig: Solange keine Benutzer angelegt sind, verhält
sich die App wie immer. Legt der Werkstattleiter Benutzer an, fragt die App
auf jedem Gerät **einmal** nach dem Benutzernamen (plus Kennwort, falls
vergeben) und merkt sich die Wahl. Drei Rollen:

- **Verwalter** – schreiben und die Benutzerliste pflegen (Werkstattleiter + Vertreter).
- **Bearbeiter** – schreiben.
- **Leser** – nur ansehen (blaue „Schreibschutz"-Leiste).

**Ohne Anmeldung ist die App grundsätzlich Nur-Leser** – im Anmelde-Fenster
führt „Nur ansehen (ohne Anmeldung)" direkt in die Ansicht (wie ein Aushang),
oben rechts steht dann ein blauer **Anmelden**-Knopf für später. Schreiben
gibt es nie ohne Anmeldung.

Die Anmeldung ist ein **Schreibfeld, keine Auswahlliste** – der Dialog verrät
die Benutzernamen nicht, und bei falschem Namen oder Kennwort kommt bewusst
dieselbe Meldung. Groß-/Kleinschreibung des Namens ist egal.

Die Liste liegt in der gemeinsamen Datei: Eine Rechteänderung im ⚙ gilt sofort
für alle. Kennwörter stehen nie im Klartext in der Datei. Der letzte Verwalter
kann nicht gelöscht oder herabgestuft werden – sonst könnte danach niemand mehr
Benutzer pflegen. **Abmelden:** der Knopf oben rechts (Tür-Symbol) – für alle
Angemeldeten, auch Leser. Danach lässt sich im Anmelde-Fenster ein anderer
Benutzer eintragen oder über **„Gemeinsame Datei verbinden / wechseln …"**
eine andere JSON-Datei anwählen. Der Sinn der Liste: Die Rechtevergabe hängt
damit **nicht an den Datei-Freigaben des Laufwerks** – alle bekommen dieselbe Datei, wer
was darf, steht in der App.

**Ansichts-Schalter (seit dem 21.09.).** Für den Verwalter ist das Auge oben
rechts ein Schalter: **Cockpit ansehen als Verwalter / Bearbeiter / Leser**.
Damit prüft er in Sekunden, was eine Gruppe nach der Rechte-Tabelle sieht und
darf – eine orange Leiste erinnert daran, „Zurück zur Verwalter-Ansicht" holt
ihn zurück. Der Nachtschicht-Modus steckt im selben Menü. Bearbeiter und Leser
haben dafür seit dem 29.09. einen eigenen **Mond-Knopf** 🌙 oben rechts (reine
Anzeige, kein Recht – deshalb ohne Zeile in der Rechte-Tabelle).

**Gruppen-Verwalter (seit dem 21.09.).** Wer sich in der Leit-Werkstatt
(Scheurich) als **Verwalter** anmeldet, bekommt auf diesem Rechner einen
Gruppen-Pass: In der Kopfzeile erscheint neben dem Standort der Knopf
**„⇄ Soendgen Keramik"**, ein Klick lädt die App mit dem Soendgen-Bestand. Dort
gilt er als Verwalter – ohne in der Soendgen-Benutzerliste zu stehen; Soendgen
sieht davon in seinen Einstellungen nichts (Kopfzeile: „Gruppen-Verwalter").
Zurück geht es genauso. **Abmelden** (auch in Soendgen) nimmt den Pass vom
Rechner. Die Datendateien der anderen Werkstatt müssen auf dem Rechner einmal
verbunden werden (Ordner-Symbol), danach merkt er sie sich je Werkstatt.

**Klar getrennt bleibt alles andere:** Mitarbeiter, Anlagen, Benutzerliste,
Rechte, Regeln, Schichtplan, Störberichte und Zeiterfassung liegen je Werkstatt
in eigenen Dateien; Browser-Zwischenspeicher und Sicherungen sind je Werkstatt
getrennt. Gemeinsam sind nur die Programmdatei und der Update-Ordner.

**Rechte je Gruppe frei einstellen (⚙ → Benutzer & Rechte, nur Verwalter).**
Seit dem 21.09. legt der Verwalter je Bereich fest, was Bearbeiter und Leser
dürfen: **ausgeblendet** (der Reiter fehlt), **nur ansehen** oder
**bearbeiten** – für Schichtplan, Planung, To-do, Störungen, Backlog,
Zeiterfassung, TPM, Pinnwand, Linkstreifen und Aufnahme (Leser: aus –
Sortieren schreibt immer). Aktionen (Drucken,
Werkstatt-Monitor, Datensicherung, Zahnrad, Störung melden) sind je Gruppe
gesperrt oder erlaubt. Der Verwalter ist durch die Spalten der Gruppen nie
eingeschränkt. Seit dem 01.12. hat er eine eigene Spalte: Einen **Bereich**,
den in der Werkstatt niemand braucht (z. B. Zeiterfassung), kann er dort auch
**für die Verwalter ausblenden** – an derselben Stelle wieder einschalten.
Aktionen (Zahnrad, Datensicherung, Monitor) lassen sich so nicht abschalten,
der Verwalter kann sich also nicht aussperren. Ein Leser
bleibt Nur-Leser (Höchststufe „nur ansehen"); die eine Ausnahme sind
Störberichte, die laut Grundregel auch Leser schreiben dürfen. Die Matrix liegt
in der gemeinsamen Datei und gilt beim nächsten Abgleich auf jedem Rechner.
Ohne eigene Einstellung gilt genau das bisherige Verhalten.

**Schichtplan-Notizen je Gruppe.** An jeder Zellen-Notiz im Schichtplan steht
„Sichtbar für": **Alle** (auch Leser), **Bearbeiter und Verwalter** oder **Nur
Verwalter**. Wer die Notiz nicht sehen darf, sieht weder das rote Eck noch den
gelben Kasten. Bestehende Notizen gelten weiter für alle; der Verwalter sieht
an eingeschränkten Notizen ein kleines Schloss.

**Übersicht je Rechner zusammenstellen (⚙ → Personalisieren, nur Verwalter).**
Welche Bausteine die Übersicht zeigt und in welcher Reihenfolge, wird **je
Rechner** gespeichert – der Morgenrunden-Rechner darf anders aussehen als der
am Schreibtisch. Layout-Vorlagen (Standard, Whiteboard, Morgenrunde,
Morgenrunde – Kacheln, Leitstand, Planung, Schlank) als Einstieg, danach jeder Baustein einzeln an/aus
(Hinweisleisten, Kennzahlen, TPM-Quote, OEE, Uhr, Heute da, offene Störungen,
Tagesliste, Pinnwand, Linkstreifen) und die vier Abschnitte in der Reihenfolge
tauschbar. „Auf Standard zurücksetzen" holt die gewohnte Übersicht zurück.

**Dieser Rechner (⚙ → Personalisieren, unten).** Startansicht beim Öffnen
(Übersicht, Schichtplan, Berichte, TPM), Zoom 80–150 % für den Hallenbildschirm,
Nachtmodus automatisch in einem Zeitfenster (z. B. 20–6 Uhr) und der
Leser-Rücksprung zur Übersicht in Minuten. Gilt sofort und nur auf diesem Rechner.

**Regeln & Listen (⚙ → Regeln & Listen, für alle Rechner).** Was je Werkstatt
anders ist: das **Bundesland** für die gesetzlichen Feiertage und **eigene freie
Tage** (Betriebsferien, Brückentage – zählen wie Feiertage), die Auswahllisten
**Fehlerart** und **Abwesenheitsgrund**, die **Gewerk-Namen**, **Schwellen und
Ziele** (Störung „lang" ab X Minuten, To-do-Vorwarnung X Tage vor der Frist,
TPM-Quote-Ziel, OEE-Farbgrenzen, Archiv-Erinnerung ab X Jahren),
**Textbausteine** für Pinnwand und Störbericht sowie zusätzliche
**Pflichtfelder** im Störbericht. Übernommen wird mit „Speichern"; ohne eigene
Einstellung gilt der bisherige Stand.

Der direkte Weg: **„Übersicht direkt anordnen"** (oben im Reiter) friert die
Übersicht ein. Jede Kachel bekommt einen orangen Rahmen mit Griff – am Griff
ziehen oder mit den Pfeilen schieben, **✕** blendet aus, **⇄** tauscht
Tagesliste und Pinnwand die Seiten, Ausgeblendetes steht oben in der Leiste
als „+"-Chip zum Zurückholen. Solange der Modus an ist, nimmt der Inhalt
keine Klicks an. **Fertig** oder **Esc** beendet ihn; jede Änderung ist sofort
gespeichert.

> **Ehrlich gesagt:** Die Benutzerliste ist eine **Leitplanke gegen Versehen,
> kein Schloss.** Die App liegt offen auf dem Laufwerk; wer den Datenordner
> öffnen darf, kommt an ihr vorbei, und ohne Kennwort kann jeder jeden Namen
> wählen. Echtes Sperren leisten nur die Datei-Rechte (Ebene 1). Für den
> Werkstattalltag ist das dasselbe Vertrauensmodell wie beim Papier-Schichtbuch.

**Wichtige Ausnahme – Störungen:** Die Störungen-Datei ist für **alle** freigegeben.
Deshalb dürfen **auch Leser** Störungen anlegen, bearbeiten und löschen – aber nur die
Störungen, nicht den Rest.

---

## 5. Die Bereiche im Detail

- **Kachelreihe der Übersicht:** sieben Kacheln in einer Zeile, alle gleich
  groß – *Heute fällig, Heute erledigt, Überfällig, Diesen Monat, Wartung &
  R+I, OEE* und die *Uhr* (Uhrzeit, laufende Schicht, Zeitpunkt der Übergabe).
  Ein Klick auf die OEE-Kachel führt in die Einrichtung (Abschnitt 3.6).
- **Linkstreifen (nur für Bearbeiter):** eine Zeile direkt unter der Menüleiste,
  **auf der Übersicht**. Ein Klick auf einen Chip öffnet die Datei oder die Seite.
  Über **RC/AR** wird zwischen der eigenen Sammlung und der der Vertretung
  umgeschaltet; hinter **🔗 Links** stecken Anlegen, Ändern, Sortieren und Löschen.
  **Ans Benutzerkonto gebunden (seit dem 21.09.):** Im Zahnrad unter
  **Benutzer & Rechte** hat jeder Benutzer das Feld **Link-Sammlung** (Kürzel,
  z. B. RC). Steht dort ein Kürzel, sieht der Benutzer im Streifen **nur diese
  Sammlung** – der Umschalter verschwindet. Ein neues Kürzel legt eine leere
  Sammlung an, die mit dem ersten Link entsteht. Leer = alle Sammlungen mit
  Umschalter, wie bisher.
  Die Sammlung liegt in der gemeinsamen Datei – die Vertretung hat dieselbe Liste
  vor sich. Laufwerks- und Netzwerkpfade öffnen sich direkt, wenn das Cockpit über
  das Desktop-Symbol gestartet wurde; sonst wird der Pfad in die Zwischenablage
  gelegt und im Explorer eingefügt.
- **Störungen:** links die Filterleiste mit denselben Begriffen wie im alten
  Schichtbuch (*nach Datum und Schicht*, *nach Anlage*, *nach Nummer*, *nach
  Status*, *nach Gewerk*), dazu Zeitraum und Schnellzugriff mit Zählern. Jeder
  Störbericht trägt eine **Nummer** aus Jahr und laufender Zahl (`2026-0214`);
  in der Liste steht der hintere Teil. Offene Berichte haben links eine rote
  Kante. Tragen zwei Berichte dieselbe Nummer – möglich, wenn zwei Leute in
  derselben Sekunde melden –, meldet die App das und bereinigt es auf Klick.
  Ganz unten in der Leiste steht **Alle Berichte löschen** für den einen Fall,
  für den es gedacht ist: Testdaten vor dem Roll-out wegräumen.
- **Wer war das?** Jeder Eintrag trägt seinen letzten Urheber mit sich
  (`geaendertVon`), zusätzlich zum Verlauf im ⚙-Dialog. Der Verlauf altert
  nach 90 Tagen heraus und fasst ab vier Änderungen zusammen – am Eintrag
  selbst bleibt der Name dauerhaft. Im Störbericht steht er unten:
  „… · zuletzt geändert von T. Klein". Den eigenen Namen setzt man einmalig
  im ⚙ unter **Dein Name (dieses Gerät)**.
- **Schreibschutz, obwohl du Rechte hast?** Ein Schreibversuch kann auch
  fehlschlagen, weil die Datei gerade **belegt** ist – etwa weil das Cockpit
  in einem zweiten Fenster offen ist oder gerade kopiert wird. Die App meldet
  das, stuft aber nicht mehr dauerhaft auf „nur ansehen" zurück; das tut sie
  nur noch bei einer echten Ablehnung durch Browser oder Laufwerk.

  **Wenn ein Gerät trotzdem im Schreibschutz feststeckt** – etwa noch aus der
  Zeit vor diesem Stand –, gibt es einen Notausgang, der bewusst nicht in der
  Oberfläche steht: Die App über die **Verknüpfung** öffnen (also
  `localhost:8765`, nicht per Doppelklick) und in der Adresszeile
  **`?verwalten=1`** anhängen:

  > `http://localhost:8765/?verwalten=1`

  Im gelben Balken erscheinen dann zwei Knöpfe: **„Schreibzugriff erneut
  versuchen"** und **„Mit Schreibrecht verbinden …"** (dieselbe Datei wählen,
  „Ersetzen" bestätigen – der Inhalt bleibt erhalten, er wird vorher gelesen
  und zusammengeführt). Versteckt sind sie deshalb, weil „Andere Datei
  wählen" für einen echten Nur-Leser zu verlockend wäre.

  **Wichtig: immer über die Verknüpfung arbeiten, nie per Doppelklick.** Der
  Browser führt für `localhost:8765` und `file://` getrennte Merklisten –
  Dateiverweis, Zugriffsmodus, Zwischenspeicher. Per Doppelklick geöffnet
  läuft die App zwar, kennt aber keine Verbindung und verlangt jedes Mal ein
  neues Anwählen der Datei. Genau dabei ist am 03.08. die falsche Datei
  erwischt worden.
- **Welche Datei ist eigentlich verbunden?** Der Browser gibt keinen Pfad
  heraus – zwei Dateien gleichen Namens sind am Namen allein nicht zu
  unterscheiden. Statt eines Pfades zeigt die App deshalb eine **Kennkarte**:
  Name, Zahl der Einträge, Größe und letzte Änderung. Zu sehen im
  Ordner-Symbol (Mauszeiger) und im Teilen-Dialog. Ist der Werkstatt-Ordner
  über den Konflikt-Wächter freigegeben, steht dort zusätzlich der Ordnername.
- **Warnung beim Widerspruch:** Stehen auf dem Rechner Einträge und in der
  eben gewählten Datei **keiner**, fragt die App nach – mit den Kenndaten
  daneben und „Andere Datei wählen …" als erstem Knopf. Genau das hat am
  03.08. gefehlt. Beim Neuanlegen oder beim allerersten Start kommt die Frage
  nicht: Dort ist eine leere Datei zu Recht leer, und eine Rückfrage, die
  jedes Mal erscheint, klickt man irgendwann weg, ohne hinzusehen. Dass eine
  Datei leer ist, steht ohnehin dauerhaft in der Kennkarte. Nur-Leser bekommen
  die Frage nicht – ihnen „Andere Datei wählen" anzubieten wäre dieselbe
  Einladung, die im Schreibschutz-Balken bewusst versteckt ist.
- **Zwei Fenster derselben App:** Sie teilen sich den Zwischenspeicher des
  Browsers. Damit das zweite Fenster nicht die frischen Einträge des ersten
  als „gelöscht" meldet, merkt sich jedes Fenster seinen **eigenen** letzten
  Stand – gelöscht wird nur, was dieses Fenster selbst entfernt hat.
- **Falsche Uhrzeit:** Geht die Uhr eines Rechners nach, tragen seine
  Änderungen ältere Zeitstempel als die der anderen – beim Zusammenführen
  entscheidet aber genau dieser Stempel. Damit dabei nichts verlorengeht,
  bekommt eine Änderung immer einen Stempel **über** dem der Fassung, auf der
  sie beruht. Zusätzlich erscheint ein Hinweis, wenn die Zeitangaben in der
  Datei mehr als drei Minuten in der Zukunft liegen – die Uhrzeiten selbst
  (auch im Prüfnachweis) sind dann nämlich falsch, und das kann nur die
  Windows-Zeit richten.
- **Zwei an einem Bericht:** Ändert jemand anderes einen Störbericht, während
  deine Bearbeiten-Maske offen ist, fragt die App beim Speichern nach – mit
  Namen, Uhrzeit und dem, was in der anderen Fassung steht. Zur Wahl stehen
  **„Andere Fassung übernehmen"** (deine Eingabe wird verworfen) und
  **„Meine Fassung speichern"** (ersetzt die andere). Ohne diese Rückfrage
  würde beim Zusammenführen einfach der spätere Zeitstempel gewinnen – und
  niemand erführe davon.
- **Übersicht / Cockpit:** Kennzahlen (heute fällig, erledigt, überfällig, Monats- und
  Jahresquote als Halbkreis **mit ausgeschriebenem Monatsnamen**), eine **analoge Uhr**
  mit der laufenden Schicht (z. B. *Do., 23.07. · Spät ab 14:00*), „Heute da",
  **offene Störungen als Gedankenstütze**, Tagesliste und **Pinnwand**.
  Neue Pinnwand-Notizen über das **+**; Notizen lassen sich **anheften** (📌)
  und auf den **Monitor** legen (📺, läuft nur bei Zetteln für „Alle").
- **Kennzahlen-Kacheln selbst zusammenstellen (seit dem 23.09.):** Im
  Anordnen-Modus (⚙ → Personalisieren → „Übersicht direkt anordnen") hat
  jede Kachel der Kennzahlen-Reihe ein **▾** im Griff. Es öffnet die Liste
  aller Kennzahlen, die das Cockpit rechnet, nach Themen gruppiert: Termine,
  Quoten, Störungen, To-dos & Team, Einkauf, Sonstiges (auch ein freier
  Text). Oben im Menü wählst du die **Darstellung** – Zahl, Halbkreis,
  Verlauf (6 Monate bzw. Wochen), Ampel oder Top 3 – und den **Zeitraum**
  (Monat, Jahr, 30 Tage, Woche). „+ Kachel hinzufügen" legt weitere Kacheln
  an, ✕ entfernt eigene und blendet feste aus. Dieselbe Wahl gibt es als
  **Tabelle im Zahnrad** (Personalisieren → „Kennzahlen-Kacheln") mit den
  Reitern **Dieser Rechner / Leser-Übersicht / Bearbeiter-Übersicht**: Die
  beiden Gruppen-Reiter sind Vorlagen in der gemeinsamen Datei – jeder
  Leser- oder Bearbeiter-Rechner ohne eigene Anordnung übernimmt sie von
  selbst; das Auge („Ansicht als Leser") zeigt dem Verwalter genau diese
  Vorlage. **Je Benutzer (seit 02.12.):** Daneben steht die Auswahl
  **„Benutzer …“** – der Verwalter wählt einen Namen und legt für ihn eine
  eigene Übersicht an (mit Standard, von der Gruppe oder von diesem Rechner
  übernommen) und ändert dann die Kacheln wie bei den Gruppen. Sie geht der
  Gruppen-Vorlage vor und gilt an jedem Rechner, an dem sich die Person
  anmeldet. Hat ein Rechner selbst eine eigene Anordnung („Dieser Rechner“),
  geht die des Rechners vor. Namen mit eigener Übersicht tragen in der
  Auswahl ein ✓; „Eigene Übersicht löschen“ stellt wieder die Gruppe ein.
  Einstellen kann nur der Verwalter. Ampel und Halbkreis lesen das Quoten-Ziel aus „Schwellen &
  Ziele"; ohne Ziel gilt grün ab 90 %, gelb ab 75 %.
- **Morgenrunde – Kacheln (seit 02.12.):** Die Layout-Vorlage
  **„Morgenrunde – Kacheln“** (⚙ → Personalisieren, auch im Anordnen-Modus
  unter „Vorlage wählen“) zeigt auf der Übersicht nur das, was die Runde am
  Morgen braucht. Oben sechs kleine Kacheln, jede mit einer Überschrift und
  einem Wert: **OEE gestern** (aus der Excel-Tabelle; fehlt der gestrige Tag,
  steht der jüngste Tag mit Datum da), **PitStop heute**, **Nächster PitStop**
  (der erste offene nach heute), **Unfälle** des Jahres, **Meiste Störungen**
  (Anlage mit den meisten Störberichten der letzten 30 Tage) und **Werkstatt
  heute** (Köpfe Früh · Spät · Nacht). Darunter zwei große Kacheln:
  **Störungen offen** und **Störungen · letzte 3 Schichten** – die letzten
  drei abgeschlossenen Schichten wie im Schichtbericht, die laufende Schicht
  zählt nicht. Ein Klick auf **„letzte 3 Schichten“** öffnet das bekannte
  Blatt **„Schichtbericht Störungen“** in einem eigenen Fenster (seit 08.12.;
  dasselbe wie der Knopf „Schichtbericht“ im Störungs-Bereich – OEE je
  Anlage, PitStop, Tabelle je Schicht). Ein Klick auf **„Störungen offen“**
  öffnet die offenen Berichte als Liste auf der Übersicht, je Bericht eine
  Zeile (Anlage, „seit … Tagen“, Störung, rechts „offen“); ein Klick auf die
  Zeile zeigt Ursache, Getan, „Noch zu tun“ und die Berichtsnummer, „‹ Zurück
  zur Übersicht“ führt zu den Kacheln. Wer den Schichtbericht laut
  Rechte-Tabelle nicht sehen darf, bekommt auch für die letzten drei
  Schichten diese Liste statt des Blatts. Die kleinen Kacheln springen in ihren
  Bereich (OEE-Übersicht, TPM-Plan, Störberichte der Anlage, Schichtplan;
  Unfälle nur für den Verwalter ins ⚙). Eine Kachel ohne Pfeil hat kein Ziel.
  Für **eine Person** (z. B. den Betriebsleiter): ⚙ → Personalisieren →
  „Benutzer …“ → Name wählen → **„Morgenrunde – Kacheln anlegen“**; für eine
  Gruppe derselbe Knopf im Gruppen-Reiter. Wer den Bereich Störungen nicht
  sehen darf, sieht die zwei großen Kacheln nicht. Einzeln zuschalten lässt
  sich der Baustein auch in jeder anderen Übersicht („+ Morgenrunde-Kacheln“
  im Anordnen-Modus). Die ältere Vorlage „Morgenrunde“ gibt es weiter.
- **Whiteboard-Übersicht (Robertos Tafel vom 23.09.):** Die Layout-Vorlage
  **„Whiteboard"** (⚙ → Personalisieren, auch im Anordnen-Modus unter „Vorlage
  wählen") baut die Übersicht wie die Tafel aus dem Meeting: oben fünf
  Kacheln – seit dem 01.10. vorn zwei **Tabellen-Kacheln** (Robertos Skizze:
  Spalten Soll · Ist · Erfüllungsgrad, der Erfüllungsgrad als kleiner
  Halbkreis): **Tagesleistung** (Soll = alles, was heute im Tagesplan steht –
  jede Zeile der Tabelle: Plan-Punkte, Termine, To-dos mit Frist heute,
  eingeplante Arbeiten, Planungs-Notizen –, Ist = davon erledigt, grün ab
  80 %, gelb ab 50 %; Klick springt zum Tagesplan) und **TPM-Erfüllungsgrad**
  (Soll = geplante Termine des Monats, Ist = erledigte). Dann
  **BG-meldepflichtige Unfälle** (Jahreszahl als zweite Zeile, darunter die
  Zahl und „Ziel 0 · N Tage unfallfrei" – grün, solange kein Unfall erfasst
  ist, rot ab dem ersten meldepflichtigen Unfall des Jahres), **Backlog ·
  offen** als **Tacho** (Robertos Skizze: fünf Farbbänder, Zeiger, Skala 0
  links · Zielwert oben · Obergrenze rechts; der Stand = offene
  Backlog-Arbeiten heute; Zielwert und Obergrenze stehen im ⚙ unter „Schwellen
  & Ziele", Vorgabe 200 und 1000, die 0 ist fest) und **Budget <Jahr>** mit
  zwei Ringen nebeneinander: **IH** (Instandhaltung) und **INVEST**, je Anteil
  in Prozent, darunter das Ist und „von <Budget>" (ab 10.000 € in T€; über
  100 % wird der Ring rot). Budget und Ist je Topf stehen im ⚙ unter „Budget
  (IH · Invest)" (nur Verwalter); das Ist kommt später einmal am Tag aus einer
  Excel-Tabelle. „Backlog erledigt (live)" und „Kosten vom Jahresbudget"
  bleiben im Katalog für eigene Kacheln. Die Darstellung „Tabelle (Soll · Ist · Grad)" steht im Kachel-Menü
  auch für die Quoten und „To-dos Soll / Ist" zur Wahl; gespeicherte
  Whiteboard-Layouts von vor dem 01.10. werden beim Laden einmalig auf die
  neuen Kacheln umgeschrieben. Die Heute-Liste heißt seit dem 01.10.
  **„Tagesplan · Donnerstag, 01.10. · 10:42 Uhr"** – mit Datum und Uhrzeit
  neben der Überschrift. Seit dem 29.09. gibt es im Katalog zusätzlich
  **Backlog-Alter (> 48 h / 7 / 14 Tage)**: wie lange offene Backlog-Arbeiten
  seit ihrer Aufnahme liegen – große Zahl = älter als 14 Tage, Nebenzeile alle
  drei Stufen, als Ampel oder Top 3 (die drei ältesten); Klick öffnet den
  Backlog. Darunter die Tagesliste in voller Breite, dann die
  **Whiteboard-Zeile** mit Pinnwand, **Technischer Einkauf** und Heute da
  nebeneinander. Alle fünf Kennzahlen stehen auch einzeln im ▾-Katalog, die
  Whiteboard-Zeile ist ein eigenes Häkchen unter „Reihenfolge der Abschnitte",
  die Einkauf-Kachel ein eigener Baustein (bei bestehenden Rechnern aus). Für
  Leser und Bearbeiter gibt es im Zahnrad „Whiteboard anlegen" bzw. „Auf
  Whiteboard setzen" – dann zeigt jeder Rechner der Gruppe ohne eigene
  Anordnung die Tafel.
  Die **Einkauf-Kachel** zählt aus den Störberichten: Bedarf gemeldet
  (Ersatzteil eingetragen, nicht bestellt), bestellt und unterwegs, davon
  länger als 7 Tage, eingetroffen in den letzten 30 Tagen. Kosten und
  Bestellwege sind mit dem Einkauf noch abzustimmen.
  **Unfälle und Kosten** haben im Programm keine Quelle – sie werden im ⚙
  unter „Regeln & Listen" gepflegt: je Unfall ein Datum (Abschnitt
  „Sicherheit"), Jahresbudget und bisher Ausgegebenes (Abschnitt „Kosten &
  Budget"). Ohne Budget zeigt die Kosten-Kachel „Abstimmung Einkauf".
  Nebenbei: Alle Zahl- und Halbkreis-Kacheln der Übersicht tragen den Titel
  jetzt oben und stehen mittig – so wirkt die Reihe wie aus einem Guss.
- **Baukasten-Übersicht, Stufe 1 (seit dem 24.09.):** Die Übersicht ist ein
  Raster mit 12 Spalten. Jeder Bereich – Kennzahlen-Reihe, Heute da, Offene
  Störungen, Tagesliste, Pinnwand, Technischer Einkauf – ist ein Baustein mit
  Platz und Breite. Im Anordnen-Modus hat jeder Bereich denselben Rahmen wie
  eine Kachel: Griff zum Ziehen, ◀ ▶ für vor und zurück, ✕ zum Ausblenden,
  ▾ mit den Breiten-Chips 3 · 4 · 6 · 8 · 9 · 12 und unten rechts die
  Zieh-Ecke, die auf ganze Spalten rastet. Die Nachbarn rücken nach, was
  nicht mehr in die Zeile passt, rutscht in die nächste. Die Kennzahlen
  bleiben ein Block, ihre Kacheln ordnen sich innen wie bisher. Im Zahnrad
  steht dieselbe Wahrheit als Liste „Bausteine" mit Breite und ▲▼; die
  Leser- und Bearbeiter-Vorlagen tragen Reihenfolge und Breiten mit. Alte
  Anordnungen werden beim Öffnen übersetzt, niemand sieht nach dem Update
  einen Unterschied: Tagesliste und Pinnwand je halbe Breite, die frühere
  Whiteboard-Zeile wird zu Pinnwand · Einkauf · Heute da mit je 4 Spalten.
  Auf schmalen Bildschirmen stehen alle Bausteine untereinander.
- **Schichtbericht mit einem Klick (seit dem 28.09.):** Unter Berichte →
  Störungen steht oben rechts der Knopf **📄 Schichtbericht**. Ein Klick
  öffnet das bekannte Blatt der Morgenrunde sofort zum Anschauen – ohne
  Druck-Dialog, ohne Blattwahl; Drucken oder „Als PDF speichern" geht aus dem
  Fenster heraus wie bisher. Der Knopf steht allen Gruppen offen, Anschauen ist
  Lesen. Das Blatt zeigt die **drei zuletzt beendeten Schichten** – die
  laufende bleibt draußen, sie interessiert erst am nächsten Morgen (Roberto,
  29.09.): am Dienstagmorgen also Montag Früh, Spät und Nacht. Fällt eine der
  drei auf Samstag, Sonntag oder einen Feiertag (montags, nach Pfingstmontag
  …), zeigt es stattdessen die **letzten drei Schichten mit Einträgen** – ein
  Wochenend-Bericht zählt dabei mit. Dieselbe Wahl gilt für das Blatt im
  Druck-Dialog. Unter dem Kopf steht die Zeile **„Aktuell PitStop: Anlage |
  Nächster PitStop: Datum · Anlage"** – links, was heute ansteht (erledigte
  mit ✓), rechts der erste Tag nach heute, dazu die zwei danach. Das Fenster öffnet so groß, wie der
  Bildschirm hergibt, und wird nie schmaler als eine A4-Querseite. **Wer den
  Knopf sieht**, legt der Verwalter in der Rechte-Tabelle fest (Zeile
  „Schichtbericht", Standard: Bearbeiter und Leser sehen ihn).
- **Schneller Start mit der gemeinsamen Datei (seit dem 28.09.):** Beim
  Verbinden wird die Datei nur noch geschrieben, wenn das Zusammenführen
  etwas geändert hat (örtliche Einträge, neue Fassung). Vorher schrieb jeder
  Start die ganze Datei neu – auf dem Netzlaufwerk Sekunden, und wenn zwei
  Rechner gleichzeitig starteten, stufte sich einer dauerhaft auf „nur
  ansehen" zurück. Die örtliche Sicherung läuft im Hintergrund. Unter ⚙ →
  Verlauf & Sicherung steht **„Verbindung beim Start (gemessen)"**: gesamt,
  Verweis, Rechte, Lesen (mit Dateigröße), Abgleich und ob geschrieben wurde,
  für die gemeinsame und die Störungs-Datei. Dauert ein Rechner lange, steht
  dort, wo die Zeit hingeht; über 5 s ist rot.
- **Der Start hängt nie mehr (seit dem 28.09.):** Jede Frage an die Merkliste
  des Browsers hat eine Frist von 4 s. Hält ein zweites Fenster der App die
  Merkliste fest, läuft die App ohne gemerkte Datei weiter und sagt es
  („Läuft die App in einem zweiten Fenster?"), statt beim grauen Symbol zu
  stehen. Antwortet das Wiederverbinden insgesamt 30 s nicht, läuft die App
  mit dem örtlichen Stand weiter und nennt die Phase, in der es hängt. Ein
  **Start-Protokoll** vermerkt jede Phase sofort; blieb der vorige Start
  hängen, steht unter ⚙ → Verlauf & Sicherung rot, wo („Datei lesen, nach
  14 s"). Beim Verbinden prüft eine **Schreibprobe** (winzige Probedatei
  statt Rückschreiben der ganzen Datei), ob das Laufwerk schreiben lässt.
- **Schreibweg des Programms mit Anläufen (seit dem 28.09., neue
  Programm-ZIP nötig):** Das Programm schreibt die Datei über eine
  Zwischendatei und Umbenennen. Beide Schritte bekommen jetzt bis zu vier
  Anläufe (150 bis 1800 ms Pause), weil ein Virenscanner oder ein lesender
  Kollege die Datei kurz festhalten kann. Scheitert es endgültig, wird die
  Zwischendatei weggeräumt und die Meldung nennt den Schritt („Zwischendatei
  anlegen"). Alte 0-KB-Zwischendateien im Ordner werden vor dem Schreiben
  aufgeräumt.
- **Störbericht-Dialog neu (seit dem 28.09.):** Die Karte ist breiter (880
  px), Status, Datum und Schicht stehen in einer Zeile, Anlage und Teil in der
  nächsten, Gewerk, Fehlerart und Ausfallzeit darunter; der Bericht selbst
  (Beschreibung, Ursache, Maßnahme) hat volle Breite. Vorbelegt: **Status
  Erledigt**, **Schicht nach Uhrzeit** (Früh 6–14, Spät 14–22, sonst Nacht),
  **Bearbeiter-Kürzel leer** (jeder trägt sich selbst ein). Pflicht:
  Anlage, Beschreibung, Schicht, Status, Kürzel; bei Erledigt zusätzlich
  Ursache und Maßnahme (bei Offen dürfen die noch fehlen). „Behoben am" ist
  weg, die Uhrzeit des Speicherns gilt. Ersatzteile stehen ausgegraut mit
  **BALD**, Weiterleiten ebenso; **Fotos und Videos sind seit dem 08.12.
  frei** (siehe „Störbericht erfassen"). Die Anlagen-Liste ist eine
  eigene, scrollbare Liste: Klick ins Feld öffnet sie, Tippen filtert, Klick
  übernimmt.
- **Zwischendateien-Reste im Datenordner (seit dem 28.09.):** Dateien wie
  „werkstatt-kalender-daten.schreibe-22784.json" mit 0 KB sind
  fehlgeschlagene Schreibversuche des Programms auf diesem Rechner (die
  Zahl ist die Prozess-Kennung des Programmstarts). Das Cockpit räumt beim
  Verbinden die alten Reste seines Dateistamms (älter als 10 Minuten) weg
  und nennt den Befund unter ⚙ → Verlauf & Sicherung („2 gefunden, 1
  weggeräumt, 1 noch da"). Häufen sie sich, kann dieser Rechner nicht
  zuverlässig speichern: ⚙ → Diagnose starten, Rechte des Windows-Kontos
  auf den Ordner und den Virenscanner prüfen.
- **„Jetzt verbinden" nach jedem Start (Browser):** Läuft das Cockpit im
  Browser (Chrome/Edge), fragt der Browser nach jedem Neustart neu nach
  der Datei. Das ist Browser-Regel. Als Programm (Werkstatt-Cockpit vom
  USB-Stick) bleibt der Pfad gemerkt und die Datei ist beim Start verbunden;
  die Leiste sagt das jetzt dazu.
- **Import-Reste aufräumen (seit dem 28.09.):** Der ikom-Einleser überspringt
  jetzt leere Dokumente (keine Anlage, keine Beschreibung, nur eine Nummer)
  und Dokumente mit Datum in der Zukunft; die Bilanz nennt beides. Was ein
  früherer Import schon eingetragen hat, zeigt die Karte **„Import-Reste
  aufräumen"** unter ⚙ → Verlauf & Sicherung: so viele Berichte ohne Anlage
  und Beschreibung, so viele mit Datum nach heute. Ein Klick des Verwalters
  entfernt genau diese, echte Berichte bleiben.
- **Doppelte Störberichte (seit dem 29.09.):** Bis zum Stand vom 28.09. legte
  ein zweiter Klick auf „Speichern" denselben Bericht noch einmal an. Die Karte
  **„Doppelte Störberichte"** daneben findet sie: gleicher Tag, gleiche
  Schicht, Anlage, Text und Kürzel, binnen 10 Minuten zweimal gemeldet. Sie
  nennt je Gruppe, welcher Bericht bleibt (der vollständigste, bei Gleichstand
  die kleinere Nummer) und welche Nummern wegkommen; ein Klick des Verwalters
  entfernt genau diese. Zweimal dieselbe Störung in einer Schicht mit mehr als
  10 Minuten Abstand gilt nicht als Doppel.
- **Links nur mit zugeteilter Sammlung (seit dem 28.09.):** Ein Bearbeiter
  oder Leser ohne Kürzel in „Link-Sammlung" (⚙ → Benutzer & Rechte) sieht
  keinen Linkstreifen mehr, also auch keine fremde Sammlung. Mit Kürzel sieht
  er genau seine Sammlung. Der Umschalter über alle Sammlungen bleibt dem
  Verwalter.
- **Programm-Stand der Benutzer (seit dem 28.09.):** Unter ⚙ → Benutzer &
  Rechte steht unter der Benutzerliste die Tabelle **„Programm-Stand der
  Benutzer"**. Jeder Rechner meldet beim Start in die gemeinsame Datei, mit
  welcher Fassung er läuft (einmal je Fassung, höchstens alle 12 Stunden,
  ohne Verlaufszeile). Die Tabelle zeigt je Benutzer die Fassung, wann sie
  zuletzt gemeldet wurde und **✓ aktuell**, **⚠ veraltet** oder **noch nicht
  gemeldet** – oben „n von m aktuell". Wer nach einem Update auf „Jetzt
  aktualisieren" geklickt hat, steht beim nächsten Start auf aktuell. Leser an
  einer schreibgeschützten Datei können nichts melden und bleiben auf „noch
  nicht gemeldet".
- **Top 3 im Schichtbericht (seit dem 28.09.):** Oben im geöffneten Blatt
  steht der Knopf **⚠ Top 3**. Er klappt drei große Karten auf: die drei
  Störungen dieses Blatts, die sich am meisten wiederholen, gruppiert nach
  Anlage · Teil und gezählt über alle Berichte der letzten 7 Tage. Jede Karte
  zeigt rechts groß die Zahl („4×", „letzte 7 Tage") mit der Ausfallzeit der
  Woche und sieben Tagesbalken, links die Störung mit einer kleinen Analyse:
  wiederholt sich oder einmalig, Anzahl in 30 Tagen, wie viele offen, die
  häufigste Ursache, zuletzt wann. Reihenfolge: Anzahl in 7 Tagen, dann
  Ausfallzeit. Der Knopf ist nur am Bildschirm da; sind die Top 3
  aufgeklappt, kommen sie mit auf den Ausdruck.
- **OEE im Schichtbericht (seit dem 06.10.):** Ist die OEE-Tabelle
  eingerichtet (⚙ → OEE), zeigt der Schichtbericht unter der Kopfleiste
  einen Block mit **einer Kachel je Anlage** – drei Balken für Früh, Spät und
  Nacht des Berichtstags und rechts oben der Tageswert, gefärbt wie im
  Excel-Blatt (rot unter 60 %, gelb bis 80 %, grün ab 80 %). Ein Klick auf eine
  Kachel blendet Gutmenge / Soll je Schicht ein. Im Tagesblick steht die
  Gesamt-OEE jeder Schicht als Marke, der Knopf **📊 OEE** (mit dem Tageswert)
  klappt den Block zu und wieder auf – er ist zu Beginn offen. Gelesen wird
  die gespeicherte Pivot (je Anlage Gutm. · OEE_M · OEE%n, Zeilen Tag und
  FRÜH / MITTAG / NACHT; MITTAG zählt als Spät). Steht für den Tag nichts in
  der Tabelle, sagt der Block das. Der PitStop-Knopf steht seit demselben
  Tag links neben der TPM-Quote.
- **OEE-Kachel nach dem Programmstart (seit dem 06.10.):** Direkt nach dem
  Start ist der gemerkte Ordner oder das Laufwerk oft noch nicht da. Die
  Kachel zeigt dann grau „OEE wird gelesen" (Grund im Tooltip) statt rot und
  liest nach zehn Sekunden von selbst nach – bis zu sechs Mal; sobald der
  Ordner wiederhergestellt ist, sofort. Rot bleibt es nur, wenn die Tabelle
  nach zwei Minuten noch nie lesbar war oder eine schon gelesene Tabelle
  verschwindet.
- **Klick auf eine Kachel öffnet ihre Pflegestelle (seit dem 24.09.):** Jede
  Kennzahl-Kachel ist ein Knopf, der Hinweis steht im Tooltip. Unfälle und
  Kosten öffnen das ⚙ unter „Regeln & Listen" direkt am passenden Abschnitt
  (nur Verwalter). Störungs-Kacheln führen zu Berichte → Störungen, To-dos zu
  Berichte → To-do, Backlog und Erledigt zu Berichte → Backlog, Stunden zur
  Zeiterfassung, „Jetzt in der Werkstatt" zum Schichtplan, Termin- und
  Quoten-Kacheln zum TPM-Plan. Was die Gruppe nicht sehen darf, bleibt stumm;
  im Anordnen-Modus sind die Kacheln eingefroren.
- **Kachel-Größe ziehen (seit dem 24.09.):** Im Anordnen-Modus hat jede
  Kennzahl-Kachel unten rechts dieselbe Ecke wie die Pop-out-Fenster. Ziehen
  macht die Kachel breiter (bis 4 Spalten) oder höher (bis 3 Reihen), sie
  rastet auf ganze Rasterfelder, die Nachbarn rücken nach. Höhere Kacheln
  zeigen Bogen und Zahl größer. Ohne Maus: im ▾-Menü die Chips **Größe 1×1
  … 4×2**, im Zahnrad die Spalte **Größe** der Kachel-Tabelle (auch für die
  Leser- und Bearbeiter-Vorlage).
- **Termin-Archiv als Aufklapper (seit dem 24.09.):** Die eine Zeile
  „Termin-Archiv" in der Tagesliste sammelt alles Versäumte: das rote Schild
  nennt die **liegengebliebenen** Termine (bis eine Woche), rechts steht das
  Ältere („über eine Woche versäumt", bis 30 Tage). Ein Klick klappt die
  Termine darunter auf – zuerst Liegengeblieben, dann PitStop und R+I mit
  „vor N Tagen"; ein Klick auf einen Termin öffnet ihn zum Erledigen oder
  Verschieben (Leser: nur ansehen). Liegengebliebenes steht damit nicht mehr
  offen in der Tagesliste, der Dialog von früher ist weg.
- **Kopfzeile oben rechts nur für den Verwalter (seit dem 24.09.):**
  Bearbeiter und Leser sehen dort nur noch das **Ordner-Symbol** (gemeinsame
  Datei), **Abmelden** und – wo es etwas zu drucken gibt – **Drucken** (nach
  der Rechte-Tabelle, Standard erlaubt; so bleibt der Schichtbericht der
  letzten drei Schichten für die Morgenrunde am Bearbeiter-Rechner
  erreichbar) – und seit dem 29.09. den **Mond-Knopf** für den Nachtmodus.
  Das Auge (Ansichts-Schalter), das Zahnrad, der Werkstatt-
  Monitor und Import/Export gehören allein dem Verwalter – in der
  Rechte-Tabelle stehen diese drei Aktionen fest auf „nur Verwalter", eine
  ältere Einstellung in der Datei zieht nicht mehr. Der Kiosk-Rechner
  (`?monitor=1`) behält seinen Monitor-Knopf. „Störung melden" und
  „Drucken" bleiben wie gehabt je Gruppe wählbar.
- **Werkstatt-Monitor als Tafel (seit dem 23.09.):** Im ⚙ unter „Monitor"
  gibt es das Häkchen **„Monitor zeigt die Übersicht (Tafel)"**. Dann läuft
  auf dem Hallenbildschirm statt der Karten die Übersicht in der
  **Leser-Vorlage** (Personalisieren → Leser-Übersicht, z. B. Whiteboard):
  oben nur eine schmale Leiste mit Uhr, Datum, Schicht und „Beenden", die
  Menüleiste ist weg; unten laufen Störungs-Laufband und Pinnwand-Laufschrift
  weiter, wenn ihre Häkchen gesetzt sind. ESC oder „Beenden" holt die Menüs
  zurück. Ohne das Häkchen bleibt der Monitor, wie er war. Das Häkchen liegt
  in der gemeinsamen Datei – ein Kiosk-Rechner (`?monitor=1`) übernimmt es von
  selbst.
- **Überschneidung: zwei Kollegen ändern denselben Eintrag (seit dem 23.09.):**
  Beim Zusammenführen gewinnt die zuletzt gespeicherte Fassung den ganzen
  Eintrag, es gibt keine Sperre beim Tippen. Wer dabei unterliegt, bekommt
  jetzt oben einen **gelben Hinweis**: wer gewonnen hat, welcher Eintrag,
  und Feld für Feld „dein Wert · jetzt". Zwei Knöpfe: **Meine Fassung
  wiederherstellen** schreibt die eigenen Felder zurück (dann bekommt der
  Kollege denselben Hinweis), **Verstanden** räumt ihn weg. Kein Hinweis,
  wenn ein Kollege auf deiner Fassung weiterarbeitet und nur andere Felder
  ändert. Bei verschiedenen Einträgen geht ohnehin nichts verloren.
- **Pinnwand: wer sieht den Zettel? (seit dem 23.09.):** Beim Schreiben wählt
  das Dropdown **„Sichtbar für"** – 🛡 **Nur Verwalter** (Standard),
  ✏️ Bearbeiter & Verwalter, 👥 Alle (auch Leser), 🔒 Nur ich oder
  👤 Bestimmte Personen (die Benutzer aus „Benutzer & Rechte" zum Ankreuzen).
  Gruppen gelten nach oben: Was Bearbeiter sehen, sieht auch der Verwalter.
  „Nur ich" und „Bestimmte Personen" sind persönlich – außer dem Verfasser und
  den Angekreuzten sieht sie niemand, auch kein Verwalter. Dazu die
  **Zettel-Farbe** (7 Töne) und **„Gültig bis"**: Nach dem Tag hängt sich der
  Zettel selbst ab und bleibt über „abgelaufene Zettel · anzeigen" erreichbar.
  Jeder Zettel zeigt oben rechts sein Schild (z. B. „👤 Max"). Alle
  Bearbeiter-Funktionen stecken hinter dem **⋯** rechts neben dem Verfasser:
  Zur Arbeit machen, Anheften, Monitor, Entfernen sowie Sichtbarkeit und
  Farbe nachträglich ändern (Letzteres nur Verfasser oder Verwalter). Ein
  angehefteter Zettel zeigt ein kleines 📌, einer im Laufband ein 📺.
  Das Auge (Ansicht als Leser/Bearbeiter) zeigt genau, was diese Gruppe sieht.
- **Tagesplan als Tabelle (seit dem 05.10.; vom 21.09. bis 04.10. gab es ein
  „Anwesende"-Menü):** Unter den Kacheln steht der Tagesplan als **eine
  Tabelle mit allem, was heute ansteht** – PitStop- und R+I-Punkte, Termine,
  eingeplante Arbeiten, To-dos mit Frist heute und Planungs-Notizen – in der
  Spaltenfolge **Art · Anlage/Ort · Was · Uhrzeit · Wer · Erledigt**. Die
  Zeilen sind nach **Schicht** gruppiert (aus der Uhrzeit, sonst aus der
  Schicht der zugeteilten Person; was weder Uhrzeit noch Person hat, steht
  unten unter „Ohne Uhrzeit · noch niemandem zugeteilt") und innerhalb der
  Schicht nach Uhrzeit sortiert, „ganztags" dahinter. Die **laufende Zeile**
  ist orange markiert, Erledigtes bleibt durchgestrichen stehen; im Kopf stehen
  Punkte, Erledigte und Anwesende, darunter grau, wer fehlt. **Direkt in der
  Zeile** lässt sich ändern: **Wer** (Auswahl, Anwesende zuerst – eine
  Zuteilung eines PitStop/R+I-Punkts steht sofort auch in der **Planung** in der
  Zelle der Person und am Wartungsplan-Chip), **Uhrzeit** (Klick auf die Zeit
  bzw. „ganztags" öffnet zwei Felder von/bis, ✓ schließt) und der **Haken**;
  ein Klick auf Anlage/Ort öffnet den gewohnten Dialog. Dieselben Felder
  (Uhrzeit von/bis, Wer) stehen auch im Termin-/PitStop-Dialog, die Uhrzeit
  zusätzlich bei Arbeiten und To-dos. Eine kurze Notiz am Termin
  („Meisterbüro") gilt als Ort. Rechte wie in den Bereichen: Arbeiten/Notizen
  nach „Planung", To-dos nach „To-dos", der Rest nach dem Schreibrecht – Leser
  sehen die Tabelle ohne Eingabefelder. Der Vollbild-Monitor zeigt dieselbe
  Tabelle.
- **Schichtplan:** Monatsmatrix, je Person und Tag eine Schicht (Früh/Spät/Nacht u. a.).
  Zwei Ausdrucke: **Monat** (die Matrix, quer) und **Wochen** – je Kalenderwoche
  ein Blatt im Querformat, gedacht fürs Schwarze Brett.
  **Personalisierter Jahresplan (nur Verwalter, seit 15.12.):** Der Knopf
  **Personalisierten Plan drucken** neben „Schichten nach Vorlage" öffnet einen
  Dialog: Mitarbeiter wählen (oder **Alle – je Mitarbeiter ein Blatt**), Jahr
  wählen, rechts steht die Vorschau, dann **Drucken** oder **Am Bildschirm
  zeigen**. Das Blatt (A4 quer, immer eine Seite) zeigt das ganze Jahr: zwölf
  Monate als Spalten, die Tage untereinander, jede Kalenderwoche an der blauen
  Leiste. Die eigene Schicht färbt die ganze Tages-Kachel, daneben stehen als
  Kürzel die Kollegen des Tages (F Früh, SB Spät mit Bereitschaft, S Spät,
  N Nacht, B Bereitschaft Sa/So); Feiertage stehen mit Namen in der Kachel.
  Es ist der **reguläre Jahresplan**: Urlaub, Krank und Schule stehen nicht
  darauf – solche Tage bleiben leer. Das Blatt entsteht bei jedem Öffnen frisch
  aus dem Schichtplan; ändert sich der Plan, einfach neu drucken. Gespeichert
  wird dabei nichts.
- **Drucken:** In jedem Bereich, in dem es etwas zu drucken gibt, sitzt der
  Knopf **Drucken** an derselben Stelle – **oben rechts** in der Kopfleiste.
  Ein Klick fragt erst, was aufs Papier soll, und zeigt **daneben eine
  Vorschau des Blattes** – verkleinert, aber die echte Vorlage, nicht ein
  nachgebautes Bildchen. Was zur Wahl steht, hängt vom Bereich ab:
  - **Schichtplan:** der ganze Monat (A4 quer) oder wochenweise, je KW ein
    Blatt (A4 quer, fürs Schwarze Brett).
  - **Planung:** die Arbeitswoche **Montag bis Freitag** im Zeilen-Layout des
    Bildschirms, **A4 hoch, immer eine Seite**.
  - **TPM · Übersicht:** der **Prüfnachweis** mit Jahresauswahl.
  - **TPM · Plan / Register:** die Liste, so wie sie am Bildschirm steht.
  - **TPM · Auswertung:** hier kommt zum Blatt noch der **Umfang**
    (Beide / Nur TPM / Nur R+I) dazu:
    - **Jahreskalender** – ein gewöhnlicher Wandkalender in **A3 quer**: die
      zwölf Monate stehen oben als Spalten, darunter die Tage 1 bis 31.
      Tageszahl und Wochentag stehen **in jedem Tag** (z. B. „12 Do"), nicht
      in einer Spalte am Rand – sonst schaut man im Dezember quer über das
      ganze Blatt zurück. Der
      Name der Anlage bzw. des R+I-Punktes steht **waagrecht im Tag**; ist er
      zu lang, wird er hinten mit „…" gekürzt und steht vollständig im
      Mauszeiger-Hinweis. Blau = TPM, violett = R+I, grün = erledigt;
      Wochenenden und Feiertage sind hinterlegt.
    - **Einzelner Monat** – dieselben Termine für einen Monat, die Tage
      untereinander, **A4 hoch**. Für den Schrank oder zum Mitnehmen.
    - **Liste wie am Bildschirm** – die Auswertung, so wie sie gerade dasteht.
- **Planung:** Tage untereinander, je Person die eingeplanten Arbeiten/Notizen; springt beim
  Öffnen direkt zum heutigen Tag. **Drucken** gibt die Woche im **Hochformat** aus –
  im selben Zeilen-Layout wie am Bildschirm (ein Block je Tag, Spalten Person ·
  Schicht · Arbeiten & Notizen), **Montag bis Freitag**. Der Ausdruck passt
  **immer auf eine A4-Seite**: das Blatt misst sich selbst und verkleinert
  sich nur so weit, wie es nötig ist (bei sechs Personen gar nicht).
- **Backlog:** offene Arbeiten mit Gewerk, Priorität, Anlage, Zuständigem; filter- und durchsuchbar.
- **Übergabe (seit dem 09.10., Roll-out 69) – die Mappe für die Vertretung:**
  „Neue Mappe“ mit Titel, Zeitraum und Vertreter; „Punkte wählen“ zeigt alles
  Offene aus Störungen, To-do, Backlog, **Planungs-Notizen ab heute** (mit
  Person und Tag) und Pinnwand zum Ankreuzen – mit **Filtern** (Suchwort,
  Art, Anlage, Person, nur hohe Prio) und „alle wählen“ je Abschnitt, „+ Notiz“
  ergänzt freie Hinweise („Zählerstände montags eintragen“). Jeder Punkt ist
  ein Schnappschuss mit Text, Anlage, Frist und Foto. Der Vertreter hakt am
  PC ab (Name und Zeit stehen dran, live auf allen Rechnern); wird ein To-do,
  eine Arbeit oder eine Störung im Cockpit erledigt, hakt die Mappe von
  selbst ab („automatisch“). **Drucken:** „Mappe“ (A4 hoch) beginnt mit dem
  Kopf (nur Seite 1), dann je Woche eine Tabelle Montag–Sonntag, die die
  Mappe **selbst aus dem Kalender** holt – nur PitStop, R+I und Termine;
  darunter „Aufgaben – zum Abhaken“: alle gewählten Punkte je einmal nach
  Dringlichkeit (Störungen, To-dos mit Frist, hohe Prio, Backlog, Planung,
  Pinnwand, Notizen), Frist oder Zeitraum als Angabe; ganz am Ende „neu
  dazukam“ und ein Notizfeld. „Kompakt-Checkliste“ ist
  dieselbe Gliederung mit Kästchen je Tag und Bildern als nummeriertem
  Anhang. Unten „Was während der Vertretung neu dazukam“ als Rückmeldung
  nach dem Urlaub.
  Rechte-Schlüssel UEBERGABE (Bearbeiter: bearbeiten, Leser: ansehen).
  **Notiz → To-do:** Im Notiz-Dialog der Planung öffnet „To-do daraus
  erstellen“ den To-do-Dialog schon ausgefüllt (Text, Person als Zuständiger,
  Tag als Von und Bis); die Notiz bleibt in der Planung stehen.
- **To-do von – bis (seit dem 09.10.):** Ein To-do kann einen Zeitraum
  tragen („Von – bis wann“), weil manche Aufgaben mehrere Tage dauern. Die
  Liste zeigt dann „12.10.2026 – 14.10.2026“; ohne Von bleibt es bei „bis“.
  Überfällig und Vorwarnung richten sich weiter nach dem Bis-Tag.
- **To-dos in der Planung (seit dem 09.10.):** Ein To-do mit Zuständigem und
  Zeitraum steht als blauer Chip „📋 …“ in der Planungszelle der Person, an
  jedem Tag von – bis; erledigt wird er grau mit ✓. Klick öffnet das To-do,
  Ziehen auf eine andere Person oder einen anderen Tag plant es um. Oben
  rechts neben „Backlog“ öffnet **„☑ To-do (n)“** ein Fenster mit allen
  offenen To-dos – per Ziehen auf Person und Tag einplanen, zurück ins
  Fenster nimmt den Tag wieder weg. Wer aus einer Planungs-Notiz ein To-do
  macht, sieht in derselben Zelle statt der Notiz den To-do-Chip.
- **Aufnahme (seit dem 06.10., eigener Hauptbereich):** Bilder vom Handy und
  aus einem Ordner des PCs landen in **einem Eingangskorb** und werden von dort
  mit einem Griff in sechs Ziele sortiert: **Arbeit → Backlog**, **To-do**,
  **Störung melden**, **Pinnwand-Zettel**, **Anlagen-Akte** (Beleg ohne
  Aufgabe, z. B. Typenschild) oder **Weg damit**. Arbeit, To-do und Störung
  öffnen den gewohnten Dialog mit Bild, Anlage und Text schon drin – erst
  **Speichern** nimmt das Bild aus dem Korb, Abbrechen lässt es liegen. Drei
  Blicke auf denselben Korb: **Eingang** (Karten mit Uhrzeit und Herkunft,
  rechts die Ziele – Karte hinziehen oder Knopf drücken), **Durchblättern**
  (ein großes Bild, Felder „Was ist zu sehen?" und Anlage, sechs große
  Ziel-Knöpfe mit den **Tasten 1–6**, Pfeiltasten blättern) und **Tagesfilm**
  (die Aufnahmen eines Tages nach Uhrzeit, Sortiertes blass mit seinem Ziel).
  Der Zählkreis am Reiter zeigt, wie viel unsortiert ist.
  **Zwei Wege hinein:**
  1. **Eingangsordner am PC** (oben im Reiter wählen – z. B. **Downloads**,
     dort legt WhatsApp die gespeicherten Bilder ab). Die App liest den Ordner
     nur; verschoben oder gelöscht wird nichts. Aufnahmezeit = Dateizeit.
     Gezeigt werden die Bilder der letzten 14 Tage (umstellbar 7/30/90).
     Sortiertes merkt sich dieser Rechner (Name, Größe, Zeit der Datei) und
     zeigt es nicht wieder, auch nach dem Neustart. In der Programm-Fassung
     geht jeder Ordner (auch als eingefügter Pfad); im Browser (HTML vom
     Laufwerk) der Ordner-Dialog – **ob Chrome den Downloads-Ordner selbst
     freigibt, ist noch nicht gemessen**; notfalls ein Unterordner. Im
     Browser über den Server geht kein PC-Ordner (dort das Programm nehmen).
  2. **Handy im Firmen-WLAN** (braucht den Server-Betrieb): im Handy-Browser
     `http://v-btacockpit-1:8765/app/?ansicht=aufnahme` öffnen – Android
     und iPhone gleich; „Zum Startbildschirm" macht daraus eine App ohne
     Store. Die Ansicht zeigt nur: Name, **Foto machen** (Kamera, mehrere
     nacheinander) oder aus der Galerie, Ziel-Vorschlag, Notiz, Anlage,
     **Ab ins Cockpit**, darunter „Heute aufgenommen" mit dem Stand (wartet
     am PC / ✓ sortiert – live). Das Bild geht eingedampft über den Foto-Weg
     des Dienstes, die Aufnahme als Eintrag; am PC steht sie Sekunden später
     im Eingang. Beim ersten Mal den **Werkstatt-Schlüssel** eintragen (wie
     am PC), bei Benutzerliste anmelden. **Verbindungsloch** (Außenlager,
     WLAN-Rand): die Aufnahme wartet im offenen Tab und geht alle 10 s von
     selbst raus – gemessen 10 s nach Rückkehr des Servers. Was der Puffer
     nicht kann: einen geschlossenen Tab oder ein Neuladen überleben (dafür
     bräuchte es HTTPS, siehe Roll-out 61 Stufe 3).
  3. **Über mobile Daten ohne Firmennetz – der Aufnahme-Zettel + OneDrive
     (seit dem 06.10., Roll-out 64).** Die Datei `handy/aufnahme-zettel.html`
     ist eine eigene kleine Seite fürs Handy, die ohne Server auskommt:
     Kürzel und Anlagen einmal unter ⚙ eintragen, dann Foto, Notiz, Anlage,
     Ziel-Vorschlag, **Ablegen**. Je Foto entstehen zwei Dateien mit
     demselben Namen, z. B. `2026-10-06_0742_RC_k3f9.jpg` und
     `…_k3f9.json` (Zeit, Kürzel, Anlage, Ziel, Notiz), das Bild schon auf
     1600 px verkleinert. Beide gehen über das normale **Teilen** des Handys
     an OneDrive (oder Dropbox, WhatsApp) – in den Ordner, den der PC als
     Eingangsordner liest. Kann ein Browser nicht teilen, bietet die Seite
     die Dateien zum Speichern an. Am PC füllt die Begleitdatei die Karte:
     Notiz, Anlage, Kürzel, Ziel-Vorschlag und die **echte Aufnahmezeit**
     (nicht die Sync-Zeit). Eine von Hand geschriebene `.txt` neben einem
     Bild gilt genauso (`Anlage: B2`, `Ziel: Akte`, der Rest ist Notiz).
     Android: die Seite in den Handy-Speicher legen und aus „Dateien" mit
     Chrome öffnen, dann „Zum Startbildschirm". iPhone: **nicht gemessen**.
  4. **Einzug (nur Programm-Fassung, Roll-out 64, Robertos „Zwischen-
     programm").** Schalter in der Kopfzeile des Reiters: Ist er an, holt
     das Programm jedes neue Bild aus dem Eingangsordner **sofort** als
     Aufnahme in die Ablage (Server oder Datenordner), mit den Angaben der
     Begleitdatei, und löscht Bild und Begleitdatei danach aus dem Ordner –
     so liegt ein Foto nur Sekunden in OneDrive. Gelöscht wird **erst, wenn
     Foto und Eintrag bestätigt sind**; scheitert etwas, bleibt die Datei
     liegen und die Kopfzeile sagt „Einzug angehalten: …" (nächster Durchlauf
     versucht es neu). Die Kennung der Aufnahme kommt aus dem Dateinamen:
     Roberto und sein Vertreter dürfen denselben OneDrive-Ordner einziehen,
     es entsteht nichts doppelt – wer zu spät kommt, räumt nur die Datei.
     Große Originale werden beim Einzug eingedampft. Der Einzug läuft, solange
     ein Cockpit-Programm mit diesem Ordner offen ist (alle 20 s im Reiter,
     alle 2 min sonst, zusätzlich beim Fenster-Fokus).
  5. **Briefkasten im Internet (seit dem 06.10., Roll-out 65) – Fotos über
     mobile Daten ohne Firmennetz.** Im Aufnahme-Zettel unter ⚙ die
     Briefkasten-Adresse und den **Einwurf**-Schlüssel eintragen; der Knopf
     heißt dann **Einwerfen**. Foto und Begleitdatei gehen verschlüsselt an
     den Briefkasten (unser eigener kleiner Dienst im Internet, nur
     Durchgang), der Werkstatt-Server holt alle 30 Sekunden ab, legt die
     Aufnahme an (Quelle „Briefkasten") und löscht sie dort sofort. Ohne Netz
     wartet die Aufnahme **auf dem Handy** (auch nach dem Schließen der
     Seite) und geht beim nächsten Öffnen, beim Netzwechsel oder im
     20-Sekunden-Takt von selbst raus – „⏳ wartet auf Netz" in der
     Heute-Liste. Der Zettel ist im WLAN unter
     `http://v-btacockpit-1:8765/zettel` zu laden (Android auch als Datei).
     Einrichtung des Briefkastens: `briefkasten/LIESMICH-BRIEFKASTEN.md`,
     am Server: `briefkasten.json` neben den Einstellungen; Stand auf der
     Status-Seite unter „Briefkasten".
  Rechte: Bereich **Aufnahme** in der Rechte-Matrix (Bearbeiter: bearbeiten,
  Leser: aus – Sortieren schreibt immer). Sortierte Handy-Aufnahmen bleiben
  als Einträge im Bestand (Tagesfilm, Akte), nichts wird gelöscht außer bei
  „Weg damit" nach Rückfrage.

  **Automatisch einsortiert (seit dem 07.10., Roll-out 66):** Was über den
  Briefkasten kommt, sortiert der **Server beim Abholen** selbst, wenn es
  eindeutig ist – eindeutig heißt: am Zettel ist ein Ziel gewählt und die
  Anlage steht in der Anlagenliste. **Akte** (Anlage bekannt) → gleich in die
  Akte; **To-do** (Anlage bekannt + Notiz) → offenes To-do mit Foto, Notiz als
  Titel, Anlage in der Bemerkung; **Pinnwand-Zettel** (Notiz) → gelber Zettel.
  **Arbeit und Störung nie** – die brauchen Datum/Dauer bzw. Zeiten und
  Ursache. Alles andere (kein Ziel, Anlage unbekannt, To-do ohne Notiz)
  bleibt im Eingang. Im **Tagesfilm** steht so Sortiertes blass mit
  „automatisch“ und dem Knopf **„Zurück in die Aufnahme“**: der erzeugte
  Eintrag verschwindet, die Aufnahme ist wieder offen, das Bild bleibt. Die
  drei Schalter stehen im ⚙ unter **Regeln & Listen → Aufnahme**; Bilder, die
  nicht aus dem Briefkasten kommen (PC-Ordner, Handy im WLAN), werden nicht
  automatisch sortiert. Die Status-Seite des Dienstes zählt „davon …
  automatisch einsortiert“.
- **Tickets** (Roll-out 85, 24.11.): Meldungen der **Abteilungsleiter** an die
  Werkstatt – alles, nicht nur Anlagen (auch „Defektes Fenster“).
  - **Melden** geht ohne Cockpit: im Browser die Seite
    `http://v-btacockpit-1:8765/melden` öffnen (Link auf den Desktop legen).
    Beim ersten Mal Name und Abteilung eintragen, dann Kachel wählen
    (Auftrag/Umbau, Gebäude, Strom/Licht, Wasser/Heizung/Luft, Sonstiges –
    Störungen an Anlagen laufen über die Störberichte im Cockpit), **Wo**
    (Bereich aus dem Dropdown und/oder von Hand – im Ticket steht z. B.
    „Beschichtung · WC Damen“; die Bereiche stehen als Liste `BEREICHE` in
    `melden/ticket-melden.html` und lassen sich ohne Dienst-Neustart ändern), **Was ist los**, wahlweise
    ein Foto – abschicken. Nach der Eile wird der Melder seit dem 25.11. nicht
    mehr gefragt; wie dringend etwas ist, entscheidet die Werkstatt.
    Es gibt eine Nummer (z. B. 2026-0147). Unter
    **Meine Meldungen** steht der Stand; eine **Rückfrage** der Werkstatt
    erscheint dort mit roter Zahl und wird dort beantwortet.
    Die Liste „Meine Meldungen“ hängt an dem Browser, mit dem gemeldet wurde.
  - **Nichts geht ins Internet:** Die Seite kommt vom BTA-Server im Haus und
    spricht nur mit ihm. Kein Kennwort, keine Benutzerliste, keine E-Mail.
  - **Im Cockpit** steht oben der Reiter **Tickets** mit roter Zahl (neue
    Meldungen und neue Antworten). Seit dem 30.11. stehen die offenen Tickets
    in **zwei Blöcken**: oben **„Neu – zu verteilen“** (das Älteste zuerst),
    darunter **„In Arbeit“**, nach Person geordnet. Jede Zeile nennt ihr Alter
    („seit 3 Tagen“); **rot** ist, was seit 3 Tagen oder länger niemandem
    zugeteilt ist. Eine Spalte „Eile“ gibt es nicht mehr. **Annehmen für …**
    teilt das Ticket einer Person zu und legt für sie ein **To-do** an (Titel
    „Ticket 2026-0147: …“, ohne Prio – die setzt die Werkstatt am To-do selbst;
    Foto im To-do, wenn die Foto-Ablage verbunden ist). **Rückfrage** schickt eine Frage an den Melder,
    **Erledigt** schließt mit einem Satz Rückmeldung. **Hakt die Person ihr
    To-do ab, schließt sich das Ticket von selbst** (im Verlauf steht, wer
    abgehakt hat; der Melder sieht „Erledigt“). Ein von Hand wieder geöffnetes
    Ticket bleibt offen, auch wenn das To-do noch abgehakt ist. **Verwerfen …**
    (nur Verwalter, bei noch nicht zugeteilten Meldungen) ist für Proben,
    Doppelte und Meldungen, die nicht zur Werkstatt gehören: mit Grund, zählt
    nicht mehr mit, steht unter „Verworfen“ und lässt sich zurückholen; der
    Melder sieht „Von der Werkstatt geschlossen“ mit dem Grund und kann
    widersprechen (dann kommt das Ticket zurück). Erledigte und verworfene
    Tickets bleiben 60 Tage in der Liste.
  - Den Reiter sehen Bearbeiter und Verwalter (Rechte-Matrix, Zeile
    „Tickets“); Leser nicht. Der Rechner findet den Server über die Datei
    `ticket-server.json` im Update-Ordner; solange er ihn nicht kennt, sieht
    nur der Verwalter den Reiter und kann die Adresse von Hand eintragen.
  - Tickets liegen in einer eigenen Tabelle am Server, nicht in der
    gemeinsamen Datei – der Abgleich der Rechner ist davon unberührt. Sie
    sind in der nächtlichen Sicherung des Servers enthalten.
- **TPM → Übersicht:** ein digitales **TPM-Board**, das beim Klick auf **TPM** zuerst öffnet.
  Oben die **Monats- und Jahresquote als Halbkreise**. Es holt das Team ab und erklärt kurz,
  **was** TPM und R+I sind und **warum** sie wichtig sind (Sicherheit, Verfügbarkeit, Nachweis).
  Darunter jeder **R+I-Punkt aufklappbar** mit **Info-Text, Rechtsgrundlage und Link** –
  ein Nachschlagewerk für die Werkstatt. Rechts daneben Jahresauswahl und
  **🖨 Prüfnachweis** (siehe Kapitel 7).
- **TPM → Plan / R+I:** wiederkehrende Wartungen und Inspektionen mit Terminlogik.
- **Auswertung (Monat/Jahr):** unter den Zahlen der **Trend der Termintreue** – zwölf Monate
  als Kurve. Monate ohne fällige Termine bleiben bewusst leer, statt als 0 % zu erscheinen.
- **Einstellungen (⚙ oben rechts):** aufgeteilt in vier Reiter –
  **Anlagen & R+I** (Anlagen, R+I-Punkte inkl. **Info / Rechtsgrundlage / Link**,
  Anlagenteile für Störberichte), **Team & Schichten** (Team, Schichtarten,
  dein Name), **OEE** (Excel-Anbindung, Abschnitt 3.6) und
  **Verlauf & Sicherung** (Änderungsverlauf, Programm-Updates, lokale
  Sicherungen dieses Geräts).
  → **Grundeinstellungen immer aus der aktuellen App-Version pflegen** (siehe Kapitel 10).

---

## 6. Störberichte (Schichtbuch)

Der Reiter **Störungen** ist euer digitales Schichtbuch Instandhaltung.

> **Wichtig – es ist eine Nachdokumentation, kein Melde-Tool:** Mechaniker und
> Elektriker halten hier **nach der Behebung** fest, was war und was getan wurde.
> Das eigentliche *Melden* einer Störung läuft bei euch über einen anderen Weg.
> Deshalb heißt die Aktion **„Störbericht erfassen"**, nicht „melden".

### Aufbau der Liste
- **Nach Datum gruppiert**, aufklappbar. Jeder Tag zeigt die **Ausfallzeit-Summe** (in
  Minuten) und die Zahl der offenen Berichte.
- Tag aufklappen → **Schichten Früh/Spät/Nacht** als eigene aufklappbare Zeilen (je mit
  ihrer Ausfallzeit-Summe).
- Schicht aufklappen → **kompakte Zeilen**: Uhrzeit + Anlage (· Anlagenteil) links,
  Beschreibung rechts, Ausfallzeit (**Minuten**) und Status (offen / behoben).


**Nachtschicht und Datum:** Die Nachtschicht gehört zu dem Tag, an dem sie
begonnen hat. Ein Bericht, der nach Mitternacht erfasst wird (0–6 Uhr),
bekommt deshalb den Vortag vorbelegt, und die Liste „nach Datum und Schicht“
führt ihn dort unter „Nacht“ – auch ältere Berichte, die noch das
Kalenderdatum der Meldung tragen. Der Schichtbericht rechnet genauso.
### Suche
Ein **🔍 Suchfeld** über der Liste durchsucht **alle** Berichte quer durch die Historie
(Anlage, Anlagenteil, Beschreibung, Ursache, Maßnahme, Bearbeiter, Fehlerart) und zeigt
die Treffer als flache Liste.

### Störbericht öffnen, ansehen, bearbeiten
- **Klick auf eine Zeile** öffnet den kompletten Bericht als **Popout – zunächst nur lesend.**
- Im Popout siehst du zusätzlich **♻️ frühere Berichte derselben Anlage** (Wiederholungsfehler
  auf einen Blick).
- Erst der Knopf **🔓 Bearbeiten** „entsichert" den Bericht und zeigt alle Möglichkeiten
  (Felder ändern, Status, **Löschen**).
- **🖨 Drucken** erzeugt ein sauberes **A4-Blatt** (eigenes Druckfenster, mit
  Unterschriftszeilen). Hinweis: im Browser ggf. einmal Popups für die Seite erlauben.
- **→ Backlog** übernimmt eine offene *Zu Planende Maßnahme* als Backlog-Aufgabe
  (nur mit Schreibrecht auf die Hauptdaten).

### Einen Störbericht erfassen
Über **„📝 Störbericht erfassen"** (Stand 28.09.). Felder (**\*** = Pflicht):
- **Status \*** Offen / Erledigt – **Erledigt ist vorbelegt** (der Normalfall: die
  Störung ist behoben, wenn der Bericht entsteht). Die Uhrzeit des Speicherns gilt
  als „behoben am".
- **Datum** (Vorgabe heute) und **Schicht \*** – vorbelegt nach der Uhr
  (Früh 6–14, Spät 14–22, sonst Nacht).
- **Anlage / Bereich \*** – eigene Liste zum Scrollen, Tippen filtert, Klick übernimmt;
  **Anlagenteil** (Teile werden im ⚙-Dialog gepflegt).
- **Gewerk** 🔧 Mechanik / ⚡ Elektrik / 🔧⚡ Beide und **Fehlerart**
  (Hydraulisch, Elektrisch, Pneumatisch, Verschleiß, Steuerung/Software …).
- **⏱ Ausfallzeit** in Minuten.
- **Störungs Beschreibung \***, **Störungs Ursache \***, **Sofort Maßnahme \***
  (Ursache und Maßnahme Pflicht bei *Erledigt*; bei *Offen* dürfen sie noch fehlen).
- bei Status *Offen* zusätzlich **Zu Planende Maßnahme**.
- **Bearbeiter (Kürzel) \*** – bleibt leer, wer schreibt trägt sich selbst ein.
- **Ersatzteile / Material** und **Weiterleiten** sind ausgegraut mit
  „BALD" – sie kommen als eigener Schritt.
- **Fotos und Videos (seit dem 08.12., Roll-out 94)** – unten in der Maske, beim
  Erfassen **und beim Bearbeiten eines vorhandenen Berichts** (Bericht öffnen →
  🔓 Bearbeiten). Die Kachel **Foto / Video hinzufügen** öffnet die
  Dateiauswahl; mehrere Dateien auf einmal gehen.
  - **Fotos** werden wie am Backlog verkleinert (längste Kante 1600 px).
  - **Videos** gehen unverkleinert, **höchstens 100 MB je Video** – ein größeres
    wird mit Meldung abgewiesen. Die Grenze ist vorläufig: Wie große Videos das
    Programm über das Laufwerk verträgt, ist noch nicht gemessen.
  - Alles liegt im Datenordner unter **Fotos\\** (Bilder `foto-…jpg`, Videos
    `video-…` mit der Endung des Originals); im Bericht steht nur der Verweis.
  - In der Maske und in der Ansicht steht ein Video als dunkle Kachel **▶ Video**
    mit Größe. Erst der **Klick** lädt es und öffnet den Spieler. Kann der Rechner
    das Format nicht abspielen (ungemessen: `.mov` vom iPhone), steht dort der
    Dateiname – die Datei lässt sich dann im Ordner mit dem Windows-Player öffnen.
  - **✕** an der Kachel nimmt die Datei wieder weg; gelöscht wird sie erst mit
    **Speichern**. Wird der Bericht gelöscht, werden seine Fotos und Videos mit
    weggeräumt. **Abbrechen** hinterlässt nichts im Ordner.
  - Mit einem Video bleibt die Maske beim Speichern kurz auf „Speichert …"
    stehen, bis die Datei im Ordner liegt.
  - In die **Übergabe-Mappe** wandern nur die Fotos eines Störberichts, Videos
    bleiben am Bericht (die Mappe wird gedruckt).

**Speichern schließt die Maske sofort.** Der Bericht steht auf der Stelle in der
Liste; in die gemeinsame Störungs-Datei wird er im Hintergrund geschrieben
(auf einem zähen Netzlaufwerk dauert das Sekunden – darauf muss niemand warten).
Ein zweiter Klick auf „Speichern" in dieser Zeit legt **keinen** zweiten Bericht an;
bis zum 28.09. konnte genau das passieren („Berichte speichern teilweise doppelt").
Scheitert das Schreiben, erscheint die bekannte Meldung, der Bericht bleibt örtlich
gesichert.

### Auswertung
Umschalter **Liste | Auswertung**, Zeitraum wählbar (Monat / Jahr / Alle):
- Kennzahlen: Anzahl, offen, **Ausfallzeit gesamt**, Ø je Störung (alles in Minuten).
- **Ausfallzeit je Anlage** und **Anzahl Störungen je Anlage** (Balken).
- **Ausfallzeit je Monat** (Säulenverlauf).
- **Mechanik / Elektrik** (Verteilung nach Gewerk).
- **Fehlerart** (Verteilung nach Fehlerbild).

---

## 7. Nachweise, Verlauf und Archiv

### 7.1 Prüfnachweis (R+I) ausdrucken

**TPM → Übersicht → Jahr wählen → 🖨 Prüfnachweis.**

Es entsteht ein A4-Blatt „**Nachweis wiederkehrender Prüfungen**" mit je Prüfpunkt:
**Rechtsgrundlage**, alle **erledigten Termine mit Datum**, die **versäumten** Termine
und dem Stand als Quote. Unten stehen Unterschriftszeilen für Werkstattleitung und Prüfer.

Drei Dinge, die man beim Vorlegen wissen sollte:

- **Die Soll-Termine werden aus dem Rhythmus gerechnet, nicht aus dem Bestand gezählt.**
  Ein Nachweis, der nur zählt, was jemand eingetragen hat, meldete sonst „vollständig",
  obwohl gar nichts gemacht wurde.
- **Künftige Termine zählen nicht als versäumt**, sondern werden getrennt ausgewiesen
  („im Zeitraum noch nicht fällig").
- **Lücken werden gezeigt, nicht verschwiegen.** Ein Nachweis, der beschönigt, ist wertlos.
  Wenn etwas fehlt, steht es rot im Blatt.

> Wenn nichts passiert: im Browser einmal **Popups für diese Seite erlauben** – der Nachweis
> öffnet sich in einem eigenen Fenster.

### 7.2 Verlauf – wer hat wann was geändert

**⚙ → Reiter „Verlauf & Sicherung" → „Verlauf (wer hat was geändert)"** listet die Änderungen der **letzten 90 Tage**
aus der gemeinsamen Datei: Zeitpunkt, Name, was geschah.

- Es wird nur mitgeschrieben, solange eine **gemeinsame Datei verbunden** ist.
- Als Name erscheint, was unter **⚙ → Dein Name** eingetragen ist – sonst „Unbekannt"
  (siehe 3.4).
- Einträge älter als 90 Tage verschwinden von selbst. Es wird **nach Alter** aufgeräumt,
  nicht nach Anzahl – damit alle Arbeitsplätze denselben Verlauf sehen.

### 7.3 Archiv-Erinnerung nach drei Jahren

Der Zwischenspeicher des Browsers fasst rund **5 MB** – bei eurer Größenordnung etwa
**sieben Jahre**. Damit es nie eng wird, meldet sich die App **ab drei Jahren Bestand**
einmal von selbst und schlägt vor, die ältesten Jahrgänge auszulagern.

Der Ablauf ist bewusst zweistufig:

1. **Herunterladen** – die alten Jahrgänge werden als `werkstatt-archiv-bis-JAHR.json`
   gespeichert. Diese Datei an einen sicheren Ort legen.
2. **Erst dann auslagern** – die Einträge werden aus dem laufenden Bestand entfernt.
   Das wirkt **auf allen Arbeitsplätzen**, deshalb kommt vorher eine ausdrückliche Abfrage.

**„Später erinnern"** verschiebt die Frage. Es passiert nichts automatisch, und ohne
Schritt 1 lässt sich Schritt 2 nicht auslösen. Nur-Leser bekommen die Frage nicht.

---

## 8. Datensicherheit – warum nichts verloren geht

Die App ersetzt einen Backend-Server durch mehrere Schutzmechanismen:

- **Zusammenführen pro Eintrag** statt „Datei ersetzen": Beim Speichern wird der aktuelle
  Dateistand gelesen und Eintrag für Eintrag gemerged (neuerer Zeitstempel gewinnt).
- **Grundeinstellungen Feld für Feld:** Anlagen, R+I-Punkte, Team, Schichtarten und
  Anlagenteile werden **einzeln** abgelegt. Wer das Team pflegt, überschreibt damit nicht
  mehr die Anlagenteile eines Kollegen.
- **Optimistische Sperre + Kontroll-Lesung:** Nach dem Schreiben wird zurückgelesen und
  geprüft, ob die eigene Änderung wirklich drinsteht.
- **Selbstheilung:** Ein Hintergrund-Check gleicht sehr seltene Zeitfenster automatisch aus.
- **Abgleich-Kurzblick (seit 21.09.):** Der 30-Sekunden-Abgleich sieht zuerst nur auf
  Größe und Änderungszeit der Datei und liest den Inhalt nur, wenn eine davon abweicht.
  Zwei Vorsichtsregeln: ohne bekannten Stand wird immer gelesen, und eine Datei, die vor
  weniger als fünf Sekunden geändert wurde, wird immer gelesen (manche Laufwerke führen die
  Änderungszeit nur sekundengenau). Eine beschädigte Datei bleibt erkennbar, weil ihre
  Kennkarte nie als „bekannt" übernommen wird. In der Programm-Fassung braucht der
  Kurzblick die Brücken-Funktion `stat` – ältere Programm-ZIPs lesen bis zum Update weiter
  wie bisher.
- **Tombstones:** Absichtlich Gelöschtes wird nicht durch alte Kopien wiederbelebt.
  Die Lösch-Merkliste gilt 180 Tage und altert **nicht** nach der Uhr eines einzelnen
  Rechners – sonst könnte ein Gerät mit falschem Jahr sie für alle leeren.
- **Konflikt-Wächter:** Sync-Konfliktkopien werden automatisch eingesammelt.
  Erkannt wird nur, was wie ein Gerätename aussieht (`…-L-RCIRACI.json`).
  Selbst angelegte Sicherungen mit Datum im Namen (`…-2026-08-05.json`) oder mit
  Wörtern wie „Sicherung"/„Kopie" bleiben unangetastet – eine erkannte Kopie wird
  nach dem Einsammeln gelöscht, deshalb im Zweifel lieber liegen lassen.
- **Lokale Sicherungen:** je Gerät die 30 jüngsten Stände **und zusätzlich je
  Kalendertag der letzte Stand der vergangenen 14 Tage** (⚙ → Reiter „Verlauf & Sicherung").
  Der Tagesspeicher ist wichtig, weil die 30 jüngsten Plätze an einem normalen
  Arbeitstag gemessen nur ~58 Minuten zurückreichen – ein Fehler, der erst am
  nächsten Morgen auffällt, hätte sonst kein Netz mehr.
- **Sicherung des Firmenlaufwerks:** zusätzlicher Rettungsanker über die IT-Datensicherung des Laufwerks.
- **Voller Zwischenspeicher wird ehrlich gemeldet:** Ist der lokale Speicher des Browsers
  voll, die gemeinsame Datei aber erreichbar, sagt die App ausdrücklich, dass die Änderung
  **in der gemeinsamen Datei steht und nicht verloren ist**. Ist gar nichts erreichbar,
  meldet sie einen echten Fehler – statt „gespeichert" anzuzeigen, wenn nichts gespeichert wurde.

Zwei getrennte Dateien (Hauptdaten + Störungen) nutzen **denselben** erprobten Sync-Code.

---

## 9. Updates einspielen

Da alle **eine** App-Datei öffnen, ist ein Update denkbar einfach:

1. Neue `Werkstatt_Kalender_TPM.html` an den bekannten Ort legen, „Ersetzen" bestätigen.
2. Fertig – auf dem Laufwerk gibt es keinen Abgleich, die Datei ist sofort für alle da.
3. Alle haben die neue Version beim nächsten Öffnen oder mit **F5**.

Die Verbindungen zu den Daten-Dateien bleiben dabei erhalten – niemand muss etwas neu auswählen.

Zwei frühere Stolpersteine sind mit dem Ausliefer-Dienst (3.1) entfallen:

- **Der Dateiname spielt keine Rolle mehr.** Ausgeliefert wird immer die neueste
  `Werkstatt_Kalender_TPM*.html` aus dem Ordner. Ob `(28)`, `(29)` oder ganz ohne
  Nummer – die Adresse bleibt `http://localhost:8765/`. Niemand arbeitet mehr
  versehentlich weiter mit der alten Version, weil seine Verknüpfung auf den alten
  Namen zeigte.
- **Kein Strg+F5 mehr nötig.** Der Dienst untersagt dem Browser das Zwischenspeichern;
  ein gewöhnliches Neuladen holt immer die aktuelle Fassung.

Wer das Cockpit während des Austauschs offen hat, arbeitet bis zum nächsten Neuladen
mit der alten Version weiter – das war schon immer so und ist unkritisch, weil beide
Fassungen dieselben Dateien lesen und schreiben.

---

## 10. Alte und neue Version gleichzeitig

Wenn jemand kurzzeitig mit einer **alten** und ein anderer mit einer **neuen** Version arbeitet:

- **Tägliche Daten (Kalender, Schicht, Backlog, Notizen) und Störungen: kein Verlust.**
  Das Zusammenführen arbeitet pro Eintrag, und unbekannte Felder werden beim Bearbeiten
  mitkopiert. Störungen liegen in einer eigenen Datei, die eine alte Version gar nicht anfasst.
- **Der Rückweg ist offen.** Die neue Fassung schreibt die Grundeinstellungen **zusätzlich**
  weiterhin im alten Format. Wer auf einem Rechner noch die alte Version hat, sieht
  Anlagen, Team und R+I-Punkte ganz normal – und wer zurückmuss, verliert nichts.
- **Verwaltungs-Einträge stören die alte Fassung nicht.** Sie kennt Verlauf und die neue
  Einstellungsform zwar nicht, trägt sie aber unverändert mit und zeigt sie **nicht** als
  Termine an.

**Die eine Regel, die bleibt:**

> **Grundeinstellungen immer aus der aktuellen Version pflegen.**

Der Grund hat sich geändert: Früher konnte eine alte Version neuere Felder *überschreiben*.
Das kann sie heute nicht mehr. Stattdessen wird eine Einstellungs-Änderung, die jemand aus
der **alten** Version speichert, von den neuen Versionen **ignoriert** – sie lesen die
Feld-für-Feld-Form, die die alte Version nicht mitschreibt. Es geht also nichts kaputt,
aber die Änderung kommt bei niemandem an. Nachgemessen am 27.07.2026.

Solange alle dieselbe Version haben, spielt das keine Rolle.

---

## 10a. Die App als installierbares Programm (Probelauf)

Neben der HTML-Fassung gibt es die App als **eigenständiges Programm**
(Ordner `programm/`, ausgeliefert als `Werkstatt-Cockpit-Programm-win64.zip`).
Es ist dieselbe App mit derselben Sync-Logik – nur die Verbindungsschicht ist
eine andere: Dateien werden über **echte Pfade** angesprochen statt über
Browser-Verweise.

**Was dadurch entfällt:**

- das „Jetzt verbinden" nach jedem Browser-Neustart – der gemerkte Pfad ist
  schlichter Text und geht nie verloren; das Programm verbindet sich von selbst
- die Rechtefragen des Browsers und der ganze Schreibschutz-Komplex
  (03.–05.08.) – ob geschrieben werden darf, entscheidet das Laufwerk
- der Ausliefer-Dienst (`cockpit-server.ps1`) samt localhost-Verknüpfung
- die Gefahr eines zweiten Fensters: ein zweiter Start holt das vorhandene
  Fenster nach vorn

**Ausprobieren:** ZIP entpacken (Desktop genügt, keine Adminrechte),
`Werkstatt-Cockpit.exe` doppelklicken. Windows-SmartScreen warnt beim ersten
Start vor dem unbekannten Herausgeber → „Weitere Informationen" → „Trotzdem
ausführen" (die Signatur gehört zur IT-Übergabe). Beide Fassungen arbeiten
auf **denselben Datendateien** und können nebeneinander laufen – zum Üben
trotzdem erst eine Kopie der Daten nehmen. Der eigene Name (⚙) muss im
Programm einmal neu eingetragen werden, er ist geräte- bzw. programmweise
gespeichert.

**Updates im Programm:** einmal in ⚙ → Reiter **Verlauf & Sicherung** → **Programm-Updates** den Netzwerkordner
angeben, in dem die App-HTML liegt (Pfad einfügen oder Ordner wählen). Das
Programm schaut alle 5 Minuten nach; liegt dort eine neuere
`Werkstatt_Kalender_TPM*.html`, erscheint oben **„Neue Version verfügbar"** –
ein Klick übernimmt sie und lädt neu. Der Update-Ablauf der Werkstatt bleibt
derselbe: neue HTML in den Netzwerkordner legen. Eine unvollständig kopierte
Datei wird nie übernommen (Inhalt wird vor der Übernahme geprüft; bei einem
Fehler läuft die bisherige Version unverändert weiter).

**Außerdem im Programm:** Laufwerks-Links im Linkstreifen öffnen sich direkt
im Explorer (ohne Ausliefer-Dienst), und der OEE-Ordner lässt sich auch durch
**Einfügen eines Pfads** setzen – zeigt der Pfad direkt auf die `.xlsx`,
werden Ordner und Datei in einem Rutsch übernommen.

Geprüft wird die Programm-Fassung doppelt: harte-41 fährt die App mit der
Programm-Brücke gegen ein echtes Verzeichnis (20 Prüfungen),
`tests/pruefe-programm.js` startet das echte Electron-Programm, schreibt durch
es hindurch auf die Platte und spielt den kompletten Update-Kreislauf durch –
einschließlich einer halben HTML, die liegen bleibt (12 Prüfungen).

---

## 11. Grenzen

**Technisch:**

- **Handy/Tablet:** Die Oberfläche ist inzwischen bis hinunter zu **540 Pixel** Breite
  bedienbar – auf einem Telefon lässt sich also alles erreichen und antippen. Die
  **gemeinsame-Datei-Technik** gibt es aber weiterhin nur in **Desktop-Edge/Chrome**.
  Auf dem iPhone und den meisten Handy-Browsern kann man die App öffnen, aber **nicht mit
  der gemeinsamen Datei verbinden**. Echte mobile Nutzung mit Sync bräuchte einen Server.
- **Sehr viele gleichzeitige Bearbeiter:** ausgelegt auf eine Handvoll; bei dutzenden
  Gleichzeitig-Schreibern gäbe es mehr Konfliktkopien.
- **Kein Echtzeit-Sekundentakt:** Änderungen erscheinen in Sekunden bis ~½ Minute.

**Fachlich – was die App (noch) nicht kann.** Ehrlich benannt, damit bei einer Prüfung
niemand überrascht wird:

- **Kein „wer hat es erledigt" am Wartungshaken.** Ein erledigter TPM- oder R+I-Punkt
  speichert Datum, Anlage, Status und Bemerkung – **keinen Namen**. Belegen lässt sich
  damit *dass* etwas gemacht wurde, nicht *von wem*. (Bei Backlog-Arbeiten und
  Störberichten steht der Name sehr wohl drin, und der **Verlauf** zeigt, wer wann
  gespeichert hat – aber das ist kein Ersatz für ein Feld am Eintrag selbst.)
- **Abgeschlossene Zeiträume lassen sich nachträglich ändern.** Nichts hindert daran, im
  Oktober noch einen Haken für den Juli zu setzen.
- **Kein geführtes Befund-Feld.** Es gibt die freie Bemerkung, aber keine Auswahl
  „in Ordnung / Auffälligkeit / Mangel" – freier Text lässt sich nicht auswerten.
- **Keine Wiedervorlage für Maßnahmen.** Eine Maßnahme aus einem Störbericht landet im
  Backlog; ob sie gewirkt hat, fragt niemand nach.
- **Kein CSV-Export.** Wer die Zahlen in Excel weiterrechnen will, muss abtippen.

Für Werkstatt-PCs mit ein paar Bearbeitern und Lesern sind die technischen Punkte keine
spürbaren Nachteile. Die fachlichen Punkte sind bewusste Auslassungen, keine Fehler –
sie sind nachrüstbar.

---

## 12. Häufige Fragen

**Brauche ich noch OneDrive?**
Nein – seit dem 10.08.2026 liegt alles auf dem Firmenlaufwerk: App, Daten und
Störungs-Datei. Teilen, Zugriff und Rechte regelt die IT-Freigabe des Ordners.

**Muss ich die Störungen-Datei neu anlegen?**
Nur **einmalig**, weil sie neu ist. Danach nie wieder – auch nicht bei App-Updates.

**Nach dem Browser-Neustart steht „getrennt".**
Einmal auf **„Jetzt verbinden"** klicken. Aus Sicherheitsgründen fragt der Browser einmal nach.
Die Datei muss dabei **nicht** neu herausgesucht werden – ein Klick genügt.

**Muss ich das schwarze Fenster offen lassen?**
Ja, das ist der Ausliefer-Dienst (3.1). Minimieren reicht. Wird es geschlossen, ist das
Cockpit nicht mehr erreichbar – den Daten passiert nichts, sie liegen in der Datei.

**Ich habe versehentlich zweimal auf „Cockpit starten" geklickt.**
Unkritisch. Der Dienst erkennt, dass er schon läuft, öffnet nur den Browser und beendet
sich wieder. Er weicht bewusst **nicht** auf einen anderen Port aus – das wäre für den
Browser eine andere Adresse, und die verbundene Datei wäre wieder vergessen.

**Nach der Umstellung auf den Ausliefer-Dienst ist alles leer.**
Für den Browser ist `http://localhost:8765` eine andere Seite mit eigenem lokalem
Speicher. Erst die beiden Dateien verbinden (3.2 und 3.3) – dann steht alles wieder da.
Nur der eigene Name muss neu eingetragen werden (3.4).

**Ein Leser sieht die vollen Bearbeiter-Tabs nicht.**
Richtig so – das ist der Schreibschutz. Störungen darf er trotzdem pflegen.

**Es erscheinen `…-PCNAME.json`-Dateien im Datenordner.**
Das sind Konfliktkopien. Mit eingerichtetem Konflikt-Wächter verschwinden sie automatisch.

**Im Verlauf steht überall „Unbekannt".**
Auf den betreffenden Geräten wurde kein Name hinterlegt: **⚙ → Dein Name** (siehe 3.4).

**Der Prüfnachweis / das Drucken tut nichts.**
Beides öffnet ein eigenes Fenster. Im Browser einmal **Popups für diese Seite erlauben**.

**Die App fragt nach dem Auslagern alter Jahre – muss ich das sofort machen?**
Nein. „Später erinnern" verschiebt die Frage, es passiert nichts automatisch. Siehe 7.3.

**Im Trend fehlen einzelne Monate.**
Absicht: Monate ohne fällige Termine erscheinen leer statt als 0 % – sonst sähe ein
ruhiger Monat aus wie ein versäumter.

**Beim Aktualisieren bewegt sich das Zeichen neben „Werkstatt-Cockpit" nicht.**
Dann ist auf dem Gerät „Bewegung reduzieren" eingeschaltet (Bedienungshilfen bzw.
Energiesparmodus). Das Bild wird dann sofort fertig angezeigt – gewollt, kein Fehler.

---

*Technische Details zur Sync-Logik stehen im Quellcode unter `app/src/sharedfile.js`.
Automatisierte Härtetests liegen unter `tests/hardness/`. Die verbindlichen Regeln,
nach denen die App gebaut ist, stehen im `Werkstatt-Cockpit-Regelwerk.pdf`.*
