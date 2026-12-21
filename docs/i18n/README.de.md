# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

Freiwilliger Reproduktionstest über sieben Tage: Nach Erzeugung des synthetischen Beispiels unten ein Issue mit `[atlas-repro-20261209]` im Titel anlegen. Sprache, OS-/Node-Version, Einstieg (Profile, Verzeichnis oder Repository), Unterscheidung von Null und fehlenden Werten, Vergleich im selben Jahr und blockierten Schritt nennen. Nur kurze bereinigte Auszüge, keine Kunden- oder Privatdaten, Tokens oder lokalen Pfade teilen. Keine Stars oder Installationsnachweise erforderlich. Die UI bleibt Englisch/Chinesisch. Das Fenster endet sieben Tage nach bestätigtem öffentlichem Start; danach gilt normaler Support.

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**Länderbestände und Jahresmengen in einem offline nutzbaren HTML-Globus vergleichen.**

Für Service-, Vertriebs-, Deployment- und Rechercheteams mit freigegebenen Länderaggregaten. JSON nach Land×Objekt×Jahr wird zu Globus, Quellenansicht und Vergleich desselben Jahres.

[Englischen Fall und Ergebnis öffnen](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [Chinesischer Fall](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## Warum dieses Produkt

Installierte Basis und jährliche Installationsarbeit bleiben getrennt. Im fiktiven Beispiel haben die USA2025 Bestand13.200/Jahresmenge1.580, Indien1.910/1.220. Das sind Lehrdaten, keine Marktchancen.

- EineHTML-Datei enthält Daten, Geometrie und Code. KeinServer, API-Schlüssel, Online-Kacheln oder npm-Installation erforderlich.
- BestätigteNull und unbekannt bleiben verschieden: Kanada0/unbekannt, Japanunbekannt/unbekannt; Intervalle, Daten und Quellen sichtbar.
- Nur Zeilen desselben Objekts/Jahres mit beiden Werten werden gepaart: fünf von acht Ländern im Kompressorbeispiel2025.

## Vergleich derselben Aufgabe

Vergleichsaufgabe: dieselben fiktiven Daten manuell in einer Tabelle verbinden und als zwei statische Balkendiagramme zeigen. Der Atlas koppelt Objekt/Jahr/Kennzahl und Länderfokus. Tabellen sind besser für Formeln/Massenbearbeitung, GIS für präzise Geometrie. Kein gemessener Vorteil bei Zeit, Kosten oder Genauigkeit.

## Installation und Ausführung

Nur mit den nötigen Rechten das vollständige Repository alsSkill-Ordner nutzen. Separat klonen und vollständig in das Agent-Skill-Verzeichnis kopieren; beiCodex meist~/.codex/skills/geo-data-atlas. Vorhandene Versionen nicht überschreiben. Eine neue Sitzung kann nötig sein; Kopieren beweist weder Erkennung noch Laufzeitkompatibilität.

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## Abhängigkeiten

Node.js≥18.17, nur Standardmodule; Browser mitJavaScript/Canvas. KeinKonto, API, npmInstall oder Modellaufruf durch den Generator. Agent-/Modellkosten trägt der Nutzer. UI nurEnglisch/vereinfachtesChinesisch; achtAnleitungen bedeuten keine achtUI-Sprachen. EinigeCLI-Fehler sindChinesisch; Eingabetext wird nicht übersetzt.

## Eingaben

UTF-8 schemaVersion1 JSON mit Titel/asOf, Kennzahlen/Einheiten, Objekten, deklariertenQuellen und eindeutigen Land/Objekt/Jahr-Zeilen. stock=Zahl/null; jährlichesflow optional. 0=bestätigteNull, null=unbekannt. Zahlen benötigen sourceIds. CSV/Excel zuvor bewusst auf das Schema abbilden.

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## Ausgaben

EineHTML mit allen Eingaben, Geometrie undCode. VorWeitergabe Vertraulichkeit prüfen. UngültigeEingaben scheitern vor demSchreiben. BestehendeAusgabe nur mit--force ersetzen; Eingaben/Assets geschützt. Basiskarte umfasst177Natural-Earth-Einheiten.

## Nutzung und Prüfung

Agent-Beispiel: „Mit$geo-data-atlas mein freigegebenesLänderJSON zu Bestand/Jahresinstallationen alsOffline-Globus darstellen; Null, fehlendeWerte undQuellen erhalten.“ ZweiLänder, Jahr/Objekt-Wechsel, Null/fehlend, Intervall, Quelle undJahrespaarung prüfen.

Ergebnis:5Paare aus8Ländern. USA13.200/1.580, Indien1.910/1.220, Kanada0/unbekannt, Japanunbekannt/unbekannt. Keinekausale/geschäftlicheSchlussfolgerung. Jahresmengen-Beispiel öffnet dieJahreskarte.

[Reproducible case and same-task comparison](../../references/case-guide.md)

## Änderungen und Grenzen

ÖffentlicheEdition1.0.0-public enthält weder originalesR65-FahrzeugHTML noch ForschungsCSV, eingebetteteBilder/Daten oder Video. --demo wird abgelehnt; --sample erzeugt fiktiveFälle, keineR65-Reproduktion. KeineMarktrecherche, Schätzung fehlenderWerte, Wachstums-/ROI-Ableitung oder Nutzungsnachweise.

## Rechte und Urheberschaft

Keine neueSoftwarelizenz gewählt. ÖffentlicheSichtbarkeit erteilt keineWiederverwendungs-/Weitergaberechte. RIGHTS.md lesen und nötigeErlaubnis einholen. NaturalEarth hat eigenePublic-Domain-Bedingungen. PDBen-Auto bleibt genannt. Beispiele sind neu erstellte fiktiveLehrdaten.

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## Zielgruppe und Nutzen

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## Auswahl, Fallbeispiel und Grenzen

Wählen Sie diesen Workflow, wenn Nullwerte, fehlende Werte und Vergleiche desselben Jahres sichtbar getrennt bleiben müssen. Der öffentliche Fall zeigt den Einstieg und die Validierung mit synthetischen Daten. R65-Originalmaterialien und nicht bestätigte Drittanbieterrechte sind ausgeschlossen.
