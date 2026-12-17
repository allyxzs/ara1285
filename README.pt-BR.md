[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 1285">

# ARA 1285 · Gestor de Projetos Comerciais

**Um quadro prata-azul para seus projetos comerciais — etapa do pipeline, saúde, consumo de orçamento e previsão ponderada, local e privado.**

![Demo](assets/demo.gif)

## O que faz

O ARA 1285 organiza os **processos e indicadores de projetos comerciais** que você descreve em JSON. Cada projeto traz a etapa do pipeline (descoberta, proposta, negociação, entrega, fechado), orçamento e gasto, receita prevista, progresso vs planejado, tarefas concluídas/total, riscos abertos e dias até o prazo. A partir desses indicadores ele calcula:

- uma **pontuação de saúde (0–100)** ponderada entre cronograma, orçamento, tarefas, risco e prazo;
- um **status** por projeto (no trilho, em risco, crítico, concluído) com **alertas** explícitos (atrasado, acima do orçamento, queimando rápido, prazo vencido/próximo, muitos riscos, tarefas atrasadas);
- uma **próxima ação** por projeto (plano de recuperação, congelar e refazer previsão, desbloquear tarefas, revisão de riscos, renegociar prazo…);
- totais do portfólio: contagem por etapa, uso de orçamento, conclusão de tarefas e **previsão de receita ponderada por etapa** (descoberta 15%, proposta 50%, negociação 75%, entrega 90%, fechado 100%).

A interface web é um **quadro de projetos** escuro premium: uma coluna de vidro por etapa, cartões de KPI no topo, pílulas de filtro por status e uma caixa JSON para analisar seu próprio portfólio. A interface é totalmente **trilíngue (EN/PT/ES)** com seletor visível, preferência salva e inglês como padrão.

## Demo (projetos fictícios, data fixa 2026-12-17)

```text
$ ./bin/ara1285 demo
ARA 1285 Commercial Project Manager — demo (fictional projects) (2026-12-17)
Projects: 8 · Average health: 75.7/100 · Tasks: 334/535 (62.4%)
Budget: 635,500 of 920,000 (69.1%) · Forecast revenue: 1,473,000 · Weighted: 1,189,250
Stages: discovery 1 · proposal 1 · negotiation 2 · delivery 3 · closed 1
Status: on-track 4 · at-risk 2 · critical 1 · completed 1

Projects (attention first — health / stage / budget use / next action):
  P-107 Insurance Claims Portal    health  47.4  negotiation budget  70.9%  critical  risk-review  alerts: behind-schedule,deadline-soon,many-risks,task-lag
  P-104 Logistics Dashboard        health  56.7  delivery    budget 108.6%  at-risk   renegotiate-deadline  alerts: over-budget,deadline-passed,many-risks
  ...
Needs attention: P-107, P-104, P-102 · Healthiest: P-108
```

![Print do quadro](assets/print.png)

![Gráfico de saúde](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero dependências, sem passo de instalação.

```bash
./bin/ara1285 demo                              # demo offline
./bin/ara1285 demo --json                       # demo em JSON
./bin/ara1285 manage exemplo/projetos.json      # seus projetos em JSON
./bin/ara1285 manage file.json --json           # análise completa em JSON
./bin/ara1285 grafico                           # imprime o gráfico SVG
./bin/ara1285 serve                             # quadro em http://127.0.0.1:12850/
./bin/ara1285 --version
make check                                      # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de projetos, ou `{"projects":[...]}`. Cada projeto: `id`, `name`, `stage`, `budget`, `spent`, `forecastRevenue`, `progressPct`, `plannedProgressPct`, `tasksDone`, `tasksTotal`, `openRisks`, `daysToDeadline` (opcionalmente `client`, `owner`). Veja `exemplo/projetos.json`.

## API (só local)

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1285","porta":12850}` |
| `GET /api/demo` | Análise da demo em JSON |
| `POST /api/manage` | Corpo: JSON de projetos → análise completa |

## Testes

```bash
node --test tests/*.test.ts   # núcleo, paridade de chaves i18n, READMEs, servidor HTTP
make check                    # o acima + diff do gráfico determinístico
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:12850`, sem conta, sem telemetria, sem rede externa e sem dependências. Os números dos seus projetos nunca saem da máquina.

## Limites honestos

Os pesos da saúde e as probabilidades por etapa são heurísticas transparentes, não medições: o quadro raciocina sobre os indicadores que você fornece e não enxerga seu CRM, contratos ou equipe. Ele organiza e pontua — não substitui sua governança de projetos.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
