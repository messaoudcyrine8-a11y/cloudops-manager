"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, AppWindow, Bell, Boxes, Check, ChevronDown, ChevronRight, Cloud, Command, Database, Gauge, Layers3, LayoutDashboard, Menu, Moon, Plus, Search, Server, Settings, ShieldCheck, Sun, Users, X } from "lucide-react";
import Dashboard from "./dashboard";

type RowData = { columns: string[]; rows: string[][] };
const navigation = [
  { group: "ESPACE DE TRAVAIL", items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }, { id: "projects", label: "Projets", icon: Boxes }, { id: "teams", label: "Équipes", icon: Users }, { id: "environments", label: "Environnements", icon: Layers3 }] },
  { group: "INFRASTRUCTURE", items: [{ id: "servers", label: "Serveurs", icon: Server }, { id: "applications", label: "Applications", icon: AppWindow }, { id: "monitoring", label: "Monitoring", icon: Activity }] },
  { group: "ADMINISTRATION", items: [{ id: "alerts", label: "Alertes", icon: Bell, badge: "3" }, { id: "users", label: "Utilisateurs", icon: ShieldCheck }, { id: "settings", label: "Paramètres", icon: Settings }] },
];
const pageNames: Record<string, string> = { dashboard: "Dashboard", projects: "Projets", teams: "Équipes", environments: "Environnements", servers: "Serveurs", applications: "Applications", monitoring: "Monitoring", alerts: "Centre d'alertes", users: "Utilisateurs", settings: "Paramètres" };
const initialData: Record<string, RowData> = {
  projects: { columns: ["Projet", "Responsable", "Environnement", "Serveurs", "État"], rows: [["Atlas Commerce", "Platform", "Production", "8", "Healthy"], ["Nova Analytics", "Data", "Staging", "4", "Warning"], ["Orion API", "Backend", "Production", "6", "Healthy"], ["Pulse Mobile", "Product", "Development", "2", "Pending"]] },
  teams: { columns: ["Équipe", "Responsable", "Membres", "Projets", "État"], rows: [["Platform Engineering", "A. Diallo", "6", "8", "Active"], ["Backend Core", "M. Ben Ali", "5", "4", "Active"], ["Data Engineering", "S. Trabelsi", "4", "3", "Active"]] },
  environments: { columns: ["Environnement", "Projet", "Région", "Serveurs", "État"], rows: [["Production", "Atlas Commerce", "eu-west-1", "8", "Healthy"], ["Staging", "Nova Analytics", "westeurope", "4", "Warning"], ["Development", "Pulse Mobile", "local", "2", "Healthy"]] },
  applications: { columns: ["Application", "Version", "Environnement", "Serveur", "État"], rows: [["API Gateway", "v2.8.1", "Production", "prod-api-01", "Running"], ["Identity Service", "v1.9.0", "Production", "prod-api-01", "Running"], ["Analytics Worker", "v0.8.4", "Staging", "staging-web-01", "Deploying"]] },
  users: { columns: ["Utilisateur", "E-mail", "Rôle", "Équipe", "État"], rows: [["Amine Diallo", "amine@cloudops.local", "ADMIN", "Platform", "Active"], ["Meriem Ben Ali", "meriem@cloudops.local", "DEVOPS", "Backend", "Active"], ["Sarra Trabelsi", "sarra@cloudops.local", "VIEWER", "Data", "Active"]] },
  alerts: { columns: ["Alerte", "Source", "Gravité", "Détectée", "État"], rows: [["Utilisation mémoire élevée", "prod-db-01", "Critical", "Il y a 4 min", "Open"], ["Latence API élevée", "prod-api-01", "Warning", "Il y a 18 min", "Open"], ["Déploiement terminé", "orion-api", "Info", "Il y a 1 h", "Resolved"]] },
};
const servers = [{ name: "prod-api-01", ip: "10.0.1.12", provider: "AWS · eu-west-1", cpu: 42, ram: 68, state: "Online" }, { name: "prod-db-01", ip: "10.0.1.21", provider: "AWS · eu-west-1", cpu: 76, ram: 81, state: "Warning" }, { name: "staging-web-01", ip: "10.0.2.14", provider: "Azure · westeurope", cpu: 23, ram: 44, state: "Online" }, { name: "dev-worker-02", ip: "10.0.3.18", provider: "Local · development", cpu: 12, ram: 29, state: "Online" }];

export default function Workspace({ section }: { section: string }) {
  const [light, setLight] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [toast, setToast] = useState("");
  const [data, setData] = useState<Record<string, RowData>>(initialData);
  const [profileName, setProfileName] = useState("Manar");
  const [profileEmail, setProfileEmail] = useState("admin@cloudops.local");
  const [savedProfile, setSavedProfile] = useState(false);
  const pathname = usePathname();
  const searchRef = useRef<HTMLInputElement>(null);
  const title = pageNames[section] ?? "Page introuvable";
  const sectionData = data[section];
  const filteredRows = useMemo(() => sectionData?.rows.filter((row) => row.join(" ").toLowerCase().includes(query.toLowerCase())) ?? [], [sectionData, query]);

  useEffect(() => { setMobileOpen(false); setQuery(""); }, [pathname]);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchRef.current?.focus(); } if (event.key === "Escape") setCreateOpen(false); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);
  useEffect(() => { const saved = window.localStorage.getItem("cloudops-theme"); setLight(saved === "light"); }, []);
  const toggleTheme = () => { const next = !light; setLight(next); window.localStorage.setItem("cloudops-theme", next ? "light" : "dark"); };
  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };
  const addItem = () => { const value = newName.trim(); if (!value || !sectionData) return; setData((current) => ({ ...current, [section]: { ...current[section], rows: [[value, "À affecter", "Development", "—", "Pending"], ...current[section].rows] } })); setNewName(""); setCreateOpen(false); showToast("Élément ajouté à la liste de démonstration."); };
  const navItems = navigation.flatMap((group) => group.items);
  const canCreate = ["projects", "teams", "environments", "applications", "users"].includes(section);

  return <div className={`app-shell ${light ? "theme-light" : "theme-dark"}`}>
    {mobileOpen && <button className="mobile-scrim" aria-label="Fermer le menu" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <Link href="/dashboard" className="brand"><span className="brand-mark"><Cloud size={22}/></span><span>CloudOps <b>Manager</b><small>INFRASTRUCTURE CONTROL</small></span></Link>
      <div className="workspace-switch"><span className="workspace-avatar">C</span><span><b>CloudOps Workspace</b><small>Plan Enterprise</small></span><ChevronDown size={15}/></div>
      <nav className="side-navigation" aria-label="Navigation principale">{navigation.map((group) => <div className="nav-group" key={group.group}><p>{group.group}</p>{group.items.map((item) => { const Icon = item.icon; return <Link key={item.id} href={`/${item.id}`} className={`side-link ${section === item.id ? "selected" : ""}`} aria-current={section === item.id ? "page" : undefined}><Icon size={17}/><span>{item.label}</span>{item.badge && <em>{item.badge}</em>}</Link>; })}</div>)}</nav>
      <div className="sidebar-bottom"><div className="upgrade-card"><span className="upgrade-spark">✦</span><b>Votre infrastructure, sous contrôle.</b><small>Gardez une vue claire sur vos ressources cloud.</small><Link href="/monitoring">Explorer le monitoring <ChevronRight size={13}/></Link></div><div className="user-profile"><span className="profile-avatar">M</span><span className="profile-copy"><b>{profileName}</b><small>Administrateur · ADMIN</small></span><button className="profile-menu" aria-label="Ouvrir les paramètres" onClick={() => window.location.assign("/settings")}><ChevronDown size={16}/></button></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu-button" aria-label="Ouvrir le menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb"><span>Workspace</span><i>/</i><b>{title}</b></div><label className="global-search"><Search size={16}/><input id="global-resource-search" name="global-resource-search" ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une ressource..." aria-label="Rechercher une ressource"/><kbd><Command size={11}/> K</kbd></label><span className="system-status"><i/> Système opérationnel</span><button className="topbar-icon" aria-label="Changer le thème" onClick={toggleTheme}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button><Link href="/alerts" className="topbar-icon notification-button" aria-label="Voir les alertes"><Bell size={17}/><i/></Link><span className="topbar-avatar">M</span></header>
      <div className="page-content"><div className="page-heading"><div><div className="page-eyebrow">CLOUDOPS MANAGER <span>•</span> WORKSPACE</div><h1>{section === "dashboard" ? "Vue d'ensemble" : title}</h1><p>{section === "dashboard" ? "Surveillez votre infrastructure et gardez le contrôle de vos opérations." : `Gérez et surveillez vos ${title.toLowerCase()} depuis un espace centralisé.`}</p></div>{canCreate && <button className="primary-button" onClick={() => setCreateOpen(true)}><Plus size={16}/> Ajouter</button>}</div>
        {(section === "dashboard" || section === "monitoring") && <Dashboard monitoring={section === "monitoring"}/>}
        {section === "servers" && <div className="server-grid">{servers.filter((server) => `${server.name} ${server.ip} ${server.provider}`.toLowerCase().includes(query.toLowerCase())).map((server) => <article className="surface server-card" key={server.name}><div className="server-card-top"><span className="server-card-icon"><Server size={19}/></span><span className={`status-pill ${server.state === "Warning" ? "warning" : "healthy"}`}><i/>{server.state === "Warning" ? "Attention" : "En ligne"}</span></div><h3>{server.name}</h3><p>{server.ip} · {server.provider}</p><div className="server-metric"><div><span>CPU</span><b>{server.cpu}%</b></div><div className="metric-track"><i style={{ width: `${server.cpu}%` }}/></div></div><div className="server-metric"><div><span>Mémoire RAM</span><b>{server.ram}%</b></div><div className="metric-track ram-track"><i style={{ width: `${server.ram}%` }}/></div></div><div className="server-card-foot"><span><Activity size={13}/> Surveillance active</span><span>Linux</span></div></article>)}</div>}
        {sectionData && <section className="surface data-surface"><div className="table-toolbar"><div><span className="section-kicker">GESTION DES RESSOURCES</span><h2>Registre {title.toLowerCase()}</h2><p>{filteredRows.length} élément(s) affiché(s) · Données de démonstration</p></div><label className="table-search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filtrer les résultats"/></label></div><div className="table-wrap"><table><thead><tr>{sectionData.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{filteredRows.map((row, index) => <tr key={`${row[0]}-${index}`}>{row.map((value, cellIndex) => <td key={`${cellIndex}-${value}`}>{cellIndex === row.length - 1 ? <span className={`table-status ${["Critical", "Open"].includes(value) ? "danger" : ["Warning", "Pending", "Deploying"].includes(value) ? "warning" : "success"}`}>{value}</span> : value}</td>)}</tr>)}</tbody></table>{filteredRows.length === 0 && <div className="empty-state"><Search size={22}/><b>Aucun résultat</b><span>Essayez un autre terme de recherche.</span></div>}</div><div className="table-footnote"><span><Database size={13}/> Données locales de démonstration</span><span>Connexion API NestJS à venir</span></div></section>}
        {section === "settings" && <section className="surface settings-panel"><div className="settings-intro"><span className="settings-big-icon"><Settings size={22}/></span><div><h2>Profil et préférences</h2><p>Personnalisez les informations de votre espace de travail.</p></div></div><label>Nom affiché<input value={profileName} onChange={(event) => { setProfileName(event.target.value); setSavedProfile(false); }}/></label><label>Adresse e-mail<input type="email" value={profileEmail} onChange={(event) => { setProfileEmail(event.target.value); setSavedProfile(false); }}/></label><label>Rôle actuel<input value="ADMIN" readOnly/></label><div className="settings-actions"><button className="primary-button" onClick={() => { setSavedProfile(true); showToast("Préférences mises à jour localement."); }}><Check size={15}/> Enregistrer les préférences</button>{savedProfile && <span className="saved-message">Modifications conservées dans cette session.</span>}</div><p className="settings-hint">Le thème est mémorisé sur cet appareil. Les profils et préférences seront synchronisés avec l'API lors de l'intégration backend.</p></section>}
        {!pageNames[section] && <section className="surface empty-state"><Gauge size={24}/><b>Cette page n'existe pas</b><Link href="/dashboard">Retour au dashboard</Link></section>}
        <footer className="page-footer"><span>© 2027 CloudOps Manager</span><span><i/> Interface de démonstration · Backend non connecté</span></footer>
      </div>
    </main>
    {createOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false); }}><section className="create-modal" role="dialog" aria-modal="true" aria-labelledby="create-title"><div className="modal-heading"><div><span className="section-kicker">NOUVELLE RESSOURCE</span><h2 id="create-title">Ajouter à {title.toLowerCase()}</h2></div><button className="topbar-icon" onClick={() => setCreateOpen(false)} aria-label="Fermer"><X size={17}/></button></div><label>Nom<input autoFocus value={newName} onChange={(event) => setNewName(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") addItem(); }} placeholder={`Nom du nouvel élément`} /></label><p className="modal-hint">Cette action ajoute une ligne de démonstration dans l'interface. Elle ne modifie pas encore la base PostgreSQL.</p><div className="modal-actions"><button className="secondary-button" onClick={() => setCreateOpen(false)}>Annuler</button><button className="primary-button" disabled={!newName.trim()} onClick={addItem}><Plus size={15}/> Ajouter</button></div></section></div>}
    {toast && <div className="toast-message"><Check size={16}/>{toast}</div>}
  </div>;
}
