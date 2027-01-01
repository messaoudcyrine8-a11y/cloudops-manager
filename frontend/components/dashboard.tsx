"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Boxes, CheckCircle2, ChevronRight, Clock3, Cpu, Database, HardDrive, Server, Zap } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Range = "1h" | "24h" | "7j" | "30j";
const seriesByRange: Record<Range, { time: string; cpu: number; ram: number; disk: number }[]> = {
  "1h": Array.from({ length: 12 }, (_, i) => ({ time: `${String(i * 5).padStart(2, "0")}m`, cpu: 34 + Math.round(Math.sin(i / 1.7) * 12 + i * .8), ram: 48 + Math.round(Math.cos(i / 2) * 7), disk: 27 + Math.round(Math.sin(i / 2.3) * 4) })),
  "24h": Array.from({ length: 12 }, (_, i) => ({ time: `${String(i * 2).padStart(2, "0")}h`, cpu: 38 + Math.round(Math.sin(i / 1.8) * 13 + i * .7), ram: 51 + Math.round(Math.cos(i / 2.1) * 8), disk: 29 + Math.round(Math.sin(i / 2.5) * 5) })),
  "7j": Array.from({ length: 7 }, (_, i) => ({ time: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"][i], cpu: [38, 46, 43, 57, 51, 48, 55][i], ram: [49, 52, 50, 56, 54, 57, 55][i], disk: [25, 26, 27, 27, 28, 29, 30][i] })),
  "30j": Array.from({ length: 10 }, (_, i) => ({ time: `${i * 3 + 1}`, cpu: 39 + Math.round(Math.sin(i / 1.5) * 10 + i * .6), ram: 48 + Math.round(Math.cos(i / 2) * 7 + i * .3), disk: 23 + i })),
};
const kpis = [
  { label: "Serveurs actifs", value: "12", delta: "+2,5 %", hint: "sur les 30 derniers jours", icon: Server, color: "blue", data: [4, 5, 4, 7, 6, 8, 9, 8, 11] },
  { label: "Projets", value: "06", delta: "+1,2 %", hint: "2 déploiements aujourd'hui", icon: Boxes, color: "violet", data: [3, 4, 4, 5, 4, 6, 5, 6, 6] },
  { label: "Disponibilité", value: "98,7 %", delta: "+0,1 %", hint: "objectif : 99,5 %", icon: CheckCircle2, color: "green", data: [7, 7, 8, 7, 8, 9, 8, 9, 9] },
  { label: "Alertes actives", value: "03", delta: "−25 %", hint: "1 nécessite votre attention", icon: AlertTriangle, color: "rose", data: [8, 7, 8, 6, 6, 5, 4, 4, 3] },
];
const serverHealth = [{ name: "Sains", value: 11, color: "#35d6a3" }, { name: "Avertissement", value: 1, color: "#f6b94b" }, { name: "Critiques", value: 0, color: "#fb6685" }];
const activities = [
  { icon: Server, title: "Nouveau serveur déployé", detail: "web-app-01 · Production", time: "Il y a 2 min", tone: "blue" },
  { icon: Boxes, title: "Projet mis à jour", detail: "CloudOps Pro · Configuration", time: "Il y a 5 min", tone: "violet" },
  { icon: AlertTriangle, title: "Alerte CPU détectée", detail: "prod-server-01 · Seuil 85 %", time: "Il y a 12 min", tone: "rose" },
  { icon: CheckCircle2, title: "Déploiement terminé", detail: "identity-service · v2.4.0", time: "Il y a 18 min", tone: "green" },
];
const projects = [{ name: "CloudOps Pro", value: 95, color: "#4d8dff", initials: "CP" }, { name: "DevOps Platform", value: 78, color: "#a78bfa", initials: "DP" }, { name: "Monitoring Suite", value: 62, color: "#35d6a3", initials: "MS" }];
const alerts = [{ title: "High CPU Usage", server: "prod-server-01", time: "2 min", level: "critical" }, { title: "Disk Space Low", server: "backup-server", time: "8 min", level: "warning" }, { title: "New Login Entry", server: "api-gateway", time: "15 min", level: "info" }];

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${28 - v * 2.2}`).join(" ");
  return <svg viewBox="0 0 100 30" className="sparkline" aria-hidden="true"><polyline points={points} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function SectionHeading({ title, href, action = "Voir tout" }: { title: string; href?: string; action?: string }) {
  return <div className="section-heading"><h2>{title}</h2>{href && <Link href={href}>{action}<ChevronRight size={14} /></Link>}</div>;
}

export default function Dashboard({ monitoring }: { monitoring: boolean }) {
  const [range, setRange] = useState<Range>("24h");
  const chartData = useMemo(() => seriesByRange[range], [range]);
  return <div className="dashboard-stack">
    {!monitoring && <section className="welcome-banner">
      <div className="welcome-copy"><span className="eyebrow"><span className="live-dot" /> ESPACE DE TRAVAIL · CLOUDOPS</span><h2>Bonjour Manar, <span>prête à piloter ?</span></h2><p>Voici ce qui se passe sur votre infrastructure aujourd'hui.</p><Link href="/monitoring" className="banner-cta">Explorer le monitoring <ChevronRight size={15} /></Link></div>
      <div className="cloud-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-cloud"><span/><span/><span/></div><div className="art-server server-a"><i/><i/><i/></div><div className="art-server server-b"><i/><i/><i/></div><div className="art-server server-c"><i/><i/><i/></div><div className="art-node node-a"/><div className="art-node node-b"/><div className="art-node node-c"/><div className="art-grid"/></div>
    </section>}
    {!monitoring && <section className="kpi-grid">{kpis.map((item) => { const Icon = item.icon; return <Link href={item.label === "Serveurs actifs" ? "/servers" : item.label === "Projets" ? "/projects" : item.label === "Alertes actives" ? "/alerts" : "/monitoring"} className={`kpi-card ${item.color}`} key={item.label}><div className="kpi-top"><span className="kpi-icon"><Icon size={18}/></span><span className="kpi-delta"><ArrowUpRight size={13}/>{item.delta}</span></div><div className="kpi-value">{item.value}</div><div className="kpi-label">{item.label}</div><div className="kpi-bottom"><span>{item.hint}</span><Sparkline values={item.data} color="currentColor"/></div></Link>; })}</section>}
    <section className="dashboard-main-grid">
      <article className="surface performance-card"><div className="section-heading"><div><span className="section-kicker">OBSERVABILITÉ</span><h2>{monitoring ? "Vue détaillée des performances" : "Performance de l'infrastructure"}</h2><p className="section-subtitle">Utilisation des ressources sur la période sélectionnée</p></div><div className="range-switch">{(["1h", "24h", "7j", "30j"] as Range[]).map((r) => <button key={r} aria-pressed={range === r} onClick={() => setRange(r)}>{r}</button>)}</div></div>
        <div className="chart-legend"><span><i className="legend-blue"/> CPU</span><span><i className="legend-violet"/> Mémoire</span><span><i className="legend-green"/> Stockage</span></div>
        <div className="performance-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 12, right: 5, left: -24, bottom: 0 }}><defs><linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4d8dff" stopOpacity={.3}/><stop offset="95%" stopColor="#4d8dff" stopOpacity={0}/></linearGradient><linearGradient id="ramFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a78bfa" stopOpacity={.22}/><stop offset="95%" stopColor="#a78bfa" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="var(--line)" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="time" tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} tickMargin={10}/><YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false}/><Tooltip contentStyle={{ background: "var(--tooltip)", border: "1px solid var(--line)", borderRadius: 12, color: "var(--text)", fontSize: 12 }} formatter={(v) => [`${v}%`]} /><Area type="monotone" dataKey="cpu" name="CPU" stroke="#4d8dff" strokeWidth={2.5} fill="url(#cpuFill)"/><Area type="monotone" dataKey="ram" name="Mémoire" stroke="#a78bfa" strokeWidth={2.5} fill="url(#ramFill)"/><Area type="monotone" dataKey="disk" name="Stockage" stroke="#35d6a3" strokeWidth={2.2} fill="transparent"/></AreaChart></ResponsiveContainer></div>
        <div className="resource-strip"><div><Cpu size={16}/><span>CPU moyen</span><b>42 %</b></div><div><Database size={16}/><span>Mémoire utilisée</span><b>64 %</b></div><div><HardDrive size={16}/><span>Stockage</span><b>48 %</b></div></div>
      </article>
      <article className="surface health-card"><div className="section-heading"><div><span className="section-kicker">INFRASTRUCTURE</span><h2>État des serveurs</h2></div><Link href="/servers">Détails <ChevronRight size={14}/></Link></div><div className="health-content"><div className="health-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={serverHealth} dataKey="value" innerRadius="72%" outerRadius="92%" paddingAngle={3} stroke="none" startAngle={90} endAngle={-270}>{serverHealth.map((s) => <Cell key={s.name} fill={s.color}/>)}</Pie></PieChart></ResponsiveContainer><div className="donut-center"><strong>92<span>%</span></strong><small>Healthy</small></div></div><div className="health-legend">{serverHealth.map((s) => <div key={s.name}><i style={{ background: s.color }}/><span>{s.name}</span><b>{s.value}</b></div>)}</div></div><div className="health-footer"><span><span className="live-dot"/> Tous les systèmes surveillés</span><span>Mis à jour à l'instant</span></div></article>
    </section>
    {!monitoring && <section className="dashboard-bottom-grid">
      <article className="surface activity-card"><SectionHeading title="Activité récente" href="/projects"/>{activities.map((a) => { const Icon = a.icon; return <div className="activity-item" key={a.title}><span className={`activity-icon ${a.tone}`}><Icon size={15}/></span><div className="activity-copy"><b>{a.title}</b><small>{a.detail}</small></div><time>{a.time}</time></div>; })}</article>
      <article className="surface projects-card"><SectionHeading title="Projets principaux" href="/projects"/>{projects.map((p, i) => <div className="project-item" key={p.name}><span className="project-rank">0{i + 1}</span><span className="project-avatar" style={{ background: `${p.color}22`, color: p.color }}>{p.initials}</span><div className="project-info"><div><b>{p.name}</b><strong>{p.value}%</strong></div><div className="project-progress"><i style={{ width: `${p.value}%`, background: p.color }}/></div></div></div>)}</article>
      <article className="surface alerts-card"><SectionHeading title="Alertes actives" href="/alerts"/><div className="alert-summary"><span><AlertTriangle size={14}/> 3 incidents à examiner</span><span className="alert-pulse"/></div>{alerts.map((a) => <div className="alert-item" key={a.title}><span className={`alert-symbol ${a.level}`}><AlertTriangle size={15}/></span><div><b>{a.title}</b><small>{a.server}</small></div><time>{a.time}</time></div>)}</article>
    </section>}
    {monitoring && <section className="surface monitoring-note"><Zap size={18}/><div><b>Supervision en temps réel</b><p>Les courbes affichées sont des données de démonstration. Elles seront remplacées par les métriques collectées par le backend NestJS.</p></div></section>}
  </div>;
}
