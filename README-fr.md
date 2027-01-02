# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Vérifiez hors ligne les statistiques au format APA (`t`, `F`, `χ²`, `r`, `z` et IC à 95 % optionnels) sans aucune dépendance d'exécution et avec des preuves traçables REP v1.**

- **Compatibilité** : DSH `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1`
- **Licence** : Apache-2.0 · **Dépendances d'exécution** : 0

![Carte outil dsh-statcheck](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

## Vue d'ensemble

`dsh-statcheck` extrait les résultats statistiques au format APA dans vos manuscrits, recalcule les valeurs p exactes et les intervalles de confiance à 95 % optionnels à l'aide de distributions intégrées sans dépendance externe, puis signale les écarts arithmétiques ou de seuil décisionnel selon une règle d'arrondi explicite. Chaque constat conserve les positions exactes de caractères et produit un enregistrement REP v1 vérifiable.

## Démarrage rapide

Installez le plugin avec `dsh-research-core` :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Flux d'utilisation :

1. Appelez `stat_check` sur un texte ou un fichier de l'espace de travail pour extraire les tests APA (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z` et IC à 95 % optionnels).
2. Examinez les écarts signalés et leurs plages de caractères exactes, ou appelez `stat_recompute` pour recalculer isolément une statistique.
3. Appelez `stat_report` pour exporter un tableau récapitulatif Markdown et un rapport SARIF 2.1.0.

## Capacités principales

- **Moteur de distributions sans dépendance** : Implémentations intégrées pour `t` de Student, `F` de Snedecor, khi-deux (`χ²`), `r` de Pearson et loi normale `z` sans bibliothèque mathématique tierce.
- **Règle d'arrondi explicite** : Applique `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` afin de distinguer un arrondi normal d'une incohérence réelle.
- **Preuves traçables REP v1** : Enregistre les offsets exacts de caractères et émet des preuves compatibles avec `dsh-research-core`.
- **Précision évaluée** : Sur `dsh-research-bench` stats v0.1.0 (30 cas via `pnpm run bench:stats`) : precision `1.00`, recall `1.00`, F1 `1.00`, clean FPR `0.00`.

## Fonctionnement

![Diagramme de flux dsh-statcheck](docs/assets/dsh-statcheck-flow-v5-light.svg)

1. **Extraction** : Analyse les expressions APA `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, les opérateurs `p` (`=`, `<`, `>`) et les IC à 95 % optionnels en conservant les positions de caractères.
2. **Recalcul** : Calcule les valeurs p bilatérales pour `t`, `r`, `z` et les valeurs p de queue supérieure pour `F` et `χ²`.
3. **Évaluation et rapport** : Vérifie `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`, classe les résultats, enregistre optionnellement les artefacts REP v1 sous `.statcheck` et génère les rapports Markdown ou SARIF 2.1.0.

## Commandes, outils et interface

| Outil | Rôle | Sortie principale |
| :--- | :--- | :--- |
| `stat_check` | Analyser un texte ou manuscrit pour les statistiques APA (`t`, `F`, `χ²`, `r`, `z`, IC 95 % optionnels) | Constats avec plages de caractères exactes, statut de cohérence et preuves REP v1 |
| `stat_recompute` | Recalculer la valeur p exacte d'une statistique unique (`t`/`r`/`z` bilatéral, `F`/`χ²` queue supérieure) | Valeur p recalculée et comparaison à la tolérance d'arrondi |
| `stat_report` | Mettre en forme les résultats de `stat_check` pour la revue ou l'automatisation | Tableau Markdown + JSON SARIF 2.1.0 |

## Configuration

Voir [docs/configuration.md](docs/configuration.md) pour le schéma complet.

| Clé | Valeur par défaut | Description |
| :--- | :--- | :--- |
| `enabled` | `true` | Active ou désactive l'enregistrement des outils `dsh-statcheck` |
| `root` | `.statcheck` | Répertoire relatif à l'espace de travail pour stocker les preuves REP v1 et rapports |
| `workspaceRoot` | `process.cwd()` | Limite racine pour la lecture de fichiers et la persistance |
| `maxChars` | `2000000` | Nombre maximal de caractères acceptés par appel `stat_check` |
| `maxFindings` | `500` | Nombre maximal de constats renvoyés par analyse |
| `persist` | `true` | Indique s'il faut persister les enregistrements REP v1 dans `root` |

## Limites de sécurité, permissions et limitations connues

- **100 % hors ligne** : Calcul purement local sans requête réseau sortante et avec zéro dépendance npm à l'exécution.
- **Périmètre de travail** : Les lectures et écritures restent confinées à `workspaceRoot` et `root` (`.statcheck`), plafonnées par `maxChars` et `maxFindings`.
- **Limitations connues** : Cible les formats APA standards (`t`, `F`, `χ²`, `r`, `z`) ; les tableaux atypiques, tests unilatéraux non signalés ou analyses bayésiennes/non paramétriques ne sont pas vérifiés automatiquement. La cohérence arithmétique ne prouve ni l'intégrité des données brutes ni la validité du protocole.

## Compatibilité

- **Hôte DSH** : `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1`
- **Dépendances paires (Peer dependencies)** : `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`

## Extensions et utilisation avancée

- **Pipelines CI et éditoriaux** : Exportez SARIF 2.1.0 via `stat_report` pour annoter les vérifications dans les revues automatisées.
- **Reproduction du benchmark** : Exécutez `pnpm run bench:stats` pour reproduire localement les 30 cas de `dsh-research-bench` stats v0.1.0.
- **Limites personnalisées** : Ajustez `maxChars`, `maxFindings`, ou définissez `persist: false` pour des vérifications éphémères en mémoire.

## FAQ

- **Pourquoi une légère différence de valeur p reste-t-elle cohérente ?** Les valeurs publiées étant arrondies, `dsh-statcheck` applique `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` pour éviter les faux positifs d'arrondi.
- **`stat_recompute` est-il bilatéral ou unilatéral ?** Bilatéral pour `t`, `r`, `z` ; queue supérieure pour `F` et `χ²`.
- **Le texte du manuscrit est-il envoyé à un serveur externe ?** Non. Tout s'exécute localement hors ligne.

## Écosystème et interopérabilité

Fait partie de la famille DSH Research (voir [docs/family.md](docs/family.md)). Les preuves REP v1 produites sont directement compatibles avec `dsh-research-core` et les autres plugins de revue de littérature, de réponse aux relecteurs et de suivi des rétractations.

## Développement et licence

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

Distribué sous licence [Apache-2.0](LICENSE). Consultez [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) et [SECURITY.md](SECURITY.md) pour les mentions légales et la sécurité.
