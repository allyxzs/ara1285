[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

<img src="assets/logo.svg" width="96" alt="Logo de ARA 1285">

# ARA 1285 · Gestor de Proyectos Comerciales

**Un tablero plata-azul para tus proyectos comerciales — etapa del pipeline, salud, consumo de presupuesto y previsión ponderada, local y privado.**

![Demo](assets/demo.gif)

## Qué hace

ARA 1285 organiza los **procesos e indicadores de proyectos comerciales** que describes en JSON. Cada proyecto trae su etapa del pipeline (descubrimiento, propuesta, negociación, entrega, cerrado), presupuesto y gasto, ingresos previstos, progreso vs plan, tareas completadas/total, riesgos abiertos y días hasta el plazo. Con esos indicadores calcula:

- una **puntuación de salud (0–100)** ponderada entre cronograma, presupuesto, tareas, riesgo y plazo;
- un **estado** por proyecto (en curso, en riesgo, crítico, completado) con **alertas** explícitas (atrasado, sobre el presupuesto, quemando rápido, plazo vencido/cercano, muchos riesgos, tareas atrasadas);
- una **próxima acción** por proyecto (plan de recuperación, congelar y rehacer la previsión, desbloquear tareas, revisión de riesgos, renegociar el plazo…);
- totales de la cartera: conteo por etapa, uso de presupuesto, finalización de tareas y **previsión de ingresos ponderada por etapa** (descubrimiento 15%, propuesta 50%, negociación 75%, entrega 90%, cerrado 100%).

La interfaz web es un **tablero de proyectos** oscuro premium: una columna de vidrio por etapa, tarjetas KPI arriba, píldoras de filtro por estado y una caja JSON para analizar tu propia cartera. La interfaz es totalmente **trilingüe (EN/PT/ES)** con selector visible, preferencia guardada e inglés por defecto.

## Demo (proyectos ficticios, fecha fija 2026-12-17)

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

![Captura del tablero](assets/print.png)

![Gráfico de salud](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero dependencias, sin paso de instalación.

```bash
./bin/ara1285 demo                              # demo sin conexión
./bin/ara1285 demo --json                       # demo en JSON
./bin/ara1285 manage exemplo/projetos.json      # tus proyectos en JSON
./bin/ara1285 manage file.json --json           # análisis completo en JSON
./bin/ara1285 grafico                           # imprime el gráfico SVG
./bin/ara1285 serve                             # tablero en http://127.0.0.1:12850/
./bin/ara1285 --version
make check                                      # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: una lista de proyectos, o `{"projects":[...]}`. Cada proyecto: `id`, `name`, `stage`, `budget`, `spent`, `forecastRevenue`, `progressPct`, `plannedProgressPct`, `tasksDone`, `tasksTotal`, `openRisks`, `daysToDeadline` (opcionalmente `client`, `owner`). Mira `exemplo/projetos.json`.

## API (solo local)

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1285","porta":12850}` |
| `GET /api/demo` | Análisis de la demo en JSON |
| `POST /api/manage` | Cuerpo: JSON de proyectos → análisis completo |

## Pruebas

```bash
node --test tests/*.test.ts   # núcleo, paridad de claves i18n, READMEs, servidor HTTP
make check                    # lo anterior + diff del gráfico determinístico
```

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:12850`, sin cuenta, sin telemetría, sin red externa y sin dependencias. Los números de tus proyectos nunca salen de la máquina.

## Límites honestos

Los pesos de salud y las probabilidades por etapa son heurísticas transparentes, no mediciones: el tablero razona sobre los indicadores que le das y no ve tu CRM, contratos ni equipo. Organiza y puntúa — no sustituye tu gobernanza de proyectos.

## Licencia

MIT © 2026 allyxzs. Mira [LICENSE](LICENSE).
