import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { TenantStatusBadge } from '../../../components/platform-admin/TenantStatusBadge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { Tenant } from '../../../types/platform-admin.types';

export function TenantsListPage() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [plan, setPlan] = useState('all');

  useEffect(() => {
    platformAdminApi.listTenants().then(setTenants);
  }, []);

  const filteredTenants = useMemo(() => tenants.filter(tenant => {
    const matchesQuery = tenant.name.toLowerCase().includes(query.toLowerCase()) || tenant.slug.includes(query.toLowerCase());
    return matchesQuery && (status === 'all' || tenant.status === status) && (plan === 'all' || tenant.plan === plan);
  }), [plan, query, status, tenants]);

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title="Tenants" description="Gestão global dos workspaces white-label, planos, status e volume operacional." actions={<Link to="/admin/tenants/new"><Button variant="primary">Criar tenant</Button></Link>} />
      <Card className="overflow-hidden">
        <div className="flex gap-3 border-b border-border p-4">
          <input className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm" placeholder="Buscar nome ou slug" value={query} onChange={event => setQuery(event.target.value)} />
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm" value={plan} onChange={event => setPlan(event.target.value)}><option value="all">Todos os planos</option><option value="starter">Starter</option><option value="pro">Pro</option><option value="enterprise">Enterprise</option></select>
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm" value={status} onChange={event => setStatus(event.target.value)}><option value="all">Todos os status</option><option value="active">Ativo</option><option value="trial">Trial</option><option value="suspended">Suspenso</option></select>
        </div>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="p-4">Nome</th><th>Slug</th><th>Plano</th><th>Status</th><th>Criado</th><th>Usuários</th><th>Deals</th><th>Ações</th></tr></thead>
          <tbody>{filteredTenants.map(tenant => <tr key={tenant.id} className="border-b border-border"><td className="p-4 font-bold">{tenant.name}</td><td><code>{tenant.slug}</code></td><td>{tenant.plan}</td><td><TenantStatusBadge status={tenant.status} /></td><td>{new Date(tenant.createdAt).toLocaleDateString('pt-BR')}</td><td>{tenant.usersCount}</td><td>{tenant.openDealsCount}</td><td><Link className="font-semibold text-primary" to={`/admin/tenants/${tenant.id}`}>Detalhes</Link></td></tr>)}</tbody>
        </table>
      </Card>
    </section>
  );
}
