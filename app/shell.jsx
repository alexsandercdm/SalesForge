/* App shell — sidebar nav + topbar */

const NAV = [
  { section: 'Vendas', items: [
    { id: 'dashboard',  label: 'Dashboard',  icon: 'layout-dashboard' },
    { id: 'kanban',     label: 'Kanban',     icon: 'columns-3', badge: '14' },
    { id: 'contacts',   label: 'Contatos',   icon: 'users-round' },
    { id: 'pipelines',  label: 'Pipelines',  icon: 'git-branch' },
  ]},
  { section: 'Inteligência', items: [
    { id: 'scoring',    label: 'Scoring & Health', icon: 'gauge' },
  ]},
  { section: 'Workspace', items: [
    { id: 'users',      label: 'Usuários e Times', icon: 'user-cog' },
    { id: 'tenant',     label: 'Workspace',        icon: 'building-2' },
    { id: 'api',        label: 'API & Docs',       icon: 'braces' },
  ]},
];

const Sidebar = ({ route, setRoute }) => (
  <aside className="sidebar">
    <div className="sidebar-brand">
      <div className="mark">SF</div>
      <div>
        <div className="name">SalesForge <span style={{ color: 'oklch(0.78 0.16 25)' }}>CRM</span></div>
        <div className="sub">DEF CRM · Demo</div>
      </div>
    </div>
    <nav className="sidebar-nav">
      {NAV.map(group => (
        <React.Fragment key={group.section}>
          <div className="sidebar-section">{group.section}</div>
          {group.items.map(item => (
            <a key={item.id}
               className={`sidebar-link ${route === item.id ? 'active' : ''}`}
               onClick={() => setRoute(item.id)}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.badge && <span className="badge">{item.badge}</span>}
            </a>
          ))}
        </React.Fragment>
      ))}
    </nav>
    <div className="sidebar-foot">
      <div className="user-card">
        <Avatar initials={MOCK.me.initials} color={MOCK.me.color} size={32} online />
        <div className="meta">
          <div className="n">{MOCK.me.name}</div>
          <div className="r">{MOCK.me.role}</div>
        </div>
        <button className="icon-btn" style={{ width: 26, height: 26 }} title="Sair" onClick={() => setRoute('login')}>
          <Icon name="log-out" size={13} />
        </button>
      </div>
    </div>
  </aside>
);

const TITLES = {
  dashboard: { crumb: 'Dashboard', desc: 'Visão geral comercial · pipelines, deals, performance.' },
  kanban: { crumb: 'Kanban', desc: 'Arraste cards entre stages para mover deals. Clique para abrir o detalhe.' },
  contacts: { crumb: 'Contatos', desc: 'Pessoas e empresas no seu CRM, com tags e custom fields.' },
  pipelines: { crumb: 'Pipelines', desc: 'Configure stages, frameworks comerciais e probabilidades.' },
  users: { crumb: 'Usuários e Times', desc: 'Membros, roles RBAC, squads e atividade.' },
  tenant: { crumb: 'Workspace', desc: 'Configurações do tenant, branding white-label e plano.' },
  scoring: { crumb: 'Scoring & Health', desc: 'Regras do engine de score, RuleTrace e thresholds de health.' },
  api: { crumb: 'API & Docs', desc: 'Documentação OpenAPI, autenticação JWT e endpoints disponíveis.' },
};

const Topbar = ({ route, setRoute, onSearch }) => {
  const t = TITLES[route] || { crumb: 'Página', desc: '' };
  return (
    <header className="topbar">
      <div className="crumbs">
        <span className="seg">Demo</span>
        <span className="sep">/</span>
        <span className="now">{t.crumb}</span>
      </div>
      <div className="topbar-spacer"></div>
      <div className="search-box">
        <Icon name="search" size={14} />
        <input placeholder="Buscar deals, contatos, empresas..." />
        <span className="kbd">⌘K</span>
      </div>
      <button className="icon-btn" title="Notificações"><Icon name="bell" /><span className="pulse"></span></button>
      <button className="icon-btn" title="Ajuda"><Icon name="circle-help" /></button>
      <div className="tenant-pill">
        <div className="logo">{MOCK.tenant.initials}</div>
        <span>{MOCK.tenant.name}</span>
        <span className="dot"></span>
        <Icon name="chevron-down" size={12} />
      </div>
    </header>
  );
};

Object.assign(window, { Sidebar, Topbar, NAV });
