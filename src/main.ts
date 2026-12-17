// main.ts — CLI of ARA 1285 Commercial Project Manager
// (Gestor de Projetos Comerciais).
//
//   bin/ara1285 demo [--json]
//   bin/ara1285 manage exemplo/projetos.json [--json]
//   bin/ara1285 grafico [file.svg]
//   bin/ara1285 serve [--porta 12850]
//   bin/ara1285 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, ErroProjeto } from "./projetos.ts";
import { executarDemo, relatorio } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1285 · Commercial Project Manager ${VERSAO}
A silver-blue board for commercial projects — local and private.

Organizes the processes and indicators of commercial projects you
describe: pipeline stage (discovery, proposal, negotiation, delivery,
closed), budget and spend, forecast revenue, progress vs plan, tasks,
open risks and days to deadline become a health score (0-100), status,
alerts, a next action per project and a stage-weighted revenue forecast.

Usage:
  ./bin/ara1285 demo                          offline demo (fictional projects)
  ./bin/ara1285 demo --json                   the same demo as JSON
  ./bin/ara1285 manage exemplo/projetos.json  manage projects from a JSON file
  ./bin/ara1285 manage file.json --json       full analysis as JSON
  ./bin/ara1285 grafico                       print assets/grafico.svg
  ./bin/ara1285 grafico out.svg               write the chart to out.svg
  ./bin/ara1285 serve                         board at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1285 --version                     version
  ./bin/ara1285 help                          this help

Input JSON: an array of projects, or {"projects":[...]}. Each project:
  id, name, stage, budget, spent, forecastRevenue, progressPct,
  plannedProgressPct, tasksDone, tasksTotal, openRisks, daysToDeadline
  (optionally client, owner).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1285 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorio(demo).trimEnd());
    } else if (cmd === "manage" || cmd === "gerir") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroProjeto("usage: ara1285 manage <projects.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroProjeto(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analyze(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2)
        : relatorio(analise, `analysis of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroProjeto("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
