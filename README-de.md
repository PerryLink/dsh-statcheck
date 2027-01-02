# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Prüft APA-Statistikangaben (`t`, `F`, `χ²`, `r`, `z` sowie optionale 95-%-KIs) offline, ohne Laufzeitabhängigkeiten und mit nachvollziehbaren REP-v1-Nachweisen.**

- **Kompatibilität**: DSH `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1`
- **Lizenz**: Apache-2.0 · **Laufzeitabhängigkeiten**: 0

![dsh-statcheck Tool-Karte](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

## Überblick

`dsh-statcheck` extrahiert statistische Kennzahlen im APA-Format aus Manuskripten, berechnet exakte p-Werte sowie optionale 95-%-Konfidenzintervalle mit einer eingebauten, abhängigkeitsfreien Verteilungsbibliothek neu und meldet Rechen- oder Signifikanzabweichungen nach einer dokumentierten Rundungsregel. Jeder Fund enthält exakte Zeichenpositionen und erzeugt einen prüfbaren REP-v1-Nachweis.

## Schnellstart

Zusammen mit `dsh-research-core` installieren:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Typischer Ablauf:

1. `stat_check` mit Text oder einem Workspace-Dateipfad aufrufen, um APA-Statistiken (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, optionale 95-%-KIs) zu erfassen.
2. Gemeldete Abweichungen samt exakter Zeichenpositionen prüfen oder mit `stat_recompute` einen einzelnen Testwert isoliert nachrechnen.
3. Mit `stat_report` eine Markdown-Übersichtstabelle und einen SARIF-2.1.0-Bericht erzeugen.

## Kernfunktionen

- **Abhängigkeitsfreie Verteilungs-Engine**: Integrierte Berechnungen für Student-`t`, Snedecor-`F`, Chi-Quadrat (`χ²`), Pearson-`r` und Standardnormalverteilung `z` ohne externe Mathematikpakete.
- **Dokumentierte Rundungsregel**: Bewertet berichtete p-Werte mit `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`, um reguläre Rundung von echten Rechenfehlern zu trennen.
- **Nachvollziehbare Nachweise**: Erfasst exakte Start-/End-Offsets und erzeugt `dsh-research-core`-kompatible REP-v1-Datensätze.
- **Benchmark-geprüft**: Auf `dsh-research-bench` stats v0.1.0 (30 Fälle via `pnpm run bench:stats`): precision `1.00`, recall `1.00`, F1 `1.00`, clean FPR `0.00`.

## Funktionsweise

![dsh-statcheck Ablaufdiagramm](docs/assets/dsh-statcheck-flow-v5-light.svg)

1. **Extraktion**: Parst APA-Notationen für `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, `p`-Operatoren (`=`, `<`, `>`) und optionale 95-%-KIs inklusive Zeichenpositionen.
2. **Neuberechnung**: Berechnet zweiseitige p-Werte für `t`, `r`, `z` und obere Tail-p-Werte für `F` sowie `χ²`.
3. **Regelprüfung & Bericht**: Wendet `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` an, persistiert optional REP-v1-Artefakte unter `.statcheck` und erzeugt Markdown- oder SARIF-2.1.0-Ausgaben.

## Befehle, Tools & UI

| Tool | Zweck | Wesentliche Ausgabe |
| :--- | :--- | :--- |
| `stat_check` | Text oder Manuskripte auf APA-Statistiken (`t`, `F`, `χ²`, `r`, `z`, optionale 95-%-KIs) prüfen | Fundstellen mit exakten Zeichenbereichen, Konsistenzstatus und REP-v1-Nachweisen |
| `stat_recompute` | Exakten p-Wert eines einzelnen Testwerts nachrechnen (`t`/`r`/`z` zweiseitig, `F`/`χ²` oberer Tail) | Neu berechneter p-Wert und Vergleich gegen die Rundungstoleranz |
| `stat_report` | Ergebnisse aus `stat_check` für Review oder Automatisierung aufbereiten | Markdown-Zusammenfassung + SARIF-2.1.0-JSON |

## Konfiguration

Das vollständige Schema steht in [docs/configuration.md](docs/configuration.md).

| Schlüssel | Standard | Beschreibung |
| :--- | :--- | :--- |
| `enabled` | `true` | Aktiviert oder deaktiviert die Tool-Registrierung von `dsh-statcheck` |
| `root` | `.statcheck` | Workspace-relatives Verzeichnis für gespeicherte REP-v1-Nachweise und Berichte |
| `workspaceRoot` | `process.cwd()` | Wurzelgrenze für Dateizugriffe und Persistenz |
| `maxChars` | `2000000` | Maximal zulässige Eingabelänge in Zeichen pro `stat_check`-Aufruf |
| `maxFindings` | `500` | Maximale Anzahl zurückgegebener Fundstellen pro Scan |
| `persist` | `true` | Legt fest, ob REP-v1-Nachweise unter `root` gespeichert werden |

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Offline & netzwerkfrei**: Reine lokale Berechnung ohne ausgehende Netzwerkanfragen und mit null npm-Laufzeitabhängigkeiten.
- **Workspace-Grenze**: Lese- und Schreibvorgänge bleiben auf `workspaceRoot` und `root` (`.statcheck`) beschränkt, abgesichert durch `maxChars` und `maxFindings`.
- **Bekannte Einschränkungen**: Ausgelegt auf Standard-APA-Notationen (`t`, `F`, `χ²`, `r`, `z`); nicht standardisierte Tabellen, unmarkierte einseitige Tests oder bayesianische/nichtparametrische Verfahren werden nicht automatisch geprüft. Rechnerische Konsistenz belegt weder Rohdatenintegrität noch methodische Validität.

## Kompatibilität

- **DSH-Host**: `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer-Abhängigkeiten**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`

## Erweiterungen & fortgeschrittene Nutzung

- **CI- & Redaktions-Pipelines**: SARIF 2.1.0 über `stat_report` exportieren, um Prüfhinweise in Pull Requests oder redaktionellen Workflows anzuzeigen.
- **Lokale Benchmark-Reproduktion**: Mit `pnpm run bench:stats` die 30 Fälle von `dsh-research-bench` stats v0.1.0 lokal nachvollziehen.
- **Individuelle Grenzen**: `maxChars` und `maxFindings` anpassen oder `persist: false` für flüchtige Prüfungen im Arbeitsspeicher setzen.

## Häufige Fragen (FAQ)

- **Warum gilt ein leicht abweichender p-Wert noch als konsistent?** Wegen üblicher Rundung in Manuskripten nutzt `dsh-statcheck` die Regel `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`, um Fehlalarme zu vermeiden.
- **Berechnet `stat_recompute` zweiseitige oder einseitige p-Werte?** Zweiseitig für `t`, `r`, `z` und oberer Tail für `F` sowie `χ²`.
- **Werden Manuskripttexte an externe Server gesendet?** Nein. Sämtliche Berechnungen und Berichte laufen vollständig lokal offline.

## Ökosystem & Interoperabilität

Teil der DSH-Research-Plugin-Familie (siehe [docs/family.md](docs/family.md)). Die erzeugten REP-v1-Nachweise sind direkt mit `dsh-research-core` sowie weiteren Plugins für Literaturregister, Gutachtenantworten und Retraction-Prüfungen kompatibel.

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

Lizenziert unter [Apache-2.0](LICENSE). Hinweise zu Drittanbietern und Sicherheitsmeldungen finden sich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) und [SECURITY.md](SECURITY.md).
