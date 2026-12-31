# Auftrag 21: Direkter Tauschhandel mit zwei Konvois

Stand 31.12.2026 · Spezifikation für Auftrag 21 · [Umsetzung und Abnahme](docs/TRADE_VALIDATION.md)

Implementiere den folgenden Ablauf vollständig, vom ersten Angebot über die Fahrten bis zur Abrechnung in beiden Städten. Arbeite in kleinen prüfbaren Schritten. Der Auftrag ist erfüllt, wenn zwei echte Spieler auf derselben Welt auch ohne Bündnis handeln können und ein Neustart weder Waren noch LKW verdoppelt.

Ausgangspunkt: [main 6d00194](https://github.com/bavxhack/War2glory/tree/6d00194fd07cef96ad8c890a7bf798b08fe1e249). [Auftrag 20 im Verlauf](https://github.com/bavxhack/War2glory/blob/6d00194fd07cef96ad8c890a7bf798b08fe1e249/CODEX_PROMPT.md). Lies AGENTS.md, README.md, docs/PROJECT.md, docs/WEBSOCKET.md, docs/FEDERATION.md, docs/DESIGN_20_VALIDATION.md und docs/ALLIANCE_SUPPORT_VALIDATION.md. Prüfe den tatsächlichen Checkout und erhalte neuere Änderungen. Alle neuen Spielregeln und Standardwerte hier sind eigene Projektvorschläge.

## 1. Was der Spieler tun kann

Anna braucht Nahrung. Sie wählt auf der Weltkarte Brunos Stadt, klickt auf „Handel anbieten“ und bietet aus ihrer aktiven Stadt 300 Holz für 200 Nahrung. Sie sieht die eigenen LKW, Ölkosten, Ladegrenze und Fahrzeit. Bruno sieht unter Logistik → Handel: „Du gibst 200 Nahrung. Du erhältst 300 Holz.“ Er wählt seine LKW und bestätigt die Fahrt. Beide Konvois starten gleichzeitig. Erst bei Ankunft tauschen die Städte Waren. Die LKW kehren anschließend zu ihrem jeweiligen Besitzer zurück.

- Nur zwei unterschiedliche Kommandanten derselben Welt, je eine konkrete eigene Stadt. Keine NPCs, freien Felder, eigenen Zweitstädte oder fremden Server. Ein Bündniswechsel hat keinen Einfluss auf einen Handel.
- Jede Seite bietet mindestens eine positive Menge aus Holz, Stein, Nahrung und Öl. Mischladungen sind erlaubt. Eine Ressource darf nur auf einer Seite vorkommen. Kein Geld, kein automatischer Wechselkurs. Für Geschenke bleibt die normale Lieferung.
- Ausschließlich eigene freie LKW, mindestens einer pro Seite. Keine Generäle, Begleittruppen oder Verzögerung. Keine neue Währung, kein Marktgebäude, kein öffentlicher Marktplatz. Keine neuen Punkte, Erfahrung oder Fortschritte bei Lieferaufgaben durch Handel.

## 2. Zwei bewusste Entscheidungen

**Anbieten.** Der Server prüft die Städte und Annas eigene Fahrt. Zeige vor „Verbindlich anbieten“ deutlich: „Bei Annahme starten deine LKW auch dann, wenn du offline bist. Bis dahin bleibt alles verfügbar.“ Speichere die unveränderlichen Konditionen, beide Stadt- und Spieler-IDs, Annas LKW-Auswahl, ihre bestätigten Fahrtwerte, Serverzeit, Frist und Version. Reserviere oder buche noch nichts. Prüfe in der Vorschau keine fremden Bestände. Wer Bedingungen ändern will, zieht das Angebot zurück und erstellt ein neues.

**Annehmen.** Nur Bruno darf ablehnen oder nach eigener Servervorschau „Annehmen und beide Fahrten starten“ wählen. Zeige ihm die eigenen Kosten und dieselben verbindlichen Warenmengen. Keine automatische Annahme. Anna kann ein offenes Angebot zurückziehen. Bei konkurrierenden Aktionen gilt nur der erste gültige Übergang. Ab Start kann niemand einseitig abbrechen.

**Neu prüfen.** Bei Annahme aktualisiert der Server beide Spielstände auf denselben Zeitpunkt, prüft Angebot, Akteure, Städte, Eigentum, Frist, freie LKW, Waren, Öl, Kapazität und Fahrtdaten beider Seiten erneut. Bei veränderten bestätigten Kosten, Kapazitäten oder Fahrzeiten von Anna das Angebot ohne Buchung als überholt schließen. Bei veralteter Vorschau von Bruno neu berechnen und ausdrücklich erneut bestätigen lassen. Ein bloßer Bestandswechsel bei weiterhin ausreichenden Mitteln entwertet die Zustimmung nicht. Bei vorübergehendem Mangel bleibt das Angebot bis zum Ablauf offen. Zeige eigene Fehler konkret, für die Gegenseite nur „Handel zurzeit nicht möglich“. Keine fremden Lagerwerte verraten.

**Grenzen.** Neue Vorschläge für .env.example: TRADE_OFFER_TTL_HOURS=24 und TRADE_MAX_OPEN_PER_PLAYER=10. Positive, sicher begrenzte ganze Zahlen wie bei den übrigen Serverregeln validieren und dokumentieren. Das Limit zählt eigene ausgehende offene Angebote über alle eigenen Städte. Höchstens ein offenes Angebot pro Absender und Empfänger in gleicher Richtung. Ablauf bei Serverzeit >= expiresAt, auch ohne eingeloggte Spieler. Bestehende Fristen bleiben bei Konfigurationswechsel fest. Bestehenden Schutz vor Befehlsfluten anwenden.

## 3. Fahrt und Abrechnung

Nutze die bestehenden reinen Berechnungen aus packages/game-core, insbesondere die Lieferlogik in city-logistics.js. Teile gemeinsame Funktionen, ohne die Regeln für Lieferungen, Verlegungen, Unterstützung oder Farmzüge zu verändern. Zwei unabhängige Lieferaufträge können den Tausch nicht korrekt abwickeln.

1. **Start:** Berechne pro Seite die eigene LKW-Kapazität mit Forschung, die normale symmetrische Fahrzeit und das Betriebsöl für Hin- und Rückfahrt. Verwende die bestehende Rundung einmal für die Gesamtfahrt. Handelsöl ist Ware und kommt zum Betriebsöl hinzu. Waren plus gesamtes Betriebsöl müssen auf die LKW passen. Prüfe je Ressource, ob die erwartete Gegenladung im eigenen Lager nach den Startabzügen aktuell Platz hätte. Das ist keine Platzreservierung.
2. **Gemeinsame Buchung:** Nur wenn alle Prüfungen erfolgreich sind, entnimm aus beiden Ursprungsstädten Waren, Betriebsöl und LKW in einer gemeinsamen Transaktion. Speichere einen gemeinsamen Handel mit zwei eindeutig zugeordneten Fahrten, festen Zeiten und Ladungen. Keine Gutschrift beim Start. Unterwegs stehen die LKW weder für andere Aufträge zur Verfügung noch kosten sie die Stadt Nahrung. Das Betriebsöl wird vollständig verbraucht, auch bei erfolglosem Tausch.
3. **Gemeinsame Ankunft:** Nach der normalen einfachen Fahrt beide Zielstädte zum selben Simulationszeitpunkt prüfen. Nur wenn beide Gegenladungen vollständig in die aktuellen Lager passen und beide Ziele gültig sind, schreibe beide Ladungen zusammen gut. Beide Konvois fahren leer zurück. Andernfalls bekommt niemand die Ware der anderen Seite. Beide Konvois bringen die eigene Ladung zurück. Keine Teillieferung, kein Warten auf freien Platz. Das Ergebnis bei Rückkehr nicht erneut entscheiden.
4. **Rückkehr:** Normale Rückfahrzeit ohne Zuschlag. LKW genau einmal in ihrer jeweiligen Ursprungsstadt freigeben, ab dann dort wieder versorgen. Rückfracht nach der bestehenden Heimkehrregel für Lieferungen einlagern. Nicht lagerbarer Überschuss verfällt und erscheint getrennt im eigenen Bericht. Keine Ölerstattung. Vor beiden verbindlichen Aktionen sichtbar warnen: „Fehlt bei Ankunft Lagerplatz, fahren beide Ladungen zurück. Bei der Rückkehr kann Ware verfallen, wenn dein Lager voll ist.“

Rechenbeispiel als Testfall mit angenommenen Fahrtwerten: Kostet die einfache Strecke pro Konvoi exakt 5 Öl, zahlt jeder für Hin- und Rückfahrt 2 × 5 = 10 Öl. Anna benötigt 300 + 10 = 310 Ladeeinheiten, Bruno 200 + 10 = 210. Bei Erfolg erhält Anna 200 Nahrung, Bruno 300 Holz. Insgesamt verbrennen beide 20 Öl. Prüfe zusätzlich gebrochene Fahrtkosten, damit getrenntes Aufrunden der Strecken auffällt.

## 4. Server, Speicherung und WebSocket

- Trenne reine Regeln in packages/game-core von Zeitsteuerung, Autorisierung, Speicherung und Nachrichten in apps/server. Nutze das Muster der Bündnisunterstützung für ein eigenes persistentes Handelsregister der Welt. Eine verbindliche Datenquelle pro Handel. Keine parallel abrechenbaren Kopien in normalen Liefermissionen. In vorhandenen Einsatzübersichten nur passende Ansichten ableiten.
- Offene Angebote können ablaufen, abgelehnt, zurückgezogen, überholt oder gestartet werden. Gestartete Aufträge haben Hinfahrt, Rückfahrt mit festem Tauschergebnis und Abschluss. Verwende eindeutige IDs und Versionen. Doppelklick, Wiederholung nach Verbindungsabbruch und mehrere Tabs dürfen keine zweite Buchung erzeugen. Auch das Anlegen eines Angebots gegen Wiederholung absichern.
- Verwende die bestehende exklusive Weltverarbeitung und das Transaktionsjournal für Welt, beide Spieler und zugehörige Berichte. Vor erfolgreichem Speichern keine Erfolgsmeldung. Integriere alle fälligen Übergänge in die gemeinsame chronologische Verarbeitung, einschließlich Offline-Zeiten, Produktion und Hunger. Lege eine stabile Reihenfolge für zeitgleiche Ankünfte fest. Ein Neustart über beide Fahrtphasen hinweg muss dasselbe Ergebnis liefern wie laufender Betrieb.
- Migriere Welt 6 mit leerem Handelsregister auf die nächste freie Version. Spieler 18 nur bei tatsächlichem Bedarf ändern. Erhalte bestehende Städte, Ansprüche, Bündnisse, Bilder, Unterstützungen, Aufgaben und laufende Einsätze. Prüfe Integrität beim Laden. Beschädigte Daten nicht durch leere Spielstände ersetzen. Begrenze erledigte Historie wie bestehende Berichte, ohne aktive Aufträge oder notwendige Wiederholungssperren zu verlieren.
- Nutze ausschließlich den authentifizierten WebSocket /game v1 mit requestId, payload und command.ok bzw. command.error. Benenne und dokumentiere die Befehle nach Projektkonvention für Vorschau, Anbieten, Zurückziehen, Ablehnen und Annehmen. Statusänderungen als gezielte Ereignisse, beim Wiederverbinden vollständige eigene Sicht. Keine HTTP-Spielaktionen, kein Polling.
- Identität aus der Sitzung, nie aus dem Payload. Prüfe Berechtigung auch bei Vorschauen. Unbekannte Felder, negative oder gebrochene Mengen, unsichere Ganzzahlen und Überläufe in Summen und Produkten ablehnen. Keine vom Client vorgegebenen Kosten, Zeiten oder Ergebnisse übernehmen.
- Nur die Beteiligten sehen die vereinbarten Waren, Städte, Zeiten und den Status. Eigene Fahrzeugzahlen, Betriebskosten, Lagerdetails und Verluste bleiben privat. Keine zusätzlichen Informationen über fremde Forschung, Truppen oder Rohstoffe über Kartenansichten, Fehlermeldungen, Ereignisse oder Bündnisrechte. Keine Weitergabe an andere Server.

## 5. Bedienung im Design von Auftrag 20

Erweitere die vorhandene Logistikansicht um „Handel“. Behalte die acht Hauptbereiche bei. Nutze die bestehenden Schriften, Symbole, Farben, Fokuszustände und kompakten Zeilen der Kommandantur.

- Einstieg direkt über eine fremde Spielerstadt auf der Karte oder über die Logistik. Übernimm das ausgewählte Ziel und zeige beide Städte mit Koordinaten. Beim Schließen zur gleichen Kartenposition zurückkehren. Windrose und Kartenbedienung erhalten.
- Auf dem Desktop stehen „Du gibst“ und „Du erhältst“ nebeneinander, mobil in derselben Reihenfolge untereinander. Zeige freie LKW, benötigtes Betriebsöl, belegte und verfügbare Ladekapazität sowie voraussichtliche Ankunft und Rückkehr. Bei Angeboten vor Start sind Zeiten ausdrücklich Schätzungen. Mengenänderungen lösen gebündelte Vorschauen aus. Veraltete Antworten verwerfen. Ein Stadtwechsel darf keinen Entwurf unbemerkt auf eine andere Stadt übertragen.
- Zeige „Eingang“, „Gesendet“ und „Unterwegs“ mit Anzahl und passender Aktion direkt am Eintrag. Neue Angebote für alle eigenen Städte kenntlich machen. Relevante Stadt immer nennen. Bei falscher aktiver Stadt einen direkten Wechsel zur richtigen Stadt anbieten. Keine Annahme aus einer anderen Stadt. Bei Verbindungsverlust keine blinde Wiederholung.
- Eigene Berichte nennen nach Abschluss Geschäftspartner, Städte, vereinbarte und tatsächlich erhaltene Ware, eingesetzte LKW, verbranntes Betriebsöl, Rückfracht sowie Verluste. Status und Fehler auch ohne Farbe verständlich machen. Tastatur, sichtbarer Fokus, Touch und schmale Bildschirme berücksichtigen.

## 6. Abnahme und Übergabe

Prüfe mindestens folgende Fälle automatisiert mit kontrollierter Serverzeit und bei Bedarf echten WebSocket-Sitzungen:

1. Erfolgreicher Tausch ohne Bündnis, Anna beim Start offline, mehrere Städte pro Spieler. Vor Ankunft keine Gutschrift, danach beide Gutschriften, LKW erst nach Rückkehr verfügbar. Bestände und Unterhalt je Stadt nachvollziehbar.
2. Mischladung mit Handelsöl, exakte Ladegrenze, eine Einheit zu viel, fehlendes Betriebsöl, unterschiedliche Forschung, manipulierte Mengen und fremde Stadt. Keine Teilbuchung.
3. Angebot zurückziehen, ablehnen, exakt zur Ablaufzeit annehmen, Limit erreichen, veraltete Vorschau, nachträglich ausgegebene Waren oder eingesetzte LKW. Zeitgleiche Annahme und Rücknahme sowie Doppelklick führen zu höchstens einem Start.
4. Eine Stadt läuft erst unterwegs voll. Keine Seite erhält fremde Ware. Prüfe beide Rückladungen, möglichen Heimüberschuss und vollständig verbrauchtes Betriebsöl. Normale einseitige Lieferungen dürfen weiterhin teilweise entladen.
5. Neustart vor Ankunft, auf der Rückfahrt und nach verpasster Rückkehr. Prüfe Journalwiederherstellung nach unterbrochener Speicherung. Vergleiche Online- und Offline-Ergebnis auch bei zeitgleichen Ereignissen. Migration einer bestehenden Welt mit aktiver Unterstützung.
6. Ein dritter Spieler, auch als Bündnisleitung, erhält weder private Handelsdaten noch Zugriff per erratener ID. Reconnect beider Teilnehmer liefert korrekte, getrennte Ansichten.

Starte unter Node.js 24 oder neuer npm test und npm run build. Prüfe mit npm start in zwei unabhängigen Browsersitzungen Angebot, Annahme, Ablehnung, Rückfahrt und Berichte. Dokumentiere Desktop und Mobilansicht, Tastaturbedienung und einen fehlgeschlagenen Tausch in docs/TRADE_VALIDATION.md mit nachvollziehbaren Belegen ohne echte Spielerdaten. Nenne nicht ausgeführte Prüfungen und Gründe offen.

Aktualisiere README.md, docs/PROJECT.md, docs/WEBSOCKET.md und .env.example. Kennzeichne den erreichten Stand korrekt. Liefere eine kurze Anleitung, wie zwei Spieler den Ablauf nachspielen können. Kein PvP, keine gemeinsamen Angriffe und keine Matrix-Föderation in diesem Auftrag.
