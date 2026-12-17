// demo.ts — deterministic offline demo: 8 fictional commercial projects.
import { analyze } from "./projetos.ts";
import type { Analysis, ProjectInput } from "./projetos.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const PROJETOS_DEMO: ProjectInput[] = [
  { id: "P-101", name: "Retail Chain Rollout", stage: "delivery", client: "NorthMart", owner: "Ana", budget: 180000, spent: 121000, forecastRevenue: 260000, progressPct: 72, plannedProgressPct: 75, tasksDone: 58, tasksTotal: 80, openRisks: 2, daysToDeadline: 24 },
  { id: "P-102", name: "Bank Onboarding Suite", stage: "negotiation", client: "Banco Serra", owner: "Bruno", budget: 95000, spent: 41000, forecastRevenue: 170000, progressPct: 46, plannedProgressPct: 70, tasksDone: 21, tasksTotal: 55, openRisks: 5, daysToDeadline: 6 },
  { id: "P-103", name: "Hotel Booking Refresh", stage: "proposal", client: "Vista Hotels", owner: "Carla", budget: 60000, spent: 18500, forecastRevenue: 98000, progressPct: 34, plannedProgressPct: 35, tasksDone: 14, tasksTotal: 40, openRisks: 1, daysToDeadline: 31 },
  { id: "P-104", name: "Logistics Dashboard", stage: "delivery", client: "TransVale", owner: "Diego", budget: 140000, spent: 152000, forecastRevenue: 210000, progressPct: 81, plannedProgressPct: 90, tasksDone: 66, tasksTotal: 84, openRisks: 4, daysToDeadline: -3 },
  { id: "P-105", name: "Clinic Scheduling Pilot", stage: "discovery", client: "VidaCare", owner: "Ana", budget: 30000, spent: 6200, forecastRevenue: 75000, progressPct: 18, plannedProgressPct: 20, tasksDone: 7, tasksTotal: 36, openRisks: 1, daysToDeadline: 45 },
  { id: "P-106", name: "E-commerce Migration", stage: "delivery", client: "Loja Prisma", owner: "Elisa", budget: 220000, spent: 139000, forecastRevenue: 340000, progressPct: 68, plannedProgressPct: 65, tasksDone: 74, tasksTotal: 104, openRisks: 2, daysToDeadline: 38 },
  { id: "P-107", name: "Insurance Claims Portal", stage: "negotiation", client: "Segura+", owner: "Bruno", budget: 110000, spent: 78000, forecastRevenue: 190000, progressPct: 52, plannedProgressPct: 78, tasksDone: 30, tasksTotal: 72, openRisks: 6, daysToDeadline: 4 },
  { id: "P-108", name: "University CRM Launch", stage: "closed", client: "UniHorizonte", owner: "Carla", budget: 85000, spent: 79800, forecastRevenue: 130000, progressPct: 100, plannedProgressPct: 100, tasksDone: 64, tasksTotal: 64, openRisks: 0, daysToDeadline: 0 },
];

export function executarDemo(): Analysis {
  return analyze(PROJETOS_DEMO, DATA_REFERENCIA);
}

const money = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 0 });

export function relatorio(a: Analysis = executarDemo(), titulo = "demo (fictional projects)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1285 Commercial Project Manager — ${titulo} (${s.referenceDate})`,
    `Projects: ${s.projectCount} · Average health: ${s.averageHealth}/100 · Tasks: ${s.tasksDone}/${s.tasksTotal} (${s.taskPct}%)`,
    `Budget: ${money(s.totalSpent)} of ${money(s.totalBudget)} (${s.budgetUsePct}%) · Forecast revenue: ${money(s.forecastRevenue)} · Weighted: ${money(s.weightedForecast)}`,
    `Stages: ${Object.entries(s.stageCounts).map(([k, v]) => `${k} ${v}`).join(" · ")}`,
    `Status: ${Object.entries(s.statusCounts).map(([k, v]) => `${k} ${v}`).join(" · ")}`,
    "",
    "Projects (attention first — health / stage / budget use / next action):",
    ...a.projects.map((p) =>
      `  ${p.id} ${p.name.padEnd(26)} health ${String(p.health).padStart(5)}  ${p.stage.padEnd(11)} budget ${String(p.budgetUsePct).padStart(5)}%  ${p.status.padEnd(9)} ${p.nextAction}${p.alerts.length ? "  alerts: " + p.alerts.join(",") : ""}`),
    "",
    `Needs attention: ${s.attentionIds.join(", ") || "none"} · Healthiest: ${s.healthiestId}`,
    "Note: indicators supplied by you (fictional in the demo). This organizes",
    "and scores them; it does not replace your project governance or CRM.",
  ];
  return lines.join("\n") + "\n";
}
