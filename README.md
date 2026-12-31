# War2Glory-Klon – Open-Source-Browserstrategiespiel

![Illustration mit Panzer und Infanterie vor einer Industriestadt im Zweiten Weltkrieg](docs/images/war2glory-header.jpg)

Dieses Repository entwickelt einen **inoffiziellen War2Glory-Klon**. Ziel ist eine spielbare Nachbildung der Kernmechaniken des im Zweiten Weltkrieg angesiedelten Browserspiels War2Glory, die du auf einem eigenen Server betreiben kannst. Die Neuimplementierung in JavaScript entsteht Schritt für Schritt. Sie verwendet eine eigene Oberfläche und eigene Illustrationen. Der Projektcode steht unter der MIT-Lizenz.

## Wie die War2Glory-Nachbildung entsteht

Im Mittelpunkt steht der Spielablauf aus Stadtaufbau, Rohstoffwirtschaft und militärischer Planung. Du baust Gebäude aus, bildest Truppen aus, entwickelst Generäle und koordinierst deine Städte über eine gemeinsame Weltkarte. Dokumentierte Spielmechaniken und verfügbare Referenzen dienen als Grundlage für die Umsetzung. Wo Originalwerte nicht belegt sind, dokumentiert das Projekt die eigenen Werte als vorläufige Vorschläge. Der aktuelle Stand ist ein spielbarer Entwicklungsprototyp.

## Was bereits spielbar ist

- **Stadtaufbau und Rohstoffe** – Gebäude errichten und ausbauen, Lagerkapazitäten erhöhen und Holz, Stein, Nahrung und Öl verwalten.
- **Weltkarte und Stadterweiterung** – Die isometrische Karte erkunden, Felder aufklären und weitere Städte gründen.
- **Truppen, Generäle und Forschung** – Einheiten ausbilden, Generäle mit Erfahrung entwickeln und Technologien an der Universität erforschen.
- **NPC-Einsätze und Truppenversorgung** – NPC-Städte für Nahrung angreifen, Beute zurückbringen und den Nahrungsbedarf stationierter Truppen einplanen.
- **Logistik und Bündnisse** – Rohstoffe liefern, Truppen zwischen eigenen Städten verlegen und mit Zustimmung Infanterie bei Verbündeten stationieren. Bündnisse bieten Rollen, Nachrichten und einen internen Chat.

PvP zwischen Spielern und der Austausch zwischen eigenständig betriebenen Servern sind geplant. Die Entwicklungsziele und der jeweilige Funktionsstand stehen im [Projektplan](docs/PROJECT.md).

Wer den War2Glory-Klon ausprobieren oder weiterentwickeln möchte, findet die Voraussetzungen, Befehle und Docker-Optionen unter [Starten](#starten).

**Weiterentwicklung mit Codex:** Der Startauftrag steht in [CODEX_PROMPT.md](CODEX_PROMPT.md). Projektregeln stehen in [AGENTS.md](AGENTS.md).

## Screenshots aus dem War2Glory-Klon

### Stadtaufbau

![Stadtansicht mit Gebäuden, Bauplätzen und Rohstoffleiste](docs/screenshots/20/nach1440Stadt.jpg)

| Isometrische Weltkarte | Bündnisübersicht |
| --- | --- |
| [![Weltkarte mit Städten und Windrose](docs/screenshots/20/nach1440Weltkarte.jpg)](docs/screenshots/20/nach1440Weltkarte.jpg) | [![Bündnisübersicht mit Mitgliedern und internem Chat](docs/screenshots/20/nach1440Bündnis.jpg)](docs/screenshots/20/nach1440Bündnis.jpg) |

| Stadtansicht auf dem Smartphone | Bündnisangebot auf dem Smartphone |
| --- | --- |
| [![Mobile Stadtansicht mit sichtbaren Ausbauaktionen](docs/screenshots/20/nach390Stadt.jpg)](docs/screenshots/20/nach390Stadt.jpg) | [![Mobiles Unterstützungsangebot mit Nahrungsbilanz](docs/screenshots/20/aufnahme390.jpg)](docs/screenshots/20/aufnahme390.jpg) |

Weitere Ansichten und Vorher-Nachher-Vergleiche findest du in der [Design-Dokumentation](docs/DESIGN_20_VALIDATION.md).

## Direkter Tauschhandel

Zwei Kommandanten derselben Welt können ohne Bündnis Holz, Stein, Nahrung und Öl direkt tauschen. Beide Seiten stellen eigene LKW. Erst bei gemeinsamer Ankunft erhält jede Stadt die vereinbarte Gegenware. Passt eine Ladung nicht vollständig ins Lager, kehren beide unvertauscht zurück. Das Betriebsöl ist verbraucht. Übersteigt die Rückladung am Heimatort den freien Lagerplatz, verfällt der Überschuss.

1. Starte die Welt und melde dich in zwei unabhängigen Browsersitzungen mit unterschiedlichen Konten an. Beide Städte brauchen freie LKW, ausreichend Ware und Betriebsöl sowie Platz für die empfangene Ware. LKW werden in der Fahrzeugfabrik ausgebildet.
2. Öffne in der ersten Sitzung **Logistik → Handel** oder **Handel anbieten** auf der Weltkarte. Wähle die andere Stadt und gib die Mengen ein, etwa 300 Holz gegen 200 Nahrung. Warte auf die eigene Vorschau und wähle **Verbindlich anbieten**. Die Fahrt kann später auch dann starten, wenn du offline bist.
3. Öffne in der zweiten Sitzung **Logistik → Handel → Eingang** und wechsle bei Bedarf zur Zielstadt. Wähle die eigenen LKW, prüfe die Vorschau und klicke **Annehmen und beide Fahrten starten**.
4. Verfolge beide Fahrten unter **Unterwegs**. Nach der Heimkehr zeigen die **Handelsberichte** in Logistik und Postbox das Ergebnis, die eigene Rückladung und Verluste.

Die vorläufigen Standardwerte sind `TRADE_OFFER_TTL_HOURS=24` (1–168 Stunden) und `TRADE_MAX_OPEN_PER_PLAYER=10` (1–100). Das Limit gilt für ausgehende Angebote über alle eigenen Städte. Zwischen denselben Kommandanten ist je Richtung ein offenes Angebot möglich. Welt 7 ergänzt das Handelsregister, Spielerschema 18 bleibt gültig. [Tests und Screenshots](docs/TRADE_VALIDATION.md).

## Kommandantur und Unterstützung

Die [Bildvergleiche](docs/DESIGN_20_VALIDATION.md) zeigen Stadt, Karte, Logistik und Bündnis. Ausbau erfolgt direkt am Grundstück. Preise und Bauzeit bleiben sichtbar, Details und Abriss liegen unter **Mehr**.

Unter **Bündnis → Mitglieder** eine andere Mitgliedsstadt auswählen und **Unterstützung anbieten**. Auch Feldkarte und **Logistik → Unterstützung** öffnen die Planung. Der Gastgeber prüft die Nahrungsbilanz und erlaubt die Aufnahme. Der Absender bezahlt erst beim Entsenden das Öl für beide Wege. Stationierte Infanterie gehört weiterhin dem Absender. Beide Seiten können die Rückreise veranlassen. Hunger kann Gäste töten. Der Abschlussbericht steht in der Postbox. Keine Verteidigungswirkung, kein Handel oder PvP.

Seit Welt 6 führt das [Einsatzregister](docs/ALLIANCE_SUPPORT_VALIDATION.md), Spieler bleiben bei Schema 18. Vor dem ersten Start das gesamte Weltverzeichnis einschließlich eines etwaigen Journals sichern. Ein Server ohne Migration auf Welt 7 kann aktuelle Spielstände nicht laden.

## Direkte Bedienung (Zwischenauftrag 18a)

Gebäudekarten bieten Ausbau und Baukatalog direkt an; Universität und Ausbildungsgebäude öffnen die passende Planung. Forschung, Einsätze, Rekrutierung, XP-Kauf, Verteilung und Transporte laden vorhandene Servervorschauen automatisch. Preise, Quelle/Ziel und der bewusste Start liegen zusammen. Es gibt keinen verpflichtenden allgemeinen Aktionen-Dialog mehr.

Generäle besitzen sichtbare Reiter für Verwaltung/Rekrutierung und getrennte Detailbereiche. Die Feldkarte erscheint sofort bei Auswahl; Projektion, Maßstab und Windrose bleiben erhalten. Versorgungshilfe richtet Lieferungen **hierher**, Verlegungen **von hier**. Aufgaben zeigen die Belohnungszielstadt vor der direkten Einzelabholung. Aktivitäten sind vollständig nach Stadt, Gebäude und Typ filterbar. Echte Entwürfe erhalten gezielten Schutz; Suchfilter zählen nicht als Spielauftrag.

18a behielt Spielerschema **18**, Weltschema **4** und alle damaligen Spielregeln bei; Auftrag 19 ergänzt Welt 5. Die zusätzliche private Aktivitätenprojektion enthält ausschließlich eigene Queues/Reisemetadaten. Tatsächlich ausgeführte Vorher-/Nachher-Prüfungen, Browsernachweise und Grenzen: [UX_REFACTOR_18A_VALIDATION.md](docs/UX_REFACTOR_18A_VALIDATION.md). Frühere Beschreibungen des rechten Aktionenpanels dokumentieren den historischen Stand. Auftrag 19 ist im folgenden Abschnitt dokumentiert.

## Lokale Bündnisse (Auftrag 19)

Die Bündnisoberfläche gliedert sich in Übersicht, Mitglieder, Chat, Verwaltung und Entdecken. Die kompakte Übersicht führt bei größeren Bündnissen zur vollständigen Mitgliederliste; interne Bereichswechsel behalten Entwürfe. Gestaltung und tatsächliche Prüfungen vom 26.11.2026: [ALLIANCE_OVERVIEW_VALIDATION.md](docs/ALLIANCE_OVERVIEW_VALIDATION.md).

**Bündnis** ist der achte Hauptbereich (mobil unter „Mehr“). Aus einer ausdrücklich gewählten eigenen Stadt gründen, Kommandanten einladen, Einladung annehmen, intern chatten und Mitgliedsstädte im bestehenden Lieferformular versorgen. Anführer/Offiziere verwalten Einladungen, Beschreibung und interne Mitteilung; nur der Anführer ändert Rollen und überträgt die Führung. Auflösung nur durch den letzten Anführer. Mitgliedschaft gilt für den Kommandanten und alle seine Städte, ohne fremde Eigentumsrechte oder Spielboni.

Mit Auftrag 19 galt Welt **5**, Spieler weiterhin **18**. Autoritativer Bündnisbestand im Weltspielstand, gemeinsame Journaltransaktion für Gründung und einmalige Stadtzahlung. Eigene vorläufige Standards: 1000 Holz/1000 Stein, 20 Mitglieder, Einladungen 168 Stunden. `ALLIANCE_CREATE_WOOD`, `ALLIANCE_CREATE_STONE`, `ALLIANCE_MAX_MEMBERS`, `ALLIANCE_INVITE_TTL_HOURS` sind zentral validiert und über Compose konfigurierbar. Bestehende Mitgliederlimits/Einladungstermine bleiben unverändert. Chat letzte 200 Beiträge, Verwaltungsprotokoll letzte 100; normale Wiederholungsbelege 30 Tage, Gründungsbelege dauerhaft. Keine Unterstützungstruppen oder Föderation.

Anführer und Offiziere können in der Bündnisverwaltung ein Bild hochladen oder entfernen. Es erscheint im Profil, Verzeichnis, an Einladungen, in der Navigation und bei Bündnisstädten auf der Karte. Erlaubt sind statische PNG/JPEG/WebP bis 2 MiB und 2048×2048 Pixel; der Server prüft und erzeugt ein 256×256-WebP ohne Originalmetadaten. Rechte, Versionen, dauerhafte Versuchsgrenzen sowie begrenzte Upload- und Decoderressourcen schützen die Verarbeitung. Details und tatsächliche Tests: [ALLIANCE_IMAGES_VALIDATION.md](docs/ALLIANCE_IMAGES_VALIDATION.md).

Tatsächliche Tests, Rechte, Migration, Recovery und Grenzen: [ALLIANCES_VALIDATION.md](docs/ALLIANCES_VALIDATION.md).

## Einführung, Aufgaben und Versorgung (Auftrag 18)

Unter **Stadt → Aufgaben** stehen neun einmalige Einführungsaufgaben und drei freiwillige Ausbauaufgaben. Eine vorhandene Spielaktion ausführen, bestätigten Fortschritt sehen und die Belohnung ausdrücklich in einer eigenen Stadt abholen. Erfüllung schaltet Folgeschritte unabhängig von der Abholung frei. Volle Lager verhindern die gesamte Auszahlung, ohne den Anspruch zu löschen. Aufgaben vergeben keine Kommandantenpunkte oder General-XP. Alle Belohnungen sind eigene vorläufige Projektwerte.

**Stadt → Alle Städte** zeigt getrennte Nahrungslager, Produktion, Truppenunterhalt und Netto pro Stunde sowie Schonfrist, Verlustwelle und Erholung je Stadt. Die Prognose gilt bei unveränderten Raten; ein Überschuss versorgt andere Städte nicht automatisch. Direkthilfe öffnet bestehende Bau-, Bürgermeister-, Liefer- und Verlegungsansichten. Lieferhilfe öffnet das Formular mit der betroffenen Stadt als Ziel; die Ausgangsstadt steht ausdrücklich im Formular. Es wird nichts automatisch versendet.

Auftrag 18 führte **Spielerschema 18 / Weltschema 4** ein; aktuell gilt Welt 7 (Bündnisse, Unterstützung und Handel), neun Forschungen und isometrische Weltkarte mit Windrose. Migration 17 → 18 übernimmt belegbare Zustandsziele und gespeicherte Rückkehr-/Lieferbelege. Ohne Ausbildungsbelege zählt Ausbildung erst ab Aktivierung; Truppenbestände werden nicht als historische Ausbildung gewertet. Aufgaben und dauerhafte Abholbelege überstehen Stadtwechsel, Offline-Abrechnung und Neustarts. Bestehende Abschnitte zu früheren Schemata dokumentieren die Entwicklungsgeschichte. Aktueller Unterhalt betrifft ausschließlich stationierte Truppen nach dem gespeicherten Regelsatz.

Prüfungen und Grenzen: [TASKS_SUPPLY_VALIDATION.md](docs/TASKS_SUPPLY_VALIDATION.md).

## Sichtbare Gebäudeentwicklung

Alle acht Gebäudetypen besitzen zehn eigene Bilder für Stufe 1–10: Sägewerk, Steinbruch, Bauernhof, Lagerhaus, Universität, Ölraffinerie, Kaserne und Fahrzeugfabrik. Kleine Hütten und Werkstätten wachsen mit jedem Ausbau zu stattlichen Gebäuden und Anlagen. Bauplätze, Gebäudeauswahl, Forschung und Abrissvorschau zeigen die tatsächlich abgeschlossene Stufe; Neubauangebote beginnen mit Stufe 1. Die Bilddateien werden lokal ausgeliefert. Herkunft und Zuordnung stehen in [apps/client/assets/README.md](apps/client/assets/README.md).

## Lieferungen, dauerhafte Verlegung und Spielrahmen (Auftrag 16)

Die Hauptnavigation führt zu Stadt, Weltkarte, Militär, Logistik, Generälen, Forschung, Postbox und Bündnis. Aktivitäten öffnen eine eigene Übersicht. Der Nahrungsbestand führt zur Versorgung. Auf kleinen Bildschirmen öffnen sichtbare Menü-/Aktionsbuttons Dialoge. Ressourcen zeigen kompakte Bestände/Kapazitäten und öffnen ihre Details per Klick oder Tastatur. Ungesendete Stadtaktionen werden beim Stadtwechsel ausdrücklich verworfen; die Auswahl bleibt je Tab erhalten.

**Ressourcen liefern:** Andere eigene oder fremde Stadt dieser Welt, mindestens ein LKW, positive Güterladung und optional ein freier General der Ausgangsstadt. Ladung und Hin-/Rückwegöl werden einmalig abgebucht. Am Ziel passende Mengen zustellen; Rest fährt zurück. Nur freiwillige Ölladung wird zugestellt. Keine Reiseversorgung, Kämpfe oder XP. LKWs und Begleiter kommen in ihre Ausgangsstadt zurück.

**Truppen & Generäle verlegen:** Andere eigene Stadt, stationierte Infanterie/Späher/LKWs und/oder mehrere freie Generäle. Einwegöl, normale Reisezeit, keine Güterfracht oder Rückfahrt. Ab Ankunft gehören die Truppen zum Zielbestand und verbrauchen dort Nahrung. Auch reine Späher- und Generalreisen sind möglich. Vorläufige General-only-Diensttransportwerte: 0,1 Öl/Feld/General, 20 Tankplätze/General; über `GENERAL_TRANSFER_OIL_PER_FIELD` und `GENERAL_TRANSFER_FUEL_CAPACITY` konfigurierbar. Diese Werte sind eigene Balancevorschläge.

Spielerschema **17** ergänzt tatsächliche Generalstandorte. Bürgermeister, laufende Forschungsleitung und historische Missionsgeneräle behalten den eindeutig zugeordneten Ort; freie Generäle starten in der ersten Stadt. Unklare unbeschäftigte Forschungsleitung wird sichtbar freigegeben. Neue Rollen und Einsätze prüfen den Standort. Welt bleibt Schema 4. Beide Reisemodi verwenden Weltqueue, chronologische Abrechnung und Recovery-Journal auch über zwei Spielerdateien. Ausgeführte Prüfungen: [LOGISTICS_UI_VALIDATION.md](docs/LOGISTICS_UI_VALIDATION.md).

## Mehrstadtbetrieb und Feldgründung (Auftrag 15)

Bis zu fünf eigene Städte mit getrennten Gebäuden, Lagern, Produktion, Truppen, Bau-/Ausbildungsqueues, Versorgung und Bürgermeistern. Der Stadtwähler speichert die Auswahl je Tab; jeder Stadtbefehl nennt eine geprüfte `cityId`. Auch nicht ausgewählte Städte schreiten fort. Generäle, Bewerber/Erwerbszähler, Forschung mit einer Queue, Postbox und Punkte bleiben spielerweit. Forschung und Rekrutierung werden aus der expliziten Stadt bezahlt; Forschung wirkt ab Abschluss in allen Städten.

Neue Stadt: freies Nicht-Wasser-Feld aufklären → Rückkehrbericht mit Verteidigung/Revision → mit Infanterie und optional LKWs erobern → eigenen Anspruch nutzen → Gründungsgebühr bezahlen. Feldverteidigung bleibt gespeichert, hat vorläufig 5–30 Infanteristen und regeneriert nicht. Aufklärung gibt keine XP; Eroberung keine Beute. Öl, eigene Ladung und Kampfverluste folgen Auftrag 14. Armeen kehren immer in ihre Ausgangsstadt zurück, auch wenn bereits gegründet wurde.

Ein Eroberungszug oder ungenutzter Anspruch reserviert einen persönlichen Stadtplatz. Anspruch nach Sieg vorläufig 24 Stunden; bei Ablauf kehrt das ursprüngliche Feldkontingent zurück. Gründung kostet aus der Ausgangsstadt je 500/1000/1500/2000 Holz, Stein und Nahrung für Stadt 2/3/4/5. Neue Städte starten mit drei Produktionsgebäuden Stufe 1 und Ressourcen 0, ohne zusätzliche Generäle oder Truppen. Zahlen sind eigene vorläufige Balancewerte; die Grenze von fünf Städten ist verbindlich.

Spielerschema 16 / Weltschema 4 migrieren bestehende Daten. `cities` ist der einzige gespeicherte Stadtbestand; vorhandene Stadt-ID und Position bleiben erhalten. Historische Missionen erhalten `originCityId` ohne Änderungen an Fracht, Bezahlung oder Terminen. ENV, Protokoll, ausgeführte Prüfungen und Grenzen: [MULTICITY_VALIDATION.md](docs/MULTICITY_VALIDATION.md). Lieferungen und dauerhafte Verlegungen sind mit Auftrag 16 implementiert (siehe oben).

## Ressourcenladung und Betriebsöl (Auftrag 14)

Neue NPC-Einsätze nutzen eine gemeinsame Kapazität für eigene Holz-/Stein-/Nahrungs-/Ölladung und das gesamte beim Start bezahlte Betriebsöl. Jede Ressourceneinheit wiegt vorläufig einen Platz. Freiwilliges Öl bleibt Güterladung; nur Betriebsöl wird verbrannt. Nahrung erzeugt keinen Reiseunterhalt. Vorschau und Start prüfen dieselben Bestände, Truppen, Generalversion, Reichweitenbedingungen und Regeln.

Bei exaktem Einwegbedarf E und Gesamtzahlung F = ceil(E × (2T+D)/T) verbraucht der Hinweg F−E einschließlich Rundungsrest, am Ziel bleiben E. Kampfverluste verlieren ihren Anteil an der Rückwegreserve; überlebende Einheiten verbrauchen die verbleibende Reserve auf normalem Rückweg vollständig. Kein Refund oder zweiter Stadtabzug. Jede beteiligte Raid-Einheit muss ihre eigene normale Rückwegreserve tragen können. Späher behalten Gütertraglast 0, erhalten ausschließlich Betriebsöltanks (vorläufig 20 je Späher, `SCOUT_FUEL_CAPACITY`).

Nach Kampf: Rückwegöl vor eigener Ladung vor neuer Beute. Güterplätze sind floor(Überlebendenkapazität − Rückwegöl); zu große eigene Ladung wird proportional mit stabilen Restplatzregeln gekürzt. Beispiel 20 Infanteristen/4 LKW, fünf Felder: 1200 Traglast/60 Startöl; nach 5 Infanterie-/1 LKW-Verlust bleiben 900 Traglast, 22,5 Rückwegöl und 877 Güterplätze. Bei 300 eigener Ladung sind höchstens 577 neue Nahrung möglich. Rückkehr lagert eigene Güter je Ressource zuerst ein, dann Beute; Verluste und Überläufe werden getrennt berichtet.

Spielerschema 15 führt die gesamte Kette über Schema 14 weiter. Alte Einsätze erhalten keine rückwirkende Fracht, Reichweitensperre oder Ölzahlung. Neue Missionsversionen sind `npc-pve-5-cargo-provisional` und `npc-scout-3-cargo-provisional`. Prüfbelege und Grenzen: [CARGO_VALIDATION.md](docs/CARGO_VALIDATION.md). Spielerlieferungen sind mit Auftrag 16 implementiert; Tauschhandel und weitere Militärtechnik bleiben geplant. Alle neuen Balancewerte sind eigene vorläufige Projektentscheidungen.

## Ölwirtschaft und LKW-Farmzüge (Auftrag 13)

Dieser Abschnitt beschreibt den abgeschlossenen Auftrag 13. Für neue Frachtmissionen gelten zusätzlich die Kapazitäts- und Beuteregeln aus Auftrag 14 oben.

Implementiert mit vorläufigen eigenen Balancewerten: Universität 2 und Forschungsleitung → Ölverarbeitung → zivile Ölraffinerie → Lagerlogistik 1 und Motorisierung → militärische Fahrzeugfabrik → LKW-Herstellung → gemischter NPC-Farmzug → Nahrung und Bericht in der Postbox. Der [vollständige geprüfte Spielablauf](docs/LOGISTICS_VALIDATION.md) beschreibt Voraussetzungen, Zeitpunkte, Browserdurchlauf und Grenzen.

Öl startet bei 0. Raffinerien produzieren 1 Öl/Sekunde je fertiger Stufe; Lagerhaus und Lagerlogistik gelten auch für Öl. LKWs kosten je 100 Holz/100 Stein und nutzen die bestehende Ausbildungsqueue mit Hungerpause. Standardmäßig tragen sie 200 Nahrung, verbrauchen 180 Nahrung/Stunde und kosten 1 Öl/Feld/einfache Strecke. Infanterie kämpft und trägt weiterhin 20; Späher bleiben Aufklärungseinheiten. Neue Angriffe und Aufklärungen benötigen ebenfalls Öl: vorläufig 0,1 je Infanterist und 0,2 je Späher pro Feld/einfache Strecke. Ohne Öl erst Ölverarbeitung erforschen und eine Raffinerie bauen.

„Einsatz prüfen“ liefert verbindliche Typmengen, Traglast, Öl für beide Wege und Unterhalt. 20 Infanteristen/4 LKW über fünf Felder kosten einmalig 60 Öl und 7920 Nahrung/Stunde. Gegen zehn Verteidiger ohne Generalboni überleben 15 Infanteristen/3 LKW, tragen maximal 900 Nahrung, geben 20 General-XP und +4 Kampfpunkte. Unterwegs entfällt Stadtunterhalt; Hungerverluste betreffen nur stationierte Einheiten. Historische Reise-/Ladungsverluste bleiben erhalten; Nahrung wird erst bei Rückkehr bis zur freien Lagerkapazität eingelagert. LKWs erhöhen keine Kampfkraft.

Zusatzverzögerung wird in ganzen Minuten gewählt, Standard 0, maximal 1440 (konfigurierbar). Bei normaler Hinreise T, Zusatzzeit D und ungerundetem Ölbedarf E je Richtung gilt: Hinwegöl = E × (T+D)/T, Rückwegöl = E; bezahlt wird einmal `ceil(E × (2T+D)/T)`. Der Rückweg bleibt normal lang. Beispiel E=10/T=1 Minute: 9 Zusatzminuten ergeben 10 Minuten Hinreise, 100+10=110 Öl und Rückkehr nach 11 Minuten. 20 Infanteristen/4 LKW bei Distanz 5 kosten unverzögert 60, mit einer Zusatzminute 132 Öl. Jede neue Bewegung einschließlich Aufklärung benötigt positive Typ-Raten; Aufklärung unterstützt keine Zusatzzeit.

Spielerschema 14 migriert über Schema 13 verlustfrei ab Schema 12; alte bezahlte Forschung, Missionen, Bewerber, Porträts und Postbox bleiben erhalten. Neue Ölbuchungen werden zusammen mit Einsatz und Wiederholungsbeleg gespeichert. Betriebswerte stehen in [.env.example](.env.example), Regeln/Protokoll in [docs/WEBSOCKET.md](docs/WEBSOCKET.md).

## Starten

Voraussetzung: Node.js 24 oder neuer. Abhängigkeiten installieren und den React-Client bauen:

```sh
npm ci
npm run build
```

Danach den Spielserver starten:

```sh
npm start
```

Anschließend http://localhost:3000 öffnen. Beenden mit Strg+C.

Zwei unabhängige Welten: in zwei Terminals jeweils im Projektordner starten:

```sh
npm run start:alpha
```

```sh
npm run start:beta
```

Alpha: http://localhost:3000 · Beta: http://localhost:3001. **Die beiden Welten kommunizieren noch nicht miteinander.** Individuell: `npm start -- --world meine-welt --port 3010`.

## Mit Docker Compose starten

Voraussetzung ist Docker mit dem Compose-Plugin. Das veröffentlichte Image wird aus der GitHub Container Registry geladen und der Server anschließend im Hintergrund gestartet:

```sh
docker compose pull
docker compose up -d
```

Die Spieloberfläche ist danach unter http://localhost:3000 erreichbar. Der Spielstand liegt in dem benannten Volume `war2glory_game-data` und bleibt bei Container-Updates erhalten. Status und Protokollausgabe lassen sich so prüfen:

```sh
docker compose ps
docker compose logs -f game-server
```

Port und Weltname können ohne Änderung der Compose-Datei gesetzt werden:

```sh
PORT=3010 WORLD_NAME=meine-welt docker compose up -d
```

Die Portfreigabe bindet standardmäßig nur an `127.0.0.1`. Das ist weiterhin ein lokaler Prototyp mit Anmeldung und getrennten Spielerrechten und darf nicht unverändert öffentlich ins Internet gestellt werden. Ein Backup entsteht bei gestopptem Server beispielsweise mit `docker run --rm -v war2glory_game-data:/data -v "$PWD":/backup alpine tar czf /backup/war2glory-data.tar.gz -C /data .`.

Bei jedem Pull Request testet die GitHub-Actions-Pipeline den Code und prüft den Container-Build, veröffentlicht aus Sicherheitsgründen aber kein Image aus fremdem Pull-Request-Code. Bei jedem Branch-Push baut der Workflow anschließend ein AMD64-/ARM64-Image und lädt es selbstständig in die GitHub Container Registry hoch. Der Branch `main` erhält dabei `ghcr.io/bavxhack/war2glory:latest`, andere Branches erhalten ein bereinigtes Branch-Tag und jeder veröffentlichte Build zusätzlich ein `sha-…`-Tag. Tags wie `v0.2.0` erzeugen ein gleichnamiges Image-Tag. Der Upload verwendet ausschließlich das von GitHub bereitgestellte `GITHUB_TOKEN`; ein eigenes Registry-Passwort ist nicht nötig. Für öffentliche Images ist kein Registry-Login zum Herunterladen erforderlich. Die erstmalige Sichtbarkeit des Pakets wird in den GitHub-Paketeinstellungen des Repository-Eigentümers festgelegt.

## Implementierter Stand 0.12

- Responsive Stadtlandschaft mit modernen, lokal ausgelieferten Illustrationen für alle Gebäude, Infanterie, Aufklärungsflugzeuge, Generäle und Städte. Die eigene KI-generierte Bildtafel liegt in `apps/client/assets/game-art.png`; Details in `apps/client/assets/README.md`.
- React-19-Oberfläche mit Vite-Build, zentralem WebSocket-Transport und unverändertem serverseitigem Spielmodell.
- Registrierung, Anmeldung, Abmeldung und Sitzungswiederaufnahme; jeder Kommandant besitzt eine getrennte Stadt.
- Ereignisbasierte Spielkommunikation über WebSocket statt privater HTTP-Spielendpunkte.
- Holz, Stein und Nahrung; Sägewerk, Steinbruch und Bauernhof.
- Neun feste Bauplätze; bestehende Gebäude können ausgebaut und freie Plätze bebaut werden.
- Ressourcenspezifische Lagergrenzen, ausbaubare Lagerhäuser und sofortiger Gebäudeabriss mit serverseitiger Vorschau, nachgewiesener Teilrückerstattung und wieder nutzbaren Bauplätzen.
- Eine serverseitig geprüfte, sequenzielle Warteschlange mit bis zu drei Bauaufträgen.
- Server prüft Kosten, Belegung und Aufträge; wiederholte Auftrags-IDs werden nur einmal verarbeitet.
- Atomare JSON-Spielstände pro Spieler, stabile Instanz-ID, ausdrückliche Übernahme der alten Demo-Stadt und Produktion während Abwesenheit.
- Maschinenlesbare Serverbeschreibung als Vorbereitung auf Föderation.
- Dauerhafte gemeinsame 24×24-Weltkarte mit Gelände, zufällig vergebenen eindeutigen Spielerpositionen und 18 gemeinsam sichtbaren NPC-Städten.
- Kartenwechsel, Bewegung über die Windrose mit acht Richtungstasten, Koordinatensuche, Zoom und öffentliche Stadtinformationen über WebSocket.
- Abgeleitete Kommandantenpunkte, ein getrennter Militärbereich mit vier Bauplätzen sowie persistente Gruppenausbildung von Spähern/Infanterie mit drei eigenen Warteschlangenslots je Kaserne. Einheitenkarten visualisieren Späher als Aufklärungsflugzeuge.
- Ein idempotent vergebener kostenloser Startgeneral, eine auf mehrere Generäle ausgelegte Verwaltung mit sicherer Namensänderung und verlustfreie NPC-Aufklärung mit gezielter Generalwahl, Hin-/Rückmarsch, privaten historischen Berichten und einmaliger Erstziel-Erfahrung.
- Führung, Angriff, Verteidigung sowie getrennte Erfahrungs-/Skillzähler sind als persistente und getestete Grundlage vorhanden. Manuelle XP-Umrechnung und Skillverteilung sind mit dem vorläufigen Regelsatz aus Auftrag 10 aktiv; Führung verbessert Bürgermeister, verteilte Angriff-/Verteidigungspunkte wirken auf neue Farmzüge.
- Vollständige NPC-Farmzüge mit reserviertem General und Infanterie, chronologischem Kampf, begrenzter Nahrungsbeute, Rückkehr, privaten Berichten, General-XP und vorzeichenbehaftetem Kampfbeitrag.
- Truppenübersicht je Einheitentyp: Gesamtbestand, stationiert, lebend unterwegs und separat in Ausbildung. Zurückkehrende Farmzüge zählen nur Überlebende; abgeschlossene Einsätze werden nicht doppelt gezählt.
- Gemeinsame NPC-Garnisonen und Nahrung regenerieren zeitbasiert. Ein wiederaufnehmbares Transaktionsjournal schützt Welt-/Spieleränderungen; fällige Einsätze werden auch offline und nach Neustarts stabil geordnet verarbeitet.
- Laufender Nahrungsunterhalt erfasst ausschließlich stationierte lebende Truppen. Unterwegs gibt es ab dem gespeicherten Regelwechsel weder Stadtunterhalt noch Stadt-Hungerverluste oder Beuteverbrauch. Frühere Zeiträume/Verluste bleiben historisch erhalten; Herstellung pausiert bei Stadtmangel.
- Ein freier General kann serverseitig geprüft als Bürgermeister eingesetzt, gewechselt oder abberufen werden. Seine Führung erhöht ausschließlich die laufende Nahrungsproduktion.
- Universität auf zivilen Bauplätzen, eine dauerhafte Stadtforschung gleichzeitig, vier Wirtschafts-/Lagertechnologien und abgeleitete Forschungspunkte.
- Validierte `.env`-/Prozesskonfiguration mit gespeicherter Versorgungsregelhistorie; Bestandskarten bleiben verbindlich, Unterhaltsänderungen gelten erst ab gespeichertem Neustartzeitpunkt.
- Spielregeln und Serverintegration mit `npm test` prüfen.

Für die Frontend-Entwicklung laufen Spielserver und Vite getrennt: `npm start` stellt den WebSocket auf Port 3000 bereit, `npm run dev` die Oberfläche auf http://localhost:5173. Der Vite-Server leitet `/game` gezielt an den lokalen Spielserver weiter. Der normale Server und das Container-Image verwenden ausschließlich den mit `npm run build` erzeugten Client in `apps/client/dist`; fehlt er, erklärt die Startseite den erforderlichen Build-Schritt.

Provisorische Regeln: Jedes Produktionsgebäude produziert seine Stufe in Rohstoffen pro Sekunde. Neubau beziehungsweise Ausbau auf Stufe n kostet 40 × n Holz und 30 × n Stein und dauert 5 × n Sekunden. Kosten werden beim Einreihen genau einmal abgezogen; ein Auftragsabbruch ist noch nicht verfügbar. Die Grundkapazität beträgt je Ressource 2000. Produktionsgebäude bringen ab Stufe 2 weitere 250 Einheiten je zusätzlicher Stufe für ihre Ressource, Lagerhäuser 500 je Stufe für alle Ressourcen. Ein sofortiger Abriss erstattet abgerundet 10 Prozent der nachgewiesenen Investitionen. Überbestände bleiben erhalten und pausieren die jeweilige Produktion. Das sind eigene Demo-Werte, keine bestätigten War2Glory-Werte.

**Vorläufige Farmregeln, keine War2Glory-Originalwerte:** NPC-Garnisonen starten mit `5 × Schwierigkeit` Infanteristen und bauen alle 300 Sekunden einen Verteidiger wieder auf. Infanterie trägt je Überlebendem 20 Nahrung. Bei einem Sieg (`A > D`) fallen alle Verteidiger und `ceil(D / 2)` Angreifer; bei `A <= D` fallen in der alten Kampfversion alle Angreifer und `floor(A / 2)` Verteidiger. Neue Farmzüge verwenden die unten beschriebene Skillversion; bereits laufende alte Einsätze behalten ihre Regeln. Ein unverteidigtes Ziel verursacht keine Verluste oder Kampfbelohnung. Vernichtete Verteidiger geben je 2 General-XP; der Kampfbeitrag ist NPC-Verluste minus eigene Verluste. Der General überlebt immer. Beute wird erst bei Rückkehr bis zur dann freien Lagerkapazität eingelagert; Überlauf verfällt. Pro Einsatz dürfen über alle beteiligten Einheitentypen summiert höchstens 10.000 Einheiten entsendet werden. Für Aufklärung und Farmzüge gibt es derzeit kein Führungslimit; Führung wirkt beim Bürgermeister; militärische Skillboni werden für neue Farmzüge beim Start festgeschrieben. Eine spätere Reichweitenbegrenzung durch Nahrung ist ausdrücklich noch nicht implementiert.

**Vorläufige Versorgungsregeln, keine War2Glory-Originalwerte:** Infanterie verbraucht 0,10 und Späher 0,05 Nahrung pro Sekunde. Bei leerem Lager und höherem Unterhalt als Produktion läuft eine 30-minütige Schonfrist; anschließend gehen 5 Prozent der noch lebenden Truppen (aufgerundet, mindestens eine Einheit) und danach alle fünf Minuten weitere Truppen verloren. Verluste werden nach aktuellem Regelsatz proportional und deterministisch auf stationierte Truppen verteilt; historische Regeln und Verluste bleiben erhalten. Eine Versorgungspause bewahrt den bisherigen Mangelzähler; erst 60 Sekunden stabile Versorgung setzen ihn zurück. Ausbildung pausiert während tatsächlichen Mangels ohne erneute Kosten. Der Bürgermeisterbonus beträgt vorläufig ein Prozent je Führungspunkt, höchstens 50 Prozent, und wirkt nur auf Bauernhofertrag. Diese Balancewerte sind Vorschläge zur Prüfung.

Auch 24×24 Felder, 18 NPC-Städte, deren Schwierigkeitsstufen 1–3 sowie die intern vorbereiteten 500 Nahrung Kapazität und 25 Nahrung pro Stunde sind eigene **Prototypwerte**, keine Originalwerte. Die Aufklärung verwendet vorläufig reine Luftlinienzeiten; Terrain-Wegfindung und andere Marscharten sind noch nicht implementiert. NPC-Vorräte und Garnisonen sind gemeinsam in `world.json` gespeichert; Regeneration, Plünderung und der vorläufige deterministische Kampf sind aktiv.

## Projektaufbau

| Pfad | Aufgabe |
| --- | --- |
| `apps/client/` | Oberfläche: JavaScript, HTML und CSS |
| `apps/server/` | Node.js-HTTP-/WebSocket-Server, Anmeldung und Speicherung |
| `packages/game-core/` | Spiellogik ohne Netzwerk- oder Datenbankabhängigkeit |
| `docs/PROJECT.md` | Ziel, Etappen und offene Produktentscheidungen |
| `docs/FEDERATION.md` | Entwurf für serverübergreifendes Spielen |
| `docs/DEVELOPMENT.md` | Vorgeschlagener Codex-/GitHub-Arbeitsablauf |
| `test/` | Regel- und Integrationstests |
| `data/<welt>/` | Lokale Welt-, Konto- und getrennte Spielerdateien |

Protokoll, Origin-Konfiguration, Sitzungsgrenzen, Backups und Altstadtübernahme beschreibt [`docs/WEBSOCKET.md`](docs/WEBSOCKET.md).

## Entwicklungsgrenzen

Dieser Stand bindet standardmäßig an 127.0.0.1. Konten und getrennte Spielerrechte sind implementiert; für Internetbetrieb fehlen weiterhin Passwortwiederherstellung, E-Mail-Verifikation, administrativer Missbrauchsschutz und ein erprobtes Deployment.

Genau einen Prozess pro Weltverzeichnis starten. Die JSON-Ablage ist für den Prototyp gedacht, nicht für verteilte Serverprozesse. Aufträge werden vor der Erfolgsantwort gespeichert. Produktion wird anhand gespeicherter Zeitstempel nachberechnet. Vor manuellen Änderungen oder Backups den Server stoppen; zum Sichern den jeweiligen `data/<welt>/`-Ordner kopieren. Löschen dieses Ordners setzt die Welt einschließlich Instanz-ID zurück.

Nicht enthalten: Passwortwiederherstellung, Abbruch von Bau-/Forschungsaufträgen, PvP, Handel oder aktive Föderation. Bei migrierten Altgebäuden ohne Kostennachweis bleibt die frühere Investition ausdrücklich unbekannt und wird nicht aus heutigen Preisen geschätzt. Der Quellcode wird im oben verlinkten Repository entwickelt; es gibt noch keine veröffentlichte Spielinstanz.

Historischer Planungsstand vom 28.09.2026 (inzwischen durch Aufträge 8–11 umgesetzt oder erweitert): NPC-Städte zum Farmen von Nahrung und aufwertbare Generäle mit Truppenführung gehören zum Projektziel. Matrix ist der bevorzugte Ansatz für die Föderation. Lagerwirtschaft, Abriss, Aufklärung, erste Truppen und der Startgeneral sind nun als Prototyp implementiert; Kampf und Beute sind inzwischen implementiert; aktive Föderation bleibt geplant.

## Zusammenarbeit

Wir erweitern jeweils einen spielbaren Ablauf, prüfen ihn und dokumentieren die Regeln. Universität und erste Wirtschafts-/Lagerforschungen sind mit Auftrag 11 implementiert. Auftrag 12 ergänzt Offiziersbewerber und Forschungsleitung; als nächste Etappe folgen weitere Technologien/Freischaltungen. Die Reihenfolge kann nach deinen Prioritäten geändert werden.

Der enthaltene eigene Code steht unter MIT. Das Fanprojekt verwendet eigenen Code, eigene Texte und eigene Grafiken. War2Glory bezeichnet das spielerische Vorbild.

## General-Skills (Auftrag 10, vorläufiger Regelsatz)

Im Generalmodal zuerst einen Kauf prüfen und bewusst bestätigen, anschließend freie Punkte in einem lokalen Entwurf verteilen, prüfen und speichern. Abbrechen verwirft nur den Entwurf. Der n-te jemals erworbene Punkt kostet `10 × n` XP; bei k erworbenen Punkten kosten m weitere `5 × m × (2k + m + 1)`. Drei Punkte kosten 60 XP, bei 75 bleiben 15; die nächsten zwei kosten 90. Gesamt-XP, Level und bestehende Erfahrungsquellen bleiben erhalten, verwendete XP werden separat gespeichert. Jeder Skillpunkt erhöht genau eine Eigenschaft um eins, ohne Respec oder automatische Käufe.

Führung nutzt den vorhandenen Grundwert plus bestätigte Zuweisungen; als Bürgermeister erhöht sie die Grundproduktion um ein Prozent je Punkt bis maximal 50 Prozent. Bei Grundführung 10, zwei zusätzlichen Punkten und 2 Nahrung/s steigt der Ertrag von 2,20 auf 2,24. Der alte Ertrag wird bis zur Speicherung abgerechnet; erst danach gilt der neue Bonus. Hungerzähler bleiben erhalten und Versorgung wird neu geprüft.

Für neue Farmzüge (`npc-pve-2-skills-provisional`) zählen nur verteilte Angriff-/Verteidigungspunkte, jeweils zwei Prozent pro Punkt, maximal 25 Punkte bzw. 50 Prozent. Alte Grundwerte bleiben erhalten und geben keinen militärischen Bonus. Führung kann bis zum effektiven Bürgermeisterwert 50 gesteigert werden; bereits höhere Altwerte bleiben bestehen. Alle Grenzen werden vor Speicherung serverseitig geprüft.

Bei N lebenden Angreifern, D Verteidigern, Angriffsbonus a und Verteidigungsbonus v gilt: Sieg genau bei `N × (1+a) > D`. Bei Sieg fallen D Verteidiger und `min(N, ceil(D/2 × (1-v)))` Angreifer. Bei Niederlage fallen `min(D, floor(N × (1+a)/2))` Verteidiger und `ceil(N × (1-v))` Angreifer: **Überlebende kehren auch bei Niederlage zurück, ohne Beute**. Vergleiche und Rundung werden ganzzahlig gerechnet. Beispiel: 10 gegen 10 mit fünf Angriffspunkten gewinnen mit fünf eigenen Verlusten; 10 gegen 20 mit zehn Verteidigungspunkten verlieren acht und bringen zwei Überlebende heim. Ohne militärische Skills entsprechen Ergebnisse der alten Version.

Neue Einsätze speichern Boni beim Start. Skillkäufe und Verteilung während eines Einsatzes sind möglich, verändern dessen Kampf jedoch nicht. Alte laufende Missionen behalten `npc-pve-1-provisional`; historische Berichte bleiben unverändert. Traglast, Geschwindigkeit, Unterhalt und Hungerregeln bleiben erhalten. Die Zahlen sind eigene Prototypvorschläge aus Auftrag 10, keine War2Glory-Originalregeln.


## Konfiguration der Unterstützung

Prototypwerte in Stunden, einstellbar über Prozessumgebung, `.env` und Compose. Änderungen greifen nach Neustart für neu erstellte Angebote. Bereits gespeicherte Fristen bleiben erhalten.

| Variable | Standard | Ganze Stunden | Beginn |
|---|---:|---:|---|
| SUPPORT_OFFER_TTL_HOURS | 24 | 1–168 | Angebot, einschließlich Zusage |
| SUPPORT_MAX_STATION_HOURS | 72 | 1–720 | Stationierung am Ziel |

Höchstens zehn offene oder zugesagte Angebote pro Absender und pro Zielstadt, eines pro gerichteter Städtepaarung. Für Stationierte gilt die zeitlich wirksame Rate aus `UPKEEP_INFANTRY_PER_HOUR`. Für neue Starts gelten die aktuellen Öl- und Laderegeln. Bei geändertem Unterhalt vor dem Start ist ein neues Angebot erforderlich.

## Konfiguration und Unterhaltsprüfung (Auftrag 11)

Optional `cp .env.example .env`, danach `npm start` oder `node apps/server/index.js`. Die Datei ist keine Voraussetzung. Prozessvariablen haben Vorrang vor `.env`, explizite CLI-Optionen vor beiden. Einzeilige Zuweisungen mit Punkt-Dezimalzahlen verwenden. Ungültige Werte stoppen vor Spielstandänderungen. `WORLD_WIDTH`, `WORLD_HEIGHT`, `WORLD_NPC_COUNT` gelten nur für neue Welten (Standards 24/24/18; geprüft 2–64 Felder je Achse). Bei bestehenden Karten werden abweichende Vorgaben gemeldet, ohne Dimensionen, NPCs oder Stadtpositionen zu verändern.

Unterhalt wird in Nahrung je Einheit/Stunde konfiguriert: Standards `UPKEEP_INFANTRY_PER_HOUR=360`, `UPKEEP_SCOUT_PER_HOUR=180`. Explizites 0 ist erlaubt. Optional 36/18 ist ein milderer Balancevorschlag, kein Fehlerfix. Fristen stehen in Sekunden/Prozent in `.env.example`. Compose reicht alle neun Spielvariablen an den Container weiter; kein Client-Rebuild nötig. Grenzen, Datei-/CLI-Verhalten und Betrieb: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

Die Prüfung bestätigte schrittweitenabhängig verschobene Hungerwellen. Gespeicherte Verlustschwellen ersetzen die fehlerhafte vorzeitige Modulo-Berechnung und Bruchteil-Gleichheitsprüfung. Kosten bleiben unverändert. Der Audit mit Rechnungen und Testbelegen steht in [docs/UPKEEP_AUDIT.md](docs/UPKEEP_AUDIT.md). Neue Raten gelten erst nach Abrechnung alter Offlinezeit. Regelhistorie und aktive Mangelzyklen bleiben gespeichert; bestehende Kampfberichte werden nicht rückwirkend geändert.

## Universität und Forschung (vorläufige Regeln)

Universität über ein freies Stadtgrundstück bauen, dann „Forschung“ öffnen. Sie nutzt die normale Baukosten-/Zeitkurve und erzeugt selbst weder Rohstoffe noch Lagerplatz. Mehrere Universitäten sind erlaubt, aber pro Stadt läuft eine Forschung ohne Warteschlange oder Abbruch. Zielstufe n benötigt eine eigene Universität mindestens Stufe n und die abgeschlossene Vorgängerstufe. Laufende Forschung sperrt den Abriss ihres Gebäudes; Ausbau verändert ihre festgeschriebene Dauer nicht.

Forstwirtschaft, Steinverarbeitung und Landwirtschaft erhöhen jeweils die passende Gebäudeproduktion um 5 % je abgeschlossener Stufe; Lagerlogistik alle aktiven Lagerkapazitäten um 5 %. Maximal Stufe 5. Kosten je Zielstufe n: 100 × n Holz und Stein. Dauer: `ceil(60 × n / (1 + 0,1 × (Universitätsstufe − 1)))` Sekunden. Stufe 2 an Universität 2: 200/200, 110 Sekunden. Das sind neue Prototypvorschläge, keine Originalregeln.

Nahrung = Gebäudegrundproduktion × Landwirtschaftsfaktor × Bürgermeisterfaktor, minus einmaliger laufender Unterhalt. Beispiel: `2 × 1,10 × 1,20 = 2,64/s`; bei 3/s Bedarf netto −0,36/s. Lager = `floor((Grundkapazität + Gebäudebeiträge) × Lagerfaktor)`: 2500 × 1,10 = 2750 Platz, ohne Ressourcen zu erzeugen. Forschung wirkt ab tatsächlichem Abschluss, läuft offline und bei Hunger weiter und bleibt nach Universitätsabriss erhalten. Forschungspunkte = 10 × Summe abgeschlossener Stufen; Gesamtpunkte = Gebäude + Forschung + signierter Kampfbeitrag, nur die Gesamtsumme mindestens null.

Spielerschema 9 ergänzt fehlende Forschung mit Stufe 0. Forschung bleibt privat; Startkosten, Auftrag und Wiederholungsbeleg werden vor Erfolg gespeichert. Wirtschaftsabschlüsse einschließlich Forschung kommen bei gleichem Zeitpunkt vor Missionseinlagerung, Hunger danach. Details in [docs/WEBSOCKET.md](docs/WEBSOCKET.md). Verifikation und Einschränkungen stehen im Audit; Forschungsleitung folgt in Auftrag 12 unten; Ölfreischaltungen/LKWs sind mit Auftrag 13 ergänzt; weitere Militärtechnologien und Föderation bleiben geplant.

## Offiziersbewerber und Forschungsleitung (Auftrag 12)

In „Militär“ eröffnet eine fertige Kaserne eine private Auswahl von drei Bewerbern mit verschiedenen Profilen. Ein Bewerber kann nach Preisprüfung sofort verpflichtet und benannt werden; die übrige Auswahl verfällt. Der gespeicherte Wechseltermin bleibt bei Login, Abriss und Neustart bestehen. Standard: 24 Stunden, höchstens drei Generäle einschließlich unverändertem Startgeneral. Ein Bewerber hat 30 feste Grundwertpunkte, Level 1, keine XP und keine gekauften Skills. Profile sind keine Rollensperren. Keine Entlassung, Sofortauffrischung, passive XP oder laufenden General-Unterhaltskosten.

Preise je Ressource: `500 × k²`, wobei k die dauerhaft erworbene Generalzahl einschließlich Startgeneral ist. Zweiter: 500 Holz/Stein; dritter: 2000; bei erhöhtem Limit vierter: 4500, fünfter: 8000. Fehlkäufe und neue Bewerberpools erhöhen k nicht. Neue Farmzüge verwenden Grundangriff/-verteidigung plus Skills, jeweils 2 % pro effektivem Punkt bis 50 %. Alte Missionen der Versionen 1/2 und historische Berichte behalten ihre Regeln. Grundwerte erhöhen Skillkaufpreise nicht; zusätzliche Zuweisungen enden bei effektiv 25 Angriff/Verteidigung beziehungsweise 50 Führung. Höhere Altwerte bleiben erhalten.

In „Forschung“ einen freien General als Forschungsleiter auswählen. Bürgermeister, Forschungsleitung und Einsatz schließen einander aus; drei verschiedene Generäle können alle drei Aufgaben übernehmen. Ohne General bleibt Forschung möglich. Während eines Projekts ist die Leitung gesperrt, nach Abschluss bleibt sie im Amt. Abriss der letzten Universität gibt sie frei; aktive Forschung sperrt weiterhin den Abriss ihres Gebäudes.

Führung erhöht die Forschungsgeschwindigkeit vorläufig um 1 % pro effektivem Punkt, höchstens 50 %. Dauer: `max(1, ceil(60 × Zielstufe / ((1 + 0,1 × (Universitätsstufe − 1)) × (1 + Bonus / 100))))` Sekunden. Zielstufe 2 / Universität 2 / Führung 20: 91 Sekunden statt 110. Kosten und Effekte bleiben gleich. Vorschau bindet Rolle, Generalversion, Führung, Universität und Regeln; Änderungen verlangen eine neue Prüfung. Laufende Projekte bewahren Namen, Bonus und Endzeit.

Schema 10 erhält alte Generäle, XP/Skills, Missionen, Forschung und Versorgung. Fehlende Erwerbszähler werden konservativ mindestens mit der vorhandenen Generalzahl initialisiert; keine historischen Zahlungen erfunden. Schema 8 wird ausdrücklich über 9 migriert. Sieben neue ENV-Parameter in `.env.example` gelten für neue Angebote/Aufträge, ein neuer Bewerberrhythmus erst am ersten gespeicherten Wechsel nach Aktivierung. Alle Zahlen sind eigene vorläufige Balancevorschläge. Prüfungen: [docs/OFFICERS_VALIDATION.md](docs/OFFICERS_VALIDATION.md).

### 20 individuelle Generalporträts

Generäle und Bewerber erhalten ein dauerhaft gespeichertes Zufallsporträt aus 20 fiktiven Charakteren: 10 Frauen und 10 Männer. Die Bilder erscheinen in Bewerberkarten, Generalübersicht und Generalmodal. Das angezeigte Bewerberbild bleibt nach der Verpflichtung erhalten; innerhalb des eigenen Bestands werden Doppelbilder bei neuen Vergaben vermieden, solange freie Motive verfügbar sind. Schema 11 migriert bestehende Generäle und gespeicherte Bewerber einmalig zufällig, ohne ihre Namen, Eigenschaften, Skills, Rollen oder Aufträge zu verändern. Neustart und Umbenennen wechseln das Bild nicht. Herkunft und Katalog: `apps/client/assets/README.md`.

## Postbox und private Nachrichten

Die Postbox bündelt Aufklärungsberichte, Angriffsberichte, eingegangene Nachrichten und gesendete Nachrichten. Jeder Bereich zeigt höchstens zehn Einträge pro Seite, neueste zuerst, mit Suche und Ungelesen-Filter. Ein ausgewählter Bericht zeigt Verluste, Beute, Erfahrung beziehungsweise damalige Aufklärungswerte im Detail. Die bisherigen langen Berichtslisten im Militärbereich entfallen.

Nachrichten gehen an den Kommandantennamen eines anderen registrierten Spielers derselben Welt; Antworten übernehmen Empfänger und Betreff. Betreff bis 100, Text bis 4000 Zeichen; maximal fünf neue Nachrichten pro Minute (eigene Prototypgrenze). Namen und Text werden ausschließlich als Text dargestellt. Nachrichten, Absenderkopie und Lesestatus bleiben nach Abmeldung/Neustart erhalten. Online-Spieler und deren weitere Tabs erhalten Änderungen über den bestehenden privaten WebSocket; Offline-Empfänger sehen sie beim nächsten Login.

Bei neuen ungelesenen Nachrichten oder zurückgekehrten Aufklärungs-/Angriffsberichten blinkt das Postbox-Symbol rot und zeigt die ungelesene Anzahl. Öffnen eines Eintrags markiert nur diesen als gelesen. Bei reduzierter Bewegung bleibt das Symbol rot ohne Animation. Gesendete Nachrichten zählen nicht als ungelesener Eingang. Schema 12 ergänzt die Postbox; alle alten Berichte und Spielstände bleiben erhalten, historische Berichte gelten zunächst als gelesen. Es gibt noch keine Löschung, Anhänge oder Nachrichten zwischen Serverwelten.

## Forschungsbaum und Technik (Auftrag 17)

Neun aktive Technologien im gemeinsamen, versionierten Katalog: Die sechs bisherigen behalten ihre Regeln. Neu sind **Bautechnik**, **Ausbildungstechnik** (einschließlich LKW-Herstellung) und **Ladetechnik**, jeweils Stufe 0–5. Diese Werte sind eigene vorläufige Balanceentscheidungen, keine rekonstruierten Originalwerte. Forschung bleibt spielerweit mit einem laufenden Auftrag; bezahlt wird aus der ausdrücklich gewählten Stadt. Bautechnik benötigt Steinverarbeitung 1, Ladetechnik Lagerlogistik 1; Universität mindestens max(2, Zielstufe).

Je neuer Zielstufe L: 150×L Holz und Stein, 90×L Sekunden vor bestehendem Universitäts-/Leitungsbonus. Standardwirkung je Stufe +5 % Geschwindigkeit beziehungsweise Traglast. +25 % Geschwindigkeit bedeutet 20 % Zeitersparnis. Bau-/Ausbildungsaufträge und Reisen speichern ihre Werte bei Annahme; bestehende bezahlte Aktionen werden nicht nachträglich verändert. Ladetechnik erhöht Frachtraum, Lagerlogistik weiterhin Stadtlager. Späher- und General-Diensttransporttanks bleiben unverändert.

Die drei `RESEARCH_*_BONUS_BPS` in `.env.example` erlauben ganze 0–2000 Basispunkte je Stufe (Standard 500). Ein Neustart speichert den Regelwechsel mit Aktivierungszeit. Spielerschema 17 und Weltschema 4 bleiben bestehen; fehlende neue Wissensstände werden mit 0 ergänzt. Forschungsaufträge der Versionen 1–3 bleiben abschließbar. Tests, Browserprüfungen und Grenzen: [RESEARCH_EXPANSION_VALIDATION.md](docs/RESEARCH_EXPANSION_VALIDATION.md).

Die neun Forschungsarten besitzen jeweils ein eigenes Bildmotiv. Die Karten zeigen Bild, Namen, Stufe und Status; genaue Wirkung, Preise und Voraussetzungen werden erst über das Caret „Beschreibung & Voraussetzungen“ aufgeklappt. Die Aufklappfunktion ist auch mit Tastatur bedienbar.

## Isometrische Weltkarte mit fester Windrose

Die Weltkarte liegt in einem an den verfügbaren Platz angepassten Kartenfenster. Quadratische Weltfelder erscheinen als Rauten; befestigte Städte, Baumgruppen, Felsen und Hügel erhalten Höhenstaffelung, Überdeckung und gemeinsame Schatten. Namen, Koordinaten und Stadttypen bleiben aufrecht lesbar. Die lokale Grafik ist eine eigene Interpretation klassischer Strategiespiele, keine behauptete Originalkopie.

Die Windrose bleibt unten rechts **im Kartenfenster** stehen: kurzer Klick bewegt die Kamera um einen festen Schritt, Gedrückthalten fährt kontinuierlich weiter. Loslassen, Zeigerabbruch und Fokusverlust stoppen sofort. Alle acht Richtungen beziehen sich auf den Bildschirm. Die Mitte zentriert die ausgewählte eigene Stadt bei unverändertem Maßstab. Die Bedienung funktioniert auch mit Tab und Enter/Leertaste; Zoomen und Seitenscrollen sind zum Erkunden nicht nötig. Zusätzliche Suche und Maßstabwahl bleiben aufklappbar.

Die Kamera bewegt sich unmittelbar im Client. Benötigte öffentliche Kartenausschnitte werden gebündelt über den vorhandenen WebSocket nachgeladen und zwischengespeichert; verspätete Antworten verschieben weder Kamera noch Auswahl zurück. Spielstände, Weltkoordinaten, Entfernungen und Reisezeiten bleiben unverändert. Screenshots, ausgeführte Prüfungen und Grenzen: [WORLD_MAP_VALIDATION.md](docs/WORLD_MAP_VALIDATION.md).

Die isometrischen Felder starten mit 240 px Breite (mobil 208 px). Stadtgrundflächen sind auf 80 % der Feldbreite begrenzt und am Feldboden verankert; die vergrößerten Felder lassen sichtbaren Abstand zwischen benachbarten Städten.
