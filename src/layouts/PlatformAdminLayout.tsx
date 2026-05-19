import { NavLink, Outlet } from 'react-router-dom';

const navGroups = [
  { label: 'Operação', items: [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/tenants', label: 'Tenants' },
    { to: '/admin/tenants/new', label: 'Criar tenant' },
  ] },
  { label: 'Observabilidade', items: [
    { to: '/admin/health', label: 'Health' },
    { to: '/admin/logs', label: 'Logs' },
  ] },
];

export function PlatformAdminLayout() {
  return (
    <div className="min-h-screen grid grid-cols-[260px_minmax(0,1fr)] bg-background text-foreground">
      <aside className="bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        <div className="px-5 py-5 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-[10px] bg-primary text-white grid place-items-center font-display font-extrabold">SF</div>
            <div>
              <div className="font-display font-bold">SalesForge CRM</div>
              <div className="text-[10px] uppercase tracking-[0.08em] text-sidebar-muted">Platform Admin</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3">
          {navGroups.map(group => (
            <div key={group.label} className="mb-5">
              <div className="px-3 mb-2 text-[10px] uppercase tracking-[0.12em] font-bold text-sidebar-muted">{group.label}</div>
              {group.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => [
                    'flex items-center rounded-lg px-3 py-2 text-sm font-semibold',
                    isActive ? 'bg-primary/15 text-white shadow-[inset_2px_0_0_var(--primary)]' : 'text-sidebar-foreground hover:bg-sidebar-accent',
                  ].join(' ')}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex flex-col">
        <header className="h-[58px] border-b border-border bg-surface-2 px-7 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">SalesForge CRM / <strong className="text-foreground">Platform Admin</strong></div>
          <div className="rounded-full border border-border bg-surface-1 px-3 py-1.5 text-xs font-bold">Global</div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
