import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { TenantStatusBadge } from '../../../components/platform-admin/TenantStatusBadge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { Tenant } from '../../../types/platform-admin.types';

export function TenantDetailPage() {
  const { tenantId } = useParams();
  const [tenant, setTenant] = useState<Tenant | null>(null);

  useEffect(() => {
    if (tenantId) platformAdminApi.getTenant(tenantId).then(setTenant);
  }, [tenantId]);

  if (!tenant) return <section className="p-7">Carregando tenant...</section>;

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title={tenant.name} description={`${tenant.slug} · ${tenant.schemaName}`} actions={<Link to={`/admin/tenants/${tenant.id}/edit`}><Button variant="primary">Editar tenant</Button></Link>} />
      <div className="grid grid-cols-[1fr_0.8fr] gap-5">
        <Card className="p-6">
          <div className="mb-5 flex items-center gap-3"><TenantStatusBadge status={tenant.status} /><span className="rounded-full bg-secondary px-2 py-1 text-xs font-bold uppercase">{tenant.plan}</span></div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Tenant ID', tenant.id],
              ['Schema name', tenant.schemaName],
              ['Criado em', new Date(tenant.createdAt).toLocaleString('pt-BR')],
              ['Lead lock TTL', `${tenant.settings.leadLockTtlSeconds}s`],
              ['Assignment', tenant.settings.assignmentAlgorithm],
              ['Logo URL', tenant.logoUrl || 'não configurada'],
            ].map(([key, value]) => <div key={key} className="rounded-lg border border-border bg-surface-1 p-3"><div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{key}</div><div className="mt-1 font-mono text-xs">{value}</div></div>)}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-lg font-bold">Métricas</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              ['Usuários', tenant.usersCount],
              ['Contatos', tenant.contactsCount],
              ['Pipelines', tenant.pipelinesCount],
              ['Deals abertos', tenant.openDealsCount],
              ['Deals ganhos', tenant.wonDealsCount],
              ['Pipeline', new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(tenant.pipelineValue)],
            ].map(([label, value]) => <div key={label} className="rounded-lg border border-border bg-surface-1 p-3"><div className="text-xs uppercase text-muted-foreground">{label}</div><div className="font-display text-xl font-bold">{value}</div></div>)}
          </div>
        </Card>
      </div>
    </section>
  );
}
