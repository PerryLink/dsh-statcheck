<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-statcheck: la llamada stat_check expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la recomputación real (4 estadísticos: 2 consistent, 2 inconsistent, cada uno con el valor reportado, el p recomputado 0.0500 / 0.0406, el rango exacto de caracteres y el id de evidencia) más el informe Markdown/SARIF del mismo turno">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>stat_check</code> — la entrada es un párrafo de resultados construido a partir de las formas APA documentadas en el README (una t / F / r / χ² cada una; dos p notificados están deliberadamente desajustados) y la salida es recomputación real (4 estadísticos: 2 consistent, 2 inconsistent, cada uno con el valor reportado, el p recomputado 0.0500 / 0.0406, el rango exacto de caracteres y el id de evidencia) más el informe Markdown/SARIF del mismo turno. La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-statcheck

Versión actual `0.1.15`.

**Recalcula las estadísticas que reporta un manuscrito — y marca las que no cuadran.**

*Es aritmética, no acusación: cada hallazgo muestra la estadística reportada, el valor p que realmente implica y los caracteres exactos de los que proviene.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Qué hace

- Analiza informes de estilo APA: `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, cada uno con un `p = …`, `p < …` o `p > …` cercano y un `95% CI [lo, hi]` opcional.
- Recalcula el valor p a partir de la estadística reportada con distribuciones sin dependencias (t/r/z de dos colas, F/χ² de cola superior).
- Marca la autocontradicción con el valor reportado, el valor recalculado, el intervalo de caracteres y un código de incidencia estable.
- Comprueba el CI frente a la significación (un p significativo con un CI que incluye 0 es una contradicción).
- Emite Markdown y **SARIF 2.1.0**, y registra el texto analizado como un elemento de evidencia REP v1 cuyas comprobaciones son los hallazgos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-light.svg" width="100%" alt="dsh-statcheck estructura: un informe de estilo APA se analiza en estadísticas y valores p reportados, el p se recalcula a partir de la estadística, cada informe se juzga consistente o inconsistente con un intervalo de caracteres exacto, y los hallazgos se convierten en un resumen, un elemento de evidencia REP v1 y salida Markdown/SARIF; las etiquetas del diagrama son los nombres reales de herramientas, comprobaciones e incidencias">
</picture>

*Estructura: analizar → recalcular → juzgar; `findings[]` y `summary` son las dos salidas, y `stat_report` las renderiza como Markdown y SARIF 2.1.0. Las etiquetas de token dentro del diagrama son los nombres reales de herramientas, comprobaciones e incidencias, así que la misma imagen sirve para los cinco idiomas.*

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-statcheck-tool-card-2026-12-13.png`: `stat_check` se ejecutó de verdad sobre un párrafo de resultados construido a partir de las formas APA documentadas en el README (una t / F / r / χ² cada una; dos p notificados están deliberadamente desajustados) (ejecución local de `tool.execute()` + `tool.output.render()`; las entradas y respuestas de los proveedores vienen de fixtures del repositorio o recursos incluidos, y la construcción de la entrada está registrada en el `capture.json` contiguo); su salida se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

## Qué no hace

- **Sin reanálisis de datos.** No puede saber si la estadística reportada es apropiada para el diseño.
- **Sin acusaciones de mala conducta.** Un hallazgo significa «el p reportado no se sigue de la estadística reportada». Es un candidato para revisión humana, nunca un veredicto sobre los autores.
- **Sin PDF/OCR.** Extrae primero el texto (`dsh-doc-anchor`) y pasa `text` o una ruta `.txt/.md/.tex/.html`.
- **Sin comprobaciones de modelo o supuestos**, sin corrección por comparaciones múltiples, sin inferencia del tamaño de muestra.
- **Sin ampliación silenciosa de la tolerancia.** La regla de redondeo es fija y está documentada; un valor marcado sigue marcado.

## Compatibilidad

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado 2026-12-18); línea peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-statcheck
dsh --profile <name> --dump-config | grep dsh-statcheck
dsh plugin --profile <name> remove dsh-statcheck
```

## Herramientas

### `stat_check`

`{ text?, path?, persist?, maxFindings? }` → `{ ok, summary, findings[], source, evidenceId?, recordPath? }`.

Cada hallazgo: `statistic`, `df`, `text`, `charStart`, `charEnd`, `reported { statistic, p, pKind, pValue, ci? }`, `recomputed { p }`, `status` (`consistent`/`inconsistent`/`unparsed`), `issue?` (`p-value`/`p-threshold`/`ci`/`format`/`df`), `severity`, `detail`.

### `stat_recompute`

`{ statistic: 't'|'F'|'chi2'|'r'|'z', value, df[], p? }` → `{ ok, p, judgment? }`.
t/r/z son de dos colas; F/χ² de cola superior. `p` usa la misma regla de redondeo que `stat_check`.

### `stat_report`

`{ findings, text? }` → `{ ok, markdown, sarif, summary }`. SARIF lleva un resultado de error por cada hallazgo inconsistente. Pasa el texto original del manuscrito para mapear el `charStart` de cada hallazgo a un `startLine`/`startColumn` real de SARIF; sin `text`, la región cae en la línea 1 más una columna de carácter (las propiedades `charStart`/`charEnd` siempre son exactas).

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `OUT_OF_DOMAIN` · `STORE_ERROR`

## La regla de redondeo (documentada, no ajustada)

Un `p = x` reportado es consistente cuando `|recalculado − x| ≤ 0.5 × 10^-decimales + 0.001`.
El `0.001` extra absorbe el hecho de que la estadística en sí suele reportarse redondeada (p. ej. `t = 2.50` implica p ≈ .01855, que suele escribirse `.019`). `p < X` es consistente cuando el valor recalculado está por debajo de `X`; `p > X` cuando está por encima.

## Configuración

| Clave | Predeterminado | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.statcheck` | raíz del almacén y de los registros |
| `workspaceRoot` | `process.cwd()` | las rutas de manuscritos deben resolverse dentro de ella |
| `maxChars` | `2000000` | límite de caracteres analizados (por encima falla, nunca trunca) |
| `maxFindings` | `500` | hallazgos por llamada |
| `persist` | `true` | guarda una instantánea y un registro REP |

## Evaluación

![dsh-statcheck benchmark: una mockup ilustrativo (salida real renderizada) sobre 30 casos de estadística congelados — precision, recall y F1 de inconsistencia valen 1, la tasa de falsos positivos en muestras limpias es 0 y la exactitud global es 1](https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-demo.gif)

*Animado: la salida real por stdout del adaptador de benchmark sobre los 30 casos de estadística congelados (`node bench/run-stats.mjs` con `BENCH_DIR` apuntando al checkout congelado de `dsh-research-bench`, sin red; reejecutado el 2026-11-21). Las puntuaciones perfectas describen solo estos casos construidos alrededor de valores críticos — la advertencia de alcance de abajo sigue aplicando.*

### Benchmark — `dsh-research-bench` stats v0.1.0 (30 casos)

```sh
pnpm run bench:stats
```

| métrica | valor |
|---|---:|
| precision de inconsistencia | **1.00** |
| recall de inconsistencia | **1.00** |
| F1 de inconsistencia | **1.00** |
| tasa de falsos positivos en muestras limpias | **0.00** |
| exactitud de la incidencia al marcar | **1.00** |
| exactitud global | **1.00** |

Predicciones sin procesar por caso: [`bench/results-stats.json`](bench/results-stats.json).

**Advertencia de alcance**: el conjunto de datos es pequeño, sintético y limpio (10 frases consistentes + 20 inconsistentes construidas alrededor de valores críticos publicados). Una puntuación perfecta muestra que el analizador y el recálculo coinciden con las etiquetas de valor crítico en estas construcciones; **no** estima la exactitud sobre manuscritos reales. La regla de redondeo y los códigos de incidencia están documentados para que un lector pueda discrepar de un hallazgo concreto.

### Pruebas

- **43 pruebas en 6 archivos**: colas de distribución frente a valores críticos publicados (t/F/χ²/r/z), análisis (todas las familias, desplazamientos, umbrales, CI, varias estadísticas, no analizado), juicio (p-value, umbral, formato, CI, df, dominios negativos de F/χ²), runtime (evidencia + registro REP válido, reverificación sin conflicto de evidencia, tope de hallazgos, tipo de archivo/media, persist=false, escapes de ruta, límite de tamaño), herramientas (esquemas, éxito/fallo, SARIF incl. un p recalculado nulo y el mapeo de línea/columna desde el texto opcional) y contrato del paquete.

## Limitaciones conocidas (v0.1)

- No se modelan pruebas de una cola, df fraccionarios de Welch, tablas multi-modelo ni referencias dentro del texto como «ver Tabla 2».
- Solo se analizan informes APA en línea; los valores `p` en tablas quedan fuera de alcance.
- La comprobación de CI frente a p asume una prueba bilateral del mismo efecto con α = .05.
- Sin corrección por comparaciones múltiples.
- El mapeo de línea/columna de SARIF necesita el `text` opcional de `stat_report`; sin él, la región es línea 1 + columna de carácter (las propiedades exactas `charStart`/`charEnd` siempre están presentes).

## Licencia

Apache-2.0. Ningún código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
