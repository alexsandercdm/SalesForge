import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { Tenant, TenantPlan, TenantStatus } from '../../../types/platform-admin.types';

export function EditTenantPage() {
  const { tenantId } = useParams();
  const navigate = useNavigate();
  const [tenant, setTenant] = useState<Tenant | null>(null);

  useEffect(() => {
    if (tenantId) platformAdminApi.getTenant(tenantId).then(setTenant);
  }, [tenantId]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!tenant) return;
    await platformAdminApi.updateTenant(tenant.id, {
      logoUrl: tenant.logoUrl,
      plan: tenant.plan,
      status: tenant.status,
      settings: tenant.settings,
    });
    navigate(`/admin/tenants/${tenant.id}`);
  }

  if (!tenant) return <section className="p-7">Carregando tenant...</section>;

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title="Editar Tenant" description="Somente plano, status, logo e settings permitidos. IDs e schema ficam bloqueados." />
      <Card className="max-w-3xl p-6">
        <form onSubmit={submit} className="grid grid-cols-2 gap-4">
          <input className="rounded-lg border border-border bg-muted px-3 py-2" value={tenant.id} disabled />
          <input className="rounded-lg border border-border bg-muted px-3 py-2" value={tenant.schemaName} disabled />
          <input className="rounded-lg border border-border bg-muted px-3 py-2" value={tenant.createdAt} disabled />
          <input className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={tenant.logoUrl ?? ''} onChange={event => setTenant({ ...tenant, logoUrl: event.target.value })} placeholder="Logo URL" />
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={tenant.plan} onChange={event => setTenant({ ...tenant, plan: event.target.value as TenantPlan })}><option value="starter">Starter</option><option value="pro">Pro</option><option value="enterprise">Enterprise</option></select>
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={tenant.status} onChange={event => setTenant({ ...tenant, status: event.target.value as TenantStatus })}><option value="active">Ativo</option><option value="trial">Trial</option><option value="suspended">Suspenso</option></select>
          <input className="rounded-lg border border-border bg-surface-2 px-3 py-2" type="number" value={tenant.settings.leadLockTtlSeconds} onChange={event => setTenant({ ...tenant, settings: { ...tenant.settings, leadLockTtlSeconds: Number(event.target.value) } })} />
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={tenant.settings.assignmentAlgorithm} onChange={event => setTenant({ ...tenant, settings: { ...tenant.settings, assignmentAlgorithm: event.target.value as Tenant['settings']['assignmentAlgorithm'] } })}><option value="round_robin">Round-robin</option><option value="least_busy">Least busy</option><option value="manual">Manual</option></select>
          <Button variant="primary">Salvar alterações</Button>
        </form>
      </Card>
    </section>
  );
}
