# Auftrag 20: Neue Spielgestaltung und stationierte Bündnisunterstützung

Stand 30.12.2026 · Auftrag an Codex · noch nicht umgesetzt

Setze beide Teile dieses Auftrags um. Teil A gestaltet die gesamte bestehende Oberfläche neu. Teil B ergänzt eine spielbare Bündnisfunktion und verwendet dieselbe Gestaltung. Trenne beide Teile in prüfbare Änderungen. Ein neues Farbschema allein oder eine neu gestaltete Unterstützungsseite erfüllt Teil A nicht.

Geprüfter Ausgangspunkt: [main ea54123](https://github.com/bavxhack/War2glory/tree/ea54123d133c0f2f1d275f3134d5985cb4b71bed). Lokale Bündnisse, Bilder und die überarbeitete Bündnisübersicht sind integriert. Welt 5, Spieler 18. [Voriger Auftrag 19](https://github.com/bavxhack/War2glory/blob/ea54123d133c0f2f1d275f3134d5985cb4b71bed/CODEX_PROMPT.md). Der Planungschat hat den Quellstand und vorhandene Screenshots geprüft, keine neuen Laufzeittests durchgeführt.

Lies AGENTS.md, README.md, docs/PROJECT.md, docs/WEBSOCKET.md, docs/FEDERATION.md, docs/UX_REFACTOR_18A_VALIDATION.md sowie die Prüfbelege zu Bündnissen, Bildern und Übersicht. Verifiziere den aktuellen Checkout vor Änderungen. Erhalte neuere Arbeit. Alle folgenden neuen Regeln sind Projektentscheidungen für den Prototyp, keine historischen Originalwerte.

## A. Art Direction: eine bespielbare Kommandantur

### A1. Ausgangslage am echten Spiel prüfen

Starte das aktuelle Spiel mit isolierten Testdaten. Vergleiche die aktuellen Ansichten mit docs/screenshots/task18a/desktop-city.png, task18a/mobile-city.png und alliance-modern/overview-1440.png unter docs/screenshots. Die älteren Bilder zeigen konkrete Probleme, aber keinen garantierten aktuellen Zustand:

- Links acht fast gleich gewichtete grüne Kästen, darüber das funktionslose Label „Navigation“. Orthogonal dazu vier weitere gerahmte Ressourcenblöcke.
- Die Stadt wiederholt den Ortsnamen, eine große Einführungsbox verdrängt Gebäude. Kleine Bilder stehen über langen Kosten- und Bonusabsätzen. Nullboni beanspruchen Platz wie echte Vorteile.
- Auf dem schmalen Stadtbild verschwindet ein Teil der Ausbauaktion hinter der Meldungs-/Navigationszone. Das ist am aktuellen Stand zu reproduzieren und zu beheben.
- Das Bündnis hat schon eine bessere Gliederung, aber viele Rahmen innerhalb weiterer Rahmen. Stadt, Bündnis und Spielrahmen wirken noch nicht aus einem Guss.

Erstelle vor dem Umbau Vergleichsbilder derselben Spielstände. Setze zuerst eine durchgängige Referenzansicht der Stadt auf Desktop und Mobil um, prüfe sie visuell und übertrage die Regeln anschließend auf alle Bereiche. Nicht nach dem ersten Entwurf anhalten.

### A2. Verbindliche visuelle Richtung

Die Oberfläche soll an einen sorgfältig gestalteten militärischen Kartentisch erinnern. Gebäudeillustrationen, Stadtplan, Karte, Embleme und Porträts geben dem Spiel seinen Charakter. Die Bedienelemente halten sich zurück. Keine Nachzeichnung fremder Spiele oder Logos.

- Grundflächen: tiefes, leicht kühles Anthrazit, heller abgestufte Arbeitsflächen, warmes gebrochenes Weiß für Text. Gedämpftes Messing für die zentrale Aktion oder Auswahl, Salbei für positive Werte, Rostrot für Gefahr. Ausgangspalette z. B. #151B1C, #212A2B, #EEE8D9, #D8B675, #99BEA2, #F08B78. Kontrast pro Kombination im echten Layout prüfen; dunkle Schrift auf hellen Aktionsflächen. Die Werte sind ein Entwurfsstart.
- Ein prägnanter, gut lesbarer, leicht schmaler Überschriftenschnitt und eine ruhige Leseschrift. Tabellarische Ziffern für Mengen, Preise, Zeit und Koordinaten. Lokale Systemschriften oder lokal ausgelieferte, passend lizenzierte Fonts mit Herkunft. Keine externen Fontaufrufe.
- Eigene konsistente SVG-Symbolfamilie für Holz, Stein, Ähre, Ölfass, Transport, Forschung, Post und Bündnis. Keine Emoji-Mischung oder abstrakten Unicode-Platzhalter für die Ressourcen. Icons unterstützen klare deutsche Bezeichnungen.
- Gestaltungsraster auf 4/8-px-Basis, abgestufte Typografie, überwiegend gerade Kanten mit kleinen Radien. Gliedere mit Weißraum, Ausrichtung, feinen Linien und Tonwerten. Kein Rahmen um jedes Textelement, keine gleichförmige Wand aus abgerundeten Karten, keine Glasflächen, Neonverläufe oder dekorativen Kennzahlen ohne Funktion.
- Eigenständige Details sparsam einsetzen: Kartenkoordinaten, dezente Planlinien, ein graviert wirkender Abschnittstitel oder eine Markierung für den aktuellen Auftrag. Keine Texturen unter kleinen Zahlen, kein dauerhaftes Flackern, kein dekoratives „System online“.
- Benenne eine klare visuelle Rangfolge je Ansicht: Was ist ausgewählt? Was verändert sich gerade? Was kann ich jetzt tun? Primäre, sekundäre und gefährliche Aktionen müssen auch ohne Farbe unterscheidbar sein.
- UI-Begriffe und deutsche Texte redigieren: kurze Verben, konsistente Einheiten, keine Versionsnamen, Testhinweise oder technischen Formeln im normalen Spielfluss. Präzise Zahlen und auf Wunsch erreichbare Aufschlüsselungen erhalten. Keine unzutreffende Meldung zur Sitzungswiederaufnahme nach erfolgreicher Anmeldung.

### A3. Stadt als visuelles Zentrum

Die Stadt verdient eine eigene, räumlich zusammenhängende Ansicht. Ein Raster aus acht identischen Artikelkarten mit größeren Bildern reicht nicht.

1. Gestalte eine ortsfeste, leicht schräge Stadtansicht mit Gelände, Wegen und klar lesbaren Baugrundstücken. Erhalte die tatsächliche Slot-Zuordnung, die Trennung von zivilem und militärischem Gelände sowie alle Stufenbilder. Grundstücke wechseln nach Ausbau oder Reconnect nicht willkürlich die Position.
2. Prüfe die vorhandenen Bildatlanten. Wo rechteckige Landschaftsbilder nicht als freigestellte Gebäude funktionieren, setze sie als großformatige, perspektivisch eingebettete Grundstücksansichten in einen durchgehenden, eigens gestalteten Lageplan. Wege, Grundstückskanten, Anschlüsse und gemeinsame Lichtführung sollen den Zusammenhang herstellen. Keine schwebenden Fotos, kein Verzerren von Landschaften, keine ungeklärten Fremdassets. Neue ergänzende Formen als eigene lokale SVG-/CSS-Grafik oder nachweislich nutzbare Assets.
3. Am Grundstück: Name und Stufe, nächste Kosten und Bauzeit, direkt bedienbarer Ausbau. Beispiel für die Informationsdichte: „Bauernhof · St. 2“, „120 Holz · 90 Stein · 15 Sek.“, „Auf Stufe 3 ausbauen“. Beispielzahlen nie hart codieren. Nur den tatsächlichen Zusatznutzen hervorheben; unveränderte Lagerwerte und +0 % gehören in Details oder entfallen.
4. Eine laufende Baustelle zeigt Fortschritt und Restzeit statt eines zweiten Startbuttons. Freie Plätze bleiben als Gelände mit „Bauen“ erkennbar. Details und sicherer Abriss unter „Mehr“. Universität und Ausbildung behalten die direkten Einstiege aus 18a. Keine Pflichtauswahl vor dem Ausbau und keine nur bei Hover sichtbaren Aktionen.
5. Mobile Ansicht eigens entwerfen: kompakte Grundstückszeilen oder Abschnitte mit erkennbarer Illustration und darunter/daneben lesbarer Preiszeile und Aktion. Kein bloß verkleinerter Desktopplan. Bei 390 × 844 mit normalen Namen und eingeblendeter Einführung ist mindestens eine vollständige Gebäudeaktion ohne Scrollen zu sehen. Bei 320 px bleiben alle Aktionen ohne horizontales Dokument-Scrollen erreichbar.
6. Einführungsziel als knapper, ausblendbarer Hinweis mit direktem Einstieg. Stadtname einmal prominent, Koordinaten und Stadtwechsel unmittelbar daneben. Keine zusätzliche riesige Überschrift mit derselben Information.

### A4. Spielrahmen und alle anderen Ansichten

- Desktop: acht vorhandene Bereiche als ruhige beschriftete Navigation, aktive Position mit Markierung statt acht konkurrierender Buttons. Kompakte Rohstoffleiste als zusammengehörige Anzeige mit Beständen, Grenzen, Raten und Details. Deutliche Hungerwarnung mit Lösung. Keine zusätzliche permanente rechte Aktionsspalte.
- Mobil: Stadtwechsel und kritische Versorgung sichtbar. Bestehende schnelle Hauptwege und „Mehr“ für sämtliche Bereiche. Safe Area und Bildschirmtastatur berücksichtigen. Keine auf dem Inhalt liegende globale Meldungszeile. Fehler am betroffenen Feld, Erfolg konkret und zeitlich begrenzt, kritische Hinweise bis zur Behebung.
- Weltkarte: isometrische Projektion, Kachelgrößen, Windrose inklusive Halten/Loslassen, Zoomfreiheit und Kamera erhalten. Legende, Feldkarte, Ortsnamen und Bündniszugehörigkeit im neuen Stil. Keine Überdeckung der Windrose durch Feldaktionen.
- Militär: eigener Kasernen-/Fabrikbereich; Bereitschaft, Ausbildung und auswärtige Truppen unmittelbar vergleichbar. Warteschlangen wie Zeitpläne, keine wiederholten Erklärabsätze.
- Logistik: Quelle → Ziel, Reisezeiten, Betriebsöl und Fracht vor dem Start in einem nachvollziehbaren Ablauf. Lieferungen, dauerhafte Verlegung und zeitweilige Unterstützung klar unterscheiden. Laufende Bewegungen als filterbare Liste mit Richtung und Ankunft.
- Generäle: Porträts als Blickfang, Standort und Einsatzstatus zuerst, danach Fähigkeiten und freie Punkte. XP-Kauf und endgültige Zuweisung bleiben getrennt. Bestehende Rollenregeln bewahren.
- Forschung: Technologien nach Fachgebiet, lesbare Voraussetzungen und Verbindungen, tatsächliche Stufen, Wirkung und Dauer. Direkter Startweg mit automatischer Vorschau; auf schmalen Geräten lineare Gruppen statt unlesbarer Verbindungslinien.
- Postbox: ruhige listenartige Ordner und gut lesbare Berichte. Ergebnis, echte Verluste und eingelagerte Beute zuerst. Mobile Detailrückkehr erhält Filter und Position.
- Bündnis: Profil und Emblem führen optisch. Mitglieder als Zeilen, Chat als Gespräch. Vorhandene fünf Bereiche, Bildfunktionen, Rollenrechte und Entwurfsschutz bewahren. Unterstützung an der jeweiligen Mitgliedsstadt und unter Logistik einbetten.
- Stadtübersicht, Aufgaben, Aktivitäten, Anmeldung, leere Listen, Ladezustände, Sperren, Dialoge und Fehlermeldungen gehören ebenfalls zum Redesign. Belohnungszielstadt bleibt vor Abholung sichtbar.

### A5. Technische und visuelle Abnahme

Gemeinsame Gestaltungswerte und flexible Komponenten für Navigation, Kosten, Rollen, Mengenfelder, Fortschritt, Listen und Dialoge. Die gewachsenen Regeln in apps/client/style.css nach Bereichen bereinigen. Keine weitere riesige Überschreibungsschicht und kein Frameworkwechsel. Bewahre funktionierende React-Zustände, die bestehenden Vorschauverträge und einen WebSocket pro Client.

Lesbarkeit: als Abnahmeziel Kontrast mindestens 4,5:1 für normalen Text und 3:1 für große Schrift bzw. wesentliche UI-Grenzen. Sichtbarer Tastaturfokus, sinnvolle Reihenfolge, Escape und Fokus zurück, Touchziele möglichst 44 × 44 CSS-Pixel. Reduzierte Bewegung respektieren. Wichtige Informationen nie nur durch Farbe.

Prüfe alle acht Bereiche mit realistischen Daten, langen Namen, vollen Lagern, leeren Zuständen, Hunger und laufenden Aufträgen. Desktop 1440 × 900 und 1280 × 800, Tablet 768 × 1024, Mobil 390 × 844 und 320 × 844; zusätzlich 200 % Zoom bzw. transparent dokumentierte Ersatzprüfung. Keine abgeschnittenen Preiszeilen, verdeckten Aktionen, überlappenden Texte oder unerreichbaren Ziele.

Erstelle echte vergleichbare Vorher-/Nachher-Bilder mit demselben Spielstand, mindestens Stadt, Karte, Logistik und Bündnis jeweils Desktop/Mobil. Ergänze einen kompakten Bildüberblick über die anderen Bereiche. Betrachte die gerenderten Bilder selbst und korrigiere sichtbare Schwächen vor Abschluss. Dokumentiere konkrete Designentscheidungen, nicht nur bestandene DOM-Tests. Die kurzen Wege aus 18a erneut prüfen: direkter Ausbau ein Klick, Neubau zwei, Forschungsplanung und Start zwei bei gültiger Universität, fertig ausgefüllter Transport ein Startklick. Zusätzliche Eingaben separat zählen.

## B. Stationierte Bündnisunterstützung

### B1. Spielbarer Nutzen und Abgrenzung

Ein Verbündeter kann einen Teil meiner Infanterie vorübergehend aufnehmen und aus seiner Stadt ernähren. Ich behalte die Einheiten und kann sie zurückrufen. Der Gastgeber kann sie jederzeit zurückschicken. Der Nutzen vor Einführung von PvP ist die vereinbarte Versorgung und Entlastung der Heimatstadt. Keine vorgetäuschte Verteidigungswirkung und kein Kampfbonus.

Erste Version: nur positive ganzzahlige Infanteriemenge innerhalb der bestehenden Einsatzgrenzen, ohne General, LKW, Späher, Warenladung, Verzögerung oder Teilrückruf. Keine neuen Einheitentypen. Kein automatisches Versenden, kein gemeinsames Lager, Handel, PvP oder Matrix. Eigene permanente Verlegung und normale Lieferungen unverändert lassen.

### B2. Anfrage, Zustimmung und Start

1. Bei einer anderen Mitgliedsstadt „Unterstützung anbieten“ öffnen. Eigene Quelle, Ziel, Kommandanten, Menge, Hin-/Rückreise, einmalige Ölkosten, zusätzlicher Nahrungsbedarf pro Stunde und Eigentum erklären. Automatische Servervorschau. Der Absender sieht keine privaten Vorräte oder Nettoraten des Gastgebers.
2. „Angebot senden“ erzeugt nur eine private Anfrage. Keine Reservierung, Abbuchung oder Bewegung. Nur eine offene oder angenommene, noch nicht gestartete Anfrage je exakter Quell-/Zielstadt-Kombination. Begrenze zusätzlich offene Anfragen pro Absender und Ziel und dokumentiere die Grenzen.
3. Nur der Eigentümer der Zielstadt darf zustimmen oder ablehnen. Zeige ihm vor Annahme seine aktuelle und voraussichtliche Nahrungsbilanz mit dieser Infanterie, bestehende Zusagen gesondert und eine Warnung bei Defizit. Die Entscheidung bindet exakt beide Spieler, Städte, Bündnis, beide membershipIds, Menge und bestätigte zusätzliche Unterhaltsrate. Keine globale Offiziersfreigabe. Kein Einblick in den vollständigen Absenderbestand.
4. Annahme bedeutet „Aufnahme erlaubt“, kein Zugriff auf Truppen oder Öl des Absenders. Empfänger kann die Zusage bis zum Start widerrufen, Absender kann vor Start stornieren. Nach Ablehnung, Ablauf oder Storno keine Buchung.
5. Absender erhält die Zusage auch nach Offlinezeit. Erst sein ausdrückliches „Für X Öl entsenden“ nach neuer automatischer Vorschau startet die Reise. Erneut Verfügbarkeit, Besitz, Mitgliedschaft, Version, Kapazität, Öl, Ablauf und Unterhaltszusage prüfen. Keine Änderung der vereinbarten Truppenmenge ohne neue Zustimmung. Geänderte verbindliche Unterhaltsrate vor Abfahrt erfordert erneute Zustimmung; geänderte Ölkosten eine neue bewusste Startbestätigung.
6. Eine Zusage garantiert keinen späteren Versorgungserfolg. Alle Beteiligten sehen die vereinbarte maximale Aufenthaltsdauer und den automatischen Rückkehrzeitpunkt ab Stationierung. Es gibt keine automatische Nachforderung oder Verlängerung.

Vorläufige validierte ENV-Standards: SUPPORT_OFFER_TTL_HOURS=24 (1 bis 168 ganze Stunden, ab Angebot einschließlich Zusage), SUPPORT_MAX_STATION_HOURS=72 (1 bis 720 ganze Stunden ab Ankunft). Speichere Angebotsablauf und zugesagte Aufenthaltsdauer am Angebot; Änderungen gelten nur für neue Angebote. now >= expiresAt bedeutet abgelaufen. Serverzeit verwenden. .env.example, compose.yaml und Betriebsdokumentation pflegen.

### B3. Zustände, Öl und Rückkehr

Zustandsfolge: angeboten → zugestimmt → Hinreise → stationiert → Rückreise → zurückgekehrt. Zusätzliche eindeutige Endzustände für Ablehnung, Widerruf/Storno, Ablauf und vollständigen Verlust. Übergänge ausschließlich serverseitig, auch offline. Stabile Auftrags-ID, Version und geordnete Ereignisse.

- Beim Start einmalig die Infanterie aus der Quelle ausbuchen und Hin- plus Rückwegöl aus derselben Stadt bezahlen. Bestehende Distanz-, Reisezeit-, Öl-, Traglast- und Ladetechnikregeln für neue Aufträge wiederverwenden. Keine zweite Zahlung beim Rückruf.
- Für exakten Einwegbedarf E gilt ohne Verzögerung Zahlung = ceil(2 × E); der Hinweg verbraucht Zahlung minus E, die Rückreserve ist E. Mit bestehender ganzzahliger Milliölrechnung einmal runden. Beispiel: E = 2,4 ergibt 5 Öl beim Start, davon 2,6 für den Hinweg und 2,4 Rückreserve. Gesamtes Betriebsöl muss bei Abfahrt in die effektive Traglast passen. Kein kostenloser Rückweg durch Rundung.
- Beim Start Reisezeiten, Regelversionen und Rückreserve speichern. Rückreserve ist gebunden, nicht plünderbar, kein Stadtbestand und keine Ware. Keine Erstattung, auch bei vorzeitiger Rückkehr.
- Unterwegs und bei Rückreise keine städtische Nahrungsbelastung. Am Ziel stationiert verursacht die Gruppe dort ab Ankunft Unterhalt. Keine Truppe darf parallel verfügbar oder doppelt abgerechnet sein.
- Während Hinreise können Eigentümer und Empfänger die Stationierung verhindern. In Version 1 keine erfundene Zwischenposition: „Bei Ankunft direkt zurück“ unwiderruflich vormerken. Volle normale Hinreise zu Ende, danach ohne Stationierung und ohne Nahrungsabbuchung sofort normale Rückreise. Diesen Ablauf vor dem Klick erklären.
- Stationiert: Eigentümer „Zurückrufen“, Gastgeber „Nach Hause schicken“. Beide lösen denselben einmaligen Rückweg zur ursprünglichen Heimatstadt aus. Nach Ablauf der maximalen Standzeit automatisch zurück. Keine Umleitung. Bei bereits laufender Rückfahrt nur Status anzeigen, keine zweite Fahrt.
- Nach Hungerverlusten nur Überlebende zurückführen. Reserviertes Rücköl je verlorener Infanterie proportional zum gespeicherten exakten Bedarf als Verlust ausweisen. Restreserve reicht für die Überlebenden und wird vollständig verbraucht. Keine neue Stadtzahlung, kein Rückerstattungstrick. Bei vollständigem Verlust Gruppe abschließen und Reserve als verloren bilanzieren, keine Geisterreise.
- Bei Rückkehr Überlebende genau einmal der Heimatgarnison hinzufügen und ab dann den dortigen Unterhalt fortsetzen. Ergebnisbericht an beide Beteiligte mit Startmenge, stationierter Zeit, Verlusten, Rückkehrmenge, Rückkehrgrund und Brennstoffbilanz. Private Stadtdaten der Gegenseite auslassen.

### B4. Versorgung, Hunger und Eigentum

Stationierte Gäste sind separate, identifizierbare Gruppen. Niemals den frei befehligbaren Zielstadttruppen zuschlagen. Weder Gastgeber noch Bündnisleitung können sie für Kampf, Lieferung, Verlegung, Ausbildung oder einen anderen Auftrag einsetzen. Der Eigentümer kann sie erst nach Rückkehr neu disponieren.

Bestehende Versorgung in game-core erweitern, keine zweite parallele Hungeruhr. Pro Gastgruppe: Anzahl lebender Infanteristen × jeweils geltende Infanterie-Unterhaltsrate des Standorts. Beispiel bei einer konfigurierten Rate von 36 Nahrung pro Stunde und 10 Gästen: 10 × 36 = 360 zusätzliche Nahrung pro Stunde. Keinen Beispielwert fest einbauen.

- Bürgermeister und Forschung wirken wie bisher auf die Produktion der jeweiligen Stadt. Während Stationierung gilt die bestehende Versorgungshistorie des Gastgebers, einschließlich späterer wirksamer ENV-Änderungen.
- Bei Mangel teilen örtliche eigene Truppen und versorgungspflichtige Gäste dieselbe Schonfrist, Hungerwelle und Erholung der Stadt. Keine neue Schonfrist je Ankunft, kein Zurücksetzen durch Rückruf. Einheiten mit Nullunterhalt wie bisher aus der Verlustbasis ausnehmen.
- Bestehende Gesamtverlustrechnung einmal auf alle betroffenen Gruppen anwenden, proportional mit stabiler Restverteilung nach Gruppen-ID. Keine separate Aufrundung je Gastgruppe. Gastverluste nur am zugehörigen Auftrag verbuchen. Besitzer über eigene Verluste informieren, keine fremden Gruppendetails preisgeben.
- In der Heimat als „Bei Verbündeten“ gesondert sichtbar, aber nicht stationiert oder verfügbares Personal. In der Zielstadt eigene und fremde Garnison getrennt, in der Unterhaltsaufschlüsselung gemeinsam nachvollziehbar. Kein Zuwachs bei Ausbildungsaufgaben, XP oder Kommandantenpunkten.
- Zeit chronologisch bis zur nächsten Grenze abrechnen. Bestehende Reihenfolge für Wirtschaftsabschlüsse, gleichzeitige Missionsereignisse und nachgelagerte Hungerwellen bewahren. Bei gleichen Zeitpunkten stabile Ereignisfolge verwenden. Vor einem manuellen Befehl alle bereits fälligen Übergänge verarbeiten. Keine rückwirkende Rettung bereits verlorener Einheiten. Offline-Vorsprung über Ankunft, Hunger, automatischen Rückweg und Heimkehr muss dasselbe Resultat liefern wie schrittweise Abrechnung.

### B5. Bündnisaustritt und Zugriff

Bei Austritt, Ausschluss, Auflösung oder Wegfall einer der beiden gebundenen Mitgliedschaften im selben fachlichen Vorgang:
- Noch nicht gestartete Angebote/Zusagen ungültig machen.
- Hinreisende Gruppen auf direkte Rückreise bei Ankunft setzen.
- Stationierte Überlebende sofort auf Rückreise schicken.
- Laufende Rückreisen unverändert abschließen.

Erneuter Beitritt mit neuer membershipId reaktiviert nichts. Rollen- oder Führungswechsel bei unveränderter Mitgliedschaft allein lösen keine Rückkehr aus. Bestehende private Chatrechte nach Austritt weiterhin sofort entziehen. Beide Beteiligte behalten ausschließlich notwendige eigene Auftragsdaten und ihren Abschlussbericht, bis die Rückabwicklung abgeschlossen ist bzw. als eigene Historie. Dritte, auch Offiziere, erhalten keine privaten Gruppen-/Versorgungsdetails.

### B6. Integration, Speicherung und Fehlerfälle

Einstiege: Bündnis → Mitgliedsstadt, passende Feldkarte und Logistik → Unterstützung. Zeige offen, zugesagt, unterwegs, stationiert und Rückreise mit zuständigem Spieler und klarer nächster Aktion. Aktivitäten, Versorgung, Stadtübersicht, Militärbestand und Postbox ergänzen. Keine weitere Hauptnavigation.

Vorhandenen authentifizierten WebSocket verwenden. Geeignete Familien für Vorschau, Angebot, Antwort, Storno, Start, Rückruf, Rücksendung und private Statusupdates dokumentieren. Keine HTTP-Spielbefehle oder Pollingschleifen. Rollen, Identitäten, Zielbesitz und Mitgliedschaften serverseitig aus Sitzung und Weltzustand bestimmen. Reconnect, zwei Tabs, späte Vorschauen, neue membershipId und verlorene Bestätigungen beachten.

Genau eine maßgebliche Gruppenmenge je Einsatzphase. Beschreibe vor Umsetzung, wie Versorgung, Weltqueue und Stadtadapter darauf zugreifen. Ein stabiles Einsatzregister darf bei Bündnisauflösung nicht verschwinden. Keine unabhängig veränderbaren Kopien in zwei Spielerdateien und im Bündnisobjekt. Abgeleitete Sichten müssen nach Neustart rekonstruierbar sein.

Bestehende exklusive Weltqueue und Recovery-Journal nutzen. Ausbuchung, Ölzahlung, Auftrag, Versorgungszustand, betroffene Spieler, Weltänderung, Abschlussberichte und Wiederholungsbelege pro Übergang konsistent zusammen speichern. Erst dann bestätigen und gezielt pushen. Fingerprint/Request-ID plus fachliche Zustandsversion verhindern Doppelstart, doppelte Rückgabe und doppelte Verluste. Gleiche ID mit geändertem Inhalt ablehnen. Bei unklarem Ausgang synchronisieren statt blind mit neuer ID wiederholen.

Erweitere nur die tatsächlich betroffenen Schemata. Bei Weltregister explizite idempotente Migration Welt 5 → 6, Spieler 18 nur bei geänderter persistenter Spielerstruktur auf nächste freie Version. Ältere Migrationsketten, Neuanlage und Journal-Recovery berücksichtigen. Keine Altmission umdeuten. Unbekannte oder widersprüchliche Zustände nicht still löschen. Bestehende Bündnisbilder, Chat, Aufgabenansprüche und Spielstände bewahren.

## C. Abnahme und Abschluss

Mit kontrollierter Serverzeit und isolierten Welten prüfen:
1. Zwei Verbündete und ein unbeteiligter Spieler: korrekte Rechte und private Projektionen, Angebot ohne Abbuchung, ausdrückliche Zustimmung und getrennter Start. Keine Verlegung fremder Einheiten über den bisherigen Transferbefehl.
2. Ablehnung, Storno, abgelaufene Zusage, geänderte Unterhalts-/Ölwerte, fehlende Einheiten, exakt ausreichende und zu geringe Kapazität. Zwei Starts bzw. Start gegen Widerruf ergeben genau einen gültigen Übergang.
3. Positive Ölzahlung bei kurzer Strecke, einmalige Rundung, volle Reserve, normale Rückreise, Verluste und Nullüberlebende. Bilanz nach Abschluss: gestartet = zurückgekehrt + verloren; bezahlt = verbraucht + verloren.
4. Stadtwechsel, zwei Tabs, keine doppelte Nahrung; gemeinsame Hungerwelle mit mehreren Gästen, laufende Schonfrist, Erholung, Nullunterhalt, Rückruf genau an Zeitgrenze, gleichzeitige Nahrungslieferung.
5. Austritt, Ausschluss und Auflösung vor Start, auf Hinreise, stationiert und auf Rückreise. Sofortiger Wiedereintritt darf alte Zusagen nicht freigeben. Normale Lieferung bleibt bestehen.
6. Offline-Aufholung, Neustart, injizierter Speicherfehler und Journal-Wiederholung vor/nach Ankunft und Heimkehr. Keine Doppelbuchung bei fehlender Bestätigung. Migration von Welt 5 mit Bündnissen, Bildern und laufenden Altaufträgen.
7. Browser mit drei Konten und zwei Tabs: Angebot → Zustimmung → Start → Status beider Seiten → Rückruf/Heimkehr. Zweiter Durchlauf mit Bündnisaustritt. Desktop und Mobil, Tastatur, Verbindungsabbruch und Schutz echter Entwürfe. Bestehende Windrose und direkte Wege erneut prüfen.

Führe npm test und npm run build sowie relevante aktuelle Browserskripte aus. Passe durch das Redesign überholte Selektoren an, ohne fachliche Assertions zu entfernen. Keine Ergebnisse erfinden.

Aktualisiere README.md, docs/PROJECT.md, docs/WEBSOCKET.md und die Konfigurationsdokumentation. Erstelle docs/DESIGN_20_VALIDATION.md mit Bildvergleichen, visueller Prüfung und verbliebenen Grenzen sowie docs/ALLIANCE_SUPPORT_VALIDATION.md mit Zustandsmodell, Datenhoheit, Beispielbilanzen, ausgeführten Prüfungen und Fehlerfällen. Keine echten Spielerdaten committen.

Berichte getrennt, was gestalterisch und spielerisch fertig ist. Kein Auftrag 21 in diesem Umfang. Handel und PvP bleiben spätere Themen.
