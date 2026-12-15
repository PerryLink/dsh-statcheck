<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-statcheck: a chamada stat_check expandida na interface web do DeepSeek Harness, com os argumentos de entrada e a recomputação real (4 estatísticas: 2 consistent, 2 inconsistent, cada uma com o valor reportado, o p recalculado 0.0500 / 0.0406, o intervalo exato de caracteres e o id de evidência) e o relatório Markdown/SARIF do mesmo turno">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>stat_check</code> — a entrada é um parágrafo de resultados construído a partir das formas APA documentadas no README (uma t / F / r / χ² cada; dois p reportados estão deliberadamente desajustados) e a saída é recomputação real (4 estatísticas: 2 consistent, 2 inconsistent, cada uma com o valor reportado, o p recalculado 0.0500 / 0.0406, o intervalo exato de caracteres e o id de evidência) e o relatório Markdown/SARIF do mesmo turno. A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-statcheck

Versão atual `0.1.12`.

**Recalcula as estatísticas que um manuscrito relata — e sinaliza as que não fecham.**

*É aritmética, não acusação: cada achado mostra a estatística relatada, o valor p que ela realmente implica e os caracteres exatos de onde veio.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## O que faz

- Analisa relatos no estilo APA: `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, cada um com um `p = …`, `p < …` ou `p > …` próximo e um `95% CI [lo, hi]` opcional.
- Recalcula o valor p a partir da estatística relatada com distribuições sem dependências (t/r/z bicaudais, F/χ² de cauda superior).
- Sinaliza a autocontradição com o valor relatado, o valor recalculado, o intervalo de caracteres e um código de ocorrência estável.
- Confere o CI contra a significância (um p significativo com CI que inclui 0 é uma contradição).
- Emite Markdown e **SARIF 2.1.0**, e registra o texto analisado como um item de evidência REP v1 cujas verificações são os achados.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-light.svg" width="100%" alt="dsh-statcheck estrutura: um relato no estilo APA é analisado em estatísticas e valores p relatados, o p é recalculado a partir da estatística, cada relato é julgado consistente ou inconsistente com um intervalo de caracteres exato, e os achados viram um resumo, um item de evidência REP v1 e saída Markdown/SARIF; os rótulos do diagrama são os nomes reais de ferramentas, verificações e ocorrências">
</picture>

*Estrutura: analisar → recalcular → julgar; `findings[]` e `summary` são as duas saídas, e `stat_report` as renderiza como Markdown e SARIF 2.1.0. Os rótulos de token dentro do diagrama são os nomes reais de ferramentas, verificações e ocorrências, então a mesma imagem serve aos cinco idiomas.*

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-statcheck-tool-card-2026-12-13.png`: `stat_check` foi executada de verdade sobre um parágrafo de resultados construído a partir das formas APA documentadas no README (uma t / F / r / χ² cada; dois p reportados estão deliberadamente desajustados) (execução local de `tool.execute()` + `tool.output.render()`; as entradas e respostas dos fornecedores vêm de fixtures do repositório ou recursos incluídos, e a construção da entrada está registada no `capture.json` ao lado); a sua saída foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH dsh-v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas e continuam a ser mockups ilustrativos.

## O que não faz

- **Sem reanálise de dados.** Não é possível saber se a estatística relatada é apropriada para o desenho do estudo.
- **Sem acusações de má conduta.** Um achado significa “o p relatado não decorre da estatística relatada”. É um candidato à revisão humana, nunca um veredito sobre os autores.
- **Sem PDF/OCR.** Extraia o texto primeiro (`dsh-doc-anchor`) e passe `text` ou um caminho `.txt/.md/.tex/.html`.
- **Sem verificações de modelo ou pressupostos**, sem correção para comparações múltiplas, sem inferência de tamanho de amostra.
- **Sem ampliação silenciosa da tolerância.** A regra de arredondamento é fixa e documentada; um valor sinalizado continua sinalizado.

## Compatibilidade

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.1`** (verificado em 2026-12-12); linha peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependências em tempo de execução | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-statcheck
dsh --profile <name> --dump-config | grep dsh-statcheck
dsh plugin --profile <name> remove dsh-statcheck
```

## Ferramentas

### `stat_check`

`{ text?, path?, persist?, maxFindings? }` → `{ ok, summary, findings[], source, evidenceId?, recordPath? }`.

Cada achado: `statistic`, `df`, `text`, `charStart`, `charEnd`, `reported { statistic, p, pKind, pValue, ci? }`, `recomputed { p }`, `status` (`consistent`/`inconsistent`/`unparsed`), `issue?` (`p-value`/`p-threshold`/`ci`/`format`/`df`), `severity`, `detail`.

### `stat_recompute`

`{ statistic: 't'|'F'|'chi2'|'r'|'z', value, df[], p? }` → `{ ok, p, judgment? }`.
t/r/z são bicaudais; F/χ² de cauda superior. `p` usa a mesma regra de arredondamento de `stat_check`.

### `stat_report`

`{ findings, text? }` → `{ ok, markdown, sarif, summary }`. O SARIF leva um resultado de erro por achado inconsistente. Passe o texto original do manuscrito para mapear o `charStart` de cada achado a um `startLine`/`startColumn` real do SARIF; sem `text`, a região cai na linha 1 mais uma coluna de caractere (as propriedades `charStart`/`charEnd` são sempre exatas).

### Códigos de erro

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `OUT_OF_DOMAIN` · `STORE_ERROR`

## A regra de arredondamento (documentada, não ajustada)

Um `p = x` relatado é consistente quando `|recalculado − x| ≤ 0.5 × 10^-decimais + 0.001`.
O `0.001` extra absorve o fato de que a própria estatística costuma ser relatada arredondada (por exemplo, `t = 2.50` implica p ≈ .01855, normalmente escrito `.019`). `p < X` é consistente quando o valor recalculado fica abaixo de `X`; `p > X` quando fica acima.

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nada |
| `root` | `.statcheck` | raiz do armazenamento e dos registros |
| `workspaceRoot` | `process.cwd()` | os caminhos de manuscritos devem resolver dentro dela |
| `maxChars` | `2000000` | limite de caracteres analisados (acima disso falha, nunca trunca) |
| `maxFindings` | `500` | achados por chamada |
| `persist` | `true` | grava um snapshot e um registro REP |

## Avaliação

![dsh-statcheck benchmark: uma mockup ilustrativo (saída real renderizada) sobre 30 casos de estatística congelados — precision, recall e F1 de inconsistência valem 1, a taxa de falsos positivos em amostras limpas é 0 e a exatidão global é 1](https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-demo.gif)

*Animado: a saída real por stdout do adaptador de benchmark sobre os 30 casos de estatística congelados (`node bench/run-stats.mjs` com `BENCH_DIR` apontando para o checkout congelado de `dsh-research-bench`, sem rede; reexecutado em 2026-11-21). As pontuações perfeitas descrevem apenas estes casos construídos em torno de valores críticos — o aviso de escopo abaixo continua valendo.*

### Benchmark — `dsh-research-bench` stats v0.1.0 (30 casos)

```sh
pnpm run bench:stats
```

| métrica | valor |
|---|---:|
| precision de inconsistência | **1.00** |
| recall de inconsistência | **1.00** |
| F1 de inconsistência | **1.00** |
| taxa de falsos positivos em amostras limpas | **0.00** |
| exatidão da ocorrência quando sinalizada | **1.00** |
| exatidão global | **1.00** |

Predições brutas por caso: [`bench/results-stats.json`](bench/results-stats.json).

**Aviso de escopo**: o conjunto de dados é pequeno, sintético e limpo (10 frases consistentes + 20 inconsistentes construídas em torno de valores críticos publicados). Uma pontuação perfeita mostra que o analisador e o recálculo concordam com os rótulos de valor crítico nestas construções; **não** estima a exatidão em manuscritos reais. A regra de arredondamento e os códigos de ocorrência estão documentados para que o leitor possa discordar de um achado específico.

### Testes

- **43 testes em 6 arquivos**: caudas de distribuição contra valores críticos publicados (t/F/χ²/r/z), análise (todas as famílias, deslocamentos, limiares, CIs, várias estatísticas, não analisado), julgamento (p-value, limiar, formato, CI, df, domínios negativos de F/χ²), runtime (evidência + registro REP válido, reverificação sem conflito de evidência, limite de achados, tipo de arquivo/mídia, persist=false, escapes de caminho, limite de tamanho), ferramentas (esquemas, sucesso/falha, SARIF incl. um p recalculado nulo e o mapeamento de linha/coluna a partir do texto opcional) e contrato do pacote.

## Limitações conhecidas (v0.1)

- Não são modelados testes unicaudais, df fracionários de Welch, tabelas multi-modelo nem referências dentro do texto como “ver Tabela 2”.
- Apenas relatos APA em linha são analisados; valores `p` em tabelas ficam fora do escopo.
- A verificação de CI contra p assume um teste bicaudal do mesmo efeito com α = .05.
- Sem correção para comparações múltiplas.
- O mapeamento de linha/coluna do SARIF precisa do `text` opcional de `stat_report`; sem ele, a região é linha 1 + coluna de caractere (as propriedades exatas `charStart`/`charEnd` sempre estão presentes).

## Licença

Apache-2.0. Nenhum código de terceiros em tempo de execução.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
