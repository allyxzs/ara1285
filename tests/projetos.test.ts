import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, ErroProjeto, STAGE_PROBABILITY } from "../src/projetos.ts";
import { executarDemo, PROJETOS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo: 8 projects, stage/status counts add up", () => {
  const a = executarDemo();
  assert.equal(a.summary.projectCount, 8);
  assert.equal(Object.values(a.summary.stageCounts).reduce((x, y) => x + y, 0), 8);
  assert.equal(Object.values(a.summary.statusCounts).reduce((x, y) => x + y, 0), 8);
  assert.equal(a.summary.stageCounts.delivery, 3);
  assert.equal(a.summary.statusCounts.completed, 1);
});

test("weighted forecast uses stage probability", () => {
  const a = analyze([{ id: "X", name: "X", stage: "negotiation", budget: 100, spent: 10,
    forecastRevenue: 200, progressPct: 50, plannedProgressPct: 50, tasksDone: 5,
    tasksTotal: 10, openRisks: 0, daysToDeadline: 30 }]);
  assert.equal(STAGE_PROBABILITY.negotiation, 0.75);
  assert.equal(a.projects[0].weightedForecast, 150);
  assert.equal(a.summary.weightedForecast, 150);
});

test("troubled project scores low, alerts and next action fire", () => {
  const a = executarDemo();
  const worst = a.projects[0];
  assert.ok(worst.health < 55, `worst health ${worst.health}`);
  assert.equal(worst.status, "critical");
  assert.equal(a.summary.needsAttentionId, worst.id);
  const over = a.projects.find((p) => p.id === "P-104")!;
  assert.ok(over.alerts.includes("over-budget"));
  assert.ok(over.alerts.includes("deadline-passed"));
  assert.equal(over.nextAction, "renegotiate-deadline");
  const closed = a.projects.find((p) => p.id === "P-108")!;
  assert.equal(closed.status, "completed");
  assert.deepEqual(closed.alerts, []);
});

test("healthy project is on-track with no alerts", () => {
  const a = analyze([{ id: "H", name: "Healthy", stage: "delivery", budget: 1000, spent: 400,
    forecastRevenue: 2000, progressPct: 60, plannedProgressPct: 58, tasksDone: 30,
    tasksTotal: 50, openRisks: 0, daysToDeadline: 40 }]);
  assert.equal(a.projects[0].status, "on-track");
  assert.deepEqual(a.projects[0].alerts, []);
  assert.ok(a.projects[0].health >= 75);
});

test("validation errors are explicit", () => {
  assert.throws(() => analyze([]), ErroProjeto);
  assert.throws(() => analyze([{ ...PROJETOS_DEMO[0], stage: "won" }]), /stage/);
  assert.throws(() => analyze([{ ...PROJETOS_DEMO[0], budget: 0 }]), /budget/);
  assert.throws(() => analyze([{ ...PROJETOS_DEMO[0], progressPct: 140 }]), /progressPct/);
  assert.throws(() => analyze([{ ...PROJETOS_DEMO[0], tasksDone: 999 }]), /tasksDone/);
  assert.throws(() => analyze([PROJETOS_DEMO[0], PROJETOS_DEMO[0]]), /duplicate/);
});

test("example file matches the demo shape", () => {
  const parsed = JSON.parse(readFileSync(new URL("../exemplo/projetos.json", import.meta.url), "utf-8"));
  const a = analyze(parsed);
  assert.equal(a.summary.projectCount, 8);
  assert.equal(a.summary.weightedForecast, executarDemo().summary.weightedForecast);
});

test("chart is deterministic and names the projects", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.match(gerarGrafico(), /P-104/);
  assert.match(gerarGrafico(), /ARA 1285/);
});
