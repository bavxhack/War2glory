# Projektziel und Arbeitsplan

## Ziel

Ein dauerhaftes Browserstrategiespiel mit eigenständiger Implementierung. Spielcode im Browser und auf dem Server wird in JavaScript geschrieben. HTML und CSS übernehmen Struktur und Darstellung. Jeder soll später eine eigene Instanz betreiben können. Die Teilnahme an einer Föderation bleibt optional. Blockchain und eine zentrale Pflichtregistrierung sind nicht vorgesehen.

## Nächster Auftrag 21: Direkter Tauschhandel

Stand 31.12.2026: [Arbeitsauftrag an Codex](../CODEX_PROMPT.md) spezifiziert, noch nicht implementiert. Die Gestaltung und die stationierte Unterstützung aus Auftrag 20 sind auf main integriert. Der nächste spielbare Schritt erweitert die vorhandenen Lieferungen um einen verbindlichen Austausch zwischen zwei Spielern derselben Welt. Ein Bündnis ist dafür nicht nötig.

- Einstieg über Weltkarte oder Logistik → Handel. Zwei konkrete Städte, je eine frei vereinbarte Warenladung und eigene LKW. Keine neue Hauptnavigation. Normale Lieferungen und Verlegungen bleiben eigenständig.
- Der Absender erlaubt mit dem Angebot den späteren Start zu den bestätigten Bedingungen, auch offline. Bis zur Annahme keine Reservierung. Nur der Empfänger kann annehmen. Bei Annahme beide Seiten erneut prüfen und beide Fahrten zusammen buchen oder keine.
- Betriebsöl für Hin- und Rückfahrt belegt bei jedem Konvoi zusätzlich zur Handelsware Platz. Beide Lager erhalten die Gegenware erst bei gemeinsamer Ankunft und nur vollständig. Sonst kehren beide Ladungen zurück. Heimüberschuss kann wie bei Lieferungen verfallen. Risiken vor Start anzeigen, Öl vollständig verbrauchen und LKW erst bei Rückkehr freigeben.
- Privates Handelsregister der Welt, gemeinsame Journalbuchung, gezielte WebSocket-Ereignisse und identische Online- und Offline-Abrechnung. Eigene Vorschläge: 24 Stunden Gültigkeit und höchstens 10 offene ausgehende Angebote pro Spieler, serverseitig konfigurierbar.
- Abnahme mit zwei Spielern und unberechtigtem Dritten, konkurrierenden Befehlen, Lagerengpass, Neustart und mobiler Bedienung. Öffentlicher Markt, PvP, gemeinsame Angriffe und Föderation bleiben außerhalb des Auftrags.

## Auftrag 20 · Kommandantur und stationierte Unterstützung

Auf Basis von main b63189c als lokaler Prototyp umgesetzt. Welt 6 erweitert Welt 5 um ein dauerhaftes Einsatzregister. Spielerschema 18 bleibt unverändert. [Auftrag 20 im Git-Verlauf](https://github.com/bavxhack/War2glory/blob/6d00194fd07cef96ad8c890a7bf798b08fe1e249/CODEX_PROMPT.md) und [Protokoll](WEBSOCKET.md).

### A. Gestaltung

Alle acht Bereiche teilen Farben, Schrift, eigene Symbole und eine kompakte Navigation. Der Stadtplan verankert die Stufenbilder an stabilen Grundstücken, mobil werden kompakte Zeilen verwendet. [Bildvergleiche, Bedienprüfungen und Grenzen](DESIGN_20_VALIDATION.md).

### B. Stationierte Unterstützung

Ein Verbündeter kann vorübergehend eigene Infanterie eines anderen Mitglieds aufnehmen und ernähren. Bis zur späteren PvP-Phase ist dies ein Versorgungs- und Stationierungsauftrag ohne Verteidigungsbonus. Keine Fremdverfügung, kein gemeinsamer Truppenpool. Nur Infanterie ohne General, zusätzliche Ladung oder Verzögerung in dieser Version.

- Absender bietet eine konkrete Menge aus eigener Stadt an. Gastgeber stimmt der Aufnahme und zusätzlichen Nahrungsbelastung ausdrücklich zu. Erst der Absender startet nach erneuter Serverprüfung. Angebot und Zustimmung buchen weder Öl noch Truppen.
- Eigene vorläufige ENV-Standards: SUPPORT_OFFER_TTL_HOURS=24 Stunden einschließlich Zusage und SUPPORT_MAX_STATION_HOURS=72 Stunden ab Ankunft. Am Angebot festhalten. Zulässig sind ganze Stunden von 1 bis 168 bzw. 1 bis 720.
- Einmalige Zahlung für beide Wege bei Start: exakten Einwegbedarf verdoppeln und einmal aufrunden. Gesamtes Betriebsöl muss in die effektive Traglast passen. Rückreserve bleibt gebunden. Keine zweite Zahlung oder Erstattung.
- Unterwegs kein Stadtunterhalt. Ab Ankunft versorgt der Gastgeber die Gruppe nach seinen geltenden Stadtraten. Bestehende Hungeruhr und eine gemeinsame proportionale Verlustwelle mit stabiler Verteilung; keine neue Schonfrist je Gast. Nur Überlebende kehren zurück, verlorenes Rücköl getrennt ausweisen.
- Eigentümer ruft zurück oder Gastgeber schickt zurück. Bei Ablauf und Wegfall der Mitgliedschaft automatisch heim. Auf der Hinreise bedeutet das direkte Umkehr bei Ankunft ohne Stationierung. Eine begonnene Rückreise läuft genau einmal weiter. Erneuter Beitritt reaktiviert nichts.
- Neue Unterstützung von bisherigen Lieferungen und permanenter Verlegung trennen. Keine fremde Verlegung, kein Zugriff der Bündnisleitung auf Kontingente. Nur die beiden Beteiligten sehen die notwendigen Auftragsdetails. Private Stadtbestände, Berichte und andere Gruppen bleiben geschützt.

Das Register bleibt nach Auflösung erhalten. [Prüfprotokoll zu Zuständen, Speicherung und Ausfällen](ALLIANCE_SUPPORT_VALIDATION.md). Handel, gemeinsame Angriffe, PvP und Matrix bleiben offen.

## Rückblick: Auftrag 19

Seit 26.11.2026 ist die Bündnisoberfläche als kompakte Übersicht mit eigenen Bereichen für Mitglieder, Chat, Verwaltung und Verzeichnis gegliedert. Entwürfe bleiben beim internen Wechsel erhalten; die Mitgliedervorschau führt zur vollständigen Liste. Backend und Schema 5/18 bleiben unverändert. Nachweise: [ALLIANCE_OVERVIEW_VALIDATION.md](ALLIANCE_OVERVIEW_VALIDATION.md).

Lokale Bündnisse sind implementiert: Gründung mit automatischem Angebot und einmaliger Zahlung aus eigener Stadt, Einladungen/Annahme, eine Mitgliedschaft pro Kommandant, Anführer/Offizier/Mitglied, Führungsübergabe, Austritt/Ausschluss/Auflösung, persistenter interner Chat, Mitteilung und Verwaltungsprotokoll. Acht direkte Hauptbereiche einschließlich mobilem Mehr-Einstieg; die Bedienung aus 18a bleibt erhalten. Mitgliedsstädte verwenden vorhandene Karte/Nachrichten/gewöhnliche Lieferungen. Keine fremden Stadt-/Truppenrechte, Spielboni oder Föderation.

Weltschema 5 enthält den einzigen Bündnisbestand; Spielerschema bleibt 18. Alle älteren Weltmigrationspfade erreichen 5. Gründung/Zahlung/Cooldown/dauerhafter Requestbeleg nutzen gemeinsam das vorhandene Recovery-Journal. Rechte und aktuelle Mitgliedschaften werden bei jeder Aktion erneut geprüft; Verwaltung und Mitteilung haben getrennte Versionen. Vorläufige ENV-Regeln und Nachweise: [ALLIANCES_VALIDATION.md](ALLIANCES_VALIDATION.md). Die stationierte Unterstützung ist als Auftrag 20 spezifiziert.

Bündnisbilder sind als optionale Erweiterung implementiert: aktuelle Anführer/Offiziere laden begrenzte statische Rasterbilder hoch; getrennte Verarbeitung prüft Typ, Größe, Pixel und Metadaten und erzeugt ein 256×256-WebP. Nur aktuelle geprüfte Bilder liegen im autoritativen Weltbestand. Bildversion, Ratelimits, Recovery und Bildkennzeichnung in Profil/Verzeichnis/Einladungen/Navigation/Karte sind integriert. Schema bleibt 5/18. Nachweise und Grenzen: [ALLIANCE_IMAGES_VALIDATION.md](ALLIANCE_IMAGES_VALIDATION.md).

Die folgenden Abschnitte dokumentieren den historischen Auftrag 18 und die damalige 18a-Planung; der aktuelle Stand hat Vorrang.

## Aktueller Stand: Auftrag 18 mit UX-Refactoring 18a

Spielerschema 18 und Weltschema 4. Zwölf einmalige Aufgaben im unabhängigen Katalog `tasks-1-provisional`; neun davon bilden die Einführung. Fortschritt und eingefrorene Ansprüche sind spielerweit, Abholbelege dauerhaft. Serverseitige Ausbildungsabschlüsse und bestätigte Berichte/Lieferannahmen zählen in ihrer bestehenden Transaktion. Bestandsmigration errät keine historischen Ausbildungen. Belohnungen passen vollständig in eine ausdrücklich gewählte eigene Stadt oder bleiben offen; kein automatischer Versand, keine zusätzlichen Punkte/XP.

Unter Stadt bleiben Stadtansicht, Alle Städte und Aufgaben erreichbar. Versorgung nutzt dieselben Kernraten mit lokalem Bürgermeister und globaler Forschung. Aktueller Stadtunterhalt erfasst stationierte Truppen; historische gespeicherte Versorgungsregeln bleiben verbindlich. Die bestehende isometrische Karte mit Windrose, alle sieben Hauptnavigationseinträge, Forschung und Logistik bleiben erhalten. Die untenstehenden Etappen und alten Schemaangaben sind Entwicklungshistorie.

## Implementierter Zwischenauftrag 18a

Die sieben Hauptbereiche und die drei Stadtansichten bleiben erhalten. Bau, Ausbau, Forschung und Ausbildung sind direkt vom Objekt erreichbar. Bestehende Vorschauverträge werden gebündelt automatisch abgefragt; der bewusste Start bleibt getrennt. Veraltete Antworten, Stadt-/Spielerwechsel und Reconnect geben keinen anderen Entwurf frei. XP-Kauf und irreversible Verteilung bleiben eigenständige Aktionen.

Das frühere Sidebar-Portal und der verpflichtende mobile Aktionen-Dialog sind entfernt. Eine optionale vollständige Aktivitätenansicht zeigt Bau, Ausbildung, Forschung und alle bekannten Reisen, mit Stadt-/Gebäudefiltern. Dafür ergänzt der Server ausschließlich eine autorisierte Projektion eigener Queues und reduzierter Reisemetadaten. Fachlogik und Schema 18/4 ändern sich nicht.

Versorgungshilfe setzt Lieferziel bzw. Verlegequelle richtig. Generaldetails, Rekrutierung, Belohnungszielstadt und Berichts-Kartenlinks liegen im Hauptbereich. Echte Formularentwürfe sind geschützt; Suche/Filter bleiben normale Navigation. Die Kartenkamera wird nur durch bestehende Steuerung oder einen ausdrücklichen Berichtslink bewegt, nicht durch die Feldkarte.

Die Abnahme ist in [UX_REFACTOR_18A_VALIDATION.md](UX_REFACTOR_18A_VALIDATION.md) dokumentiert. Dort sind ausgeführte Browserprüfungen und statisch abgeleitete Wege ausdrücklich getrennt. [UX_REFACTOR_18A.md](UX_REFACTOR_18A.md) bleibt die ursprüngliche Spezifikation; [UI_CONCEPT_16.md](UI_CONCEPT_16.md) Entwicklungshistorie. Auftrag 19 wurde anschließend umgesetzt; der aktuelle Stand steht oben.

## Historische Spezifikation Auftrag 19: Bündnisse innerhalb einer Welt

Am 31.10.2026 nach integriertem UX-Refactoring 18a spezifiziert. Inzwischen implementiert. [Arbeitsanweisung zu Auftrag 19](https://github.com/bavxhack/War2glory/blob/ea54123d133c0f2f1d275f3134d5985cb4b71bed/CODEX_PROMPT.md). Geprüfter Ausgangspunkt ist main cf360426ebf9b38060dcab74faac0b5b2c12e287; der Planungschat hat Quellcode und Dokumentation gelesen, keine Laufzeittests wiederholt.

### Spielbarer Ablauf

Aus einer ausdrücklich gewählten eigenen Stadt ein Bündnis gründen → anderen Kommandanten einladen → Einladung annehmen → intern kommunizieren → Mitgliedsstadt auswählen → über die vorhandene Logistik ausdrücklich Ressourcen liefern.

Mitgliedschaft gilt pro Kommandant einschließlich aller seiner Städte, nicht pro Stadt. Höchstens ein Bündnis gleichzeitig. Bündniszugehörigkeit erzeugt keine Boni, Punkte, gemeinsamen Lager oder Eigentumsrechte.

### Funktionen

- Öffentliche Bündnisprofile mit eindeutigen Namen/Kürzeln, Beschreibung, Mitgliederliste und Rollen.
- Private Einladungen mit Annahme/Ablehnung, Widerruf und Ablauf; kein offener Sofortbeitritt.
- Rollen Anführer, Offizier, Mitglied. Anführer verwaltet Rollen/Führung; Offiziere dürfen einladen und normale Mitglieder entfernen, nicht andere Offiziere oder den Anführer.
- Genau ein Anführer. Führung atomar an aktuelles Mitglied übertragen; bisheriger Anführer wird Offizier. Anführer kann erst nach Übergabe austreten, als letztes Mitglied auflösen.
- Persistenter interner Textchat, angeheftete Mitteilung, Ungelesen-Zustand und begrenztes Verwaltungsprotokoll.
- Öffentliche Kürzel an Städten und eindeutige Markierung von Bündnispartnern, ohne private Aufklärung oder Stadtbestände offenzulegen.
- Direkte Karten-/Nachrichten-/Lieferaktionen aus Mitgliederliste. Ressourcenlieferung bleibt bestehender Transport mit LKWs, Öl, Kapazität und optionalem General.
- Neuer Hauptbereich „Bündnis“ als gezielte Erweiterung auf acht Bereiche. Direkte Bedienung aus 18a und Windrose bleiben erhalten.

### Eigene vorläufige Standardwerte

Keine belegten Originalspielwerte:

| Parameter | Standard | Grenze |
| --- | --- | --- |
| ALLIANCE_CREATE_WOOD | 1000 Holz | Ganzzahl 0–1000000 |
| ALLIANCE_CREATE_STONE | 1000 Stein | Ganzzahl 0–1000000 |
| ALLIANCE_MAX_MEMBERS | 20 einschließlich Anführer | Ganzzahl 2–100 |
| ALLIANCE_INVITE_TTL_HOURS | 168 Stunden (7 × 24) | Ganzzahl 1–8760 |

Keine Nahrung-/Ölgründungskosten, kein Pflichtgebäude und keine laufenden Kosten. Zahlung einmalig aus eigener gewählter Stadt, keine Rückzahlung bei Austritt/Auflösung. Mitgliederlimit wird bei Gründung gespeichert; spätere ENV-Änderungen gelten für neue Bündnisse. Einladungen behalten ihren gespeicherten Ablaufzeitpunkt.

Zentrale weitere Grenzen: eine erfolgreiche Gründung je Kommandant/24 Stunden; 20 offene Einladungen je Bündnis und 10 je Empfänger; 10 neue Einladungen je Aussteller/rollierender Stunde; 5 Chatbeiträge je Spieler/rollierender Minute. Chat speichert letzte 200 Beiträge einschließlich Löschplatzhaltern, Verwaltungsprotokoll letzte 100 Ereignisse. Neue Chatnachricht höchstens 2000 Unicode-Codepunkte. Details zu Validierung, Retention und Replay stehen im Arbeitsauftrag.

### Rechte und dauerhafte Daten

Eine autoritative Bündnis-/Mitgliederquelle bevorzugt im world.json, daraus abgeleitete Indizes und autorisierte Projektionen. Keine unabhängige Mitgliedschaft je Stadt. Weltmigration vom gelesenen Stand 4 → 5; Spielerschema 18 nur erhöhen, falls tatsächlich neue persistente Spielerfelder eingeführt werden.

Gründungszahlung, Bündnisanlage und dauerhafter Befehlsbeleg gemeinsam im bestehenden Recovery-Journal. Serienqueue und Versionsprüfung sichern konkurrierende Namen, den letzten Mitgliederplatz, Annahmen mehrerer Bündnisse und Führungswechsel. Offline, zwei Tabs, Ratelimits, Speicherfehler und Neustart berücksichtigen. Historische Spielstände und laufende Reisen bleiben erhalten.

Öffentliche Profile, interne Mitgliederdaten und persönliche Einladungen strikt trennen. Interne Inhalte nur für aktuelle Mitglieder; Rechte bei jedem Befehl und Push prüfen. Nach Austritt/Kick/Auflösung keine neuen privaten Inhalte, private aktive UI-Zustände und Abonnements bereinigen. Frühere gelesene Informationen können nicht rückwirkend entzogen werden.

Neue Mitglieder dürfen den noch gespeicherten Chatverlauf lesen. Keine private Nachricht pro Chatbeitrag kopieren, keine kompletten Chatlisten in jedem Wirtschaftssnapshot. Bestehenden einzelnen WebSocket, begrenzte Paginierung und gezielte Updates verwenden.

### Abgrenzung und nächster Folgeschritt

Stationierte Bündnisunterstützung bleibt ausdrücklich separat: fremdes Truppeneigentum, Zustimmung des Empfängers, Nahrungsunterhalt, Hungerfolgen, Rückwegöl, Rückruf und Verhalten bei Austritt/Ausschluss sind vorher gemeinsam zu definieren. Die vorhandene eigene-Stadt-Verlegung wird in Auftrag 19 nicht auf Verbündete erweitert.

Ebenso keine gemeinsamen Angriffe, PvP, Bündniskasse, automatische Abgaben, Tauschhandel, Bündnisforschung oder Matrix-Verbindung. Bereits laufende normale Lieferungen werden durch Bündniswechsel nicht verändert. Föderation bleibt ein eigener Strang; eindeutige IDs mit instanceId und transportunabhängige Regeln vorbereiten, federationEnabled unverändert false.

Codex erstellt nach Umsetzung docs/ALLIANCES_VALIDATION.md mit tatsächlichen Rechte-, Konkurrenz-, Replay-, Migrations-/Recovery- und Browsernachweisen. npm test, npm run build, mindestens drei Testkonten, zwei Tabs und Desktop/Mobil prüfen. Die Planung selbst behauptet keine bestandenen Tests.

## Etappen

| Etappe | Ergebnis | Status |
| --- | --- | --- |
| 0 | Startbarer Server, lokale Demo-Stadt, Rohstoffe, Ausbau, Speichern, Tests | Implementiert |
| 1 | Stadtkarte, feste Bauplätze, Errichten/Ausbauen und Warteschlange | Implementiert |
| 1b | Stufenabhängige Lagerkapazitäten, ausbaubares Lagerhaus und Gebäudeabriss mit Teilrückerstattung | Implementiert als Prototyp; Balance und Altbestandsregel bleiben zu prüfen |
| 2 | Konten, eigene Stadt pro Spieler, Berechtigungen und JSON-Migrationen | Implementiert (JSON-Prototyp) |
| UI | React-/Vite-Migration der vorhandenen Oberfläche bei unveränderter Spiellogik | Implementiert mit Auftrag 6 |
| Konfiguration | Weltgröße, NPC-Anzahl und Versorgung per validierter ENV mit gespeicherten Regelversionen | Implementiert mit Auftrag 11; versionierte Regeln und geprüfte Grenzen |
| 3a | Sichtbare quadratische Weltkarte, Spielerpositionen, gemeinsame NPC-Städte und Entfernungen | Implementiert laut aktuellem Projektstand |
| P | Kommandantenpunkte aus Gebäuden, Forschung und Kämpfen einschließlich Niederlagen | Gebäude-/Kampfwertung umgesetzt; Forschungspunkte mit Auftrag 11 umgesetzt |
| 3b | Aufklärung und Truppenbewegung auf Grundlage der späteren Armeen | NPC-Aufklärung laut README als Prototyp umgesetzt |
| 4a | Universitäten und Forschung, Truppen sowie Generäle mit Erfahrung, Leveln und Truppenzuweisung | Generäle/Skills, Universität/vier Stadtforschungen, Offiziersbewerber und Forschungsleitung umgesetzt; Ölfreischaltungen in Auftrag 13 als Prototyp implementiert |
| 4b | Kämpfe, NPC-Farmzüge, typabhängige Traglast, Beute, Rückkehr, General-Erfahrung und Berichte | Als vorläufiger Prototyp mit Auftrag 8 implementiert; Balance im Review, Nahrungsunterhalt als Folgeschritt |
| V | Nahrungsunterhalt, Hungerverluste nach Schonfrist und führungsabhängiger Bürgermeisterbonus | Als vorläufiger Prototyp mit Auftrag 9 implementiert |
| 4c | LKWs, Ölraffinerien, Ölwirtschaft, stationärer Unterhalt und verzögerte Ankunft mit proportionalem Ölbedarf | Auftrag 13 vom Nutzer am 09.10.2026 als abgeschlossen bestätigt |
| 4d | Freie Ressourcenladung, mitgeführtes Betriebsöl und kapazitätsabhängige Einsatzreichweite | Auftrag 14 als getesteter Prototyp implementiert; neue Balancewerte vorläufig |
| Luft/Militär | Kampfflugzeuge, Raketenwerfer und Generalfähigkeiten für Luftvorteile | Nutzeranforderung vom 09.10.2026; spätere Phase, nicht Auftrag 13 |
| 4e | Bis fünf eigene Städte, Stadtwechsel, Aufklärung/Eroberung freier Felder und Gründungsgebühr | Als getesteter Prototyp implementiert; vorläufige Balance |
| 5a | Generalfreie Ressourcenlieferungen und dauerhafte Truppen-/Generalverlegung zwischen eigenen Städten | Als Prototyp implementiert; Nachweise in LOGISTICS_UI_VALIDATION.md |
| UI 16 | Erkennbare Hauptnavigation, kompakter Stadtkopf, Aktionen vor Statuslisten, mobile Drawer | Implementiert mit Auftrag 16; Konzept und Browsernachweise |
| 5b | Bündnisse, stationierte Unterstützung und geregelter Tauschhandel innerhalb einer Welt | Bündnis und Unterstützung umgesetzt; direkter Tauschhandel in Auftrag 21 spezifiziert |
| Forschung+ / 17 | Versionierter Forschungskatalog, Bau-, Ausbildungs- und Ladetechnik mit verständlicher Forschungsansicht | Implementiert; vom Nutzer am 19.10.2026 als abgeschlossen bestätigt, Prüfbelege in RESEARCH_EXPANSION_VALIDATION.md |
| Einstieg / 18 | Einmalige Aufgabenbelohnungen und stadtübergreifende Versorgungsübersicht | Implementiert als Prototyp; Prüfbelege in TASKS_SUPPLY_VALIDATION.md |
| UI/UX / 18a | Direkte Objektaktionen, zusammenhängende Formulare, automatische Vorschauen und vollständige Aktionswege | Auf main mit PR #25 integriert; tatsächliche Prüfbelege in UX_REFACTOR_18A_VALIDATION.md |
| Bündnisse / 19 | Lokale Bündnisse, Einladungen, Rollen, interner Chat und bestehende Lieferwege | Implementiert; Prüfbelege in ALLIANCES_VALIDATION.md und ALLIANCE_OVERVIEW_VALIDATION.md |
| Gestaltung und Unterstützung / 20 | Alle acht Spielbereiche visuell überarbeiten; zeitweilige Infanteriestationierung bei Verbündeten | Prototyp umgesetzt, Prüfberichte oben |
| Direkter Tauschhandel / 21 | Private Angebote zwischen zwei Spielern, gemeinsamer Start und Austausch mit zwei LKW-Konvois | Spezifiziert, Umsetzung offen |
| Ausbau+ | Aufgaben, Stadtwirtschaft, Radar/Verteidigung, taktischer Kampf und weitere Einheiten | Recherchierte Kandidaten, kein unmittelbarer Implementierungsauftrag |
| 6 | Matrix-Anbindung, Identitätszuordnung, Vertrauensregeln und Spielereignisse zwischen zwei Instanzen | Geplant |
| 7 | Serverübergreifende Bündnisse und abgegrenzte gemeinsame Gefechte | Geplant |
| 8 | Betrieb, Backups, Missbrauchsschutz, Community und Veröffentlichung | Geplant |

Vor jeder Etappe definieren wir einen konkreten Spielablauf und dessen Erfolgskriterien. Keine Zeit- oder Aufwandszusage für das vollständige Spiel: Umfang und Detailtreue sind noch offen.

## Gebäudeillustrationen je Ausbaustufe

Implementiert auf Nutzerwunsch vom 09.10.2026: Alle sechs zivilen und beide militärischen Gebäudetypen erhalten je zehn unterschiedliche Illustrationen. Die Entwicklung von kleiner Produktionsstätte zu stattlichem Gebäude folgt der tatsächlichen fertiggestellten Stufe. Stadt-/Militärbauplätze, Detailansichten, ausgewählte Universität und Abrissvorschau verwenden dieselbe Bildzuordnung. Die eigenen lokal ausgelieferten Bilder ändern keine Gebäudestufen, Kosten, Produktionswerte oder Spielstände. Bildquellen/Zuordnung: [assets/README](../apps/client/assets/README.md); Prüfbelege: [BUILDING_ART_VALIDATION.md](BUILDING_ART_VALIDATION.md).

## Implementierungsstand Auftrag 13

Auf Basis der Präzisierung vom 09.10.2026 implementiert und getestet: Ölverarbeitung/Raffinerie, Motorisierung/Fahrzeugfabrik, gemeinsame Gruppenherstellung für LKWs, typisierte NPC-Farmzüge und serverseitige Vorschau. Neue Bewegungen aller vorhandenen Typen benötigen positive Ölraten (vorläufig Infanterie 0,1, Späher 0,2, LKW 1). Zusatzminuten verlängern nur den Hinweg; Hinwegöl steigt linear im Verhältnis zur normalen Hinreisedauer. Gesamte Zahlung und Mission werden beim Start einmalig gespeichert.

Stadtunterhalt erfasst ab gespeichertem weltweitem Regelwechsel ausschließlich stationierte Truppen. Reise-Hunger-/Ladungsverluste vergangener Intervalle bleiben erhalten; neue Reisen verbrauchen keine Stadt- oder Beutenahrung. Schema 14 erhält alle früheren Ketten einschließlich Schema-13-Vorarbeit, Porträts und Postbox. Prüfbelege: [LOGISTICS_VALIDATION.md](LOGISTICS_VALIDATION.md). Die nachfolgenden Anforderungsabschnitte bleiben als Spezifikation/Historie erhalten; Implementation ist ein vorläufiger Prototyp im Review.

Kampfflugzeuge, Raketenwerfer und Luftfähigkeiten sind ausschließlich für später vorgemerkt. PvP, Handel und aktive Föderation bleiben geplant.

## Implementierungsstand Auftrag 14

Eigene Ressourcenladung, mitgeführtes Betriebsöl und Beute sind getrennt bilanziert. Serverseitige Vorschau/Start prüfen gemeinsame Startbelegung, Stadtbestände, Spähertanks und konservative Rückwegreserve je Raid-Typ. Verbrauch wird aus gespeicherten Zeiten und exakten rationalen Grundlagen abgeleitet; Rundungsrest gehört zum Hinweg. Kampfverluste begrenzen eigene Rückfracht und neue NPC-Nahrungsbeute. Rückkehr lagert eigene Güter vor Beute ein und berichtet beide Überläufe separat.

Schema 15 migriert ohne Änderung alter Missionsfracht, Termine, Zahlungen oder Berichte. Neue Regeln gelten ausschließlich für neue Einsätze. React-Dialog, laufende Einsätze und Postbox zeigen die getrennten Bilanzen; mobile Ansicht und Tastaturablauf wurden mit realem Browser geprüft. Nachweise, ausgeführte Tests und Grenzen: [CARGO_VALIDATION.md](CARGO_VALIDATION.md). Unterstützung/Spielerlieferungen, Handel und weitere Militärtechnik bleiben separate Folgeaufträge.

## Implementierter Stand von Etappe 1

- Die lokale Demo-Stadt besitzt neun feste, auswählbare Bauplätze. Drei beginnen mit den bisherigen Produktionsgebäuden, sechs sind frei.
- Sägewerk, Steinbruch und Bauernhof können auf freien Plätzen errichtet und bestehende Exemplare bis Stufe 10 ausgebaut werden.
- Bis zu drei Aufträge werden serverseitig in fester Reihenfolge abgearbeitet. Ein Platz kann nicht gleichzeitig widersprüchlich verplant werden.
- Kosten und Dauer stammen aus Angeboten der Spiellogik; der Browser berechnet keine eigenen Preise. Kosten werden bei Annahme einmalig abgezogen. Auftrags-IDs verhindern eine doppelte Abbuchung bei wiederholter Übermittlung.
- Mehrere während einer Abwesenheit beendete Aufträge werden chronologisch verrechnet. Die Produktion ändert sich jeweils zum tatsächlichen Fertigstellungszeitpunkt.
- Schema 1 wird beim Laden ausdrücklich auf Schema 2 migriert. Identität, Rohstoffe, Gebäude und ein laufender Altauftrag bleiben erhalten; unbekannte Versionen werden ohne Überschreiben abgewiesen.

Die Obergrenze von drei Aufträgen, neun Bauplätze sowie alle Kosten und Bauzeiten sind vorläufige eigene Balancewerte. Abbruch, Rückerstattung und weitere Gebäudetypen sind nicht Teil dieser Etappe.

## Implementierter Stand von Etappe 2

- Registrierung und Anmeldung verwenden gesalzene `scrypt`-Kennworthashes; zufällige, ablaufende und widerrufbare Sitzungen ermöglichen den Wiederbeitritt.
- Jede Identität besitzt eine eigene atomar gespeicherte JSON-Stadt. Mehrere Verbindungen werden serialisiert und gemeinsam aktualisiert.
- Private Zustände und Befehle laufen über ein versioniertes WebSocket-Protokoll; alte HTTP-Spielendpunkte liefern keine Spielstände mehr.
- Die responsive Stadtlandschaft verwendet selbst erstellte CSS-Gebäude, Wege und sichtbare Baustellen.
- Die alte Demo-Stadt wird nur durch einen ausdrücklichen Betreiberbefehl einem gewählten Konto zugeordnet.

Datenbank, Passwortwiederherstellung, E-Mail-Verifikation und produktiver Mehrprozessbetrieb bleiben geplant. NPC-Städte und Generäle sind inzwischen implementiert; aktive Matrix-Föderation bleibt geplant.

## Implementierter Stand von Etappe 3a

- Jede Serverwelt besitzt eine einmal erzeugte, versionierte 24×24-Karte. Gelände, 18 NPC-Identitäten und Spielerpositionen bleiben in `world.json` stabil.
- Registrierung und Migration wählen unter der serialisierten Weltsperre zufällig aus allen freien, nicht als Wasser markierten Feldern. Dadurch entstehen neue Städte nicht systematisch direkt nebeneinander; bereits belegte Felder bleiben ausgeschlossen. Stadt-IDs bleiben unabhängig von ihren Koordinaten stabil.
- Angemeldete Spieler laden begrenzte Ausschnitte per WebSocket, suchen Koordinaten, verschieben die Karte durch Ziehen mit Maus oder Touch sowie über Richtungstasten und zoomen die Karte. Neue Spielerstädte erscheinen per Push.
- Öffentliche Antworten enthalten Gelände, Namen, Stadtart, Kommandantenname beziehungsweise NPC-Schwierigkeit und euklidische Luftlinienentfernung. Interne NPC-Vorräte sowie fremde Stadt-, Konto- und Baudaten werden nicht übertragen.
- Das interne NPC-Modell sieht Nahrung, Kapazität, Regenerationsrate und Zeitstempel vor. Regeneration, Plünderung, Garnison, Marsch und Kampf sind ausdrücklich noch nicht aktiv.

Kartengröße, NPC-Anzahl, Schwierigkeitsstufen und interne Vorratswerte sind reversible eigene Prototypwerte und keine bestätigten War2Glory-Werte.

## Vorheriger Codex-Auftrag 4: Punkte und erste NPC-Einsätze

Die Weltkarte ist laut Nutzer und Repository umgesetzt. Der Nutzer möchte weitere Arbeitsanweisungen, damit dort sinnvolle Aktionen möglich werden. Der vorherige Auftrag 4 (im Git-Verlauf von CODEX_PROMPT.md) umfasst folgende zusammenhängende Teile:

1. Kommandantenpunkte, zunächst aus fertiggestellten Gebäuden; spätere Forschungs- und Kampfbeiträge getrennt vorbereiten.
2. Eigene Militärseite mit getrennten militärischen Bauplätzen, ausbaubarer Kaserne, persistenter Ausbildung von Spähern und Infanterie sowie einem General mit Erfahrung, Level und Führungskapazität.
3. Erste NPC-Aufklärung mit zugewiesenem General und Spähern, Hin-/Rückmarsch und privaten zeitgestempelten Berichten.
4. Neustartfeste JSON-Abläufe, WebSocket-Ereignisse, Migration und gezielte Tests.

Diese Grundfunktionen werden in der aktuellen README als Prototyp beschrieben. Der Nutzer bestätigt Schritt 1 der zuletzt vorgeschlagenen Reihenfolge als umgesetzt. Der Planungschat hat keine Laufzeittests durchgeführt. Mehrfachverwaltung/Skills, Kämpfe, Verluste und Nahrung als Beute sind dadurch nicht zusätzlich als implementiert bestätigt.

### Vorläufige Arbeitsvorschläge für den Review

Die folgenden Werte wurden vom Planungschat zur Konkretisierung des Codex-Auftrags vorgeschlagen. Sie sind keine einzeln vom Nutzer bestätigten Balanceentscheidungen und keine Originalwerte von War2Glory. Codex soll sie konfigurierbar umsetzen und im Pull Request ausdrücklich zur Prüfung ausweisen:

- Gebäudepunkte: 10 × Summe der fertiggestellten Gebäudelevel. Drei Gebäude auf Stufe 1 ergeben 30 Punkte; ein Upgrade auf Stufe 2 erhöht die Summe auf 40. Spätere Abrisse entfernen den jeweiligen Gebäudebeitrag.
- Punkteübersicht zunächst nur für den Eigentümer; keine öffentliche Rangliste. Historisch in Auftrag 4 waren Forschungs- und Kampfwertung inaktiv; seit Auftrag 8/11 aktiv, ohne erfundene historische Beiträge.
- Genau ein kostenloser Startgeneral pro Kommandant. General-Erfahrung bleibt von Kommandantenpunkten getrennt.
- Generallevel L ab insgesamt 50 × L × (L − 1) Erfahrung; vorläufig maximal Level 10. Führungskapazität: 20 × Level Einheiten.
- Erste zurückgekehrte Aufklärung je Kommandant und NPC-ID: 10 Erfahrung für den eingesetzten General; keine erneute Erstbelohnung beim gleichen Ziel.
- NPC-Aufklärung ohne Verlust- oder Entdeckungsrisiko als erste Testfassung, Berichte erst bei Rückkehr. Keine Aufklärung fremder Spielerstädte.
- Einfache Luftlinienreise: je Richtung mindestens 5 Sekunden, ansonsten aufgerundete Entfernung in Feldern × 5 Sekunden. Gelände verhindert in dieser Fassung noch keine Reise.
- Kosten und Ausbildungszeiten für Kaserne/Einheiten werden als günstige, dokumentierte Testwerte zentral festgelegt. Die bisherigen Stadt- und Gebäuderegeln bleiben ansonsten erhalten.

Die endgültige Punktgewichtung, Niederlageneinflüsse, militärische Balance und weitere zuvor offene Produktentscheidungen bleiben abzustimmen. Diese Vorschläge machen den Prototyp prüfbar und ändern nicht den Status offener Langfristentscheidungen.

## Umgesetzter Auftrag 5: Lagerwirtschaft und Abriss

Dies entspricht Schritt 2 der zuletzt vorgeschlagenen Reihenfolge. Ressourcenspezifische Lagerkapazitäten, ausbaubare zivile Lagerhäuser, Investitionsnachweise und Gebäudeabriss sind als spielbarer Prototyp implementiert. Die folgenden Werte bleiben ausdrücklich vorläufig; unbekannte Altinvestitionen werden nicht rekonstruiert und können deshalb zu einer Rückerstattung von null führen.

### Vorläufige Arbeitsvorschläge, keine endgültigen Nutzerentscheidungen

- Bisherige Grundkapazität je Ressource erhalten (laut README 2000).
- Produktionsgebäudebeitrag: 250 × max(0, Stufe − 1) zur eigenen Ressource. Lagerhausbeitrag: 500 × Stufe zu jeder aktiven Ressource. Mehrere Beiträge addieren sich.
- Beispiel: Grundkapazität 2000 plus Sägewerk Stufe 3 (500) plus Lagerhaus Stufe 2 (1000) ergibt 3500 Holzkapazität.
- Lagerhaus nutzt zunächst die vorhandene zivile Baukosten-/Zeitkurve und Stufenobergrenze.
- Vollständiger sofortiger Abriss nach Vorschau und Bestätigung; bei laufenden/wartenden Bau- oder zugehörigen Ausbildungsaufträgen gesperrt.
- Je Ressource abgerundet 10 Prozent der nachweislich bezahlten Investitionen in abgeschlossene Stufen zurückgeben. Beispiel: 240 Holz und 180 Stein ergeben 24 Holz und 18 Stein.
- Unbekannte Altinvestitionen ausdrücklich markieren und nicht aus heutigen Preisen erfinden. Vorläufig nur belegte Beträge erstatten; bei fehlender Historie kann die Rückerstattung null sein. Diese Einschränkung vor Abriss anzeigen und im PR zur Prüfung ausweisen.
- Vorhandene Vorräte und Abrissrückerstattungen bleiben bei Kapazitätsverlust erhalten. Überbestand blockiert positive Produktion der betroffenen Ressource, bleibt ausgebbar und wird nicht stillschweigend vernichtet.
- Neue Bauinvestitionen mit tatsächlichen Zahlungen dokumentieren; Migration, Offline-Abrechnung und wiederholte Befehle müssen konsistent bleiben.
- Die Details in Auftrag 5 konkretisieren den Prototyp. Sie stellen die zuvor offenen Regeln nicht als endgültig vom Nutzer beschlossen dar.

## Umgesetzter Auftrag 6: React-Refactoring

Nutzerentscheidung vom 28.09.2026: Nach Umsetzung des Lagerhauses soll die empfohlene schrittweise Umstellung auf React beginnen. README und der obige Projektstand beschreiben auch Lagerwirtschaft und Abriss als umgesetzt; dies wurde vom Planungschat nicht durch Laufzeittests überprüft.

- Auftrag 6 (im Git-Verlauf von CODEX_PROMPT.md) beschreibt die Migration der vorhandenen Spieloberfläche auf React mit JavaScript/JSX und Vite.
- Die Migration erfolgt in überprüfbaren Abschnitten: App-Grundlage und gemeinsame Anzeigen/Dialoge, Stadt/Lager/Abriss, Militär/Ausbildung, Weltkarte/Einsätze/Berichte.
- Bestehende Funktionen, Gestaltung und mobile Bedienung bleiben erhalten. Keine zusätzlichen Spielmechaniken oder Balanceänderungen.
- Spielregeln und JSON-Persistenz bleiben serverseitig; packages/game-core bleibt unabhängig von React.
- Eine zentrale WebSocket-Schicht je Browsertab versorgt den Clientzustand. Sitzungen, Eigentumsgrenzen, Wiederverbindung und Deduplizierung bleiben erhalten.
- Vite dient Entwicklung und Build; der vorhandene Node-Server liefert im normalen Betrieb die gebauten Assets aus. Docker, CI und Dokumentation werden passend aktualisiert.
- Die Migration ist laut bisherigem Projektstand umgesetzt und automatisiert geprüft. Am 29.09.2026 bestätigt der Nutzer, dass sie funktioniert. Der Planungschat hat diese Laufzeittests nicht selbst ausgeführt.

## Umgesetzter Auftrag 7: Generalverwaltung und Skillgrundlage

Der Nutzer bestätigt am 29.09.2026 die Umsetzung der Generäle. README und Protokolldokumentation beschreiben Generalverwaltung, Namensbearbeitung, gezielte Einsatzwahl und eine getestete, noch deaktivierte Skillgrundlage. Der frühere Auftrag 7 ist im Git-Verlauf von CODEX_PROMPT.md enthalten. Der Planungschat hat keine eigenen Laufzeittests ausgeführt.

- Aktiver Umfang: mehrere Generäle im Datenmodell, verlustfreie Migration, Generalübersicht im Militärbereich, Namensbearbeitung im React-Modal und eindeutige Generalwahl für vorhandene Aufklärung.
- Keine zusätzlichen Gratisgeneräle und keine frei nutzbare Erzeugungsaktion. Mehrfachbesitz wird mit isolierten Testspielständen geprüft; Rekrutierungsbedingungen bleiben offen.
- Führung, Angriff und Verteidigung sind bestätigt. Ihre Daten-/Modalgrundlage sowie konfigurierbare XP-Umrechnung und Skillverteilung werden implementiert und mit isolierten Testregeln geprüft.
- Echte Umrechnung und neue Bonuswirkungen bleiben im regulären Spiel serverseitig deaktiviert, bis Kostenkurve, Umrechnungsart und Wirkungen festgelegt sind. Das blockiert nicht die aktive Generalverwaltung.
- Vorhandene XP, Level, Führungskapazitäten, aktive Einsätze und die bisherige Erstzielbelohnung je Kommandant/NPC bleiben erhalten.
- Daten bleiben privat, serverseitig geprüft, über WebSocket übertragen und in JSON gespeichert. Keine erneute Frontendmigration.
- Codex liefert neben Implementierung und Prüfungen einen getrennten Vorschlag für die noch offenen Skillregeln. Bürgermeister und Kampferfahrung sind inzwischen umgesetzt; Forschungsgeneral bleibt eine spätere Aufgabe.

## Umgesetzter Auftrag 8: NPC-Farmzüge

Der Farmkreislauf ist laut Repository-Dokumentation als vorläufiger Prototyp implementiert: Infanterie mit General entsenden, gemeinsame NPC-Garnison bekämpfen, Nahrung nach verbleibender Traglast laden und bei Rückkehr Bericht, Beute und Erfahrung erhalten. Am 29.09.2026 meldet der Nutzer einen erfolgreichen ersten Farmzug. Das ist keine Bestätigung aller Parallelitäts-/Neustarttests durch den Planungschat.

### Umfang

- Angriffe nur auf NPCs, vorhandene Infanterie als erste Farmtruppe; bestehende Aufklärung bleibt erhalten und zeigt künftig tatsächliche historische Garnisonsdaten.
- NPC-Garnison und Nahrung werden von allen Spielern geteilt und wachsen allmählich nach.
- Ganze Welt chronologisch verarbeiten, einschließlich offline befindlicher Spieler und Aufklärungen zwischen Gefechten.
- Zusammengehörige Welt-/Spieleränderungen absturzsicher protokollieren und wiederherstellen. Einzeldatei-Atomarität allein genügt nicht.
- General-XP, Kommandanten-Kampfbeiträge und private Kampfberichte einmalig bei Rückkehr verbuchen.
- Kein PvP, keine Eroberung, keine LKWs/Ölwirtschaft oder Nahrungsunterhaltsaktivierung. Skillumrechnung und neue Boni bleiben deaktiviert.

### Vorläufige Regeln für den Review

Dies sind neue Arbeitsvorschläge des Planungschats, keine einzeln bestätigten Nutzerentscheidungen oder War2Glory-Originalwerte. Sie werden als konfigurierbarer Prototyp im PR zur Prüfung vorgelegt. Die Details und Tests stehen im früheren Auftrag 8 im Git-Verlauf von CODEX_PROMPT.md.

- Garnisonsmaximum: 5 × NPC-Schwierigkeitsstufe; Wiederaufbau ein Verteidiger je 300 Sekunden bis zum Maximum. Vorhandene Nahrungsraten und Kapazitäten erhalten und aktivieren.
- Einfaches Mengenmodell mit A angreifenden Infanteristen und D Verteidigern: bei A > D Sieg, D NPC-Verluste und ceil(D/2) eigene Verluste; bei A <= D und D > 0 Niederlage, A eigene Verluste und floor(A/2) NPC-Verluste. Bei D = 0 keine Verluste und keine Kampfbelohnung.
- General überlebt vorläufig jede Niederlage und kehrt nach normaler Rückreise allein zurück; verlorene Einheiten werden nicht ersetzt.
- Für Aufklärung und Farmzüge ist derzeit kein Führungslimit aktiv. Einheiten müssen stationiert und ungebunden sein; Führung wirkt seit Auftrag 9/10 auf Bürgermeisterproduktion, ohne militärisches Einheitenlimit.
- Pro Einsatz gilt ein serverseitiges Maximum von insgesamt 10.000 entsendeten Einheiten über alle beteiligten Typen. Die später vorgesehene Reichweitenbegrenzung durch Nahrung ist noch nicht implementiert.
- Infanterie trägt 20 Nahrung je Überlebendem. Späher/Aufklärungsflugzeuge tragen 0 und sind für Farmangriffe nicht zugelassen; LKWs folgen später.
- Beute = Minimum aus verbleibender Traglast und abgerundetem tatsächlichen NPC-Vorrat, nur bei Sieg.
- Beispiel: 10 Angreifer gegen 5 Verteidiger verlieren 3 eigene Einheiten; 7 Überlebende tragen höchstens 140 Nahrung.
- Bei Rückkehr nur freien Lagerplatz befüllen. Nicht eingelagerte Beute wird mit genauer Menge im Bericht als verfallen ausgewiesen. Bestehende heimische Überbestände bleiben erhalten; diese werden nicht gekürzt.
- General-XP = 2 × vernichtete NPC-Verteidiger. Kampfbeitrag = vernichtete NPC-Verteidiger minus eigene verlorene Infanterie. Beispiel 10 gegen 5: 10 XP und +2 Punkte; 4 gegen 5: 4 XP und −2 Punkte.
- Negativen kumulierten Kampfbeitrag erhalten; nur die Gesamtanzeige aus Gebäude- und aktiven weiteren Beiträgen auf mindestens null begrenzen. Keine doppelte Niederlagenstrafe.
- Alle regelabhängigen Ergebnisse versionieren und nur einmal abrechnen. Gegnerdetails und Kampfresultat bleiben bis zur vorgesehenen Berichtsfreigabe privat.

## Umgesetzter Auftrag 9: Versorgung und Bürgermeister

Der Nutzer bestätigt: Nach einer Schonfrist gehen Truppen bei Nahrungsmangel verloren. Außerdem kann ein General Bürgermeister werden und anhand seiner Eigenschaft Führung die Nahrungsproduktion erhöhen. Der Bürgermeister wird deshalb gegenüber der vorherigen Reihenfolge vorgezogen.

Am 08.10.2026 bestätigt der Nutzer Auftrag 9 als abgeschlossen. README und Protokolldokumentation beschreiben Versorgung, Hungerverluste und Bürgermeister als implementiert. Der Planungschat hat keine eigenen Laufzeittests durchgeführt. Der frühere Auftrag 9 ist im Git-Verlauf von CODEX_PROMPT.md erhalten.

### Bestätigte Anforderungen

- Laufender Nahrungsbedarf unterscheidet sich je Truppentyp und verringert die Nettoproduktion bzw. den Vorrat.
- Eine anhaltende Unterversorgung führt nach Schonfrist zu tatsächlichen Truppenverlusten.
- Plünderungen liefern bei Rückkehr Nachschub; negative laufende Bilanz bedeutet weiterhin keine negativen Lagerbestände.
- Ein eingesetzter Bürgermeister erhöht die Nahrungsproduktion abhängig von Führung.
- Regeln bleiben serverseitig, ereignisbasiert und dauerhaft gespeichert.

### Vorläufige Vorschläge für den Review

Die folgenden Werte und Detailregeln stammen vom Planungschat. Sie sind keine einzeln bestätigten Nutzerentscheidungen oder Originalwerte:

- Infanterie verbraucht 0,10 Nahrung pro Einheit/Sekunde, Späher 0,05. Generäle selbst haben zunächst keinen zusätzlichen Unterhalt.
- Heimatstadt versorgt alle lebenden eigenen Einheiten, stationiert und unterwegs, genau einmal. Noch nicht fertige Ausbildungsgruppen zählen nicht.
- 30 Minuten tatsächlich unversorgte Zeit bis zur ersten Verlustwelle; anschließend alle 5 Minuten weiterer Mangelzeit.
- Je Welle gehen aufgerundet 5 Prozent der lebenden Einheiten verloren, mindestens eine bei nicht leerer Armee. Verluste proportional über Typen und Aufenthaltsgruppen verteilen; kein Aufrunden je Einzelgruppe.
- Zwischenversorgung pausiert die Mangelzeit; erst 60 Sekunden stabile Versorgung setzen den Mangelzyklus zurück. Verhindert vollständiges Zurücksetzen durch kleinste kurzzeitige Nahrungsgutschriften.
- Ausbildung bei tatsächlichem Mangel pausieren, Restzeit und Zahlungen erhalten. Farmzüge und Bau bleiben möglich.
- Hunger kann marschierende Einheiten und damit Kampfstärke/Traglast verringern. Nicht mehr transportierbare Beute wird als unterwegs verloren dokumentiert; General kehrt auch bei vollständigem Truppenverlust zurück.
- Ein Bürgermeister je Stadt; General kann nicht gleichzeitig Bürgermeister und Missionsführer sein. Ernennung, Wechsel und Abberufung gelten ab tatsächlichem Zeitpunkt, auch offline.
- Bürgermeisterbonus = min(50 Prozent, Führung × 1 Prozent). Nur vorhandenen serverseitigen Eigenschaftswert verwenden, nicht das frühere Führungslimit als Ersatz. Keine neue Skillvergabe.
- Beispiel: Führung 10 ergibt 10 Prozent mehr Nahrung. Grundproduktion 2 Nahrung/Sekunde wird 2,2. Mit 30 Infanteristen (Verbrauch 3) beträgt die Bilanz −0,8 pro Sekunde; 480 Nahrung reichen bei unveränderten Raten 600 Sekunden.
- Bonus wirkt auf Produktion, nicht Beute, Lagerkapazität oder andere Rohstoffe. Historisch waren Skills hier deaktiviert; seit Auftrag 10 aktiv. Forschungsgeneral bleibt offen.
- Kein Wiederherstellen des inzwischen entfernten Führungslimits; vorhandene Grenze von insgesamt 10.000 Einheiten je Einsatz bleibt.
- Bestehendes Transaktionsjournal und globale Ereignisreihenfolge erweitern. Keine rückwirkenden Unterhaltskosten vor dauerhaft festgehaltenem Einführungszeitpunkt.

## Umgesetzter Auftrag 10 vom 08.10.2026: General-Skills aktivieren

Der Nutzer meldet Auftrag 10 am 08.10.2026 als weitgehend fertig. Die Repository-Dokumentation beschreibt die Skillaktivierung als implementiert und durch Regel-, Speicher-, WebSocket-Tests sowie Frontend-Build geprüft. Diese Tests wurden vom Planungschat nicht selbst ausgeführt. Der frühere Auftrag 10 ist im Git-Verlauf von CODEX_PROMPT.md erhalten. Seine Balancewerte bleiben vorläufig.

### Umfang

- Manuelle Umrechnung verfügbarer Erfahrung in Skillpunkte im bestehenden React-Generalmodal.
- Verteilung auf Führung, Angriff und Verteidigung mit nachvollziehbarer Vorschau, serverseitiger Prüfung und dauerhafter Speicherung.
- Führung wirkt auf den bereits bestehenden Bürgermeisterbonus. Angriff und Verteidigung erhalten begrenzte Wirkungen bei neuen NPC-Farmmissionen.
- Aktive Missionen behalten die beim Start geltende Regelversion und Boni; historische Ergebnisse bleiben erhalten.
- Kein Wiedereinführen eines militärischen Führungslimits, keine automatische Rekrutierung, kein Respec und keine zusätzliche Erfahrungsquelle.

### Vorläufiger Regelsatz für den Review

Diese Werte sind neue Arbeitsvorschläge des Planungschats bzw. greifen den bestehenden Vorschlag auf. Sie sind keine einzeln bestätigten Nutzerentscheidungen oder War2Glory-Originalwerte. Auftrag 10 ist der eigene Aktivierungsauftrag für diesen Prototyp; seine Regeln ersetzen im aktuellen Umfang die frühere Vorgabe, Skills nur deaktiviert vorzubereiten.

- Der n-te insgesamt erworbene Punkt kostet 10 × n XP. Die ersten drei kosten 10 + 20 + 30 = 60; bei 75 verfügbaren XP bleiben 15. Bereits verteilte Punkte zählen für den nächsten Preis weiter.
- Ein Skillpunkt erhöht eine Eigenschaft um eins. Gesamt-XP und Level bleiben beim Umrechnen unverändert; verwendete XP werden getrennt geführt.
- Führung nutzt Grundwert plus bestätigte Zuweisung im bestehenden Bürgermeistermodell: ein Prozent Nahrungsbonus je Führungspunkt, maximal 50 Prozent.
- Für militärische Boni zählt zunächst der verteilte Skillanteil, nicht ein bislang wirkungsloser Altgrundwert. Angriff: 2 Prozent zusätzliche Vergleichsstärke pro zugewiesenem Punkt, höchstens 50 Prozent. Verteidigung: 2 Prozent geringere eigene Kampfverluste je Punkt, höchstens 50 Prozent.
- Neue Zuweisungen oberhalb der Wirkungsschranken blockieren; vorhandene Altgrundwerte erhalten. Maximal 25 zugewiesene Angriffspunkte und 25 Verteidigungspunkte im vorläufigen Regelsatz.
- Neue Farmversion: Angriffsstärke S = lebende Angreifer N × (1 + Angriffsbonus). Sieg bei S > tatsächlichen Verteidigern D, Gleichstand bleibt Niederlage.
- Sieg: alle D Verteidiger fallen; eigene Verluste = min(N, ceil((D/2) × (1 − Verteidigungsbonus))).
- Niederlage: NPC-Verluste = min(D, floor(S/2)); eigene Verluste = min(N, ceil(N × (1 − Verteidigungsbonus))). Überlebende kehren ohne Beute zurück.
- Ohne zugewiesene militärische Punkte sind die Ergebnisse identisch zur bisherigen Kampfversion. Leere Ziele, fehlende Angreifer, Hunger, Beute, XP und Punkte weiterhin nach ihren vorhandenen Regeln behandeln.
- Bürgermeister-Führung wirkt ab Speicherzeitpunkt mit vorheriger korrekter Wirtschaftsabrechnung. Neue militärische Zuweisung wirkt erst auf anschließend gestartete Einsätze.
- Beispiel: 10 Angreifer gegen 10 Verteidiger verlieren bisher; mit 5 Angriffspunkten beträgt die Vergleichsstärke 11 und sie gewinnen mit 5 eigenen Verlusten.
- Beispiel: 10 Angreifer gegen 20 Verteidiger verlieren weiterhin; mit 10 Verteidigungspunkten gehen 8 statt 10 Angreifer verloren, 2 kehren ohne Beute zurück.
- Die konkreten Formeln, Rundungen, Migrationsregeln und Tests stehen im früheren Auftrag 10 im Git-Verlauf von CODEX_PROMPT.md sowie in der Implementierungsdokumentation.

## Umgesetzter Auftrag 11 vom 08.10.2026: Unterhaltsprüfung, ENV-Konfiguration und Forschung

Der Nutzer bestätigt Auftrag 11 am 08.10.2026 als fertig. Universität/erste Forschungen, konfigurierbare Weltgröße und Truppenunterhalt sowie die Unterhaltsprüfung sind laut Repository als Prototyp implementiert. Der frühere Auftrag 11 bleibt im Git-Verlauf von CODEX_PROMPT.md erhalten. Vorläufige Balancewerte bleiben zur Prüfung; der Planungschat hat keine eigenen Anwendungstests durchgeführt.

### Priorität und vorläufige Codeprüfung

1. Unterhalt reproduzierbar prüfen und bestätigte Fehler korrigieren.
2. Validierte serverseitige .env-/Umgebungskonfiguration und zeitlich korrekte Regelwechsel einführen.
3. Universität, erste Wirtschafts-/Lagerforschung und Forschungspunkte integrieren.

Die Codelektüre durch den Planungschat am 08.10.2026 zeigte:
- In packages/game-core/supply.js stehen 0,1 Nahrung/Sekunde je Infanterist und 0,05 je Späher. Das entspricht 360 bzw. 180 pro Stunde. Ein Bauernhof Stufe 1 mit 1 Nahrung/Sekunde trägt ohne Boni zehn Infanteristen. Hohe Kosten sind damit zunächst eine Balancefrage.
- supplySummary summiert lebende stationierte und missionsgebundene Einheiten. Eine doppelte Abbuchung ist durch diese bloße Lektüre nicht nachgewiesen; Abschlusswege und Zeitmarken sind im Implementierungsauftrag gezielt zu prüfen.
- Konkreter Fehlerverdacht: advanceSupply verrechnet vor Schonfristende bereits einen Fünf-Minuten-Modulo. Bei zehn Minuten bestehendem Mangel berechnet die gelesene Formel weitere 30 statt 20 Minuten bis zum Fristende. Vergleich 0 → 31 Minuten gegen 0 → 10 → 31 Minuten mit leerem Lager und keiner Produktion muss die erste Welle jeweils bei Minute 30 ergeben.
- Die Prüfung ist statisch; keine Anwendungstests durch den Planungschat. Codex soll Reproduktion, Ergebnis und Korrekturen in docs/UPKEEP_AUDIT.md dokumentieren und Balance von Rechenfehlern trennen.

### Konfiguration

- „Feldgröße“ wird zunächst als Weltkartenbreite/-höhe in Feldern verstanden; quadratische Zellen und getrennte Bauplätze bleiben erhalten.
- WORLD_WIDTH, WORLD_HEIGHT und WORLD_NPC_COUNT steuern neue Welten; Standard 24, 24 und 18.
- Gespeicherte Karten bestehender Welten bleiben verbindlich. Abweichende Erzeugungswerte werden deutlich gemeldet, ohne Karte oder Städte neu anzulegen.
- UPKEEP_INFANTRY_PER_HOUR und UPKEEP_SCOUT_PER_HOUR steuern Verbrauch, kompatible Standards 360 und 180. Explizites 0 muss unterstützt werden.
- Optionales milderes Beispiel für Betreiber: 36/18 Nahrung pro Stunde, ein Zehntel der bisherigen Raten. Keine automatische oder als Fehlerkorrektur getarnte Senkung.
- SUPPLY_GRACE_SECONDS, SUPPLY_LOSS_INTERVAL_SECONDS, SUPPLY_LOSS_PERCENT und SUPPLY_RECOVERY_SECONDS erhalten kompatible Standards 1800, 300, 5 und 60.
- .env.example, tatsächliches Laden beim nativen Start, Container-Weitergabe, Validierung, Einheiten und Vorrangregeln dokumentieren. Keine Geheimnisse oder vollständige ENV an den Browser übertragen.
- Neue Laufzeitraten ab gespeichertem Wechselzeitpunkt nach Neustart; vorherige Offlinezeit mit bisher gültigen Regeln abrechnen. Aktive Mangelzyklen behalten vorläufig ihre Frist-/Verlustregeln bis zur Erholung.
- Kein Frontend-Rebuild für Spielregeländerungen. Reine Spiellogik erhält Konfiguration explizit.

### Universität und vorläufige Forschungsregeln

Die folgenden Forschungswerte sind Vorschläge des Planungschats für den Review, keine einzeln bestätigten Nutzerentscheidungen:
- Universität als ausbaubares ziviles Gebäude ohne Rohstoffproduktion, mit vorhandener ziviler Baukosten-/Zeitkurve und Gebäude-Punktewirkung.
- Mehrere Universitäten möglich, aber zunächst nur ein aktiver Forschungsauftrag pro Stadt, ohne Warteschlange oder Abbruch.
- Forschungszielstufe n benötigt Universitätsstufe mindestens n und abgeschlossene Vorgängerstufe. Laufende Forschung bindet das ausgewählte Gebäude gegen Abriss.
- Forstwirtschaft, Steinverarbeitung und Landwirtschaft erhöhen jeweils die passende Produktion um 5 Prozent je abgeschlossener Stufe; Lagerlogistik erhöht alle aktiven Lagerkapazitäten um 5 Prozent je Stufe. Jeweils maximal Stufe 5.
- Kosten pro Zielstufe n: 100 × n Holz und 100 × n Stein. Dauer: ceil(60 × n / (1 + 0,1 × (Universitätsstufe − 1))) Sekunden, beim Start festgeschrieben.
- Beispiel: Zielstufe 2 an Universität Stufe 2 kostet 200 Holz/200 Stein und dauert 110 Sekunden.
- Nahrung = Gebäudegrundproduktion × Landwirtschaftsfaktor × Bürgermeisterfaktor; davon einmalig Unterhalt abziehen. Beispiel 2 × 1,10 × 1,20 = 2,64 Nahrung/Sekunde; bei Unterhalt 3 ergibt sich −0,36.
- Lagerforschung multipliziert bestehende Grund-/Gebäudekapazität; Ergebnis abrunden. Kein automatisches Auffüllen von Vorräten.
- Abgeschlossene Forschung gilt stadtbezogen, bleibt nach Universitätsabriss erhalten und wirkt ab tatsächlichem Abschluss.
- Forschungspunkte: 10 × Summe abgeschlossener Forschungsstufen; keine doppelte Gutschrift oder Punkte für laufende Forschung.
- Forschung läuft auch bei Nahrungsmangel weiter. Forschungsgeneral, militärische Freischaltungen, Öl und neue Einheiten bleiben spätere Etappen.

### Weitere Reihenfolge

1. Auftrag 11 ist vom Nutzer als fertig bestätigt. Unterhaltsprüfung und Implementierungsgrenzen sind in docs/UPKEEP_AUDIT.md dokumentiert.
2. Auftrag 12 ist abgeschlossen: Offiziersbewerber, steigende Rekrutierungskosten, Forschungsleitung und ENV-Parameter; zusätzlich Porträts und Postbox implementiert.
3. Auftrag 13 verbindet Freischaltungen, Öl/LKWs, stationären Nahrungsunterhalt und verzögerte Ankunft gegen linearen Ölzuschlag. Nutzerergänzung vom 09.10.2026, vorläufige Zahlen und Abnahme stehen in CODEX_PROMPT.md.
4. Danach weitere Einheiten/Waffensysteme, Bündnisse, Handel, Unterstützung und PvP.
5. Matrix-Anbindung und aktives Spielen zwischen Servern mit eigenen Identitäts-, Ereignis- und Vertrauensregeln; weiterhin Kernziel des Projekts.

## Umgesetzter Auftrag 12 vom 08.10.2026: Offiziersbewerber, steigende Kosten und Forschungsleitung

Status: Der Nutzer bestätigt Auftrag 12 am 08.10.2026 als abgeschlossen; README und der Implementierungsabschnitt dokumentieren Bewerber und Forschungsleitung. Der frühere ausführbare Auftrag steht im Git-Verlauf von CODEX_PROMPT.md. Der Planungschat hat keine eigenen Anwendungstests durchgeführt. Der Nutzer beauftragt nach Abschluss von Auftrag 11 den nächsten Schritt. Am 08.10.2026 bestätigt er zusätzlich die Bewerberauswahl mit unterschiedlichen Anfangsstärken und verlangt steigende Kosten für jeden weiteren General. Diese Fassung ersetzt identische Direktrekrutierungen. Konkrete Zahlen, Intervalle und Bonusformeln bleiben vorläufige eigene Balancevorschläge.

### Spielbarer Ablauf

Aus zwei aufeinanderfolgenden Bewerberauswahlen je einen passenden General rekrutieren → einen als Bürgermeister einsetzen → einen als Forschungsleiter einsetzen → mit dem dritten einen NPC-Einsatz führen → Forschung beschleunigt abschließen → Forschungsleiter bei Bedarf abberufen und für Einsätze nutzen.

### Offiziersbewerber und steigende Kosten

- Kostenloser Startgeneral unverändert; Standardlimit drei Generäle pro Spieler/Welt, weiterhin per ENV anpassbar.
- Fertige eigene Kaserne schaltet drei private Bewerber frei. Genau einen nach Vorschau einstellen; restliche Auswahl verfällt.
- Standardmäßig alle 24 Stunden ein neuer Pool. Erste Auswahl bei erfüllter Voraussetzung; keine verpassten Angebote ansammeln. Auch ungenutzte Pools laufen ab.
- Pool, Kandidatenwerte, IDs und Wechseltermin serverseitig speichern. Neuladen, Neustart, fehlgeschlagene Käufe oder Kasernenabriss/-neubau erzeugen keine neuen Würfe.
- Preis je Ressource = Basispreis × k^Exponent, mit monotonem Erwerbszähler k einschließlich Startgeneral.
- Vorschlag Basispreis 500 Holz/500 Stein, Exponent 2: zweiter General je 500, dritter je 2000; bei erhöhtem Limit vierter je 4500, fünfter je 8000. Beispiele: 500 × 2² = 2000 und 500 × 3² = 4500.
- Preise werden pro Erwerbsschritt strikt größer unter unveränderten Regeln. Zähler nur nach erfolgreicher Verpflichtung erhöhen, nicht nach Vorschau/Poolwechsel; späterer Verlust oder Entlassung darf ihn nicht senken.
- Bestand bestimmt das General-Limit, dauerhaft erworbene Anzahl die Preisstufe. Altzähler mindestens aus vorhandenen Generälen initialisieren, keine historischen Kosten erfinden.
- Alle Bewerber desselben Erwerbsschritts kosten gleich viel. Keine Nahrung/XP, keine passive XP oder neuen laufenden General-Unterhaltskosten.
- Erwerb, Zahlung, Kandidatenverbrauch, Zähler und Wiederholungsbeleg gemeinsam speichern. Kein Kauf mehrerer Kandidaten desselben Pools durch parallele Befehle.
- Keine zusätzliche Militärgebäudeart, Entlassung, Verkauf oder manuell bezahlte/kostenlose Neuwürfe.

### Anfangsstärken und Skillentwicklung

Gleiches vorläufiges Grundwertbudget 30, pro Pool drei verschiedene Profile aus vier:

| Profil | Führung | Angriff | Verteidigung |
| --- | --- | --- | --- |
| Organisator | 20 | 5 | 5 |
| Angreifer | 10 | 15 | 5 |
| Verteidiger | 10 | 5 | 15 |
| Allrounder | 10 | 10 | 10 |

- Optional bis zu zwei Grundwertpunkte übertragen; Gesamtsumme 30 erhalten, je Eigenschaft höchstens zwei Abweichung zur Vorlage und keine negativen Werte. Gleiche Summe ist keine Garantie gleicher Spielstärke.
- Profile sind keine Klassen: alle Generäle können Rollen wechseln und Skills entwickeln.
- Level 1, XP 0, leere Skillzähler; angezeigte Grundwerte exakt bei Verpflichtung übernehmen. Grundwerte erzeugen keine freien Skills und zählen nicht als gekaufte Punkte.
- Name vor Einstellung bearbeitbar, danach im vorhandenen Modal. Server vergibt stabile General-ID; Kandidatenherkunft und gezahlte Kosten bleiben gespeichert.
- Altgeneräle/Startgeneral unverändert erhalten, keine automatische Aufwertung auf 30 Grundwertpunkte.
- Neue Farmzüge berücksichtigen Grundangriff/-verteidigung plus verteilte Punkte: 2 Prozent je effektivem Punkt, maximal 50 Prozent. Beispiel Grundangriff 15 plus 2 Skills = 17 × 2 = 34 Prozent.
- Neue Kampfregelversion mit Startsnapshot. Alte laufende Missionen/Berichte unverändert; keine zweite Belohnungsbuchung. Neue Missionen von Altgenerälen nutzen deren vorhandene Grundwerte ebenfalls, bewusst dokumentieren.
- Neue militärische Skillzuweisungen nur bis effektiver Eigenschaft 25, Führung nach bestehender Grenze. Alte überzählige Werte nicht kürzen; Boni begrenzen. Grundwerte nicht doppelt zählen, Skillkosten bleiben von erworbenen Skillpunkten abhängig.
- Keine erneute Erstaufklärungsbelohnung durch einen neuen General.

### Forschungsleitung

- Ein freier eigener General kann bei vorhandener fertiger Universität stadtbezogener Forschungsleiter werden.
- Rollen schließen sich aus: Bürgermeister, Forschungsleiter und Mission können nicht denselben General gleichzeitig verwenden.
- Genau ein Leiter je Stadt; ohne Leiter weiterhin Forschung möglich. Er bleibt nach Abschluss im Amt.
- Während aktiver Forschung sind Ernennung, Wechsel und Abberufung gesperrt, auch bei ohne General gestarteten Aufträgen.
- Zwischen Projekten Wechsel/Abberufung möglich; kein stiller Wechsel aus Bürgermeister- oder Missionsrolle.
- Bonus auf Geschwindigkeit aus effektiver Führung, standardmäßig 1 Prozent pro Punkt, höchstens 50 Prozent.
- Dauer in Sekunden = max(1, ceil(60 × Zielstufe / ((1 + 0,1 × (Universitätsstufe − 1)) × (1 + Bonus / 100)))).
- Beispiel Zielstufe 2, Universität 2, Führung 20: ceil(120 / (1,1 × 1,2)) = 91 Sekunden; ohne General 110 Sekunden.
- Nur Dauer ändert sich. Kosten, Forschungseffekte, Voraussetzungen und Punkte bleiben gleich.
- General/Bonus und Endzeit beim Start festschreiben; spätere Skilländerung, Umbenennung, Ausbau oder Neustart beschleunigt laufende Forschung nicht.
- Letzte Universität ohne aktive Forschung abreißen gibt Forschungsleiter atomar frei. Bei weiterer Universität bleibt Rolle; Auftragsgebäude bleibt gegen Abriss geschützt.
- Keine Forschungs-XP oder passive XP durch Amtszeit. XP-Umrechnung bleibt unverändert; Zuweisungsgrenzen berücksichtigen die oben beschriebenen Grundwerte.

### ENV und Bestandsschutz

- GENERAL_MAX_COUNT=3, GENERAL_RECRUIT_WOOD=500 und GENERAL_RECRUIT_STONE=500 als Basispreise; GENERAL_RECRUIT_COST_EXPONENT=2 und GENERAL_CANDIDATE_REFRESH_HOURS=24 ergänzen.
- RESEARCH_LEADERSHIP_PERCENT=1 und RESEARCH_BONUS_CAP_PERCENT=50 bleiben. Positive Basispreise/Exponent/Intervalle validieren; Null nur bei Forschungsboni erlaubt.
- Validierung, native Starts, Prozessvorrang, Compose-Weitergabe und .env.example gemeinsam erweitern. Kein Client-Neubuild.
- Neue Preise/Boni gelten ab Neustart für neue Vorschauen/Aktionen; alte Kaufvorschauen werden ungültig. Bestehende Aufträge behalten ihre Werte. Bewerber behalten ihre Grundwerte und gespeicherten Termine; Intervallwechsel erst ab dem nächsten Wechsel nach Aktivierung anwenden.
- Nach Senken des General-Limits keine Bestandslöschung: weitere Rekrutierung blockiert, vorhandene Generäle bleiben nutzbar.
- Unterhalts-Regelhistorie, Kartenwerte und Versorgungsfristen aus Auftrag 11 unverändert erhalten.

### Technische Abnahme

- WebSocket-Ereignisse, serverseitige Angebote, Eigentum, Rollenbindung, Vorschauversionen und requestId-Deduplizierung.
- Erwerbskosten, General, verbrauchter Pool, Erwerbszähler und Wiederholungsbeleg gemeinsam speichern; Rollenwechsel/Forschungsbindung atomar. Ablaufzeit und Kandidaten-/Pool-Version beim Kauf prüfen.
- Schema 9 auf nächste Version migrieren; ältere Migrationskette ausdrücklich über Schema 9 führen.
- Alte laufende research-1-provisional-Aufträge normal zum gespeicherten Termin abschließen, ohne nachträglichen Generalbonus.
- Mehrere Tabs/Kandidatenkäufe, konkurrierende Rollen/Missionen, Schreibfehler, Neustart, Poolablaufgrenze, lange Abwesenheit, Gebäuderückbau und ENV-Wechsel prüfen. Preisfolge, Grundwertbudget, neue/alte Kampfversionen und Skillgrenzen mit unabhängigen Erwartungen testen.
- React-Generalverwaltung, Modal und Forschung erweitern; alle eigenen Generäle auswählbar und Rollen verständlich sichtbar.
- Codex liefert Tests, Frontend-Build, dokumentierten manuellen Ablauf und PR. Der Planungschat aktualisiert nur Anweisungen.

Neue Technologien, Öl/LKWs, Forschungswarteschlange, Generalentlassung, Respec, PvP und Föderation folgen separat.

## Abgeschlossener Auftrag 13, ergänzt am 09.10.2026: Ölwirtschaft, LKWs, Stadtversorgung und verzögerte Ankunft

Status: Vom Nutzer am 09.10.2026 als abgeschlossen bestätigt. Die folgenden Abschnitte dokumentieren den damaligen Auftrag; seine Spezifikation bleibt in CODEX_PROMPT.md beziehungsweise im Git-Verlauf erhalten. Der Planungschat hat keine eigenen Laufzeittests ausgeführt. Neue Zahlen sind vorläufige eigene Balancevorschläge, keine Originalwerte. Verbindliche Nutzerergänzung vom 09.10.2026: Unterwegs befindliche Truppen verbrauchen keine Nahrung aus der Stadt; zusätzlich wählbare Ankunftsverzögerung gegen linear steigenden Ölbedarf. Zusätzliche verbindliche Präzisierung: Alle Einheitentypen kosten bei Bewegung Öl. Verlängerter Hinweg wird im Verhältnis zur normalen Hinreisedauer teurer, Rückweg bleibt normal. Diese Fassung von CODEX_PROMPT.md ersetzt frühere Reiseversorgung, Öl-Nullraten und pauschalen Minutenpreis, auch falls deren Umsetzung bereits begonnen wurde.

### Spielbarer Ablauf und Bestand

Ölverarbeitung erforschen → zivile Raffinerie errichten → Motorisierung erforschen → Fahrzeugfabrik im Militärbereich errichten → LKWs herstellen → zusammen mit Infanterie einen NPC angreifen → begrenzte Nahrung zurückbringen.

Bestehende Generäle, Profile, Bewerberpreise/-zyklen, Forschungsleitung, individuelle Porträts und Postbox bleiben erhalten. Ausgangsschema ist inzwischen 12 einschließlich Nachrichten/Lesestatus. Der Planungschat hat Code gelesen, keine Anwendungstests durchgeführt.

### Forschung und Gebäude

| Inhalt | Voraussetzung | Vorläufige Wirkung |
| --- | --- | --- |
| Ölverarbeitung, maximal Stufe 1 | Universität 1 | Schaltet zivile Ölraffinerie frei |
| Motorisierung, maximal Stufe 1 | Universität 2, Ölverarbeitung 1, Lagerlogistik 1 | Schaltet militärische Fahrzeugfabrik und dortige LKW-Herstellung frei |
| Ölraffinerie | Ölverarbeitung abgeschlossen | 1 Öl/Sekunde je fertiger Gebäudestufe |
| Fahrzeugfabrik | Motorisierung abgeschlossen | Eigene sequenzielle Herstellungsqueue für LKWs |

- Ölverarbeitung kostet 300 Holz/300 Stein und hat 120 Sekunden Grunddauer, Motorisierung 500/500 und 240 Sekunden.
- Universität und Forschungsleitung reduzieren die Grunddauer nach bestehender Formel; Beispiel Motorisierung bei Universität 2/Führung 20: ceil(240 / (1,1 × 1,2)) = 182 Sekunden.
- Neue Technologien sind Freischaltungen, keine zusätzlichen Produktionsfaktoren. Maximal eine abgeschlossene Stufe und jeweils 10 abgeleitete Forschungspunkte.
- Bestehende vier Technologien unverändert. Weiter eine aktive Stadtforschung, keine Queue/Abbruchfunktion.
- Raffinerie nur zivil, Fabrik nur militärisch; keine zusätzlichen Bauplätze. Beide zunächst bestehende Baukosten-/Zeitkurve und Höchststufe.
- Kein Öl als Einstiegskosten, keine Rohöl-Verarbeitungskette. Freischaltungen bleiben nach Universitätsabriss erhalten.
- Öl startet bei 0; Lagerbasis 2000, Raffinerie +250 je Stufe oberhalb 1, Lagerhaus +500 je Stufe, Lagerlogistik wie bei anderen Ressourcen.
- Beispiel Raffinerie 2/Lagerhaus 1/Lagerlogistik 2: floor((2000 + 250 + 500) × 1,10) = 3025 Kapazität ohne kostenlose Vorräte.
- Ölproduktion ab echtem Bauabschluss; Abriss, Investitionsnachweise und Überbestandsregeln erhalten.

### LKW-Herstellung und Mobilmachung

- Je LKW vorläufig 100 Holz/100 Stein, 10 Sekunden Grunddauer geteilt durch Fabrikstufe; kein Öl/Nahrung als einmaliger Herstellungspreis.
- Drei Gruppen je Fabrik, maximal 1000 Einheiten je Gruppe, verschiedene Gebäude parallel. Hungerpause, Ausbau-/Abrisssperren und persistente Abschlüsse wie vorhandene Kasernenqueues.
- Infanterie/Späher bleiben in Kasernen. Fahrzeugfabrik ersetzt keine Kaserne für Bewerber.
- LKW trägt standardmäßig 200 Nahrung, hat keine Kampfkraft und verbraucht bei Stationierung 180 Nahrung/Stunde; unterwegs kein Stadtverbrauch. Infanterie trägt weiter 20.
- Laufender Nahrungsunterhalt und einmalige Mobilmachung mit Öl bleiben getrennt.
- Positive vorläufige Ölraten je Einheit/Feld/einfache Strecke: Infanterie 0,1, Späher 0,2, LKW 1. Distanzfelder d = max(1, ceil(Luftlinie)). Alle neuen Bewegungen einschließlich Aufklärung sind ölpflichtig.
- Normaler ungerundeter Bedarf E für EINE Richtung = d × Summe(Anzahl × positive Typ-Ölrate). Ohne Verzögerung Gesamtöl ceil(2 × E), mit Zusatzzeit gemäß Verhältnisformel unten.
- Beispiel 20 Infanteristen/4 LKWs über 5 Felder: E = 5 × (20 × 0,1 + 4 × 1) = 30 Öl je Richtung, unverzögert 60 Gesamtöl. Vollständig beim Start bezahlen, keine Rückweg-Nachbelastung oder Verlust-Erstattung.
- Grundreisezeit bleibt vorläufig bestehen, keine Wegfindung/Geländekosten. Zusatzverzögerung verlängert nur Hinreise, Rückreise bleibt normal lang.

### Gemischte Farmzüge und Verluste

- Mindestens eine Infanterie beim Start, LKWs optional. Keine reinen LKW-Angriffe, keine Späher im Farmzug; 10.000 Einheiten maximal über alle Typen.
- Generalboni beim Start festschreiben. Infanteriekampf unverändert; LKWs verbessern weder Angriff noch Schutz der Infanterie.
- LKW-Kampfverluste = ceil(LKW-Zahl beim Kampf × Infanterieverluste im Kampf / Infanteriezahl beim Kampf), auf vorhandene LKWs begrenzen. Ohne Infanterieverlust kein LKW-Kampfverlust.
- Bei Ankunft ohne Infanterie, etwa durch historische Verluste vor Versorgungswechsel, fällt Angriff aus; verbliebene LKWs kehren ohne Beute/Kampfbelohnung zurück. Keine neuen Reiseverluste durch Stadtmangel.
- Nach Kampf Traglast aus Überlebenden aller Typen bilden; nur tatsächliche gemeinsame NPC-Nahrung plündern.
- Beispiel ohne Boni 20 Infanteristen/4 LKWs gegen 10 Verteidiger: 5 Infanterie- und 1 LKW-Verlust, verbleibende Kapazität 15 × 20 + 3 × 200 = 900. NPC-Vorrat begrenzt Beute zusätzlich.
- Niederlage bringt keine Beute, aber Überlebende kehren zurück. General überlebt gemäß bisherigen Regeln.
- Nur stationierte fertige Truppen sind nahrungs-/hungerpflichtig. Ab Aktivierung keine Reise-Hungerverluste oder neue hungerbedingte Ladungsreduktion.
- Vor Regelwechsel tatsächlich eingetretene Reise-/Ladungsverluste erhalten; keine Wiederbelebung oder Erstattung.
- Beute erst bei Rückkehr bis freies Heimatlager einlagern, Überlauf wie bisher. Keine Rückgabe verlorener Nahrung an NPC.
- Neue Kampfwertung: NPC-Verluste minus eigene Infanterie- und LKW-Kampfverluste. Beispiel 10 − 5 − 1 = +4 Punkte. Hunger nicht zusätzlich werten.
- General-XP weiterhin 2 je getötetem NPC-Verteidiger, Beispiel 20 XP; keine Erfahrung für Transportmenge.
- Neue Missionsversion; alte Kampf-/Öl-/Zeitsnapshots und historische Berichte der Versionen 1–3 erhalten. Ausnahme: zukünftige laufende Stadtversorgung folgt für alle Missionen der neuen Regel ab Aktivierung.

### Ankunftsverzögerung und typabhängiger proportionaler Ölverbrauch

Verbindliche Präzisierung vom 09.10.2026: Keine pauschale Verzögerungsrate je Kopf/Minute. Mehrkosten aus dem normalen Ölverbrauch der tatsächlich versendeten Gruppe ableiten.

- Im NPC-Angriffs-/Farmdialog zusätzliche ganze Minuten D wählen, Standard 0, vorläufig höchstens 1440. Grundhinreisezeit T und gesamte Hinreise H=T+D getrennt anzeigen.
- Sofortige Abreise und Bindung von General/Truppen. Ankunft = Start + T + D; Rückkehr = Ankunft + T.
- Normaler Ölbedarf E für eine Richtung = Distanzfelder × Summe(Anzahl × positive Typ-Ölrate).
- Hinwegöl = E × (T+D)/T; Rückwegöl = E; Mehrkosten = E × D/T. Alle Zeiten in derselben Einheit, T > 0.
- Gesamtzahlung = ceil(E × (2T+D)/T), erst am Ende auf ganze Öleinheiten aufrunden. Ungerundete Teilbeträge verwenden.
- Nutzerbeispiel T=1 Minute, E=10 Öl und gesamte Hinreise H=10 Minuten: D=9 Zusatzminuten, Hinweg 100 Öl, Rückweg 10 Öl, Gesamt 110. Ankunft nach 10, Rückkehr nach 11 Minuten.
- Eingabe von 10 ZUSATZminuten bedeutet dagegen 11 Minuten Hinreise: 110 Hinweg + 10 Rückweg = 120 Gesamtöl.
- Früheres Zeitbeispiel 1+30 Minuten bleibt: Ankunft nach 31, Rückkehr nach 32 Minuten. Bei E=10 kostet das 310+10=320 Öl.
- Ölverbrauch ist damit abhängig von Typen/Mengen, Strecke und Verhältnis der Reisezeiten. Keine ölfreie Infanterie/Späherbewegung mehr; jede künftige Einheit braucht explizite positive Rate.
- Kein früher Kampf oder Reservieren von NPC-Vorräten; tatsächliche Ankunft bestimmt Regeneration/Kampf/Beute. Keine nachträgliche Umplanung.
- Aufklärung erhält weiterhin keine Zusatzverzögerung, muss aber normalen Hin-/Rückweg bezahlen. Spätere Bewegungsarten verwenden dieselbe Pflicht zu positiven Typ-Raten; PvP nicht vorziehen.
- Vorschau bindet Mengen/Dauer/Regeln, zeigt Hinweg, Rückweg und Gesamtzahlung getrennt; Daten serverseitig berechnen und atomar beim Start speichern.
- Neue Ölregelversion. Laufende Missionen bewahren frühere Zahlungen/Termine, auch wenn sie noch mit Öl-Nullraten oder altem Minutenpreis gestartet wurden. Keine rückwirkenden Forderungen.
- Raffinerie/Forschung bleiben ohne Öl baubar/erreichbar, damit der Einstieg trotz nun ölpflichtiger erster Truppenbewegung möglich bleibt. Keine erfundenen Start-Ölvorräte.

### Nahrung nur für stationierte Truppen

- Unterhalt ausschließlich aus stationiertem lebendem Bestand. Hinreise, Zusatzzeit und Rückreise verursachen keinen Stadt-Nahrungsabzug.
- Kein Ersatzabzug, Reiseproviant, separate Feldversorgung oder Verbrauch von Beutenahrung in dieser Fassung. Ein späteres Proviantsystem wäre separat zu spezifizieren.
- Heimatmangel betrifft nur stationierte kostenpflichtige Einheiten. Unterwegs weiterhin in Gesamtübersichten zeigen, aber aus Versorgungs-/Hungergruppen ausschließen.
- Beispiel 20 Infanteristen/4 LKWs stationiert = 7920 Nahrung/Stunde; nach vollständiger Abreise 0 aus diesem Kontingent. Andere stationierte Truppen bleiben kostenpflichtig.
- Verbrauch ändert sich exakt bei Abreise, Herstellungsabschluss und Rückkehr. Rückkehrer wieder unterhaltspflichtig, keine Nachzahlung für Reisezeit.
- Vor Abreise fällige Ereignisse normal abrechnen. Bei Rückkehr Truppen/Nahrung vor gleichzeitig fälliger Hungerwelle einlagern, dann tatsächlichen Stadtmangel prüfen.
- Vorhandene Schonfrist und Erholung erhalten. Entsenden setzt Mangelzähler nicht sofort zurück; ausreichende verbleibende Versorgung kann reguläre Erholung beginnen.
- Weltweiter gespeicherter Regelwechsel: Vergangenheit mit damaliger Versorgung abrechnen, ab Aktivierung für ALLE reisenden Missionen kein Stadtverbrauch/Hunger. Alte Kampfsnapshots/Öl/Termine bleiben unverändert.
- Historische Regeln ohne Versorgungsscope ausdrücklich als all-living lesen. Neue Regeln als stationed speichern; keine mutierende Umschreibung der Vergangenheit.
- Aktive Mangelzyklen behalten Fristen/Verlustanteile, aber aktuelle Auswahl kosten-/hungerpflichtiger Einheiten folgt dem neuen Scope.
- Keine Rückerstattung, Wiederbelebung oder Auffüllung historischer Ladungsverluste. Journal und Offlineabrechnung wenden Aktivierungsgrenze genau einmal an.

### ENV, Migration und Oberfläche

- UPKEEP_TRUCK_PER_HOUR=180 (stationiert), OIL_INFANTRY_PER_FIELD=0.1, OIL_SCOUT_PER_FIELD=0.2, OIL_TRUCK_PER_FIELD=1 und TRUCK_CARGO_CAPACITY=200.
- MAX_ATTACK_DELAY_MINUTES=1440 (Ganzzahl 0–10080, 0 deaktiviert Verlängerung). OIL_DELAY_PER_UNIT_PER_MINUTE entfernen: Der Verzögerungsbedarf ergibt sich aus Typ-Raten und Reisezeitverhältnis.
- Native/Compose-Weitergabe und zentrale Validierung: Nahrungskosten dürfen 0 sein, ALLE neuen Öl-Typ-Raten müssen positiv 0,001–100.000 mit höchstens drei Nachkommastellen sein.
- Öl-Nullraten und veralteten Minutenpreis in ENV vor Spielstandänderung verständlich abweisen; Betreiberhinweis zur Aktualisierung. Historische gespeicherte Missionen mit alten Werten bleiben lesbar.
- Ölwerte auf feste Tausendstelbasis bringen, Zeitverhältnis rational mit sicheren Ganzzahlen rechnen, nur Gesamtsumme aufrunden.
- Verbrauchsraten und Versorgungsscope über Regelhistorie; Öl/Traglast/Verzögerung laufender Missionen eingefroren. Keine rückwirkende Ölschuld oder Fristenresets.
- Neue Ressource, Einheiten, zwei Forschungsstufen und Migration ab Schema 12 mit Null ergänzen; alte Ressourcen, Queues, Generalporträts, Nachrichten und Lesestatus erhalten.
- Forschungs-/Bau-/Herstellungsvoraussetzungen serverseitig prüfen; Ölzahlung, General/Truppenbindung und Wiederholungsbeleg gemeinsam speichern.
- Bestehendes Journal schützt weiterhin gemeinsamen NPC-Abzug und Beute. Ein großer Offline-Zeitschritt muss dasselbe ergeben wie viele kleine.
- React zeigt Ölwirtschaft, Fabrik/LKW-Produktion, Zusatzminuten/gesamte Hinreise, normale/verlängerte Hinwegkosten, Rückwegkosten, Gesamtöl und Stadtverbrauch vor/nach Abreise. Starttraglast ist keine garantierte Beute; private NPC-Werte bleiben verborgen.
- Postbox zeigt Typmengen, Kampfverluste, Grundzeit/Zusatzminuten, Ankunft/Rückkehr, Ölgrundbedarf/-zuschlag, Einlagerung und Überlauf. Historische Reise-/Ladungsverluste und Lesestatus erhalten; keine neuen Reiseverluste durch Stadtmangel erfinden.
- Abnahme: T=1/E=10/H=10 ergibt Hinweg 100, Rückweg 10, Gesamt 110. Auch D=10/H=11, unterschiedliche Gruppentypen, positive Ölpflicht bei Infanterie/Aufklärung, exakte Bruchrechnung und alte Snapshots prüfen; bestehende Versorgung-/Zeit-/Offline-/Atomaritätstests erhalten.
- Codex führt Tests, Build und vollständigen manuellen Ablauf aus, dokumentiert in docs/LOGISTICS_VALIDATION.md und liefert einen PR. Dieser Planungschat ändert keine Spiellogik.

### Danach

Zunächst Logistikkreislauf, stationären Unterhalt und verzögerte Ankünfte bewerten. Weitere Rohstoffbeute, Handel/Unterstützung, PvP und zusätzliche militärische Technologien einschließlich Flugzeugen/Raketenwerfern separat spezifizieren. Matrix-Föderation bleibt Kernziel; Identitäten, Regeln und Vertrauen benötigen weiterhin eine eigene Etappe.

## Abgeschlossener Auftrag 14 vom 09.10.2026: Ressourcenladung, Betriebsöl und Einsatzreichweite

Status: vom Nutzer am 09.10.2026 als abgeschlossen bestätigt; Implementierungsstand und Nachweise siehe oben. Auftrag13 ist ebenfalls abgeschlossen. Das Verbrauchsmodell ist bestätigt: Betriebsöl wird auf der Reise verbraucht und gibt dadurch Transportplatz frei. Freiwillige Ölladung bleibt normale Ressource. Die folgenden Regeln dokumentieren Auftrag 14; CODEX_PROMPT.md enthält inzwischen den aktuellen Folgeauftrag 15.

### Bestätigte Anforderungen

- Frei wählbare Mengen Holz, Stein, Nahrung und Öl innerhalb von Stadtbestand und gemeinsamer Transportkapazität mitnehmen.
- Gesamtes Betriebsöl für Hin- und Rückweg muss beim Start ebenfalls in die Traglast passen. Alle Einheitentypen bleiben typabhängig ölpflichtig.
- Eigene Ladung, Betriebsöl und Beute getrennt führen. Freiwilliges Öl nicht automatisch verbrennen.
- Verbrauchtes Hinwegöl gibt Platz frei; am Ziel belegen eigene Ladung und Rückwegreserve Platz. Nur der verbleibende Raum steht für Beute zur Verfügung.
- Ohne Verluste:1000 Kapazität−200 eigene Ladung−100 Rückwegöl=700 mögliche Beute am Ziel; beim Start belegen zusätzlich100 Hinwegöl Platz.
- Zusätzliche Verzögerung verlängert nur die Hinfahrt und erhöht deren Ölbedarf proportional. Normaler Rückweg bleibt erhalten.
- Keine Stadtnahrung für reisende Truppen, kein neuer Reiseunterhalt durch freiwillige Nahrungsladung.
- Reichweite ergibt sich aus Truppenmix, Traglast, Ladung, Ölraten und Verzögerung. LKWs kosten selbst Öl.
- Eigene Ladung wird NPCs nicht geschenkt. Geteilte NPC-Nahrungsbeute und Wiederauffüllung erhalten.

### Ergänzende vorläufige Umsetzungsentscheidungen

Die folgenden Regeln schließen Randfälle; sie sind Projekt-Balanceentscheidungen, keine belegten Originalspielwerte.

- Ressourcengewicht jeweils1. Bestehende Truppenkapazitäten konfigurativ übernehmen.
- Normaler exakter Einwegbedarf E; Gesamtstartöl F=ceil(E×(2T+D)/T). Hinweg verbraucht F−E einschließlich Rundungsrest; Rückweg ohne Verluste E. Keine Ölrückerstattung oder erneute Zahlung.
- Verbrauch aus gespeicherten Zeiten und rationalen Mengen ableiten. Anzeige-Rundungen nicht zur Buchung verwenden.
- Nach Kampf Rückwegreserve anhand Überlebender berechnen. Auf ausgeschaltete Einheiten entfallendes Restöl als Kampfverlust buchen. Bilanz: verbrannt+verloren+verbleibend=Startöl.
- Konservative Rückkehrsicherung: Je teilnehmendem Raid-Einheitentyp muss normales Rückwegöl pro Einheit in dessen eigene Traglast passen. Hinwegöl und Güter teilen weiterhin den Frachtraum. Verstoß vor Start verständlich ablehnen; keine Strandungsmechanik.
- Späher behalten0 Güter-/Beutetraglast. Separater reiner Betriebsöltank mit ENV-Default SCOUT_FUEL_CAPACITY=20 je Späher; gesamtes Scout-Startöl muss hineinpassen.
- Priorität nach Verlusten: Rückwegöl, eigene Ladung, neue Beute. Ganzzahlige Güterplätze=floor(Überlebendenkapazität−Rückwegöl).
- Zu große eigene Ladung proportional reduzieren, größte Bruchreste zuerst, Gleichstand Holz/Stein/Nahrung/Öl. Verluste berichten. Niederlage ohne neue Beute; bei vollständigem Truppenverlust gesamte Ladung/Restöl verloren.
- Rückkehr: eigene Ladung vor Beute einlagern, Überlauf nach vorhandenen Regeln separat berichten. Keine Beute-XP/Punkte für eigene Rückfracht.
- Reichweiten-/Kapazitätsprüfung serverseitig identisch zur Vorschau; Spielkommunikation über bestehende WebSocket-Events.
- Konfiguration je Mission speichern. Alte Missionen nach ihren Versionen ohne rückwirkende Fracht oder erneute Zahlung beenden. Ausgangsschema14; nächste freie Version vor Umsetzung prüfen.
- Spieler-/NPC-Buchungen, requestId, Reconnect, Offlinefortschritt und Neustart dürfen keine doppelten Abzüge oder Güter erzeugen.

### Abnahme und weitere Reihenfolge

Die Implementierung und Nachweise zu Auftrag 14 sind unter Implementierungsstand Auftrag 14 und CARGO_VALIDATION.md dokumentiert. Der Planungschat hat keine Anwendungstests ausgeführt.

1. Auftrag14: Fracht, physisches Betriebsöl, Verbrauch, Rückkehr und kapazitätsabhängige Reichweite vollständig implementieren und prüfen.
2. Danach Spielerlieferungen/Versorgung zwischen Städten auf demselben Frachtmodell spezifizieren.
3. Forschung/weitere Militärtechnik, spätere Luft-/Raketenphase und Matrix-Föderation gesondert fortführen.

## Abgeschlossener Auftrag 15 vom 09.10.2026: Fünf Städte, Felderoberung und Gründung

Ersetzt den zuvor geplanten Lieferauftrag. Status: als Prototyp implementiert und geprüft; Nachweise in [MULTICITY_VALIDATION.md](MULTICITY_VALIDATION.md). Vollständige Anweisungen in CODEX_PROMPT.md. Auftrag 14 ist laut Nutzer abgeschlossen.

Nachbesserung vom 12.10.2026: kompakte Feldaktionen und Modals für Aufklärung, Eroberung und Gründung. Eroberung nutzt eine sinnvolle Truppenvorgabe sowie serverseitige Sieg-/Verlustprognose aus der eigenen Aufklärung. Laufende Reisen und veraltete Berichte sind sichtbar. Keine Balanceänderung. Prüfungen: [MULTICITY_VALIDATION.md](MULTICITY_VALIDATION.md).

Weitere UI-Nachbesserung vom 12.10.2026: gestaltete Stadtwahl und gemeinsame Seitenleiste mit Truppenbewegungen, Baufortschritt und Forschung in sämtlichen Ansichten. Kontextaktionen folgen darunter; keine Spielregeländerungen. Nachweise: [SIDEBAR_VALIDATION.md](SIDEBAR_VALIDATION.md).

### Verbindliche Nutzerentscheidungen

- Maximal fünf eigene Städte insgesamt, einschließlich Ausgangsstadt.
- Zwischen eigenen Städten wechseln.
- Für eine neue Stadt zuerst ein freies Feld aufklären und erobern, anschließend gegen Gebühr gründen.
- Verteidigeranzahl variiert; genaue Informationen erst durch Aufklärung.
- Weltkarte bleibt von Anfang an sichtbar.

### Vorläufige Ausgestaltung für die Umsetzung

- Städte haben stabile IDs, eigene Gebäude/zivile und militärische Bauplätze, Lager, Produktion, Truppen, Queues, Versorgung und Bürgermeister. Alle Städte schreiten auch inaktiv/offline fort.
- Generäle, Bewerber, Forschungsstand/eine Forschungsqueue, Postbox und Punkte bleiben spielerweit. Forschung/Rekrutierung aus expliziter Stadt bezahlen. Keine Verdopplung von Generalrollen, Forschungspunkten oder Kandidaten beim Stadtwechsel.
- Auswahl pro Tab; Befehle/Events mit cityId. Keine serverweit globale „aktive Stadt“, die Befehle anderer Tabs umlenkt. Missionen kehren zur gespeicherten originCityId zurück.
- Gründbar sind freie Nicht-Wasser-Felder ohne Stadt/Anspruch. Verteidiger je Feld serverseitig persistent, vorläufig 5–30 Infanteristen über ENV-Min/Max. Nicht bei jeder Aufklärung neu würfeln, nicht öffentlich preisgeben.
- Eigene abgeschlossene Feldaufklärung mit aktueller Feldrevision erforderlich. Bericht nach Scout-Rückkehr verfügbar. Vorläufig keine XP für freie-Feld-Aufklärung.
- Eroberung mit Infanterie, optional LKWs und freiem General; bestehende Öl-/Verzögerungs-/Fracht-/Verlustregeln. Keine Ressourcenbeute. Kampfwertung nur nach bestehenden tatsächlichen Verlust-/Killregeln.
- Vorläufig eine aktive Eroberung oder ein ungenutzter Anspruch je Spieler. Persönlichen Stadtplatz beim Start reservieren, aber Weltfeld erst nach Sieg exklusiv beanspruchen. Städte plus reservierte Plätze niemals über fünf.
- Anspruch nur bei besiegten Verteidigern und mindestens einem überlebenden Infanteristen. Konkurrenz nach Zeit/Missions-ID auflösen; keine Angriffe auf inzwischen beanspruchte Felder.
- Überlebende Feldverteidiger nach Niederlage bleiben gespeichert, vorläufig keine Regeneration. Anspruch nach Sieg 24 Stunden, ENV CITY_CLAIM_TTL_HOURS. Bei Ablauf gespeicherte ursprüngliche Verteidigung wiederherstellen, Revision ändern und Platz freigeben.
- Gründung ab Sieg möglich; Armee kehrt trotzdem in Ausgangsstadt zurück. Keine Teleportation/Stationierung.
- Gründungsgebühr vorläufig je 500 Holz/Stein/Nahrung × (neue Stadtnummer−1), kein zusätzliches Öl: je 500/1000/1500/2000 für Stadt 2/3/4/5. Basiswerte ENV-konfigurierbar; Obergrenze fünf verbindlich.
- Zahlung nur aus gespeicherter Ausgangsstadt der Eroberung, keine gemeinsame Ressourcenkasse. Fehlende Gebühr lässt Anspruch bis Ablauf bestehen.
- Neue Stadt: Standardbauplätze, Sägewerk/Steinbruch/Bauernhof Stufe 1, Ressourcen 0, normale Produktion ab Gründung. Keine Gratisarmee/Generäle/Forschung. Damit ohne vorgezogene Lieferungen spielbar.
- Keine Stadtaufgabe, Eroberung bestehender Spieler-/NPC-Städte, Truppenverlegung oder Lieferungen in diesem Auftrag.

### Technische Abnahme und Reihenfolge

Spieler-/Weltschema versioniert migrieren; bisherige Stadt, Missionen, bezahltes Öl, Zeitpunkte und private Daten bewahren. Weltregister um mehrere Städte je Spieler erweitern. Mehrspielerqueue/Recovery-Journal für Kampf, Anspruch und Gründung nutzen. Neuspielerplatzierung respektiert Ansprüche.

Tests für fünf-Städte-Grenze, Stadtwechsel/mehrere Tabs, lokale Wirtschaft, globale Forschung, Aufklärungsschutz, konkurrierende Eroberungen, Anspruchsablauf, Gebühren und Crash-Recovery. Vollständigen UI-Ablauf prüfen; tatsächliche Ergebnisse in docs/MULTICITY_VALIDATION.md. Planungschat hat keine Anwendungstests ausgeführt.

Reihenfolge: Auftrag 15 Mehrstadt/Eroberung/Gründung → Auftrag 16 Lieferungen zwischen eigenen und fremden Städten → Bündnisse/Versorgung und geregelter Handel. Weitere Militärtechnik und Matrix-Föderation bleiben eigene Schritte.

## Beauftragter Auftrag 16 vom 12.10.2026: Lieferungen, Verlegung und UI-Redesign

Auftrag15 ist laut Nutzer abgeschlossen. Diese Fassung ersetzt die zurückgestellte Lieferplanung, insbesondere deren Generalpflicht. Vollständiger Arbeitsauftrag in CODEX_PROMPT.md; neues UI-Konzept in [UI_CONCEPT_16.md](UI_CONCEPT_16.md). Status: als Prototyp implementiert; Prüfbelege in [LOGISTICS_UI_VALIDATION.md](LOGISTICS_UI_VALIDATION.md).

### Verbindliche Ergänzungen

- Ressourcenlieferungen ohne General möglich; General darf optional begleiten.
- Truppen und Generäle zwischen eigenen Städten dauerhaft transferieren. Nach Ankunft gehören sie zum dortigen Stadtbestand.
- Navigation/Seitenleisten neu gestalten: Funktionen leichter erkennbar und ohne langes Scrollen erreichbar.

### Lieferungen und Verlegung

- Liefern: andere eigene/fremde Stadt derselben Welt, mindestens ein LKW, positive Holz-/Stein-/Nahrungs-/Ölladung. Normale Hin-/Rückfahrt, General optional.
- Gesamtfracht plus Betriebsöl beider Wege muss in LKW-Kapazität passen; separate Güter-/Treibstoffbilanzen aus Auftrag14.
- Nur am Ziel einlagerbare ganze Mengen zustellen. Rest zurück, Heimatüberlauf nach bisherigen Regeln. Kein Tauschhandel oder XP/Punkte.
- Verlegen: andere eigene Stadt, auswählbare stationierte Infanterie/Späher/LKWs und freie Generäle, Einwegfahrt ohne Generalpflicht. Reine Generalverlegung erlaubt.
- Vorläufig keine zusätzliche Ressourcenfracht im Verlegemodus; Ressourcen liefern ist der getrennte Hin-/Rückreiseablauf.
- Einwegöl ceil(exaktem Einwegbedarf), vollständig bei Ankunft verbraucht. Spähertanks und normale Infanterie-/LKW-Traglast korrekt zuordnen; kein kostenloser Rückweg.
- Kein Stadtunterhalt unterwegs, Zielunterhalt ab Stationierung. General im Transit nicht einsetzbar.
- Generäle bleiben einzigartiger gemeinsamer Pool mit tatsächlichem Stadtstandort. Rekrutierung in bezahlender Stadt; Rollen/Einsätze nur bei lokalem Standort. Die freie Verwaltungszuordnung aus Auftrag15 ist historische Regel und für neue Aktionen ersetzt.
- Reine Generalreisen vorläufig abstrakter Diensttransport: Ölrate0,1/Feld/General und reiner Tank20/General, ENV-konfigurierbar. Keine trainierbare Einheit, Kampfkraft oder Güterkapazität. Generalbegleitung mit Einheiten ohne zusätzlichen Ölposten.
- Bürgermeister/Forschungsleiter vor Verlegung freigeben; keine automatische Rolle am Ziel.

### UI-Konzept

- Links beschriftete Navigation: Stadt, Weltkarte, Militär, Logistik, Generäle, Forschung, Postbox.
- Oben kompakter Stadtkopf/Ressourcen, Stadtwahl bleibt erkennbar.
- Rechts Kontextpanel mit Tabs Aktionen/Aktivitäten/Versorgung; Aktionen zuerst, lange Statuslisten separat.
- Mobile Menü-/Aktionsdrawer und feste Kurz-Navigation statt Sidebar unter dem gesamten Inhalt.
- Lieferung und dauerhafte Verlegung klar unterscheidbar. Bestehende Gebäude-/Feldmodals und sämtliche Spielaktionen erhalten.
- Abnahme unter anderem Desktop1366×768, Mobile390×844/320px, Tastatur und200% Zoom. Vollständiges Konzept mit Zuordnung und Abläufen in UI_CONCEPT_16.md.

### Persistenz und Abnahme

Ausgangsschema 16 → Spielerschema 17; Weltschema 4 unverändert. Alte Generalstandorte aus Rollen/Missionen/erster Stadt einmalig rekonstruieren; alte Missionen ohne rückwirkendes Öl erhalten.

Atomare Sender-/Empfänger-/Missionsbuchungen über Weltqueue/Recovery-Journal; innerhalb eines Spielers kanonische Städte gemeinsam ändern. Ankünfte/Unterhalt/Versorgung chronologisch unabhängig von Login-Reihenfolge. Idempotente Requests und deduplizierte Postboxberichte, keine privaten Daten an Unbeteiligte.

Tests für generalfreie Lieferung, Teilannahme, Einwegtransfer, Generalstandorte, Spähertanks, Offlineversorgung, Crash-Recovery, parallele Tabs/Städte und tatsächliche UI-Bedienung. Nachweise in docs/LOGISTICS_UI_VALIDATION.md durch implementierenden Codex. Planung hat keine Anwendungstests ausgeführt.

Danach Bündnisse/Unterstützung, geregelter Tauschhandel und weitere Militärtechnik; Matrix-Föderation bleibt eigenes Kernziel.

## Vertiefte historische Recherche vom 18.10.2026

Ergebnisse, Quellenqualität und Zugriffslücken stehen in [HISTORICAL_RESEARCH_2026-10-18.md](HISTORICAL_RESEARCH_2026-10-18.md). Zusätzliche damalige Verantwortlichen-Interviews und Community-Leitfäden konkretisieren mögliche spätere Funktionen. Dies ist eine Planungsergänzung, kein neuer Implementierungsauftrag; CODEX_PROMPT.md bleibt unverändert.

Folgende Arbeitspakete als Kandidaten genauer spezifizieren:
- Taktische Kampfgrundlage mit Positionen, Zielwahl, Bewegungsbefehlen und reproduzierbarer Auflösung, bevor weitere schwere Einheiten oder Luftfähigkeiten hinzukommen.
- Angriffsarten mit ausdrücklich unterschiedlicher Behandlung von Verteidigung, Beute, Schutz und Besitz.
- Eroberbare Außenfelder und Suchaufträge, getrennt von NPC-Farmen und Stadtgründung.
- Stationierte Bündnisunterstützung mit unverändertem Eigentümer und Rückruf, anschließend koordinierte Angriffe und geregelter Handel.
- Ausbildungsverantwortung und weitere Generalrollen; besondere Generäle, historische Helden, Umschulung und Ausrüstung nur nach eigenem Konzept.
- Bevölkerung/Arbeitskräfte/Gold, Ränge und mögliche getrennte PvP-Wertung als optionale spätere Systeme.

Die Quellen unterscheiden gewöhnliche Offiziere, besondere Generäle und WW2 Heroes. Browser-, regionale und mobile Fassungen nicht zu einem vermeintlich einheitlichen Originalregelsatz vermischen. Original-Schadensformeln, vollständige Einheitenwerte und Forschungsabhängigkeiten sind weiterhin nicht sicher belegt.

Verbindliche Projektentscheidungen bleiben: maximal fünf Städte, kein Stadtunterhalt reisender Truppen, vollständig verbrauchtes bezahltes Betriebsöl, freie Fracht innerhalb der Kapazität und Forschung nach den eigenen versionierten Regeln. Historische Hinweise auf höhere Außenversorgung, andere Stadtgrenzen, Zufallsverluste oder Premiummechaniken ändern diese Entscheidungen nicht.

Vorgeschlagene Reihenfolge: Auftrag 17 → Einführung/Aufgaben und Versorgungsübersicht → Außenfelder als gesondertes Konzept prüfen → Bündnisse/Unterstützung und Handel → PvP-Vorbereitung → taktischer Kampfausbau → Luft/Raketen. Optionale Wirtschaft-/Ausrüstungssysteme separat entscheiden; Matrix-Föderation als eigenen Strang weiterführen.

## Historische Spezifikation Auftrag 17: Forschungsbaum und drei wirksame Erweiterungen

Am 17.10.2026 spezifiziert, inzwischen implementiert und am 19.10.2026 vom Nutzer als abgeschlossen bestätigt. Der nachfolgende Abschnitt bewahrt die Spezifikation; den Implementierungsstand beschreibt „Implementierter Auftrag 17“ weiter unten. [CODEX_PROMPT.md](../CODEX_PROMPT.md) enthält den jeweils aktuellen Folgeauftrag. Der Planungschat hat keine eigenen Laufzeittests ausgeführt.

Auftrag 17 baut den vorhandenen Forschungskatalog aus und ergänzt:
- **Bautechnik** (constructionEngineering): kürzere Arbeitsdauer neuer Bau-/Ausbauaufträge, zivil und militärisch.
- **Ausbildungstechnik** (trainingTechniques): kürzere Arbeitsdauer neuer Ausbildungsgruppen einschließlich LKW-Herstellung.
- **Ladetechnik** (loadingTechniques): größere normale Frachtkapazität für Einheiten; Güter und Betriebsöl teilen sich diesen Platz weiterhin. Späher- und reine General-Diensttransporttanks bleiben unverändert.

### Eigene vorläufige Standardwerte

| Forschung | Forschungsvoraussetzung | Universität | Stufen | Standardwirkung |
| --- | --- | --- | --- | --- |
| Bautechnik | Steinverarbeitung 1 | max(2, Zielstufe) | 1–5 | +5 % Baugeschwindigkeit je Stufe |
| Ausbildungstechnik | keine zusätzliche Forschung | max(2, Zielstufe) | 1–5 | +5 % Ausbildungs-/Herstellungsgeschwindigkeit je Stufe |
| Ladetechnik | Lagerlogistik 1 | max(2, Zielstufe) | 1–5 | +5 % Traglast je Stufe |

Je Zielstufe L kosten die drei neuen Forschungen jeweils 150 × L Holz und Stein, Basisdauer 90 × L Sekunden vor vorhandenem Universitäts-/Forschungsleitungsbonus. Weiterhin 10 Forschungspunkte pro abgeschlossener Stufe, einmal spielerweit. Diese Zahlen und Abhängigkeiten sind Projektvorschläge, keine nachgewiesenen Originalwerte.

Neue Bonus-ENV: RESEARCH_CONSTRUCTION_BONUS_BPS, RESEARCH_TRAINING_BONUS_BPS, RESEARCH_LOADING_BONUS_BPS, jeweils Standard 500 Basispunkte pro Stufe, ganzzahlig 0–2000. Kosten, Zeiten, Grenzen und Voraussetzungen zentral versionieren. Änderungen der Bonusregeln wirken für neu angenommene Aufträge ab gespeichertem Aktivierungszeitpunkt.

Geschwindigkeit = 1 + Bonus × Stufe. Effektive Arbeitsdauer = max(1, ceil(bisherige Arbeitsdauer in ms / Geschwindigkeitsfaktor)). Bei Standardbonus und Stufe 5 werden 60 Sekunden zu 48 Sekunden; +25 % Geschwindigkeit bedeutet 20 % kürzere Dauer.

Traglast zuerst je Typ auf floor(Basiskapazität × Faktor) berechnen, danach mit Mengen summieren. Standardmäßig tragen auf Stufe 5 Infanteristen 25 und LKWs 250 statt 20/200. Größere Frachtkapazität kann die Reichweite erhöhen; Ölpreise und Verbrauch bleiben unverändert.

### Bestandsschutz, Darstellung und Abnahme

- Sechs bestehende Technologien mit IDs, Stufen, Kosten und Effekten bewahren. Lagerlogistik und Ladetechnik getrennt anwenden.
- Ein spielerweiter Wissensstand und ein laufender Forschungsauftrag; Bezahlung/Universität/Forschungsleitung aus der gewählten eigenen Stadt. Alle Städte profitieren zeitpunktgenau.
- Bau-/Ausbildungseffekte bei Annahme festschreiben, auch für wartende Aufträge. Bestehende Arbeitsdauer und Hunger-Restarbeit erhalten.
- Reiseeffekte beim Start festschreiben und bei Kampfverlusten mit denselben Typkapazitäten weiterrechnen. Rückwegöl vor eigener Ladung vor Beute; fremde Empfängerforschung ändert keinen Frachtraum.
- Neue IDs bei Migration auf 0; alte Forschungsregelversionen, Queues, Missionen, Standorte und Punktestände bleiben nutzbar.
- Vorhandene Forschungsseite um neun aktive Technologien, verständliche Voraussetzungen, konkrete Wirkungen und Stadt-/Universitätswahl erweitern. Keine zusätzliche Hauptnavigation und keine kaufbaren Platzhalter.
- Alle Aktionen serverautoritativ über WebSocket, Vorschauwerte prüfen, Zahlung/Änderung idempotent und atomar speichern.
- Gezielte Tests und tatsächliche Browserprüfung für Mehrstadtbetrieb, Zeitfortschritt, Altstände, Öl/Fracht, Hungerpause, Konfigurationswechsel und Mobilansicht. Implementierungsnachweis erst mit ausgeführten Prüfungen in docs/RESEARCH_EXPANSION_VALIDATION.md anlegen.

Nächster Vorschlag nach diesem Auftrag: Einführung/Aufgaben mit einmaligen Belohnungen und stadtübergreifender Versorgungsübersicht. Bündnisse, Handel, PvP-Vorbereitung, Kampfausbau und Luft/Raketen folgen gesondert. Die Matrix-Föderation bleibt ein eigener Strang.

## Historische Recherche vom 16.10.2026: Forschung und weitere Ausbauschritte

Recherche und Abgleich dokumentiert in [RESEARCH_REFERENCE.md](RESEARCH_REFERENCE.md), mit Quellen, Zugriffsbeschränkungen und offenen Fragen. Dies erweitert die Planung, ersetzt nicht Auftrag16 und bestätigt dessen Abschluss nicht.

### Ergebnis zur Forschung

Die historische [Community-Wiki-Liste](https://war2glory.fandom.com/wiki/Technology) benennt19 Forschungsrichtungen. Eine [Spielbeschreibung von MMOGames](https://www.mmogames.com/game/war2-glory/) nennt21 Technologien. Ein vollständiger Originalbaum einschließlich Abhängigkeiten, Stufen, Preisen und Wirkungszahlen ist damit nicht gesichert. Fehlende Namen/Kanten nicht erfinden.

Sinngemäße eigene Übersetzungen der19 gefundenen Themen:
- Wirtschaft: Anbautechniken, Prospektion, Metallurgie, Stahlerzeugung.
- Bau/Ausbildung: Bautechnik, Ausbildungstechniken.
- Logistik: Ladetechnik, Lagertechnik, Plündertechnik, Verbrennungsmotoren.
- Aufklärung/Kampf: Aufklärungstechniken, Feuerkraft, Panzerung, Ballistik, Schwerindustrie, Stadtverteidigung, Reparaturtechnik, Führungstechnik.
- Spätere Luftfahrt: Düsentriebwerke.

Diese Gruppierung ist eigener Entwurf, keine Original-Abhängigkeitsstruktur. Der aktuelle gelesene Forschungskatalog enthält Forstwirtschaft, Steinverarbeitung, Landwirtschaft, Lagerlogistik, Ölverarbeitung und Motorisierung. Bestehende IDs/Level/Queue/Punkte bewahren; Lagertechnik/Ladetechnik nicht als denselben Bonus behandeln.

Der damalige Vorschlag für einen Forschungsauftrag nach Auftrag 16 ist am 17.10.2026 als Auftrag 17 oben und in CODEX_PROMPT.md konkretisiert: versionierter Katalog, explizite Voraussetzungen/Wirkungen und Erweiterung für Bau, Ausbildung und Traglast. Neue Kosten, Stufen und Bonusgrenzen sind vorläufig festgelegt. Forschung bleibt spielerweit und zeitpunktgenau; laufende Missionen/Queues behalten gespeicherte Regeln.

### Fehlende bzw. noch nicht konkret spezifizierte Kandidaten

Historische Textquellen nennen zusätzliche Systeme. Als geplante Kandidaten aufnehmen, nicht als ungeprüft beauftragte Vollkopie:
- Tutorial, Aufbau-/Tages-/Eliteaufgaben und einmalige Belohnungen.
- Bevölkerung, Wohnraum, Moral, Steuern/Gold sowie Rathausverwaltung.
- Stahl und seltene Metalle als mögliche spätere Ressourcenerweiterung.
- Radar/Anmarschwarnung, Stadtbefestigungen und eigener Plünderschutz für Bestände.
- PvP mit Anfängerschutz, Aufklärung und klaren Angriffsarten.
- Taktische Befehle/Zielwahl und zusätzliche Bodeneinheiten; später Luft/See sowie mögliche Fraktionen.
- Generalsausrüstung, Rang-/Fundprogression und spätere Stadtverlegung auf der Weltkarte.

Quellen je Kandidat, Abgleich und Unsicherheiten stehen in RESEARCH_REFERENCE.md. Die verbindliche Grenze von fünf Städten bleibt erhalten. Holz/Stein, Universität und bisherige General-/Logistikregeln nicht ungefragt auf historische Varianten umstellen.

### Video und weitere Reihenfolge

Nutzerreferenz [War 2 Glory Full Gameplay and Review](https://www.youtube.com/watch?v=xu_h6W6ERGM): Seite/Titel/Kanal/Dauer erreichbar; Player lieferte hier auch nach Neuladen keine Gameplaybilder und zeigte keine verfügbaren Untertitel. Keine gesehenen Spielszenen oder Zeitmarken behaupten. Kandidaten sind aus separat recherchierten Textquellen abgeleitet.

Vorschlag nach Auftrag16: Forschungsgrundlage/erste Erweiterung → Tutorial/Aufgaben → Bündnisse/Unterstützung und Handel → PvP-Vorbereitung/Verteidigung → Kampfausbau/Bodentechnik → Luft/Raketen. Bevölkerung, neue Ressourcen, Ausrüstung, Marine und Fraktionen gesondert entscheiden. Matrix-Föderation bleibt eigener Strang, nicht an alle optionalen Systeme koppeln.

## Bestätigte spätere Phase vom 09.10.2026: Luftstreitkräfte, Raketenwerfer und Generalfähigkeiten

Der Nutzer möchte später Flugzeuge und Raketenwerfer sowie zusätzliche Generalfähigkeiten, die Luftvorteile geben. Diese Inhalte sind nicht Teil der aktuellen Umsetzung von Auftrag 13.

- Kampfflugzeuge als echte neue Einheitenmechanik planen. Die bestehende Darstellung von Spähern als Aufklärungsflugzeuge ersetzt diese Anforderung nicht.
- Raketenwerfer als eigene spätere Einheit vorsehen. Bodenangriff, Flugabwehr oder getrennte Varianten bleiben abzustimmen; keine Rolle stillschweigend festlegen.
- Zusätzliche Generalfähigkeiten für Luftvorteile planen. Eigenschaften, Skillkosten, Grenzen und Zusammenspiel mit bestehenden Attributen erst in dieser Phase spezifizieren.
- Forschungsfreischaltungen, passende Militärgebäude, Luft-/Bodenziele, Reichweite, Geschwindigkeit, Konter, Öl, stationären Nahrungsunterhalt und Balance gemeinsam ausarbeiten.
- Noch keine Luftboni aktivieren, Profile neu würfeln, bestehende Skillpunkte verteilen oder leere Platzhaltergebäude implementieren.
- Einheiten-/Technologiedefinitionen erweiterbar halten; spätere Phase vor vollständigem Kampfumbau konkret beauftragen.

## Generalverwaltung und Skillpunkte: Ergänzung vom 28.09.2026

Laut Nutzer sind Generäle bereits angelegt. Diese Angabe bestätigt nicht automatisch alle übrigen Teile von Auftrag 4. Die Generalverwaltung und Skillgrundlage sind mit Auftrag 7 laut Nutzer und Repository-Dokumentation umgesetzt; die Aktivierung wurde mit Auftrag 10 umgesetzt. Rekrutierung und Forschungsleitung sind Gegenstand des beauftragten Auftrags 12. Die Anforderungen aus Abschnitt E des vorherigen Auftrags 4 sind hier festgehalten und im Git-Verlauf von CODEX_PROMPT.md nachlesbar.

### Bestätigte Anforderungen

- Ein Kommandant soll mehrere Generäle besitzen können. Wann weitere Generäle erzeugt werden können, entscheiden wir später.
- Jeder General erhält später durch Kämpfe eigene Erfahrung.
- Erfahrung wird in Skillpunkte umgerechnet, die auf Eigenschaften verteilt werden und deren Bonuswirkungen erhöhen.
- Der Erfahrungsbedarf je zusätzlichem Skillpunkt steigt mit der bereits erreichten Skillpunktzahl.
- Jeder General kann einen eigenen Namen erhalten. Name und Eigenschaften werden in einem Modal bearbeitet.
- Erfahrung, Skillpunkte, Eigenschaften und Einsätze gehören zum jeweiligen General und bleiben dauerhaft gespeichert.
- Führung, Angriff und Verteidigung sind als Eigenschaften bestätigt. Ihre konkreten Bonuswirkungen sind noch offen.
- Als spätere Einsatzrollen sind Truppengeneral, Bürgermeister in einer Stadt und Forschungsgeneral vorgesehen. Die Generalverwaltung soll diese unterschiedlichen Aufgaben ermöglichen.

### Historischer Arbeitsumfang der Aufträge 7–10

Die folgende Liste hält die frühere Reihenfolge fest. Für neue Rekrutierung und Forschungsleitung gilt jetzt Auftrag 12; frühere Zurückstellungen dieser Funktionen sind dadurch überholt.

- Bestehende Generäle verlustfrei als Sammlung mit stabilen IDs verwalten, im Militärbereich anzeigen und für Einsätze auswählen.
- Namen bearbeiten und ein Modal mit Fortschritt, Eigenschaften und vorgesehener Punkteverteilung ergänzen.
- Skillgrundlage ist implementiert. Auftrag 10 aktiviert manuelle Umrechnung, Verteilung und begrenzte Effekte mit den dort ausdrücklich vorläufig festgelegten Regeln.
- Mehrere Generäle mit Testdaten prüfen; keine frei verfügbare Rekrutierung oder zusätzlichen kostenlosen Generäle für bestehende Konten erfinden.
- Bestehende Erfahrung, Level und aktive Einsätze erhalten; Änderungen über WebSocket mit serverseitiger Prüfung und privater JSON-Speicherung.
- Eigenschaften und Einsatzrolle getrennt modellieren. Bürgermeister wird in Auftrag 9 mit führungsabhängiger Nahrungswirkung aktiviert; Forschungsgeneral bleibt später.

### Noch gemeinsam festzulegen

- Startkosten und Verlauf der steigenden Erfahrungskosten; automatische Umrechnung oder bewusster Spielerbefehl.
- Bonuswirkungen der bestätigten Eigenschaften Führung, Angriff und Verteidigung, Grenzen und Zusammenspiel mit Level und Führungskapazität.
- Wirkung dieser Eigenschaften in den Rollen Truppengeneral, Bürgermeister und Forschungsgeneral; Rollenplätze, Voraussetzungen, Wechsel und mögliche gleichzeitige Aufgaben.
- Erfahrungserwerb in zivilen Rollen bleibt offen. Bürgermeister und seine zeitlich korrekte Produktionswirkung werden in Auftrag 9 vorgezogen; Forschungsgeneral bleibt später.
- Rekrutierungsbedingungen, mögliche Anzahlgrenzen und spätere Rücksetzung verteilter Punkte.
- Kampf-Erfahrungsbelohnungen und Verteilung bei mehreren beteiligten Generälen; künftige Rolle von Aufklärungs-Erfahrung.

Technischer Vorschlag für die Kostenbasis: insgesamt erworbene Skillpunkte einschließlich bereits verteilter Punkte. Das Ausgeben freier Punkte soll den nächsten Punkt nicht billiger machen. Insgesamt verdiente und bereits umgerechnete Erfahrung sowie freie und verteilte Skillpunkte werden getrennt nachvollziehbar geführt. Diese Auslegung und alle konkreten Balancewerte sind noch keine einzeln bestätigten Nutzerentscheidungen.

## Geplante Logistik: Traglast, LKWs und Öl

Nutzerergänzung vom 28.09.2026. Typabhängige Traglast ist mit Auftrag 8 eingeführt; Auftrag 9 ergänzt Kapazitätsverlust durch Hunger. Öl/LKWs sind jetzt Gegenstand des beauftragten Auftrags 13. Dessen konkrete Prototypregeln stehen im neuen Abschnitt; die folgenden ursprünglichen Fragen bleiben als Anforderungshistorie erhalten.

### Bestätigte Anforderungen

- Jeder Truppentyp erhält eine eigene Transportkapazität je Einheit. Plünderbare Beute ist durch die verfügbare Transportkapazität der entsandten Truppen begrenzt.
- LKWs sind spätere Transporteinheiten mit hoher Transportkapazität und ohne Kampfkraft. Ihre konkreten Werte sind noch offen.
- Öl wird als weitere Ressource eingeführt. Der neue Gebäudetyp Ölraffinerie produziert Öl.
- Öl wird für die Mobilmachung benötigt; unterschiedliche Truppentypen benötigen unterschiedliche Mengen. Zeitpunkt, Berechnungsgrundlage und konkrete Verbrauchswerte sind noch festzulegen.

### Einordnung in die Entwicklung

- Empfehlung des Planungschats: typabhängige Traglast bereits beim ersten NPC-Farmzug umsetzen. LKWs, Ölraffinerie und Ölverbrauch gemeinsam in einer späteren Etappe für motorisierte Einheiten ergänzen.
- Jetzt bei ohnehin anstehenden Arbeiten Einheitenwerte und Ressourcen erweiterbar halten: Transportkapazität, Kampfkraft und späterer Ölbedarf sind getrennte Größen. Keine unnötige vollständige Umstellung und keine Ölpflicht für bisherige Märsche.
- Lager, Produktion, Baukosten, Forschungswirkungen, WebSocket-Daten und JSON-Speicherung dürfen nicht dauerhaft auf genau drei Ressourcen festgelegt werden. Bestehende Spielstände und Regeln bleiben bei späterer Einführung von Öl erhalten.
- Die Ölraffinerie ist ein Ressourcenproduktionsgebäude und gehört gemäß der bestätigten Bereichstrennung auf zivile Bauplätze, nicht auf Militärbauplätze.
- Die stufenabhängige ressourcenspezifische Lagerwirkung von Produktionsgebäuden soll auch für Öl gelten; das Lagerhaus umfasst später ebenfalls Öl. Konkrete Werte im Öl-Auftrag festlegen.
- Keine zusätzliche Rohöl-Ressource oder Verarbeitungskette erfinden: bislang bestätigt ist nur die Ölproduktion durch Raffinerien.

### Vor dem ersten Farmzug konkret festlegen

- Gesamttraglast ergibt sich aus der Summe: transportfähige Anzahl je Truppentyp × dessen Kapazität. Dieselbe Kapazität darf bei mehreren Beuteressourcen nicht mehrfach genutzt werden.
- Technischer Vorschlag: Beute nach dem Kampf anhand der überlebenden, zum Transport fähigen Truppen begrenzen. Verlust- und Rückkehrregeln müssen vor Umsetzung festlegen, was mit Ladung bei späterem Kapazitätsverlust geschieht.
- Beute darf weder die verfügbare Traglast noch den tatsächlich verfügbaren plünderbaren NPC-Vorrat überschreiten. Ohne Transportkapazität keine Beute.
- In der ersten Nahrungsetappe kann die Nahrung innerhalb dieser beiden Grenzen geladen werden. Ressourcengewichte und Verteilungsprioritäten bei mehreren Beuteressourcen sind später gesondert festzulegen.
- Der Server berechnet die Beute verbindlich. Entnahme aus dem gemeinsamen NPC-Bestand und Zuordnung zur Mission erfolgen konsistent und nur einmal; gleichzeitige Angriffe dürfen denselben Vorrat nicht mehrfach erhalten.
- Beute bleibt während der Rückreise an die Mission gebunden und wird erst bei Rückkehr gutgeschrieben. Volle Heimatlager benötigen die zuvor vereinbarte Überbestandsregel.
- Einsatzdialog und Bericht zeigen Traglast und tatsächliche Ladung. Unaufgeklärte gegnerische Vorräte dürfen dadurch vor dem Angriff nicht offengelegt werden.
- Prüfe gemischte Truppen, fehlende Traglast, Verluste, knappe Vorräte, gleichzeitige Angriffe, Neustart und einmalige Rückkehrgutschrift.

### Vor Einführung von LKWs und Öl konkret festlegen

- Werte, Freischaltung, Herstellungsort, Kosten, Reisegeschwindigkeit und Schutzbedarf von LKWs. Keine Kampfkraft bedeutet nicht Unverwundbarkeit; Regeln für Beschädigung, Verlust oder Erbeutung sind noch offen.
- Ob LKWs beim Transport die Führungskapazität eines Generals belegen und ob unbegleitete Transporte zulässig sind.
- Ölbedarf je Truppentyp und Bedeutung von Mobilmachung: einmalige Kosten beim Entsenden oder eine andere Regel; außerdem Entfernungsabhängigkeit sowie Versorgung von Hin- und Rückweg.
- Ölbedarf zur Mobilmachung ist von dem separat bestätigten laufenden Nahrungsunterhalt zu unterscheiden. Zusätzlicher laufender Ölunterhalt oder Öl als Rekrutierungskosten sind nicht bestätigt.
- Zeitpunkt der Reservierung bzw. Abbuchung, Verhalten bei fehlendem Öl sowie mögliche Rückerstattung bei späterem Abbruch. Der Server muss Doppelverbrauch verhindern und einen begonnenen Einsatz nach Neustart konsistent fortsetzen.
- Raffineriekosten, Ausbaustufen, Produktions- und Lagerwerte sowie ein erreichbarer Einstieg in die Ölwirtschaft. Die erste Raffinerie darf nicht Öl voraussetzen, das ohne sie noch nicht beschafft werden kann.
- Bestehenden Armeen bei einer Migration keine rückwirkenden Ölrechnungen auferlegen. Laufende Einsätze bleiben an ihre beim Start geltenden Regeln gebunden.

## Geplanter Nahrungsunterhalt der Truppen

Aktualisierung vom 09.10.2026: Die folgende Liste beschreibt ältere Planungen. Maßgeblich für neue Umsetzung ist Auftrag 13: Nur stationierte Truppen verbrauchen Nahrung aus der Stadt. Reisende Truppen sind ab gespeichertem Aktivierungszeitpunkt von Stadtverbrauch und Stadthunger ausgenommen; alte Zeiträume werden weiterhin historisch korrekt abgerechnet.

Nutzeranforderung vom 28.09.2026, konkretisiert am 29.09.2026: Truppen gehen nach einer Schonfrist bei Nahrungsmangel verloren. Ein Bürgermeister erhöht anhand von Führung die Nahrungsproduktion. Auftrag 9 ist laut Nutzer am 08.10.2026 abgeschlossen; die implementierten Verbrauchs-, Frist-, Verlust- und Bonuswerte bleiben als Prototypregeln dokumentiert.

### Bestätigte Anforderungen und Berechnung

- Truppen verbrauchen fortlaufend Nahrung. Der Verbrauch pro Einheit und Zeit unterscheidet sich je Truppentyp.
- Der Verbrauch wird regelmäßig verrechnet beziehungsweise als Abzug von der Nahrungsproduktion berücksichtigt. Dies sind zwei mögliche Darstellungen derselben Belastung, keine zwei getrennten Kosten.
- Gesamtverbrauch pro Zeiteinheit = Summe aus versorgter Einheitenanzahl je Truppentyp × dessen Nahrungsbedarf pro Einheit und Zeiteinheit.
- Nahrungsbilanz pro Zeiteinheit = tatsächliche Nahrungsproduktion minus Gesamtverbrauch. Eine negative Bilanz verbraucht vorhandene Vorräte; erfolgreiche Plünderungen sollen dieses Defizit ausgleichen können.
- „Negative Nahrung“ wird hier als negative laufende Bilanz verstanden. Negative Lagerbestände oder Nahrungsschulden sind damit nicht beschlossen.
- Nahrung aus einem Farmzug steht gemäß den bisherigen Regeln erst bei Rückkehr zur Verfügung. Erwartete Beute darf vorher keinen Verbrauch decken.
- Nahrungsunterhalt ist unabhängig vom späteren Ölbedarf zur Mobilmachung. Beide Kostenarten werden getrennt konfiguriert und angezeigt.

### Empfohlene Reihenfolge und noch offene Regeln

- Empfehlung: Datenmodell und Wirtschaftsberechnung beim Lagerausbau vorbereiten; tatsächlichen Nahrungsunterhalt zusammen mit oder unmittelbar nach dem ersten funktionierenden NPC-Farmkreislauf aktivieren. Vor Aktivierung Verbrauchswerte und Verhalten bei leerem Lager festlegen.
- Noch offen: konkrete Verbrauchswerte, Zeiteinheit, kontinuierliche Verrechnung oder feste Intervalle einschließlich Rundung.
- Bestätigte Folge bei anhaltend aufgebrauchter Nahrung: Truppenverluste nach Schonfrist. Auftrag 9 schlägt konkrete Frist und Verlustwellen vor. Keine Nahrungsschulden oder zusätzliche pauschale Kampfschwächung.
- Auftrag 9 versorgt als vorläufige Regel stationierte und marschierende eigene Einheiten aus der Heimatstadt. Spätere Unterstützungstruppen und LKWs benötigen eigene Regeln. Keine doppelte Verrechnung oder unbeabsichtigte Unterhaltsbefreiung durch Entsenden.
- Noch offen: Verbrauchsbeginn bei Ausbildung und Behandlung späterer Verluste, Entlassungen oder Besitzwechsel. Technischer Vorschlag: ausgebildete Einheiten ab tatsächlicher Fertigstellung zählen, Verluste ab dem bestätigten Verlustzeitpunkt.
- Verbrauch, Produktion, Marschzeiten und NPC-Regeneration müssen zusammen einen erreichbaren Versorgungskreislauf ermöglichen. Konkrete Balancewerte werden separat festgelegt.

### Leitplanken für die spätere Codex-Umsetzung

- Zeige Bruttoproduktion, Truppenverbrauch, Nettobilanz und Vorrat getrennt an. Bei negativem Nettoertrag optional die voraussichtliche Restversorgungsdauer anzeigen: Vorrat geteilt durch den Betrag des Nettoverbrauchs, mit Hinweis auf unveränderte aktuelle Raten.
- Berechne den Verbrauch serverseitig auch bei Abwesenheit und Neustart. Browser-Timer oder offene Verbindungen bestimmen keine Kosten.
- Verrechne Ereignisse chronologisch: Produktionsänderung, Ausbildungsabschluss, Truppenverlust, Rückkehr mit Nahrung sowie Erreichen eines leeren oder vollen Lagers. Ein zwischenzeitlich leeres Lager darf nicht durch später eintreffende Beute rückwirkend als versorgt gelten.
- Für unveränderte Raten gilt innerhalb eines Zeitabschnitts: Bestandsänderung = Nettobilanz × verstrichene Zeit in der vereinbarten Zeiteinheit. Lagergrenzen und das spätere Mangelverhalten sind an ihren tatsächlichen Eintrittszeitpunkten anzuwenden.
- Persistiere Verrechnungszeitpunkt und erforderliche Rundungsreste bzw. rechne mit hinreichender Genauigkeit. Häufigere Aktualisierungen, Reconnects oder mehrere Verbindungen dürfen weder zusätzlichen Verbrauch noch kostenlose Nahrung erzeugen.
- Verrechne Unterhalt genau einmal: nicht zugleich als reduzierte Produktion und als zusätzliche volle Abbuchung.
- Aktiviere Unterhalt mit dokumentiertem Startzeitpunkt und versionierter Migration. Bestehende Truppen erhalten keine rückwirkende Rechnung für Zeiten vor Einführung der Regel.
- Zustandsänderungen werden dauerhaft im privaten JSON-Spielstand gespeichert und über WebSocket an berechtigte Verbindungen gemeldet.
- Prüfe verschiedene Truppentypen, positive/null/negative Nettobilanz, Lagergrenzen, chronologische Ratenwechsel, Offlinebetrieb, kleine gegenüber großen Zeitschritten, Neustart und einmalige Beutegutschrift. Tests für Nahrungsmangel folgen den erst noch festzulegenden Regeln.

## Entscheidungen für diesen Prototyp

- Kleine Module; Einstieg ursprünglich ohne Framework- oder Datenbankabhängigkeiten. Die am 28.09.2026 beauftragte Umstellung auf React mit JavaScript/JSX und Vite ist laut Nutzer am 29.09.2026 abgeschlossen. Server und Spielkern bleiben davon unabhängig; keine Datenbankumstellung in diesem Schritt.
- Der Server entscheidet über Regeln, Zeit, Kosten und Zustandsänderungen.
- Reine Spiellogik mit explizitem Zeitparameter als Grundlage für spätere wiederholbare Simulationen.
- Föderation nach dem Matrix-Modell ist gewünscht. Bevorzugter technischer Ansatz: ein versioniertes Spielprotokoll auf Matrix; Machbarkeit in einer eigenen Etappe prüfen. Details in FEDERATION.md.
- Eigene Demo-Wirtschaft. Die Originalregeln von War2Glory wurden nicht vollständig erhoben oder verifiziert.
- MIT-Lizenz für den enthaltenen eigenen Code. Die gewünschte Lizenzpolitik für künftige Community-Beiträge ist noch abzustimmen.

## Bestätigte Ergänzungen vom 27.09.2026

- Die bisherige Entwicklungsreihenfolge bleibt bestehen.
- NPC-Städte sind ein Kernbestandteil: Spieler sollen sie angreifen können, um Nahrung zu farmen.
- Generäle sind ein Kernbestandteil: Sie befehligen Truppen und werden über ein Levelsystem aufgewertet.
- Dezentralisierung soll wie bei Matrix funktionieren; das Matrix-Protokoll darf dafür eingesetzt werden.
- Codex und GitHub werden für die Weiterentwicklung verwendet. Gewähltes Repository: https://github.com/bavxhack/War2glory. Der Nutzer richtet die zusätzliche Codex-Umgebung selbst ein; deren Einrichtung wurde hier nicht überprüft.

## Bestätigte Weltkartenregeln vom 27.09.2026

- Quadratische Felder mit Koordinaten.
- Gelände und Stadtpositionen sind von Anfang an vollständig sichtbar.
- Genaue Informationen zu fremden Städten werden erst in einer späteren Etappe durch Aufklärung zugänglich. Sie dürfen vorher auch nicht in öffentlichen Serverantworten enthalten sein.
- Alle Spieler einer Welt teilen dieselben NPC-Städte und deren Ressourcenbestände.
- Nach späteren Farmangriffen füllen sich diese Bestände allmählich bis zu einer Obergrenze wieder auf.
- Der Weltkartenschritt mit dauerhaften Stadtpositionen, öffentlichen Details und gemeinsamen NPC-Identitäten ist laut aktuellem Projektstand umgesetzt. Auftrag 4 ergänzt erste Truppen/Generäle und NPC-Aufklärung; Kämpfe, Beuteentnahme und aktive Regeneration folgen danach.
- Eine gemeinsame Karte pro Serverwelt dient als Ausgangspunkt. Die spätere Verbindung von Welten über Matrix ist damit noch nicht festgelegt.
- In diesem Planungschat entstehen nur Codex-Anweisungen; die Umsetzung und ihre Prüfungen übernimmt Codex.

## Bestätigte Trennung von Stadt- und Militärbauplätzen vom 28.09.2026

Die Trennung wurde in Auftrag 4 verlangt und wird inzwischen in der README beschrieben; der Nutzer bestätigt den zugehörigen Schritt 1 als umgesetzt.

- Militärgebäude erhalten zusätzliche, eigene Bauplätze, vorzugsweise auf einer zweiten Seite. Auftrag 4 setzt dies als Seite „Militär“ neben „Stadt“ und „Weltkarte“ um.
- Auf Militärbauplätzen dürfen keine Ressourcengebäude stehen. Kaserne und künftige Militärgebäude gehören in den Militärbereich; die bisherigen neun Bauplätze bleiben der zivile Bereich.
- Die Trennung gilt im gespeicherten Spielmodell und in der serverseitigen Bauprüfung, nicht allein in der Darstellung.
- Beide Bereiche gehören zur gleichen Stadt und teilen Ressourcen und Kommandantenpunkte. Bestehende Gebäude, Ausbaustufen und bezahlte Aufträge bleiben bei Migration erhalten.
- Falls bereits militärische Gebäude auf bisherigen Plätzen existieren, werden sie mit ihren Aufträgen verlustfrei auf Militärplätze übernommen; die bisherigen Plätze werden frei.
- Die genaue Zahl der Militärbauplätze ist noch offen. Codex verwendet zunächst eine zentral konfigurierbare, ausdrücklich vorläufige Zahl.
- Als technische Fortführung bleibt für Auftrag 4 die bisherige gemeinsame Bauwarteschlange bestehen. Zusätzliche parallele Bauwarteschlangen sind nicht beschlossen. Die Kasernenausbildung besitzt die im Auftrag vorgesehene eigene Warteschlange.
- Die spätere Zuordnung von Lagerhaus und Universität wird in deren jeweiliger Spezifikation festgelegt.

## Bestätigte Gebäude- und Lageranforderungen vom 27.09.2026

Diese bestätigten Anforderungen sind laut README und Projektstand mit Auftrag 5 als Prototyp umgesetzt. Die folgende ursprüngliche Anforderungsliste bleibt erhalten; vorläufige Zahlen und Grenzfallregeln stehen im Abschnitt „Umgesetzter Auftrag 5“. Der frühere Auftrag ist im Git-Verlauf von CODEX_PROMPT.md nachlesbar.

### Lagerkapazität durch Gebäudeausbau

- Mit höherer Ausbaustufe eines Produktionsgebäudes wächst auch die Lagerkapazität der zugehörigen Ressource: Sägewerk → Holz, Steinbruch → Stein, Bauernhof → Nahrung.
- Lagerkapazität und Produktionsrate sind getrennte Gebäudewirkungen; die bisherige Produktionssteigerung bleibt bestehen.
- Die Kapazität muss künftig pro Ressource betrachtet werden. Konkrete Grundkapazitäten, Beiträge pro Stufe und die Verrechnung mehrerer Gebäude werden vor dieser Etappe abgestimmt.
- Die bisherige feste Lagergrenze ist ein Prototypwert und noch keine Umsetzung dieser Anforderung.

### Neuer Gebäudetyp Lagerhaus

- Ein Lagerhaus erhöht die Lagerkapazität aller Ressourcen.
- Es kann auf einem freien Bauplatz errichtet und über mehrere Stufen ausgebaut werden.
- Höhere Lagerhausstufen erhöhen dessen Kapazitätswirkung.
- Das Lagerhaus erhöht die speicherbare Menge, nicht automatisch die vorhandenen Rohstoffbestände oder deren Produktion.
- Baukosten, Bauzeiten, maximale Stufe, Kapazitätswerte und zulässige Anzahl sind noch festzulegen.

### Gebäudeabriss und Rückerstattung

- Spieler sollen eigene Gebäude später vollständig entfernen und den Bauplatz wieder nutzen können.
- Beim Abriss erhalten sie einen kleinen Anteil der Ressourcen zurück, die bis zur erreichten Gebäudestufe in dieses Gebäude investiert wurden.
- Die Rückerstattung bezieht sich auf die kumulierten Investitionen aus Neubau und abgeschlossenen Ausbaustufen; sie darf nicht allein aus den Kosten der letzten Stufe abgeleitet werden.
- Der genaue Rückerstattungsanteil ist noch nicht festgelegt. Es wird hier kein Prozentsatz vorgegeben.
- Bei der späteren Umsetzung müssen Investitionen je Gebäude und Ressourcenart nachvollziehbar bleiben. Änderungen an Baukosten dürfen keine rückwirkend erfundenen Zahlungen erzeugen. Für Altbestände ohne Investitionshistorie ist eine ausdrücklich dokumentierte Migrationsregel abzustimmen.
- Mit Entfernung eines Gebäudes entfallen auch dessen Produktions- und Kapazitätswirkungen. Ob der Abriss sofort oder nach einer Zeitspanne erfolgt, ist noch offen.
- Vor Umsetzung sind Regeln für volle Lager bzw. Überbestände nach Kapazitätsverlust, die Aufnahme der Rückerstattung und Gebäude mit aktiven oder wartenden Bauaufträgen festzulegen. Bestehende Vorräte dürfen nicht ohne eine abgestimmte Regel stillschweigend verschwinden.
- Abriss und Rückerstattung müssen später serverseitig geprüft, gemeinsam dauerhaft gespeichert und bei wiederholten Befehlen nur einmal ausgeführt werden. Die Oberfläche soll vor Bestätigung den Rückerstattungsbetrag und die Kapazitätsfolgen anzeigen.

Auftrag 5 konkretisiert die Ausbauetappe mit ausdrücklich vorläufigen Arbeitsvorschlägen. Diese ersetzen keine endgültige Abstimmung der Balance und Altbestandsregeln.

## Herkunft des Skillvorschlags und verbleibende Entscheidungen

Der nach Auftrag 7 dokumentierte Vorschlag einer manuellen Umrechnung mit 10 × n XP wird in Auftrag 10 als vorläufiger Regelsatz aufgegriffen. Führung wirkt bereits seit Auftrag 9 beim Bürgermeister; Auftrag 10 ergänzt den Beitrag zugewiesener Punkte und begrenzte militärische Boni.

Noch offen bleiben endgültige Balance, Rücksetzung/Umverteilung und Wirkungen zukünftiger Forschungs-/Waffensysteme. Rekrutierung zusätzlicher Generäle und Forschungsleitung sind mit vorläufigen Regeln in Auftrag 12 umgesetzt. Das aufgehobene militärische Führungslimit wird nicht wiederhergestellt. Die ursprüngliche Vorschlagsfassung bleibt im Git-Verlauf erhalten.

## Bestätigte Forschungsanforderungen vom 27.09.2026

Die ersten Wirtschafts-/Lagerforschungen und der Gebäudetyp Universität sind mit Auftrag 11 als Prototyp umgesetzt. Als Prototyp implementiert; vorläufige Balancewerte bleiben zur Prüfung. Der obige Abschnitt konkretisiert den ersten Prototyp; spätere Freischaltungen und Forschungsgeneral bleiben offen.

### Universität und Forschungsbereiche

- Spieler können in Universitäten Forschungen durchführen.
- Wirtschaftsforschung kann die Förderung bzw. Produktion von Ressourcen erhöhen.
- Lagerforschung kann die Lagerkapazität erhöhen und ergänzt die bereits geplanten Kapazitätswirkungen von Produktionsgebäuden und Lagerhäusern.
- Militärforschung soll später Einfluss auf Waffensysteme und Truppengattungen haben. Welche Technologien neue Systeme freischalten und welche vorhandene Werte verbessern, wird bei deren Spezifikation festgelegt.
- Forschung soll später weitere Gebäudetypen zugänglich machen, die zusätzliche Verbesserungen ermöglichen. Die konkreten Gebäude und Wirkungen sind noch offen.
- Forschung erhöht nicht automatisch bereits vorhandene Ressourcenbestände: Produktionsverbesserungen betreffen den Ertrag, Lagerverbesserungen die speicherbare Menge.

### Vor der Umsetzung abzustimmen

- Auftrag 11 definiert zunächst vier Wirtschafts-/Lagertechnologien. Weitere Technologien, militärische Freischaltungen und deren Abhängigkeiten bleiben abzustimmen.
- Forschungsstufen, Kosten, Dauer und maximale Verbesserungen.
- Universitätsausbau und dessen Einfluss, etwa auf verfügbare Forschungen, Forschungsgeschwindigkeit oder parallele Forschungsplätze.
- Eine oder mehrere gleichzeitig laufende Forschungen, Warteschlange sowie Abbruch- und Rückerstattungsregeln.
- Gültigkeit abgeschlossener Forschung pro Stadt oder für das gesamte Spielerkonto innerhalb einer Welt.
- Auswirkungen eines Universitätsabrisses auf laufende Forschung, abgeschlossene Erkenntnisse und bereits freigeschaltete Gebäude/Einheiten.
- Auftrag 11 schlägt konkrete Faktoren und Rundung für erste Forschung vor. Dies sind vorläufige Prototypregeln; weitere Boni und endgültige Balance bleiben abzustimmen.
- Ob militärische Verbesserungen bereits vorhandene Truppen betreffen und wie Freischaltungen mit Rekrutierung und Gebäudevoraussetzungen zusammenwirken.

### Leitplanken für die spätere Codex-Umsetzung

- Forschungsvoraussetzungen, Kosten, Abschluss und Freischaltungen werden serverseitig geprüft. Eine nur visuell gesperrte Bau- oder Rekrutierungsoption reicht nicht.
- Laufende und abgeschlossene Forschungen werden dauerhaft gespeichert und nach Abwesenheit bzw. Neustart korrekt fortgesetzt oder abgeschlossen. Bereits bezahlte Forschung darf nicht doppelt abgerechnet werden.
- Produktions- und Kapazitätsänderungen gelten ab dem tatsächlichen Forschungsabschluss; Offline-Erträge müssen davor und danach getrennt korrekt berechnet werden.
- Gebäudewirkungen und Forschungswirkungen bleiben nachvollziehbar getrennt. Die Oberfläche soll Voraussetzungen sowie aktuelle und kommende Effekte verständlich anzeigen.
- Forschungsabhängigkeiten dürfen keinen unerreichbaren Einstieg erzeugen; insbesondere muss eine erste Universität ohne die Forschung errichtbar sein, die sie selbst erst ermöglichen würde.
- Forschungsdaten gehören zum privaten Spieler-/Stadtzustand und dürfen nicht ohne eine später festgelegte Berechtigung öffentlich übertragen werden.
- Universität, Forschung, Lagerausbau, weitere Gebäude und das spätere Truppensystem werden vor ihrem jeweiligen Implementierungsauftrag gemeinsam aufeinander abgestimmt.

## Kommandanten-Punktesystem: hohe Priorität

Anforderung vom 27.09.2026: Für jeden Kommandanten soll eine Punktezahl berechnet werden. Gebäude, Forschung, Kämpfe und Niederlagen beeinflussen diesen Wert. Das System soll zeitnah eingeführt werden. Sein Gebäude-Grundsystem wurde in Auftrag 4 eingeführt und wird in der README als implementiert beschrieben; Kampfbeiträge sind mit den Farmzügen eingeführt; Forschungspunkte sind mit Auftrag 11 umgesetzt.

### Umfang und schrittweise Einführung

- Die Punkte gehören zum Kommandanten. Sie sind von Erfahrungspunkten und Leveln einzelner Generäle zu unterscheiden.
- Die Berechnung berücksichtigt getrennt Gebäudeentwicklung, Forschungsfortschritt und bestätigte Kampfergebnisse einschließlich Niederlagen.
- Das Grundsystem kann zuerst mit den bereits vorhandenen Gebäuden eingeführt werden. Forschungs- und Kampfbeiträge werden mit Einführung dieser Spielsysteme angeschlossen. Es dürfen keine nicht gespielten Gefechte oder nicht abgeschlossenen Forschungen erfunden werden.
- Der Spieler soll seine Gesamtpunkte und deren nachvollziehbare Zusammensetzung sehen. Ob Gesamtpunkte öffentlich auf der Weltkarte oder in einer Rangliste erscheinen, ist noch abzustimmen. Private Gebäude-, Forschungs- und Kampfdaten bleiben dabei geschützt.
- Zunächst gilt die Bewertung innerhalb einer Serverwelt. Eine spätere serverübergreifende Wertung benötigt eigene Vertrauensregeln und gehört nicht zu dieser ersten Umsetzung.

### Berechnungsmodell vor der Umsetzung abstimmen

Als Diskussionsgrundlage, noch nicht beschlossen: Gesamtpunkte setzen sich aus Gebäudepunkten, Forschungspunkten und Kampfpunkten zusammen; Niederlagen können innerhalb der Kampfwertung einen Abzug erzeugen. Konkrete Zahlen, Gewichtungen und Abzugsregeln sind noch offen.

- Gebäude: Bewertung nach Typ und erreichter Stufe oder nach nachvollziehbaren Investitionen? Zählen vorhandene Gebäude oder dauerhaft erworbene Bauleistungen? Welche Wirkung haben Abriss, Wiederaufbau und abgebrochene Aufträge?
- Forschung: Bewertung abgeschlossener Technologien und Stufen; laufende Aufträge nicht mit abgeschlossenen Forschungen verwechseln. Gültigkeit pro Stadt oder Konto berücksichtigen, damit dieselbe Forschung nicht mehrfach zählt.
- Kämpfe: Bewertung nach Sieg, Gegnerstärke, erbrachter Leistung oder Verlusten? NPC- und Spielerkämpfe gegebenenfalls unterschiedlich behandeln.
- Niederlagen: Fester oder variabler Einfluss, etwa abhängig von eigenen Verlusten? Verhindern, dass derselbe Verlust ungewollt sowohl über eine Ergebnisstrafe als auch über verlorene Einheiten doppelt abgezogen wird.
- Untergrenze: Darf die Gesamtwertung negativ werden oder gibt es eine Mindestpunktzahl?
- Zeitpunkt, Rundung, Gleichstände sowie eine mögliche spätere Rangliste sind vor dem ausführbaren Codex-Auftrag festzulegen.

### Anforderungen an die spätere Codex-Umsetzung

- Der Server berechnet alle Punkte aus verbindlichen Zuständen und bestätigten Ereignissen. Clients dürfen weder Punkte setzen noch Kampfergebnisse selbst bestätigen.
- Punktregeln werden zentral und versioniert definiert. Die angezeigte Summe muss aus denselben Regeln stammen wie die gespeicherte bzw. abgeleitete Wertung.
- Ergebnisabhängige Beiträge werden anhand stabiler Ereignis-IDs nur einmal verbucht; Wiederverbindung, Wiederholung und Neustart dürfen keine Punkte vervielfachen.
- Punkte, Begründungen und notwendige Ereignisnachweise bleiben im JSON-Speichermodell nachvollziehbar. Speicherung und Wiederherstellung müssen zum zugrunde liegenden Bau-, Forschungs- oder Kampfabschluss konsistent sein.
- Vorhandene Gebäude können gemäß der später vereinbarten Regel als Ausgangsbewertung übernommen werden. Fehlende historische Kampf- oder Forschungsdaten werden nicht geschätzt oder erfunden.
- Änderungen werden über WebSocket an die berechtigten Spieler übertragen. Für private Aufschlüsselungen gelten dieselben Zugriffsgrenzen wie für sonstige private Spielzustände.
- Prüfe später insbesondere Neuberechnung, Migration, Reihenfolge und Wiederholung von Ereignissen, Kontentrennung, Neustart und die vereinbarten Regeln für Abriss sowie Niederlagen.
- Mehrfaches Bauen/Abreißen oder wiederholte Abrechnung desselben Gefechts darf keinen unbeabsichtigten Punktegewinn erzeugen. Regeln gegen gezieltes gegenseitiges Punktefarmen sind mit dem Kampfsystem zu definieren.

## Weitere vorgeschlagene Spielregeln, noch abzustimmen

**NPC-Städte:** Gemeinsame Nutzung und allmähliche Ressourcenregeneration nach dem Farmen sind bestätigt. Stufen, Garnisonen, konkrete Vorratsgrößen und Regenerationsraten bleiben auszugestalten. Farmzüge brauchen Marschzeit, Kampfauswertung, Traglast und Rückkehr. Nahrung wird erst nach erfolgreicher Rückkehr gutgeschrieben. Gleichzeitige Angriffe dürfen denselben Vorrat nicht mehrfach plündern. Weitere Rohstoffe als Beute bleiben eine offene Entscheidung.

**Generäle:** Rekrutierung, Name, Erfahrungspunkte, Level, Attribute und Zuweisung zu einer Armee. Bestätigte Attribute: Führung, Angriff und Verteidigung; deren konkrete Bonusformeln bleiben offen. Bestätigte spätere Einsatzrollen: Truppengeneral, Bürgermeister und Forschungsgeneral. Ein früher vorgeschlagenes militärisches Führungslimit wurde aufgehoben und wird durch Auftrag 12 nicht wieder eingeführt. Ein General kann nur einen aktiven Marsch gleichzeitig befehligen. Erfahrungsbelohnungen werden aus bestätigten Gefechten abgeleitet und nur einmal vergeben. Levelkurve, Obergrenze, Attributpunkte, Verwundung und Niederlagenfolgen sind offen; keine Originalwerte werden behauptet.

**Erster vollständiger PvE-Ablauf:** General zuweisen → Truppen wählen → NPC-Stadt angreifen → Kampfbericht erhalten → mit Nahrung zurückkehren → Erfahrung und möglichen Levelaufstieg anzeigen.

## Noch gemeinsam entscheiden

1. Wie eng soll sich das Spiel an War2Glory orientieren: Setting, Optik, Gebäude, Einheiten, Kampfsystem?
2. Matrix legt die Kartenstruktur nicht fest: unabhängig verwaltete Welten oder eine dauerhaft verbundene Weltkarte?
3. Welche genaue General- und NPC-Mechanik soll aus deiner Erinnerung übernommen werden?

Öffentliche Beschreibungen als Ausgangspunkt zur späteren Anforderungsaufnahme: https://www.browsergames.de/war2/ und https://www.mmogames.com/game/war2-glory/. Diese ersetzen keine vollständige Spezifikation.


### Implementierungsstand Auftrag 11

Der Audit bestätigt verschobene Hungertermine durch vorzeitigen Modulo und Bruchteil-Gleichheit. Gespeicherte nächste Verlustschwellen korrigieren dies; Standards 360/180 Nahrung pro Stunde bleiben erhalten. Reine Spielfunktionen bekommen wirksame Regeln explizit. Weltregelhistorie und Journal trennen alte Offlineintervalle vom Neustartwechsel; aktive Mangelzyklen bewahren ihre Fristen/Verluste. Kartenwerte gelten nur bei Neuanlage, geprüft von kleinen/rechteckigen Karten bis 64×64. Keine automatische Bestandskartenmigration.

Universität und Forstwirtschaft/Steinverarbeitung/Landwirtschaft/Lagerlogistik sind spielbar. Spielerschema 9 erhält Altbestände und ergänzt Stufe 0, ohne historische Leistungen zu erfinden. Forschungspunkte werden abgeleitet. Produktion/Kapazität wechseln erst am Abschluss; Wissen bleibt nach Abriss erhalten. Ein laufender Forschungsauftrag, keine Warteschlange/Rückerstattung oder Forschungsgeneral. Protokoll, Balanceformeln und getestete Abläufe: README, docs/WEBSOCKET.md und docs/UPKEEP_AUDIT.md.

### Implementierungsstand Auftrag 12

Bewerberauswahl mit drei unterschiedlichen gespeicherten Anfangsprofilen, festen Wechselterminen und genau einer Verpflichtung je Pool ist umgesetzt. Dauerhaft gezählte Erwerbe erhöhen Preise nach Basis × k^Exponent. Startgeneral und Altbestände bleiben erhalten. Neue Farmzüge nutzen Grundwerte plus Skills, alte Versionen bleiben unterstützt. Forschungsleitung ist eine exklusive, stadtbezogene Rolle mit beim Start festgeschriebener Geschwindigkeitswirkung. Schema 10 migriert über Schema 9; ENV-/Intervallhistorie, atomare Käufe und privater WebSocket-Transport sind erweitert. Zahlen bleiben vorläufige eigene Balancevorschläge. Prüfbelege und Grenzen stehen in `docs/OFFICERS_VALIDATION.md`.

Nächste Etappe: Forschungsfreischaltungen mit Ölraffinerie, Fahrzeugproduktion und Transport verbinden. Zusätzliche Technologien, Forschungs-XP, Respec, Entlassung/Tod, Forschungswarteschlange, LKWs, Öl, PvP, Bündnisse und Matrix-Föderation wurden in Auftrag 12 nicht umgesetzt. Frühere Abschnitte mit „Forschungsgeneral später“ beschreiben den historischen Stand vor Auftrag 12.

Ergänzung zu Auftrag 12: 20 individuelle, lokal ausgelieferte Generalporträts sind implementiert (10 Frauen, 10 Männer). Dauerhafte serverseitige Zufallszuordnung für Startgeneräle/Bewerber und Übernahme beim Kauf. Schema 11 führt ältere Migrationen über Schema 10 weiter und ergänzt bestehende Figuren einmalig ohne Änderungen ihrer übrigen Daten. Aussehen hat keine Spielwirkung.

### Postbox und Nachrichten (Ergänzung vom 08.10.2026)

Implementiert: zentrale Postbox mit getrennten Nachrichten-/Aufklärungs-/Angriffs-/Gesendet-Bereichen, zehn Einträgen je Seite, Suche, Ungelesen-Filter und Detailansicht. Privates Messaging an andere registrierte Kommandanten derselben Welt, Antworten, dauerhafter Lesestatus und rotes blinkendes Symbol bei ungelesenen Eingängen. Bewegungsreduktion zeigt statisches Rot. Bestehende Militärberichte werden erhalten und in der Postbox dargestellt. Schema 12 führt alle bisherigen Migrationen weiter; historische Berichte beginnen gelesen. Nachrichtenübertragung verwendet den bestehenden WebSocket und atomare Zustellung über das Weltjournal. Fünf Nachrichten je Minute ist eine eigene Prototypgrenze. Nicht umgesetzt: Anhänge, Löschung, Matrix-/weltübergreifendes Messaging. Prüfbelege: docs/MAILBOX_VALIDATION.md.

## Implementierter Auftrag 16

Generalfreie Ressourcenlieferungen an eigene/fremde Städte derselben Welt mit LKW-Rückfahrt, Teilannahme und Rückfracht. Dauerhafte Einwegverlegung von Infanterie/Spähern/LKWs und optional mehreren Generälen in eigene Städte, einschließlich General-only-Diensttransport. Generäle haben eindeutige Standorte; Rollen und neue Einsätze sind ortsgebunden. Kein Handel, Rückruf, Fremdstationieren oder Föderation.

React-Spielrahmen mit sieben Hauptpunkten, kompaktem Stadtkopf und Kontext-Tabs Aktionen/Aktivitäten/Versorgung. Mobile Navigation und native Dialoge nutzen den vorhandenen Transport und Illustrationen. Spielerweite Seiten benennen alle Städte, lokale Seiten die Ausgangsstadt. Migration 16 → 17 und Nachweise stehen in LOGISTICS_UI_VALIDATION.md; historische Auftragsabschnitte beschreiben ihren damaligen Stand.

## Implementierter Auftrag 17

Der versionierte Katalog `research-4-engineering-provisional` umfasst neun wirksame Technologien. Bautechnik, Ausbildungstechnik und Ladetechnik erweitern bestehende Bau-, Ausbildungs- und Frachtpfade. Alle neuen Werte sind eigene vorläufige Balanceentscheidungen. Der historische Quellenstatus in RESEARCH_REFERENCE.md bleibt unverändert.

Ein Wissensstand und ein Forschungsauftrag je Kommandant; Zahlung und Forschungsleitung bleiben ortsgebunden. Neue Arbeitsaufträge speichern Basisdauer, effektive Dauer, Forschungsstufe und Bonusregeln. Neue Missionen speichern effektive Typkapazitäten, einschließlich der Grundlage für spätere Verluste. Kein rückwirkender Bonus auf bezahlte Aufträge, keine veränderten Kampf-, Reisezeit-, Lager- oder Unterhaltsregeln. Validierte serverseitige ENV und gespeicherte Forschungsregelhistorie steuern neue Aufträge ab Neustartzeitpunkt.

Die Forschungsseite gruppiert neun Karten mit Abhängigkeiten, Status, Wirkung, Kosten und Forschungsort. Bauangebote und verbindliche Ausbildungsprüfung erklären den Bonus; Reisevorschauen zeigen Ladetechnik und getrennte Tanks. Schema 17/4 genügt: additive Normalisierung neuer IDs auf 0, bestehende Migrationsketten und Forschungsversionen 1–3 bleiben erhalten. Unbekannte Forschungs-IDs führen zu einem sichtbaren Fehler, ohne die Spielerdatei zurückzusetzen. Ausgeführte Prüfungen: RESEARCH_EXPANSION_VALIDATION.md.

Am 19.10.2026 wurde der Abschluss von Auftrag 17 vom Nutzer bestätigt. Einführung/Aufgaben mit einmaligen Belohnungen und stadtübergreifender Versorgungsübersicht sind inzwischen als Auftrag 18 implementiert; Prüfbelege stehen in TASKS_SUPPLY_VALIDATION.md. Danach Bündnisse/Unterstützung, geregelten Handel und PvP-Vorbereitung konkretisieren. Matrix bleibt ein eigener Entwicklungsstrang.


## Weltkartenansicht: Windrose und Relief

Implementiert: Navigation ausschließlich durch ausdrückliche Bedienelemente (acht Windrosentasten, Zentrierung, Suche und Zoom); kein Verschieben durch Ziehen/Wischen oder globale Pfeiltasten. Die Windrose liegt über der Karte. Größere Felder in kleineren Standardausschnitten (Desktop 5×5, schmal 3×3), volle Kartenbreite, lesbare Koordinaten/Namen und lokale SVG-Grafiken für Gelände und räumlich gezeichnete Stadtminiaturen verbessern die Übersicht. Eigene, fremde und NPC-Städte bleiben zusätzlich durch Text unterscheidbar. Kleine Welten werden innerhalb ihrer gespeicherten Grenzen angezeigt. Die Darstellung ist 2,5D; Serverregeln, Welt-/Spielerschemata, Entfernungsmodell, Erkundung und Spielstände bleiben unverändert. Tatsächlich ausgeführte Prüfungen und Grenzen: WORLD_MAP_VALIDATION.md.


## Auftrag 18: Einführung, Aufgaben und Versorgung aller Städte

Am 19.10.2026 spezifiziert und anschließend implementiert. **Der Planungschat führte keine Tests aus; tatsächlich ausgeführte Implementierungsprüfungen stehen in [TASKS_SUPPLY_VALIDATION.md](TASKS_SUPPLY_VALIDATION.md).** Die historische Arbeitsanweisung zu Auftrag 18 steht im [Git-Verlauf](https://github.com/bavxhack/War2glory/blob/af290a51bd27486ca436aa01bd878f1f85713cfe/CODEX_PROMPT.md). Ausgangspunkt ist der gelesene main-Stand 7cad05dba65a6c52d570331f1b0cddc40f253204 mit abgeschlossener Forschungserweiterung und räumlicher Karte/Windrose.

### Spielbarer Ablauf und Umfang

Ein Kommandant sieht die nächste sinnvolle Aufgabe, führt eine vorhandene Spielaktion aus und holt eine einmalige Belohnung ausdrücklich in einer eigenen Stadt ab. Parallel zeigt eine Übersicht die Versorgung aller bis zu fünf eigenen Städte und öffnet passende vorhandene Bau-, Bürgermeister-, Liefer- oder Verlegungsaktionen.

Unter „Stadt“ werden „Stadtansicht“, „Alle Städte“ und „Aufgaben“ angeboten. Die sieben Hauptnavigationseinträge bleiben erhalten. Desktop erhält eine kompakte Tabelle, mobile Geräte lesbare Karten. Die Einführung bleibt ausblendbar; Bestandsspieler werden nicht in einen Rundgang gezwungen. Die neue Weltkarte einschließlich isometrischer Projektion und Windrose bleibt erhalten.

### Aufgaben und vorläufige Belohnungen

Stabile Aufgaben-IDs und versionierter Katalog; alle Werte sind eigene Projektentscheidungen, keine belegten Originalwerte. H/S/N/Ö bezeichnet Holz, Stein, Nahrung und Öl.

| ID | Ziel | Voraussetzung | H / S / N / Ö |
| --- | --- | --- | --- |
| intro.farm | Bauernhof fertig mindestens Stufe 2 | keine | 100 / 100 / 150 / 0 |
| intro.storage | Lagerhaus fertig mindestens Stufe 1 | intro.farm erfüllt | 100 / 100 / 150 / 0 |
| intro.mayor | Gültig eingesetzter eigener Bürgermeister | intro.farm erfüllt | 50 / 50 / 200 / 0 |
| intro.university | Universität fertig mindestens Stufe 1 | intro.storage erfüllt | 150 / 150 / 100 / 0 |
| intro.research | Eine abgeschlossene Forschungsstufe | intro.university erfüllt | 100 / 100 / 150 / 0 |
| intro.oil | Ölverarbeitung 1 und fertige Ölraffinerie | intro.research erfüllt | 100 / 100 / 100 / 50 |
| intro.training | 10 Infanteristen durch abgeschlossene eigene Ausbildung | intro.oil erfüllt | 100 / 100 / 150 / 50 |
| intro.scout | NPC-Aufklärung zurückgekehrt, Bericht freigegeben | intro.oil erfüllt | 100 / 100 / 150 / 50 |
| intro.raid | Siegreicher Farmzug zurück; positive geplünderte Nahrung tatsächlich eingelagert | intro.training und intro.scout erfüllt | 150 / 150 / 150 / 50 |
| expansion.engineering | Bautechnik, Ausbildungstechnik oder Ladetechnik mindestens Stufe 1 | intro.research erfüllt | 200 / 200 / 200 / 0 |
| expansion.city | Zwei eigene fertig gegründete Städte | intro.raid erfüllt | 200 / 200 / 200 / 0 |
| expansion.supply | Eigene Lieferung hat positive Nahrung in anderer eigener Stadt eingelagert | expansion.city erfüllt | 100 / 100 / 150 / 0 |

Die neun intro-Aufgaben bilden die Einführung; drei Ausbauaufgaben sind freiwillig. Voraussetzungen verlangen Erfüllung, nicht Belohnungsabholung. Vor Freischaltung belegter Fortschritt bleibt erhalten. Die Anleitung erläutert bestehende Zwischenvoraussetzungen und behauptet nicht, zehn Infanteristen genügten gegen jeden NPC.

### Serverseitige Nachweise und einmalige Auszahlung

- Aufgabenfortschritt ist spielerweit. Zustandsziele können anhand vorhandener fertiger Gebäude, Forschungsstände, Rollen und Städte erfüllt werden. Ereignisziele benötigen echte persistierte Abschlussbelege; keine erfundene Historie aus aktuellen Truppenbeständen.
- Fortschritt zählt auch ohne geöffnete Aufgabenansicht und bei Offline-Abrechnung. Bestätigte Ziele bleiben bei späterem Abriss oder Rollenwechsel erhalten.
- Abgeholte Ansprüche bleiben dauerhaft markiert, unabhängig von der begrenzten Request-ID-Historie. Bei Erfüllung werden Katalogversion und Belohnungswerte eingefroren.
- Abholung verlangt eigene Zielstadt, erneute Zeitabrechnung und Platz für die gesamte Belohnung. Reicht eine Kapazität nicht, erfolgt keine Teilgutschrift; der Anspruch bleibt bestehen. Kein Verfall, kein Abschneiden bestehender Überbestände.
- Belohnung, Beleg und Befehlsresultat atomar speichern. Zwei Tabs, verschiedene Request-IDs, Bestätigungsverlust und Neustart dürfen niemals eine zweite Auszahlung ermöglichen.
- Aufgabengutschriften sind keine Farmbeute, Lieferungen keine Ausbildung; Nullannahme zählt nicht als Versorgungserfolg. Keine zusätzlichen Kommandantenpunkte oder General-XP.
- Neue persistente Daten explizit migrieren: beim gelesenen Stand Spielerschema 17 → 18; zwischenzeitlich verwendete Versionsnummern beim Implementieren berücksichtigen. Bestehende Welt- und Spielerzustände erhalten.

### Versorgungsübersicht

Je eigener Stadt Nahrung/Lagergrenze, Produktion, Unterhalt und Netto pro Stunde, stationierte Einheiten, Versorgungsstatus, gegebenenfalls pausierte Ausbildung und Mangelfristen zeigen. Übrige Ressourcen bleiben kompakt zugänglich. Alle Städte werden zum selben Serverzeitpunkt mit bestehenden Kernfunktionen berechnet; globale Forschung und der jeweils richtige Bürgermeister werden berücksichtigt.

Zeit bis leer bei negativer Nettorate = Nahrungsbestand / Betrag der Nettorate pro Sekunde. Anzeige ausdrücklich bei unveränderten Raten; keine vollständige Zukunftssimulation. Bei positiver oder ausgeglichener Bilanz keinen endlichen Leerstand behaupten. Aktive Schonfrist und Verlustwellen stammen aus dem gespeicherten Versorgungssystem, nicht aus einem neu gestarteten UI-Timer.

Gesamtüberschuss ist kein gemeinsames Nahrungslager. Eine unterversorgte Stadt bleibt gefährdet, auch wenn andere Städte Überschüsse haben. Unterwegs befindliche Einheiten verursachen nach aktuellen Regeln keinen Stadtunterhalt. Bekannte eingehende Lieferungen sind noch keine eingelagerten Vorräte.

„Nahrung liefern“, „Bürgermeister verwalten“, „Bauernhof ausbauen“ und „Truppen verlegen“ bereiten vorhandene Aktionen vor; keine automatische Ausführung. Lieferung bleibt ohne General möglich, mit den bisherigen Regeln für LKWs, Fracht, Öl, Reichweite und Teilannahme.

### Abnahme und spätere Schritte

Kritische Prüfungen: neue/bestehende Spieler, idempotente Migration, Ereignisse vor Freischaltung, sichere Auszahlung bei zwei Tabs und Speicherfehlern, Lagergrenzen, Offline-Fortschritt, korrekte Beute-/Liefernachweise sowie stadtweise Versorgung nach Forschung, Ausbildung, Rückkehr und Verlegung. Desktop, mobile Darstellung, Tastatur, Reconnect und unveränderte Windrose prüfen.

Codex dokumentiert tatsächlich ausgeführte Tests und Browsernachweise in docs/TASKS_SUPPLY_VALIDATION.md und aktualisiert README sowie WEBSOCKET. Auftrag 18 ist als Prototyp implementiert. Keine täglichen Aufgaben, neue Währung, automatische Transporte, Kampfregeln oder Föderation in diesem Auftrag. Als danach zu konkretisierende Phase folgen Bündnisse und Unterstützung innerhalb derselben Welt; Handel, PvP und Matrix behalten eigene Aufträge.
