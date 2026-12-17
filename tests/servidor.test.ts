import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { PROJETOS_DEMO } from "../src/demo.ts";

test("server: health, demo, manage, page, 404 and bad JSON", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1285", porta: 12850 });

    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(demo.summary.projectCount, 8);

    const managed = await (await fetch(base + "/api/manage", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ projects: PROJETOS_DEMO }),
    })).json() as any;
    assert.equal(managed.summary.weightedForecast, demo.summary.weightedForecast);

    const page = await (await fetch(base + "/")).text();
    assert.match(page, /data-lang="es"/);

    assert.equal((await fetch(base + "/nope")).status, 404);
    const bad = await fetch(base + "/api/manage", { method: "POST", body: "{no" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
