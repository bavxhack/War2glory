# Auftrag 21 · Abnahme des Direkthandels

Der Zweistädtehandel wurde auf Basis von main b0746d1 entwickelt. Welt 7 speichert Angebote, beide Fahrten und deren gemeinsames Ergebnis in einem Register. Die Spielerdaten bleiben bei Schema 18. Die [README](../README.md#direkter-tauschhandel) enthält die Schritte für zwei lokale Spieler. [WebSocket-Befehle und Speicherung](WEBSOCKET.md#auftrag-21--privater-direkthandel-welt-7).

## Buchung und Reihenfolge

Ein Angebot bindet nur die Entscheidung des Absenders. Bei der Annahme rechnet der Server beide Städte bis auf denselben Zeitpunkt ab, prüft beide Seiten und bucht beide Abfahrten in einem Journalvorgang. LKW werden bis zur Heimkehr aus der Garnison entfernt. Vor der Ankunft erfolgt keine Gutschrift. Zeitgleiche Fahrtabschnitte nutzen die weltweite Startreihenfolge. Produktion wird bis zur Ankunft gerechnet. Gleichzeitige Hungerwellen werden danach entschieden. Fehlt bei der Ankunft Platz in nur einer Stadt, geht die gesamte Gegenware für beide Seiten zurück in die Herkunftsstädte. Dort kann Rückfracht teilweise eingelagert werden. Handelsberichte sind Projektionen aus dem Register. Betriebskosten und Rückfrachtverluste anderer Spieler bleiben privat.

Das Rechenbeispiel mit fünf Öl je einfacher Strecke ergibt zehn Betriebsöl pro Seite, 310 belegte Ladeeinheiten für 300 Holz und 210 für 200 Nahrung. Rundet man eine einfache Strecke von 1,2 Öl erst für die Gesamtfahrt auf, kostet ein Konvoi drei Öl. Der Test füllt mit 187 Holz und zehn Handelsöl plus drei Betriebsöl exakt 200 Ladeeinheiten.

## Automatisierte Abnahme

Der Gesamtlauf unter Node.js 24.19.0 ergab 300 bestandene Tests. Der Vite-Produktionsbuild war erfolgreich. Die Tests verwenden isolierte Weltverzeichnisse und kontrollierte Serverzeit. Einzelaufruf: `node --test test/trade.test.js test/alliances-server.test.js`.

| Szenario | Geprüft |
|---|---|
| Erfolg und Neustart | Keine Reservierung, keine Gutschrift unterwegs, beide Gutschriften bei Ankunft, LKW erst bei Heimkehr verfügbar |
| Reale WebSocket-Sitzungen | Zweitstädte, Absender offline, Wiederanmeldung beider Teilnehmer, private LKW-Angaben, fremde ID abgewiesen |
| Mengen und Öl | Mischladung mit Handelsöl, exakte Traglast, Überschreitung, fehlendes Öl, Rundung, negative und gebrochene Mengen, Überlauf und falsche Stadt |
| Zwei Entscheidungen | Rücknahme, Ablehnung, Limit, Ablauf exakt zum Fristende, geänderte Vorschau, fehlende LKW, überholte Absenderfahrt durch Forschung |
| Lagerengpass | Kein beidseitiger Tausch, Rückladung, Heimüberschuss und vollständig verbrauchtes Betriebsöl |
| Speicherung | Konkurrenz von Start und Rücknahme, Wiederholung derselben ID mit identischem oder verändertem Inhalt, injizierter Weltdateifehler nach Journalschreiben, Migration mit aktiver Unterstützung |
| Zeitgleiche Ankunft | Zwei Konvois konkurrieren um Lagerplatz. Kontrollierte Schritte und Offline-Aufholung ergeben dieselben Bestände und Registereinträge. |

## Browser und Screenshots

`node scripts/validate-trade.mjs` und `node scripts/validate-trade.mjs --failure` nutzen den Produktionsbuild, starten über `npm start` in einem temporären Spielverzeichnis und prüfen zwei separate Chromium-Kontexte. Die Uhr wird zwischen Start, Ankunft und Rückkehr kontrolliert weitergestellt. Der erfolgreiche Lauf umfasst Navigation, Angebot per Enter mit sichtbarem Fokus, Ablehnung, erneutes Angebot, Annahme, Rückfahrt und Abschlussbericht. Beim zweiten Lauf füllt normale Produktion das Ziel während der Fahrt. Der Bericht weist den gescheiterten Tausch aus. Bei 390 CSS-Pixeln wurde zusätzlich geprüft, dass die Seite nicht horizontal überläuft. Alle Aufnahmen zeigen künstliche Konten.

| Desktop 1440 × 900 | Mobil 390 × 844 |
|---|---|
| [Angebot mit Vorschau](screenshots/trade/angebot-desktop.jpg) | [Annahme und eigene Kosten](screenshots/trade/annahme-mobil.jpg) |
| [Erfolgsbericht](screenshots/trade/bericht-mobil.jpg) | [Bericht zum fehlgeschlagenen Tausch](screenshots/trade/fehlgeschlagen-mobil.jpg) |

Der Browserlauf prüft den Einstieg über Logistik und Weltkarte. Der Kartenknopf übernimmt die ausgewählte Stadt, und die Rückkehr behält die zuvor gemessene Kameraposition. Physische Mobilgeräte, Screenreader und andere Browser wurden nicht geprüft. Im WebSocket-Test ist der unbeteiligte Spieler Bündnisleiter. Seine Ansicht bleibt leer, und die Vorschau über eine fremde Handels-ID wird abgewiesen. Bestehende Lieferungen, Unterstützung und Hunger werden zusätzlich in der Gesamtsuite geprüft.
