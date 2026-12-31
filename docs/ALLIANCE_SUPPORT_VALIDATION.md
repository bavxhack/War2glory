# Stationierte Unterstützung

## Datenhoheit und Entwurf vor der Implementierung

Welt 6 führt Einsätze unabhängig vom Bündnis unter support. Vor Abfahrt und nach Heimkehr zählt ausschließlich die Heimatgarnison. Dazwischen führt nur der Einsatz die lebende Menge. Die exklusive Weltqueue erzeugt für die Versorgung der Gaststadt temporäre Gruppen aus ID und Menge, übernimmt Verluste nach jedem Zeitschritt ins Register und entfernt diese Adapterdaten vor jeder Spielerdatei und jedem Journaleintrag. Der Stadtadapter trennt sie von units. Spieler 18 bleibt unverändert. Ereignisse teilen die Missionssortierung und die nachgelagerte Hungerabrechnung. Das Register liefert auch die privaten Abschlussberichte.

## Lebenszyklus und Rechte

| Zustand | Wer handelt als Nächstes | Menge und Kosten |
|---|---|---|
| Angeboten | Gastgeber erlaubt die Aufnahme oder lehnt ab. Absender kann stornieren. | Heimatbestand bleibt verfügbar. |
| Zugesagt | Absender prüft die neue Vorschau und startet. Bis dahin kann der Gastgeber widerrufen. | Keine Reservierung. |
| Hinreise | Beide dürfen unwiderruflich direkte Rückkehr bei Ankunft vormerken. | Heimat zahlt beide Wege einmalig. Unterwegs entfällt Nahrung. |
| Stationiert | Eigentümer ruft zurück oder Gastgeber schickt heim. Nach der Höchstdauer erfolgt die Rückreise automatisch. | Gaststadt versorgt die separate Gruppe. Beide Städte können sie nicht einsetzen. |
| Rückreise | Server rechnet bis zur Heimkehr ab. | Nur Überlebende, keine zweite Zahlung. |
| Zurückgekehrt oder vollständig verloren | Beide erhalten den privaten Bericht in der Postbox. | Überlebende werden genau einmal der Heimat gutgeschrieben. |

Ablehnung, Widerruf, Storno und Fristablauf schließen vor dem Start ohne Buchung ab. Das Angebot bindet Spieler, Städte, Bündnis, beide Mitgliedschafts-IDs, Menge, Frist und maximale Dauer. Die Zustimmung bindet den zusätzlichen Stundenbedarf. Dieser wird erneut geprüft. Bei Änderung muss der Absender das Angebot stornieren und neu anfragen. Der Ölpreis muss bei Abfahrt exakt zum bestätigten Betrag passen. Die Einstellungen und Grenzen stehen in der [Betriebsanleitung](../README.md#konfiguration-der-unterstützung), Ereignisse im [WebSocket-Protokoll](WEBSOCKET.md).

Bei Ende einer Mitgliedschaft entfallen offene Vereinbarungen. Hinreisende wenden bei Ankunft, Gäste reisen sofort ab, Rückfahrten bleiben unverändert. Wiederbeitritt gibt keine alten Zusagen frei. Auflösung ist nach den bestehenden Regeln erst für das letzte Mitglied möglich. Daher wird die Rückabwicklung in regulären Welten bereits durch den vorausgehenden Austritt oder Ausschluss ausgelöst.

## Versorgung und Bilanz

Die vorhandene Stadtzeitachse rechnet bis zum nächsten Ereignis ab. Bei Zeitgleichheit werden fällige Wirtschaftsabschlüsse und geordnete Missionsereignisse vor ausstehenden Hungerwellen angewendet. Bei manuellem Rückruf wird die Welt zuerst bis zur Befehlszeit abgerechnet. Ein zwischenzeitlicher Verlust macht die alte Version ungültig. Eine gemeinsame Welle verteilt die Gesamtverluste auf eigene Truppentypen und Gastgruppen nach Restanteil und stabiler ID. Einheiten ohne Unterhalt bleiben ausgenommen. Einzelne Verluste und Zeitpunkte werden auch beim Offline-Vorsprung ins Register übernommen.

Beispiel mit zehn Infanteristen und 36 Nahrung pro Stunde je Einheit. Während der Stationierung entstehen 360 Nahrung pro Stunde. Bei 2.400 Milliöl je Strecke kostet der Start fünf Öl. Der Hinweg verbraucht 2.600 Milliöl, 2.400 bleiben gebunden. Bei fünf Verlusten gehen 1.200 Milliöl verloren. Die übrigen fünf verbrauchen auf der Rückreise 1.200 Milliöl. Die Bilanz ergibt zehn entsandte Personen, fünf Heimkehrer und fünf Verluste. Von 5.000 Milliöl wurden 3.800 verbraucht und 1.200 verloren. Ohne Überlebende entfallen Rückfahrt und Gutschrift. Die volle Reserve zählt als verloren.

## Prüfergebnisse

`npm test` mit Node 24.19.0 bestand mit **290 von 290** Tests, ohne übersprungene Tests. [Einzelprotokoll](tests-20.txt). `npm run build` bestand mit Vite 7.1.7. Beim ersten Gesamtlauf fehlte das im Projekt deklarierte Paket sharp und die Migration erhielt leere Gastlisten. Installation mit dem Workspace-Cache und Weglassen leerer Adapterlisten behoben beide Fehler. Der erste Vergleich mit der Offline-Kopie fand einen Unterschied zwischen einem fehlenden und einem undefinierten Ereignisgrund. Die Ereignisse lassen den Grund nun einheitlich weg, wenn keiner gesetzt ist.

Die acht zusätzlichen Tests in [alliances-server.test.js](../test/alliances-server.test.js) verwenden kontrollierte Zeit und isolierte Weltverzeichnisse. Separat ausführbar mit `node --test --test-name-pattern Unterstützung test/alliances-server.test.js`.

1. Unbeteiligter erhält keine Aufträge und kann nicht zustimmen. Angebot und Zustimmung kosten nichts. Zwei Starts und Widerruf aus derselben Version ergeben einen Erfolg. Neustart, identischer Request und abweichender Inhalt, Gaststatus, getrennte Garnison und Rücksendung wurden geprüft.
2. Storno, Ablehnung, Ablauf zur exakten Frist, automatischer Offline-Rückweg und Austritt auf Hinreise mit unmittelbarer Umkehr am Ziel.
3. Eigene Infanterie und Gäste teilen Verluste. Bei vollständigem Verlust verfällt die Reserve ohne Rückfahrt.
4. Mengen- und ENV-Grenzen, unzulässige Zusatzeinheit, einmalige Rundung, exakte und überschrittene Traglast, neue Unterhaltsrate, geänderter Ölpreis, fehlende Infanterie und Öl sowie Widerruf.
5. Migration einer Bündniswelt von 5 auf 6 mit zwei Neustarts, Rollenwechsel, Ausschluss vor und nach Abfahrt, Wiedereintritt und Auflösung während der Rückfahrt.
6. Injizierter Weltdateifehler nach Journalschreiben bei Ankunft und Heimkehr. Nach Neustart und erneuter Abrechnung am selben Zeitpunkt waren Gast- und Heimatbestände korrekt.
7. Rückruf an der Hungergrenze mit veralteter Version, erneuter Rückruf und proportionale Milliölbilanz bei Teilverlust.
8. Zwei Gastgruppen plus lokale Infanterie und unterhaltsfreie Späher während laufender Schonfrist. Gleicher Registerinhalt, gleiche Garnisonen und Nahrungsbestände für Offline-Kopie und schrittweise Abrechnung.

Die bestehende Testsuite prüft zusätzlich Lieferungen an der Hungergrenze, Verlegungsrechte, Aufgaben, alte Missionen, Bildspeicherung und Journalfehler. Diese Einzelprüfungen decken nicht jede Kombination mit einem gleichzeitig laufenden Unterstützungseinsatz ab.

## Browser

`node scripts/support20.mjs` nutzt echtes Chromium, drei Testkonten und zwei gleichzeitig angemeldete Gast-Sitzungen in separaten Browserkontexten. Der Absender nutzt 1440 × 900, der Gastgeber auch 390 × 844. Die Serveruhr springt auf die relevanten Ankunftszeiten. Keine Seitenfehler im Abschlusslauf.

- Mitgliedsstadt → Angebot per Enter → beide Gastansichten sehen die Anfrage → Gastgeber erlaubt Aufnahme → Absender bestätigt den Ölpreis. Das dritte Konto sieht keinen Auftrag. Navigation mit ungesendetem Entwurf und Bleiben sowie erzwungene Socket-Trennung erhalten die Menge.
- Erster Ablauf mit Rückruf und Abschlussbericht, zweiter mit Austritt des Gastgebers und Heimkehr. Der erste Testentwurf suchte den Austritt bei der nur für Administratoren sichtbaren Verwaltung. Das korrigierte Skript verwendet die Übersicht für Mitglieder.

| Gastgeber vor Zustimmung | Eigentümer nach Ankunft |
|---|---|
| ![Bilanz vor der Annahme](screenshots/20/aufnahme390.jpg) | ![Stationierung und Rückruf](screenshots/20/stationiert1440.jpg) |

## Grenzen

Die Weltdatei enthält auch abgeschlossene Einsätze und Belege. Für den lokalen Prototyp gibt es keine Archivierung und keinen Lasttest für sehr lange Historien. Berichte werden privat aus dem Register projiziert. Sie haben keinen eigenen Ungelesen-Zähler. Ein Ausfall wurde gezielt beim Weltdateischreiben simuliert, kein physischer Stromausfall. Keine Produktionsdaten, Veröffentlichung, Docker-Abnahme, Matrix- oder PvP-Funktion.
