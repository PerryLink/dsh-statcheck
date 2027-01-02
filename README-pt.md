# dsh-statcheck

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Recalcule valores p a partir de estatísticas t, F, χ², r e z reportadas em formato APA, sinalize inconsistências de arredondamento ou decisão e emita evidências REP além de relatórios SARIF 2.1.0.**

![dsh-statcheck tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · Zero dependências de execução
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,887** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-statcheck); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-statcheck` analisa manuscritos em busca de relatos estatísticos no estilo APA (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)` e `z`), recalcula os valores p exatos localmente sem dependências externas, verifica intervalos de confiança opcionais de 95% em relação à significância relatada e destaca inconsistências com intervalos exatos de caracteres e evidências REP v1. No benchmark `dsh-research-bench` stats v0.1.0 (30 casos via `pnpm run bench:stats`), atinge 1.00 de precisão, 1.00 de revocação, 1.00 de F1 e 0.00 de taxa de falsos positivos em casos limpos.

## Início rápido

Instale o plugin junto com `dsh-research-core`:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Habilite-o na configuração do DeepSeek Harness:

```yaml
plugins:
  "dsh-statcheck":
    enabled: true
    root: ".statcheck"
    maxFindings: 500
    persist: true
```

Execute `stat_check` em texto de manuscrito ou arquivo do workspace, `stat_recompute` em uma estatística de teste individual e `stat_report` para exportar saída em Markdown ou SARIF 2.1.0.

## Capacidades principais

- **Auditoria estatística APA (`stat_check`)**: Analisa expressões `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)` e `z`, recalcula valores p, verifica ICs opcionais de 95% em relação à significância e retorna intervalos exatos de caracteres com evidências REP v1.
- **Calculadora direta de valor p (`stat_recompute`)**: Calcula valores p bilaterais para `t`, `r` e `z` e valores p de cauda superior para `F` e `χ²` diretamente a partir dos graus de liberdade e valores de teste.
- **Regra de consistência sensível ao arredondamento**: Aplica `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` para evitar falsos alarmes causados pelo arredondamento decimal padrão da APA.
- **Exportação Markdown e SARIF 2.1.0 (`stat_report`)**: Formata descobertas como uma tabela Markdown legível ou um relatório SARIF 2.1.0 pronto para gates de pré-verificação em CI.

## Como funciona

![dsh-statcheck statistical parsing and p-value verification workflow](docs/assets/dsh-statcheck-flow-v5-light.svg)

`stat_check` extrai tuplas estatísticas em formato APA e intervalos de caracteres de textos locais, delega o cálculo exato de probabilidade de cauda às mesmas rotinas numéricas usadas por `stat_recompute` (bilateral para `t`/`r`/`z`, cauda superior para `F`/`χ²`), compara os valores recalculados com os valores p relatados usando a fórmula de tolerância de arredondamento, verifica o alinhamento opcional de ICs de 95% e, opcionalmente, persiste evidências REP v1 em `.statcheck`.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade | Saída principal |
|---|---|---|
| `stat_check` | Analisa texto em busca de relatos APA `t`, `F`, `χ²`, `r`, `z` e verifica valores p / ICs de 95% | Descobertas com intervalos exatos de caracteres, sinalizadores de inconsistência, evidência REP v1 |
| `stat_recompute` | Recalcula o valor p exato para uma única estatística de teste | Valor p bilateral (`t`/`r`/`z`) ou de cauda superior (`F`/`χ²`) |
| `stat_report` | Formata descobertas de auditoria estatística para revisão ou CI | Tabela resumo em Markdown + relatório SARIF 2.1.0 |

## Configuração

As opções configuráveis incluem `enabled` (`true`), `root` (`.statcheck`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `maxFindings` (`500`) e `persist` (`true`). Consulte [docs/configuration.md](docs/configuration.md) para detalhes completos.

## Limites de segurança, permissões e limitações conhecidas

- **Zero acesso à rede**: Toda análise, cálculo numérico e geração de relatórios ocorre localmente no processo, com zero dependências de execução.
- **Limites de entrada e descobertas**: Rejeita entradas maiores que `maxChars` (`2,000,000`) e limita descobertas a `maxFindings` (`500`).
- **Persistência no escopo do workspace**: Grava artefatos apenas sob `root` dentro de `workspaceRoot` quando `persist` está habilitado.
- **Escopo dos testes estatísticos**: Avalia expressões `t`, `F`, `χ²`, `r` e `z` em formato APA; testes unilaterais, valores p ajustados/corrigidos (ex.: Bonferroni/FDR) ou tabelas fora do padrão APA devem ser revisados no contexto.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `^22.19.0 || >=24.9.0`
- **Dependências peer**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Dependências de execução**: Nenhuma (zero dependências)

## Extensões e uso avançado

- **Reproduza o benchmark**: Execute `pnpm run bench:stats` contra `dsh-research-bench` stats v0.1.0 (30 casos: precisão 1.00, revocação 1.00, F1 1.00, FPR limpo 0.00).
- **Combine com `dsh-research-skills`**: Inclua `stat_check` no SOP `manuscript-preflight` para detectar erros de relato antes da submissão ao periódico.

## Perguntas frequentes

**Como o `dsh-statcheck` lida com valores p arredondados em manuscritos APA?**
Ele aplica a regra de tolerância `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` para que valores arredondados corretamente não sejam sinalizados como erros.

**Quais convenções de cauda são usadas por `stat_recompute`?**
Bilateral para `t`, `r` e `z`; cauda superior para `F` e `χ²`.

**O `dsh-statcheck` requer R ou Python?**
Não. Todos os cálculos de distribuições estatísticas são implementados em TypeScript com zero dependências de execução.

## Ecossistema e interoperabilidade

`dsh-statcheck` emite evidências REP v1 interoperáveis com `dsh-research-core`, `dsh-research-skills` (`manuscript-preflight`) e `dsh-research-report`. Veja o catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

Licenciado sob a licença [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
