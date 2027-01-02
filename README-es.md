# dsh-statcheck

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Recalcula valores p a partir de estadísticos t, F, χ², r y z informados en formato APA, señala inconsistencias de redondeo o decisión, y emite evidencia REP además de informes SARIF 2.1.0.**

![dsh-statcheck tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · Cero dependencias de ejecución
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,887** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-statcheck); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-statcheck` analiza manuscritos en busca de informes estadísticos en estilo APA (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)` y `z`), recalcula los valores p exactos localmente sin dependencias externas, verifica intervalos de confianza opcionales del 95 % frente a la significación informada y resalta inconsistencias con rangos exactos de caracteres y evidencia REP v1. En el benchmark `dsh-research-bench` stats v0.1.0 (30 casos mediante `pnpm run bench:stats`), alcanza 1.00 de precisión, 1.00 de exhaustividad, 1.00 de F1 y 0.00 de tasa de falsos positivos en casos limpios.

## Inicio rápido

Instala el complemento junto con `dsh-research-core`:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Habilítalo en tu configuración de DeepSeek Harness:

```yaml
plugins:
  "dsh-statcheck":
    enabled: true
    root: ".statcheck"
    maxFindings: 500
    persist: true
```

Ejecuta `stat_check` sobre texto de un manuscrito o un archivo del espacio de trabajo, `stat_recompute` sobre un estadístico de prueba individual y `stat_report` para exportar resultados en Markdown o SARIF 2.1.0.

## Capacidades principales

- **Auditoría estadística APA (`stat_check`)**: Analiza expresiones `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)` y `z`, recalcula valores p, comprueba intervalos de confianza opcionales del 95 % frente a la significación y devuelve rangos exactos de caracteres con evidencia REP v1.
- **Calculadora directa de valores p (`stat_recompute`)**: Calcula valores p bilaterales para `t`, `r` y `z`, y valores p de cola superior para `F` y `χ²` directamente a partir de grados de libertad y valores de prueba.
- **Regla de consistencia consciente del redondeo**: Aplica `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` para evitar falsas alarmas provocadas por el redondeo decimal estándar de APA.
- **Exportación en Markdown y SARIF 2.1.0 (`stat_report`)**: Da formato a los hallazgos como una tabla Markdown legible o un informe SARIF 2.1.0 listo para compuertas de verificación previa en CI.

## Cómo funciona

![dsh-statcheck statistical parsing and p-value verification workflow](docs/assets/dsh-statcheck-flow-v5-light.svg)

`stat_check` extrae tuplas estadísticas en formato APA y sus rangos de caracteres del texto local, delega el cálculo exacto de probabilidad de cola a las mismas rutinas numéricas que utiliza `stat_recompute` (bilateral para `t`/`r`/`z`, cola superior para `F`/`χ²`), compara los valores recalculados con los valores p informados mediante la fórmula de tolerancia de redondeo, verifica la alineación opcional de los IC del 95 % y, opcionalmente, guarda la evidencia REP v1 en `.statcheck`.

## Comandos, herramientas e interfaz

| Herramienta | Propósito | Salida clave |
|---|---|---|
| `stat_check` | Analiza texto en busca de informes APA `t`, `F`, `χ²`, `r`, `z` y verifica valores p / IC del 95 % | Hallazgos con rangos exactos de caracteres, marcas de inconsistencia, evidencia REP v1 |
| `stat_recompute` | Recalcula el valor p exacto para un solo estadístico de prueba | Valor p bilateral (`t`/`r`/`z`) o de cola superior (`F`/`χ²`) |
| `stat_report` | Da formato a los hallazgos de auditoría estadística para revisión o CI | Tabla resumen en Markdown + informe SARIF 2.1.0 |

## Configuración

Las opciones configurables incluyen `enabled` (`true`), `root` (`.statcheck`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `maxFindings` (`500`) y `persist` (`true`). Consulta [docs/configuration.md](docs/configuration.md) para ver todos los detalles.

## Límites de seguridad, permisos y limitaciones conocidas

- **Cero acceso a la red**: Todo el análisis, el cálculo numérico y la generación de informes se ejecutan localmente en proceso con cero dependencias de ejecución.
- **Límites de entrada y hallazgos**: Rechaza entradas mayores que `maxChars` (`2,000,000`) y limita los hallazgos a `maxFindings` (`500`).
- **Persistencia limitada al espacio de trabajo**: Escribe artefactos únicamente bajo `root` dentro de `workspaceRoot` cuando `persist` está habilitado.
- **Alcance de pruebas estadísticas**: Evalúa expresiones `t`, `F`, `χ²`, `r` y `z` en formato APA; las pruebas unilaterales, los valores p ajustados/corregidos (p. ej., Bonferroni/FDR) o las tablas fuera de formato APA deben revisarse en contexto.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `^22.19.0 || >=24.9.0`
- **Dependencias peer**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Dependencias de ejecución**: Ninguna (cero dependencias)

## Extensiones y uso avanzado

- **Reproducir el benchmark**: Ejecuta `pnpm run bench:stats` contra `dsh-research-bench` stats v0.1.0 (30 casos: precisión 1.00, exhaustividad 1.00, F1 1.00, FPR limpio 0.00).
- **Combinar con `dsh-research-skills`**: Incluye `stat_check` en el SOP `manuscript-preflight` para detectar errores de reporte antes de enviar a una revista.

## Preguntas frecuentes

**¿Cómo maneja `dsh-statcheck` los valores p redondeados en manuscritos APA?**
Aplica la regla de tolerancia `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` para que los valores redondeados correctamente no se marquen como errores.

**¿Qué convenciones de cola utiliza `stat_recompute`?**
Bilateral para `t`, `r` y `z`; cola superior para `F` y `χ²`.

**¿`dsh-statcheck` requiere R o Python?**
No. Todos los cálculos de distribuciones estadísticas están implementados en TypeScript con cero dependencias de ejecución.

## Ecosistema e interoperabilidad

`dsh-statcheck` emite evidencia REP v1 interoperable con `dsh-research-core`, `dsh-research-skills` (`manuscript-preflight`) y `dsh-research-report`. Explora el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

Licenciado bajo la licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
