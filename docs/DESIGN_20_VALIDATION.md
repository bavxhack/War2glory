# Auftrag 20 · Bildvergleich und Bedienprüfung

Ausgangspunkt war der frisch abgerufene Branch main bei b63189c. Die Referenzen [Desktop](screenshots/task18a/desktop-city.png), [Mobil](screenshots/task18a/mobile-city.png) und [Bündnis](screenshots/alliance-modern/overview-1440.png) dienten zum visuellen Abgleich. Für die folgenden Aufnahmen lief jeweils der echte Server mit lokal gebautem React-Client und Chromium. Die sechs Testkonten stammen aus derselben isolierten Weltkopie mit identischen Gebäuden, Kartenpositionen und Mitgliedschaften. Beim Rendern läuft die Produktion weiter. Deshalb unterscheiden sich einzelne Ressourcenstände und Aufnahmezeiten.

## Vorher und nachher

| Ansicht | Desktop 1440 × 900 | Mobil 390 × 844 |
|---|---|---|
| Stadt | [Vorher](screenshots/20/vor1440Stadt.jpg) → [Nachher](screenshots/20/nach1440Stadt.jpg) | [Vorher](screenshots/20/vor390Stadt.jpg) → [Nachher](screenshots/20/nach390Stadt.jpg) |
| Weltkarte | [Vorher](screenshots/20/vor1440Weltkarte.jpg) → [Nachher](screenshots/20/nach1440Weltkarte.jpg) | [Vorher](screenshots/20/vor390Weltkarte.jpg) → [Nachher](screenshots/20/nach390Weltkarte.jpg) |
| Logistik | [Vorher](screenshots/20/vor1440Logistik.jpg) → [Nachher](screenshots/20/nach1440Logistik.jpg) | [Vorher](screenshots/20/vor390Logistik.jpg) → [Nachher](screenshots/20/nach390Logistik.jpg) |
| Bündnis | [Vorher](screenshots/20/vor1440Bündnis.jpg) → [Nachher](screenshots/20/nach1440Bündnis.jpg) | [Vorher](screenshots/20/vor390Bündnis.jpg) → [Nachher](screenshots/20/nach390Bündnis.jpg) |

| Ausgangsstand | Letzte Stadtfassung |
|---|---|
| ![Desktop vorher](screenshots/20/vor1440Stadt.jpg) | ![Desktop nachher](screenshots/20/nach1440Stadt.jpg) |
| ![Mobil vorher](screenshots/20/vor390Stadt.jpg) | ![Mobil nachher](screenshots/20/nach390Stadt.jpg) |

## Visuelle Iterationen

1. Auf 390 × 844 war vor dem Umbau nur die Oberkante der ersten Ausbauaktion sichtbar. Die Sitzungsaufforderung blieb nach dem Login stehen. Der Login löscht sie jetzt. Die Einführung lässt sich ausblenden. Details und Abriss liegen unter Mehr. Positive Lageränderungen stehen direkt beim Preis.
2. Im [ersten Desktopentwurf](screenshots/20/plan1440Stadt.jpg) schnitt die bisherige Grundstücksmaske die Wege ab. Vier Spalten ließen das neunte Grundstück allein. Jetzt bilden drei versetzte Reihen den zivilen Plan. Die quadratischen Atlasfelder bleiben proportional, der Ausschnitt liegt innerhalb der Grundstückskante. Freie Flächen sind schraffiert. Die vier Militärplätze bleiben separat. Der [mobile Entwurf](screenshots/20/plan390Stadt.jpg) stellte Illustration, Preis und Stufe nebeneinander. Der Ausbau erhält die volle Zeilenbreite. Die Endfassung zeigt zwei komplette Aktionen bei 390 px.
3. Der Stadtname war im Kopf gekürzt. Ein breiterer Umschalter mit Umbruch hält die Koordinaten daneben erreichbar. Die acht Navigationsziele teilen sich eine ruhige Fläche, die Auswahl hat eine Randmarkierung. Bestände und Raten stehen in einer gemeinsamen Leiste. Die SVG-Symbole wurden lokal als Pfade in Insignia.jsx gezeichnet. Die Schriften kommen aus dem System.
4. Im Militärbereich blieb nach den freien Plätzen eine große Lücke. Die feste Mindesthöhe ist entfernt. Drei Einheitenarten stehen am Desktop nebeneinander. Quelle und Ziel der Logistik stehen ebenfalls nebeneinander. In der Forschung verschwindet der Nullbonus der unbesetzten Leitung. Die Feldlegende ist aufklappbar. In der Bündnisübersicht wurden verschachtelte Rahmen reduziert. Die Postbox trennt Liste und Bericht, Generäle zeigen das Porträt vor den Werten.

## Weitere Ansichten

| Militär | Generäle |
|---|---|
| ![Militär](screenshots/20/nach1440Militär.jpg) | ![Generäle](screenshots/20/nach1440Generäle.jpg) |
| Forschung | Postbox |
| ![Forschung](screenshots/20/nach1440Forschung.jpg) | ![Postbox](screenshots/20/nach1440Postbox.jpg) |

## Alle Aufnahmen

| Breite | Stadt | Weltkarte | Logistik | Bündnis | Militär | Generäle | Forschung | Postbox |
|---|---|---|---|---|---|---|---|---|
| 1440 | [Stadt](screenshots/20/nach1440Stadt.jpg) | [Weltkarte](screenshots/20/nach1440Weltkarte.jpg) | [Logistik](screenshots/20/nach1440Logistik.jpg) | [Bündnis](screenshots/20/nach1440Bündnis.jpg) | [Militär](screenshots/20/nach1440Militär.jpg) | [Generäle](screenshots/20/nach1440Generäle.jpg) | [Forschung](screenshots/20/nach1440Forschung.jpg) | [Postbox](screenshots/20/nach1440Postbox.jpg) |
| 1280 | [Stadt](screenshots/20/nach1280Stadt.jpg) | [Weltkarte](screenshots/20/nach1280Weltkarte.jpg) | [Logistik](screenshots/20/nach1280Logistik.jpg) | [Bündnis](screenshots/20/nach1280Bündnis.jpg) | [Militär](screenshots/20/nach1280Militär.jpg) | [Generäle](screenshots/20/nach1280Generäle.jpg) | [Forschung](screenshots/20/nach1280Forschung.jpg) | [Postbox](screenshots/20/nach1280Postbox.jpg) |
| 768 | [Stadt](screenshots/20/nach768Stadt.jpg) | [Weltkarte](screenshots/20/nach768Weltkarte.jpg) | [Logistik](screenshots/20/nach768Logistik.jpg) | [Bündnis](screenshots/20/nach768Bündnis.jpg) | [Militär](screenshots/20/nach768Militär.jpg) | [Generäle](screenshots/20/nach768Generäle.jpg) | [Forschung](screenshots/20/nach768Forschung.jpg) | [Postbox](screenshots/20/nach768Postbox.jpg) |
| 390 | [Stadt](screenshots/20/nach390Stadt.jpg) | [Weltkarte](screenshots/20/nach390Weltkarte.jpg) | [Logistik](screenshots/20/nach390Logistik.jpg) | [Bündnis](screenshots/20/nach390Bündnis.jpg) | [Militär](screenshots/20/nach390Militär.jpg) | [Generäle](screenshots/20/nach390Generäle.jpg) | [Forschung](screenshots/20/nach390Forschung.jpg) | [Postbox](screenshots/20/nach390Postbox.jpg) |
| 320 | [Stadt](screenshots/20/nach320Stadt.jpg) | [Weltkarte](screenshots/20/nach320Weltkarte.jpg) | [Logistik](screenshots/20/nach320Logistik.jpg) | [Bündnis](screenshots/20/nach320Bündnis.jpg) | [Militär](screenshots/20/nach320Militär.jpg) | [Generäle](screenshots/20/nach320Generäle.jpg) | [Forschung](screenshots/20/nach320Forschung.jpg) | [Postbox](screenshots/20/nach320Postbox.jpg) |
| 720 | [Stadt](screenshots/20/nach720Stadt.jpg) | [Weltkarte](screenshots/20/nach720Weltkarte.jpg) | [Logistik](screenshots/20/nach720Logistik.jpg) | [Bündnis](screenshots/20/nach720Bündnis.jpg) | [Militär](screenshots/20/nach720Militär.jpg) | [Generäle](screenshots/20/nach720Generäle.jpg) | [Forschung](screenshots/20/nach720Forschung.jpg) | [Postbox](screenshots/20/nach720Postbox.jpg) |
| 320 · Hunger | [Stadt](screenshots/20/stress320Stadt.jpg) | [Weltkarte](screenshots/20/stress320Weltkarte.jpg) | [Logistik](screenshots/20/stress320Logistik.jpg) | [Bündnis](screenshots/20/stress320Bündnis.jpg) | [Militär](screenshots/20/stress320Militär.jpg) | [Generäle](screenshots/20/stress320Generäle.jpg) | [Forschung](screenshots/20/stress320Forschung.jpg) | [Postbox](screenshots/20/stress320Postbox.jpg) |
| 1440 · Hunger | [Stadt](screenshots/20/stress1440Stadt.jpg) | [Weltkarte](screenshots/20/stress1440Weltkarte.jpg) | [Logistik](screenshots/20/stress1440Logistik.jpg) | [Bündnis](screenshots/20/stress1440Bündnis.jpg) | [Militär](screenshots/20/stress1440Militär.jpg) | [Generäle](screenshots/20/stress1440Generäle.jpg) | [Forschung](screenshots/20/stress1440Forschung.jpg) | [Postbox](screenshots/20/stress1440Postbox.jpg) |

## Ausgeführte Prüfungen

- `npm run build` mit Vite erfolgreich. Für die Vergleichsserie zuerst auf dem Ausgangsstand mit dem Browserhelfer `node scripts/design20.mjs vor` den Stand unter work/seed20 erzeugen. Danach auf dem jeweiligen Build `plan`, `nach` oder `stress` als Argument verwenden. Playwright wird aus work/browser oder PLAYWRIGHT_MODULE geladen. Die Skripte ersetzen nur ihre Testverzeichnisse und gleichnamigen Aufnahmen.
- `nach` erfasste alle acht Bereiche bei 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844, 320 × 844 und 720 × 450. Alle 48 Messungen ergaben null Pixel horizontalen Dokumentüberlauf und keine Seitenfehler. Bei 390 px wurde die Unterkante der ersten Ausbauaktion gegen die obere Navigationskante geprüft. Ein zunächst eingefrorener Serverzeitpunkt löste den Schutz gegen zu schnelle Kartenanfragen aus. Die Vergleichsserie wurde mit laufender Uhr wiederholt.
- `stress` prüft zusätzlich einen langen Stadtnamen, volle Holz-, Stein- und Öllager sowie 100 Infanteristen ohne Nahrung. Im ersten Durchlauf war der Ausbau bei der Aufnahme bereits fertig. Für die Aufnahme der Baustelle hält das Skript die Uhr bis zum ersten Stadtbild an. Alle 16 weiteren Messungen ergaben null Pixel Dokumentüberlauf und keine Seitenfehler. Fortschritt, verbleibende Zeit und Hungerhilfe sind auf dem 320-px-Bild sichtbar.
- [validate-ux18a-ui.mjs](screenshots/20/bedienung.json) prüfte Ausbau mit einem Klick, Neubau mit zwei Klicks, Forschung mit zwei Klicks bei gültiger Universität und vollständig ausgefüllten Transport mit einem Startklick. Einheit, Menge, Ziel und Ladung werden separat eingegeben. Dazu kamen späte Vorschauen, Entwurfswechsel, Wiederverbindung, zwei Tabs, Tastatur und Fokus. Die reduzierte Arbeitsfläche von 640 bzw. 720 CSS-Pixeln ersetzt 200 % Browserzoom.
- [validate-ux18a-paths.mjs](screenshots/20/wege.json) prüfte Aufgaben, Generalrollen, Rekrutierung, Abriss, NPC- und Feldaktionen sowie Kartenrückkehr. [validate-world-map-ui.mjs](screenshots/20/windrose.json) prüfte Kartenränder, alle acht Richtungen, Halten, Loslassen, Tastatur, Touch und Reload. Die Prüfungen liefen während des Umbaus. Die spätere Änderung an der Feldlegende betraf die Darstellung.
- [Mehrkontenprüfung und Fotos der Unterstützung](ALLIANCE_SUPPORT_VALIDATION.md).

## Kontrast und Grenzen

Berechnet mit relativer sRGB-Luminanz der verwendeten Farbpaare. Papier auf Arbeitsfläche erreicht 12,01 zu 1, Papier auf Sekundärknöpfen 7,70, Anthrazit auf Messing 9,02, Salbei und Rostrot auf Arbeitsfläche 7,16 bzw. 6,06. Die Feldgrenze #738587 auf #212a2b erreicht 3,80. Dies ist eine Stichprobe. Die Bildprüfung und Dokumentbreite beweisen keine vollständige Barrierefreiheit für alle Kombinationen. Keine physischen Geräte, Safari, Firefox oder Screenreader geprüft. Bei 320 px bleiben die Bündnisreiter innerhalb der eigenen Leiste horizontal verschiebbar.
