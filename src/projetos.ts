// projetos.ts — core of ARA 1285 Commercial Project Manager.
// Organizes commercial project processes and indicators from numbers the
// user supplies: stage pipeline, weighted revenue forecast, schedule and
// budget health, task completion, open risks and deadline pressure.

export class ErroProjeto extends Error {}

export const STAGES = ["discovery", "proposal", "negotiation", "delivery", "closed"] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_PROBABILITY: Record<Stage, number> = {
  discovery: 0.15, proposal: 0.5, negotiation: 0.75, delivery: 0.9, closed: 1,
};

export interface ProjectInput {
  id: string;
  name: string;
  stage: Stage;
  client?: string;
  owner?: string;
  budget: number;
  spent: number;
  forecastRevenue: number;
  progressPct: number;
  plannedProgressPct: number;
  tasksDone: number;
  tasksTotal: number;
  openRisks: number;
  daysToDeadline: number;
}

export interface ProjectResult extends ProjectInput {
  client: string;
  owner: string;
  health: number;
  status: "on-track" | "at-risk" | "critical" | "completed";
  scheduleGapPct: number;
  budgetUsePct: number;
  taskPct: number;
  weightedForecast: number;
  scores: { schedule: number; budget: number; tasks: number; risk: number; deadline: number };
  alerts: string[];
  nextAction: string;
}

export interface Analysis {
  projects: ProjectResult[];
  summary: {
    referenceDate: string;
    projectCount: number;
    stageCounts: Record<Stage, number>;
    statusCounts: Record<string, number>;
    totalBudget: number;
    totalSpent: number;
    budgetUsePct: number;
    forecastRevenue: number;
    weightedForecast: number;
    averageHealth: number;
    tasksDone: number;
    tasksTotal: number;
    taskPct: number;
    attentionIds: string[];
    healthiestId: string;
    needsAttentionId: string;
  };
}

const clamp = (v: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v));
const round1 = (v: number) => Math.round(v * 10) / 10;
const round2 = (v: number) => Math.round(v * 100) / 100;

function num(p: Record<string, unknown>, key: string, id: string): number {
  const v = p[key];
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroProjeto(`project ${id}: ${key} must be a number`);
  return v;
}

function validate(raw: unknown): ProjectInput[] {
  const list = Array.isArray(raw) ? raw
    : (raw as { projects?: unknown })?.projects;
  if (!Array.isArray(list) || list.length === 0)
    throw new ErroProjeto("input must be a non-empty array of projects or {\"projects\":[...]}");
  const seen = new Set<string>();
  return list.map((item, i) => {
    if (!item || typeof item !== "object") throw new ErroProjeto(`project #${i + 1}: must be an object`);
    const p = item as Record<string, unknown>;
    const id = String(p.id ?? "").trim();
    const name = String(p.name ?? "").trim();
    if (!id || !name) throw new ErroProjeto(`project #${i + 1}: id and name are required`);
    if (seen.has(id)) throw new ErroProjeto(`duplicate project id: ${id}`);
    seen.add(id);
    const stage = String(p.stage ?? "") as Stage;
    if (!STAGES.includes(stage))
      throw new ErroProjeto(`project ${id}: stage must be one of ${STAGES.join(", ")}`);
    const out: ProjectInput = {
      id, name, stage,
      client: typeof p.client === "string" ? p.client : "",
      owner: typeof p.owner === "string" ? p.owner : "",
      budget: num(p, "budget", id),
      spent: num(p, "spent", id),
      forecastRevenue: num(p, "forecastRevenue", id),
      progressPct: num(p, "progressPct", id),
      plannedProgressPct: num(p, "plannedProgressPct", id),
      tasksDone: num(p, "tasksDone", id),
      tasksTotal: num(p, "tasksTotal", id),
      openRisks: num(p, "openRisks", id),
      daysToDeadline: num(p, "daysToDeadline", id),
    };
    if (out.budget <= 0) throw new ErroProjeto(`project ${id}: budget must be > 0`);
    for (const k of ["spent", "forecastRevenue", "tasksDone", "tasksTotal", "openRisks"] as const)
      if (out[k] < 0) throw new ErroProjeto(`project ${id}: ${k} must be >= 0`);
    for (const k of ["progressPct", "plannedProgressPct"] as const)
      if (out[k] < 0 || out[k] > 100) throw new ErroProjeto(`project ${id}: ${k} must be 0..100`);
    if (out.tasksDone > out.tasksTotal)
      throw new ErroProjeto(`project ${id}: tasksDone cannot exceed tasksTotal`);
    return out;
  });
}

function evaluate(p: ProjectInput): ProjectResult {
  const scheduleGapPct = round1(p.plannedProgressPct - p.progressPct);
  const budgetUsePct = round1((p.spent / p.budget) * 100);
  const taskPct = p.tasksTotal > 0 ? round1((p.tasksDone / p.tasksTotal) * 100) : p.progressPct;
  const scores = {
    schedule: round1(clamp(100 - Math.max(0, scheduleGapPct) * 2.2)),
    budget: round1(clamp(100 - Math.max(0, budgetUsePct - p.progressPct) * 1.8 - (p.spent > p.budget ? 25 : 0))),
    tasks: round1(clamp(taskPct)),
    risk: round1(clamp(100 - p.openRisks * 12)),
    deadline: round1(p.stage === "closed" ? 100
      : p.daysToDeadline < 0 ? clamp(40 + p.daysToDeadline * 4)
      : p.daysToDeadline <= 7 && p.progressPct < 80 ? 55
      : clamp(70 + p.daysToDeadline)),
  };
  const health = round1(
    scores.schedule * 0.3 + scores.budget * 0.25 + scores.tasks * 0.2 +
    scores.risk * 0.15 + scores.deadline * 0.1);
  const status = p.stage === "closed" ? "completed"
    : health >= 75 ? "on-track" : health >= 55 ? "at-risk" : "critical";
  const alerts: string[] = [];
  if (p.stage !== "closed") {
    if (scheduleGapPct >= 15) alerts.push("behind-schedule");
    if (p.spent > p.budget) alerts.push("over-budget");
    else if (budgetUsePct - p.progressPct >= 20) alerts.push("burning-fast");
    if (p.daysToDeadline < 0) alerts.push("deadline-passed");
    else if (p.daysToDeadline <= 7 && p.progressPct < 80) alerts.push("deadline-soon");
    if (p.openRisks >= 4) alerts.push("many-risks");
    if (p.tasksTotal > 0 && taskPct + 20 < p.plannedProgressPct) alerts.push("task-lag");
  }
  const worst = (Object.entries(scores) as [string, number][])
    .sort((a, b) => a[1] - b[1])[0][0];
  const nextAction = p.stage === "closed" ? "archive-and-review"
    : status === "on-track" ? "confirm-milestone"
    : alerts.includes("deadline-passed") ? "renegotiate-deadline"
    : worst === "schedule" ? "recovery-plan"
    : worst === "budget" ? "freeze-and-reforecast"
    : worst === "tasks" ? "unblock-tasks"
    : worst === "risk" ? "risk-review"
    : "confirm-milestone";
  return {
    ...p, client: p.client ?? "", owner: p.owner ?? "",
    health, status, scheduleGapPct, budgetUsePct, taskPct,
    weightedForecast: round2(p.forecastRevenue * STAGE_PROBABILITY[p.stage]),
    scores, alerts, nextAction,
  };
}

export function analyze(raw: unknown, referenceDate = "2026-12-17"): Analysis {
  const projects = validate(raw).map(evaluate)
    .sort((a, b) => a.health - b.health || a.id.localeCompare(b.id));
  const stageCounts = Object.fromEntries(STAGES.map((s) => [s, 0])) as Record<Stage, number>;
  const statusCounts: Record<string, number> = { "on-track": 0, "at-risk": 0, critical: 0, completed: 0 };
  for (const p of projects) { stageCounts[p.stage]++; statusCounts[p.status]++; }
  const sum = (f: (p: ProjectResult) => number) => projects.reduce((a, p) => a + f(p), 0);
  const totalBudget = round2(sum((p) => p.budget));
  const totalSpent = round2(sum((p) => p.spent));
  const tasksDone = sum((p) => p.tasksDone);
  const tasksTotal = sum((p) => p.tasksTotal);
  const open = projects.filter((p) => p.stage !== "closed");
  return {
    projects,
    summary: {
      referenceDate,
      projectCount: projects.length,
      stageCounts, statusCounts,
      totalBudget, totalSpent,
      budgetUsePct: round1((totalSpent / totalBudget) * 100),
      forecastRevenue: round2(sum((p) => p.forecastRevenue)),
      weightedForecast: round2(sum((p) => p.weightedForecast)),
      averageHealth: round1(sum((p) => p.health) / projects.length),
      tasksDone, tasksTotal,
      taskPct: tasksTotal > 0 ? round1((tasksDone / tasksTotal) * 100) : 0,
      attentionIds: projects.filter((p) => p.status === "at-risk" || p.status === "critical").map((p) => p.id),
      healthiestId: [...projects].sort((a, b) => b.health - a.health)[0].id,
      needsAttentionId: (open[0] ?? projects[0]).id,
    },
  };
}
