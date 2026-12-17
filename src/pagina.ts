// pagina.ts — trilingual web UI (EN default, PT, ES), silver-blue project
// board: stage columns with glass cards, KPI rail, status filter pills.
export const I18N = {
  en: {
    title: "Commercial Project Manager", subtitle: "Processes and indicators of your commercial projects on one board: pipeline stage, health, budget burn and weighted forecast.",
    eyebrow: "ARA 1285 · commercial projects board", weightedForecast: "Weighted forecast", forecastRevenue: "Forecast revenue",
    budgetUse: "Budget used", tasksDone: "Tasks done", averageHealth: "Average health", board: "Project board by stage",
    attention: "Needs attention", healthiest: "Healthiest", loadDemo: "Load demo", analyzeJson: "Analyze JSON",
    jsonPlaceholder: "Paste {\"projects\":[...]} and analyze — nothing leaves this machine.",
    filterAll: "All", health: "Health", progress: "Progress", planned: "planned", budget: "Budget",
    deadlineDays: "days to deadline", risks: "open risks", owner: "Owner", client: "Client",
    nextAction: "Next action", alerts: "Alerts", noAlerts: "No alerts", error: "Could not analyze",
    privacy: "Local and private: runs only on 127.0.0.1, no account, no telemetry. Indicators are yours — this board organizes and scores them, it does not replace your governance or CRM.",
    stageDiscovery: "Discovery", stageProposal: "Proposal", stageNegotiation: "Negotiation", stageDelivery: "Delivery", stageClosed: "Closed",
    statusOnTrack: "On track", statusAtRisk: "At risk", statusCritical: "Critical", statusCompleted: "Completed",
    alertBehindSchedule: "Behind schedule", alertOverBudget: "Over budget", alertBurningFast: "Burning budget fast",
    alertDeadlinePassed: "Deadline passed", alertDeadlineSoon: "Deadline soon", alertManyRisks: "Many open risks", alertTaskLag: "Tasks lagging",
    actionArchive: "Archive and review lessons", actionRenegotiate: "Renegotiate the deadline now",
    actionRecovery: "Build a schedule recovery plan", actionFreeze: "Freeze spend and reforecast",
    actionUnblock: "Unblock the stalled tasks", actionRiskReview: "Run a risk review this week",
    actionConfirm: "Confirm the next milestone", emptyColumn: "No projects here",
  },
  pt: {
    title: "Gestor de Projetos Comerciais", subtitle: "Processos e indicadores dos seus projetos comerciais num quadro só: etapa do pipeline, saúde, consumo de orçamento e previsão ponderada.",
    eyebrow: "ARA 1285 · quadro de projetos comerciais", weightedForecast: "Previsão ponderada", forecastRevenue: "Receita prevista",
    budgetUse: "Orçamento usado", tasksDone: "Tarefas concluídas", averageHealth: "Saúde média", board: "Quadro de projetos por etapa",
    attention: "Precisa de atenção", healthiest: "Mais saudável", loadDemo: "Carregar demo", analyzeJson: "Analisar JSON",
    jsonPlaceholder: "Cole {\"projects\":[...]} e analise — nada sai desta máquina.",
    filterAll: "Todos", health: "Saúde", progress: "Progresso", planned: "planejado", budget: "Orçamento",
    deadlineDays: "dias até o prazo", risks: "riscos abertos", owner: "Responsável", client: "Cliente",
    nextAction: "Próxima ação", alerts: "Alertas", noAlerts: "Sem alertas", error: "Não foi possível analisar",
    privacy: "Local e privado: roda só em 127.0.0.1, sem conta e sem telemetria. Os indicadores são seus — este quadro organiza e pontua, não substitui sua governança nem seu CRM.",
    stageDiscovery: "Descoberta", stageProposal: "Proposta", stageNegotiation: "Negociação", stageDelivery: "Entrega", stageClosed: "Fechado",
    statusOnTrack: "No trilho", statusAtRisk: "Em risco", statusCritical: "Crítico", statusCompleted: "Concluído",
    alertBehindSchedule: "Atrasado no cronograma", alertOverBudget: "Acima do orçamento", alertBurningFast: "Queimando orçamento rápido",
    alertDeadlinePassed: "Prazo vencido", alertDeadlineSoon: "Prazo próximo", alertManyRisks: "Muitos riscos abertos", alertTaskLag: "Tarefas atrasadas",
    actionArchive: "Arquivar e revisar lições", actionRenegotiate: "Renegociar o prazo agora",
    actionRecovery: "Montar plano de recuperação de cronograma", actionFreeze: "Congelar gastos e refazer previsão",
    actionUnblock: "Desbloquear as tarefas paradas", actionRiskReview: "Fazer revisão de riscos esta semana",
    actionConfirm: "Confirmar o próximo marco", emptyColumn: "Nenhum projeto aqui",
  },
  es: {
    title: "Gestor de Proyectos Comerciales", subtitle: "Procesos e indicadores de tus proyectos comerciales en un solo tablero: etapa del pipeline, salud, consumo de presupuesto y previsión ponderada.",
    eyebrow: "ARA 1285 · tablero de proyectos comerciales", weightedForecast: "Previsión ponderada", forecastRevenue: "Ingresos previstos",
    budgetUse: "Presupuesto usado", tasksDone: "Tareas completadas", averageHealth: "Salud media", board: "Tablero de proyectos por etapa",
    attention: "Necesita atención", healthiest: "Más saludable", loadDemo: "Cargar demo", analyzeJson: "Analizar JSON",
    jsonPlaceholder: "Pega {\"projects\":[...]} y analiza — nada sale de esta máquina.",
    filterAll: "Todos", health: "Salud", progress: "Progreso", planned: "planificado", budget: "Presupuesto",
    deadlineDays: "días hasta el plazo", risks: "riesgos abiertos", owner: "Responsable", client: "Cliente",
    nextAction: "Próxima acción", alerts: "Alertas", noAlerts: "Sin alertas", error: "No se pudo analizar",
    privacy: "Local y privado: funciona solo en 127.0.0.1, sin cuenta y sin telemetría. Los indicadores son tuyos — este tablero los organiza y puntúa, no sustituye tu gobernanza ni tu CRM.",
    stageDiscovery: "Descubrimiento", stageProposal: "Propuesta", stageNegotiation: "Negociación", stageDelivery: "Entrega", stageClosed: "Cerrado",
    statusOnTrack: "En curso", statusAtRisk: "En riesgo", statusCritical: "Crítico", statusCompleted: "Completado",
    alertBehindSchedule: "Atrasado en el cronograma", alertOverBudget: "Sobre el presupuesto", alertBurningFast: "Quemando presupuesto rápido",
    alertDeadlinePassed: "Plazo vencido", alertDeadlineSoon: "Plazo cercano", alertManyRisks: "Muchos riesgos abiertos", alertTaskLag: "Tareas atrasadas",
    actionArchive: "Archivar y revisar lecciones", actionRenegotiate: "Renegociar el plazo ahora",
    actionRecovery: "Crear un plan de recuperación", actionFreeze: "Congelar gastos y rehacer la previsión",
    actionUnblock: "Desbloquear las tareas paradas", actionRiskReview: "Revisar riesgos esta semana",
    actionConfirm: "Confirmar el próximo hito", emptyColumn: "Ningún proyecto aquí",
  },
} as const;

export function paginaHtml(): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1285 · Commercial Project Manager</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#eaf2fb;
background:radial-gradient(900px 480px at 85% -10%,#1d3a5f 0,transparent 60%),radial-gradient(700px 420px at -10% 110%,#233047 0,transparent 55%),#0b1220;min-height:100vh}
.wrap{max-width:1280px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
.eyebrow{letter-spacing:.16em;text-transform:uppercase;font-size:11px;color:#9fc3ea}
h1{margin:4px 0 6px;font-size:clamp(28px,4.5vw,44px);background:linear-gradient(92deg,#f1f5f9,#7dd3fc 60%,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#a9bed6;max-width:640px;line-height:1.5;margin:0}
.langs{display:flex;gap:6px;background:rgba(148,184,226,.1);border:1px solid rgba(148,184,226,.25);padding:5px;border-radius:999px;backdrop-filter:blur(8px)}
.langs button{border:0;background:transparent;color:#c7d7ea;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:linear-gradient(120deg,#e2e8f0,#7dd3fc);color:#0b1220}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:22px 0}
.kpi{background:linear-gradient(160deg,rgba(226,238,250,.12),rgba(125,211,252,.05));border:1px solid rgba(165,199,235,.28);border-radius:20px;padding:16px 18px;backdrop-filter:blur(10px);box-shadow:0 14px 34px rgba(0,0,0,.35)}
.kpi small{color:#93a9c4;text-transform:uppercase;letter-spacing:.1em;font-size:11px}
.kpi b{display:block;font-size:32px;margin-top:4px;color:#f4f9ff}.kpi span{color:#9fc3ea;font-size:13px}
.kpi.hero b{font-size:40px;background:linear-gradient(90deg,#fff,#7dd3fc);-webkit-background-clip:text;background-clip:text;color:transparent}
.bar-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:6px 0 14px}
h2{font-size:19px;margin:0}
.pills{display:flex;flex-wrap:wrap;gap:7px}
.pills button{border:1px solid rgba(165,199,235,.35);background:rgba(20,36,58,.65);color:#c7d7ea;border-radius:999px;padding:7px 14px;cursor:pointer;font-weight:600}
.pills button.on{background:#38bdf8;color:#06202f;border-color:#38bdf8}
.board{display:grid;grid-template-columns:repeat(auto-fit,minmax(225px,1fr));gap:14px;align-items:start}
.col{background:rgba(13,25,43,.72);border:1px solid rgba(148,184,226,.2);border-radius:20px;padding:12px;min-height:140px}
.col h3{margin:2px 4px 12px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#9fc3ea;display:flex;justify-content:space-between}
.card{background:linear-gradient(165deg,rgba(241,245,249,.14),rgba(56,189,248,.06));border:1px solid rgba(203,225,247,.3);border-left:4px solid #7dd3fc;border-radius:16px;padding:13px 14px;margin-bottom:11px;backdrop-filter:blur(8px)}
.card.at-risk{border-left-color:#fbbf24}.card.critical{border-left-color:#fb7185}.card.completed{border-left-color:#cbd5e1}
.card .id{font-size:11px;color:#8fb6dd;letter-spacing:.08em}.card h4{margin:3px 0 2px;font-size:16px}
.card .meta{color:#a9bed6;font-size:12.5px;line-height:1.55}
.healthrow{display:flex;align-items:center;gap:9px;margin:10px 0 6px}
.healthrow b{font-size:24px}.track{flex:1;height:8px;border-radius:99px;background:rgba(148,184,226,.18);overflow:hidden}
.fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#bae6fd)}
.card.at-risk .fill{background:linear-gradient(90deg,#f59e0b,#fde68a)}.card.critical .fill{background:linear-gradient(90deg,#f43f5e,#fda4af)}
.chip{display:inline-block;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(56,189,248,.16);color:#bae6fd}
.chip.at-risk{background:rgba(251,191,36,.16);color:#fde68a}.chip.critical{background:rgba(251,113,133,.16);color:#fecdd3}.chip.completed{background:rgba(203,213,225,.16);color:#e2e8f0}
.alerts{color:#fda4af;font-size:12px;margin-top:7px;line-height:1.5}.next{color:#dbeafe;font-size:12.5px;margin-top:7px}
.empty{color:#7288a3;font-size:13px;padding:8px 4px}
.panel{margin-top:22px;background:rgba(13,25,43,.72);border:1px solid rgba(148,184,226,.22);border-radius:20px;padding:16px}
textarea{width:100%;min-height:96px;border-radius:14px;border:1px solid rgba(165,199,235,.3);background:#0a1526;color:#eaf2fb;padding:12px;font-family:ui-monospace,monospace}
.actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:11px}
.actions button{border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;background:linear-gradient(120deg,#e2e8f0,#38bdf8);color:#082f45}
.actions button.ghost{background:rgba(56,189,248,.14);color:#bae6fd;border:1px solid rgba(125,211,252,.4)}
#msg{color:#fda4af;margin-top:9px;min-height:18px}
footer{color:#7e93ad;font-size:13px;line-height:1.6;margin-top:22px}
@media(max-width:640px){.kpi b{font-size:26px}.kpi.hero b{font-size:32px}}
</style></head><body><div class="wrap">
<header><div><div class="eyebrow" data-i="eyebrow"></div><h1 data-i="title"></h1><p class="sub" data-i="subtitle"></p></div>
<nav class="langs" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<section class="kpis" id="kpis"></section>
<div class="bar-row"><h2 data-i="board"></h2><div class="pills" id="filters"></div></div>
<main class="board" id="board"></main>
<section class="panel"><textarea id="json" spellcheck="false"></textarea>
<div class="actions"><button id="analyze" data-i="analyzeJson"></button>
<button id="demo" class="ghost" data-i="loadDemo"></button></div><div id="msg"></div></section>
<footer data-i="privacy"></footer></div>
<script>
const I18N=${JSON.stringify(I18N)};
const STAGES=["discovery","proposal","negotiation","delivery","closed"];
const STAGE_KEY={discovery:"stageDiscovery",proposal:"stageProposal",negotiation:"stageNegotiation",delivery:"stageDelivery",closed:"stageClosed"};
const STATUS_KEY={"on-track":"statusOnTrack","at-risk":"statusAtRisk",critical:"statusCritical",completed:"statusCompleted"};
const ALERT_KEY={"behind-schedule":"alertBehindSchedule","over-budget":"alertOverBudget","burning-fast":"alertBurningFast","deadline-passed":"alertDeadlinePassed","deadline-soon":"alertDeadlineSoon","many-risks":"alertManyRisks","task-lag":"alertTaskLag"};
const ACTION_KEY={"archive-and-review":"actionArchive","renegotiate-deadline":"actionRenegotiate","recovery-plan":"actionRecovery","freeze-and-reforecast":"actionFreeze","unblock-tasks":"actionUnblock","risk-review":"actionRiskReview","confirm-milestone":"actionConfirm"};
let lang=localStorage.getItem("ara1285-lang")||"en"; if(!I18N[lang])lang="en";
let data=null, filter="all";
const t=k=>I18N[lang][k]||k;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=v=>Number(v).toLocaleString(lang==="en"?"en-US":lang==="pt"?"pt-BR":"es-ES",{maximumFractionDigits:0});
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  document.querySelectorAll("[data-i]").forEach(el=>el.textContent=t(el.dataset.i));
  document.getElementById("json").placeholder=t("jsonPlaceholder");
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
  render();
}
function render(){
  if(!data)return; const s=data.summary;
  const kpi=(label,val,sub,hero)=>'<div class="kpi'+(hero?" hero":"")+'"><small>'+esc(label)+'</small><b>'+esc(val)+'</b><span>'+esc(sub)+'</span></div>';
  document.getElementById("kpis").innerHTML=
    kpi(t("weightedForecast"),money(s.weightedForecast),t("forecastRevenue")+": "+money(s.forecastRevenue),true)+
    kpi(t("averageHealth"),s.averageHealth+"/100",s.projectCount+" · "+t("attention")+": "+(s.attentionIds.join(", ")||"—"))+
    kpi(t("budgetUse"),s.budgetUsePct+"%",money(s.totalSpent)+" / "+money(s.totalBudget))+
    kpi(t("tasksDone"),s.taskPct+"%",s.tasksDone+"/"+s.tasksTotal+" · "+t("healthiest")+": "+s.healthiestId);
  const filters=["all","on-track","at-risk","critical","completed"];
  document.getElementById("filters").innerHTML=filters.map(f=>
    '<button data-f="'+f+'" class="'+(filter===f?"on":"")+'">'+esc(f==="all"?t("filterAll"):t(STATUS_KEY[f]))+'</button>').join("");
  document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;render();});
  document.getElementById("board").innerHTML=STAGES.map(stage=>{
    const cards=data.projects.filter(p=>p.stage===stage&&(filter==="all"||p.status===filter));
    return '<section class="col"><h3><span>'+esc(t(STAGE_KEY[stage]))+'</span><span>'+s.stageCounts[stage]+'</span></h3>'+
      (cards.length?cards.map(card).join(""):'<div class="empty">'+esc(t("emptyColumn"))+'</div>')+'</section>';
  }).join("");
}
function card(p){
  return '<article class="card '+p.status+'"><div class="id">'+esc(p.id)+'</div><h4>'+esc(p.name)+'</h4>'+
  '<div class="meta">'+esc(t("client"))+": "+esc(p.client||"—")+" · "+esc(t("owner"))+": "+esc(p.owner||"—")+'</div>'+
  '<div class="healthrow"><b>'+p.health+'</b><div class="track"><div class="fill" style="width:'+Math.min(100,p.health)+'%"></div></div>'+
  '<span class="chip '+p.status+'">'+esc(t(STATUS_KEY[p.status]))+'</span></div>'+
  '<div class="meta">'+esc(t("progress"))+": "+p.progressPct+"% ("+esc(t("planned"))+" "+p.plannedProgressPct+'%)<br>'+
  esc(t("budget"))+": "+p.budgetUsePct+"% · "+p.daysToDeadline+" "+esc(t("deadlineDays"))+" · "+p.openRisks+" "+esc(t("risks"))+'</div>'+
  '<div class="alerts">'+esc(t("alerts"))+": "+(p.alerts.length?p.alerts.map(a=>esc(t(ALERT_KEY[a]||a))).join(" · "):esc(t("noAlerts")))+'</div>'+
  '<div class="next">'+esc(t("nextAction"))+": <b>"+esc(t(ACTION_KEY[p.nextAction]||p.nextAction))+"</b></div></article>";
}
async function load(url,opts){
  const r=await fetch(url,opts); const j=await r.json();
  if(!r.ok)throw new Error(j.error||r.status); data=j;
  document.getElementById("msg").textContent=""; render();
}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{
  lang=b.dataset.lang; localStorage.setItem("ara1285-lang",lang); applyLang();});
document.getElementById("demo").onclick=()=>load("/api/demo").catch(e=>msg(e));
document.getElementById("analyze").onclick=()=>{
  try{const body=JSON.parse(document.getElementById("json").value);
    load("/api/manage",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}).catch(e=>msg(e));
  }catch(e){msg(e);}
};
function msg(e){document.getElementById("msg").textContent=t("error")+": "+e.message;}
applyLang(); load("/api/demo").catch(e=>msg(e));
</script></body></html>`;
}
