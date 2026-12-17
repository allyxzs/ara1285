[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

<img src="assets/logo.svg" width="96" alt="ARA 1285 logo">

# ARA 1285 · Commercial Project Manager

**A silver-blue board for your commercial projects — pipeline stage, health, budget burn and weighted forecast, local and private.**

![Demo](assets/demo.gif)

## What it does

ARA 1285 organizes the **processes and indicators of commercial projects** you describe in JSON. Each project carries its pipeline stage (discovery, proposal, negotiation, delivery, closed), budget and spend, forecast revenue, progress vs plan, tasks done/total, open risks and days to deadline. From those indicators it computes:

- a **health score (0–100)** weighted across schedule, budget, tasks, risk and deadline;
- a **status** per project (on track, at risk, critical, completed) with explicit **alerts** (behind schedule, over budget, burning fast, deadline passed/soon, many risks, task lag);
- a **next action** per project (recovery plan, freeze and reforecast, unblock tasks, risk review, renegotiate deadline…);
- portfolio totals: stage counts, budget use, task completion and a **stage-weighted revenue forecast** (discovery 15%, proposal 50%, negotiation 75%, delivery 90%, closed 100%).

The web UI is a dark premium **project board**: one glass column per stage, KPI cards on top, status filter pills, and a JSON box to analyze your own portfolio. The interface is fully **trilingual (EN/PT/ES)** with a visible selector, saved preference, and English by default.

## Demo (fictional projects, fixed date 2026-12-17)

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

![Board screenshot](assets/print.png)

![Health chart](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping). Zero dependencies, no install step.

```bash
./bin/ara1285 demo                              # offline demo
./bin/ara1285 demo --json                       # demo as JSON
./bin/ara1285 manage exemplo/projetos.json      # your projects from JSON
./bin/ara1285 manage file.json --json           # full analysis as JSON
./bin/ara1285 grafico                           # print the SVG chart
./bin/ara1285 serve                             # board at http://127.0.0.1:12850/
./bin/ara1285 --version
make check                                      # tests + chart diff + demo + example
```

Input JSON: an array of projects, or `{"projects":[...]}`. Each project: `id`, `name`, `stage`, `budget`, `spent`, `forecastRevenue`, `progressPct`, `plannedProgressPct`, `tasksDone`, `tasksTotal`, `openRisks`, `daysToDeadline` (optionally `client`, `owner`). See `exemplo/projetos.json`.

## API (local only)

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1285","porta":12850}` |
| `GET /api/demo` | Demo analysis as JSON |
| `POST /api/manage` | Body: projects JSON → full analysis |

## Tests

```bash
node --test tests/*.test.ts   # core, i18n key parity, READMEs, HTTP server
make check                    # the above + deterministic chart diff
```

## Privacy

Local and private: the server binds only to `127.0.0.1:12850`, there is no account, no telemetry, no external network and no dependency. Your project numbers never leave the machine.

## Honest limits

The health weights and stage probabilities are transparent heuristics, not measurements: the board reasons over the indicators you supply and cannot see your CRM, contracts or team. It organizes and scores — it does not replace your project governance.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
