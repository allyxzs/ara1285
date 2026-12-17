// grafico.ts — deterministic SVG: health per demo project (silver-blue bars)
// with budget-use markers.
import { executarDemo } from "./demo.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function gerarGrafico(): string {
  const a = executarDemo();
  const W = 920, H = 460, left = 70, right = 30, top = 64, bottom = 74;
  const plotW = W - left - right, plotH = H - top - bottom;
  const slot = plotW / a.projects.length, barW = Math.min(56, slot * 0.56);
  const y = (v: number) => top + plotH - (Math.min(v, 115) / 115) * plotH;
  const cor = (st: string) => st === "on-track" ? "#7dd3fc" : st === "completed" ? "#cbd5e1"
    : st === "at-risk" ? "#fbbf24" : "#fb7185";
  const grid = [0, 25, 50, 75, 100].map((v) =>
    `<line x1="${left}" y1="${y(v).toFixed(1)}" x2="${W - right}" y2="${y(v).toFixed(1)}" stroke="#22344a" stroke-width="1"/>` +
    `<text x="${left - 10}" y="${(y(v) + 4).toFixed(1)}" fill="#93a9c4" font-size="12" text-anchor="end">${v}</text>`).join("\n");
  const bars = a.projects.map((p, i) => {
    const x = left + slot * i + (slot - barW) / 2;
    return [
      `<rect x="${x.toFixed(1)}" y="${y(p.health).toFixed(1)}" width="${barW.toFixed(1)}" height="${(top + plotH - y(p.health)).toFixed(1)}" rx="7" fill="${cor(p.status)}"/>`,
      `<circle cx="${(x + barW / 2).toFixed(1)}" cy="${y(p.budgetUsePct).toFixed(1)}" r="6" fill="#0b1220" stroke="#e2e8f0" stroke-width="3"/>`,
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(y(p.health) - 10).toFixed(1)}" fill="#eaf2fb" font-size="13" font-weight="bold" text-anchor="middle">${p.health}</text>`,
      `<text x="${(x + barW / 2).toFixed(1)}" y="${H - bottom + 24}" fill="#c7d7ea" font-size="12.5" text-anchor="middle">${esc(p.id)}</text>`,
      `<text x="${(x + barW / 2).toFixed(1)}" y="${H - bottom + 44}" fill="#7e93ad" font-size="10.5" text-anchor="middle">${esc(p.stage)}</text>`,
    ].join("\n");
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Commercial project health per project">
<rect width="${W}" height="${H}" fill="#0b1220"/>
<text x="${left}" y="34" fill="#eaf2fb" font-family="system-ui,sans-serif" font-size="21" font-weight="bold">ARA 1285 · Commercial Project Manager — health per project</text>
<text x="${left}" y="54" fill="#93a9c4" font-family="system-ui,sans-serif" font-size="13">Fictional demo projects · ${a.summary.referenceDate} · bar = health (0–100) · silver ring = budget use %</text>
<g font-family="system-ui,sans-serif">
${grid}
${bars}
</g>
</svg>
`;
}
