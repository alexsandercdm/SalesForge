import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { TenantPlan } from '../../../types/platform-admin.types';

export function CreateTenantPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('Atlas Growth');
  const [slug, setSlug] = useState('atlas-growth');
  const [plan, setPlan] = useState<TenantPlan>('pro');
  const [leadLockTtlSeconds, setLeadLockTtlSeconds] = useState(600);
  const [assignmentAlgorithm, setAssignmentAlgorithm] = useState<'round_robin' | 'least_busy' | 'manual'>('round_robin');
  const [step, setStep] = useState(0);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setStep(1);
    await new Promise(resolve => setTimeout(resolve, 500));
    setStep(2);
    await new Promise(resolve => setTimeout(resolve, 500));
    setStep(3);
    const tenant = await platformAdminApi.createTenant({ name, slug, plan, settings: { leadLockTtlSeconds, assignmentAlgorithm } });
    navigate(`/admin/tenants/${tenant.id}`);
  }

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title="Criar Tenant" description="Simule o fluxo completo de criação, schema-per-tenant e migrations iniciais." />
      <Card className="max-w-3xl p-6">
        <form onSubmit={submit} className="grid grid-cols-2 gap-4">
          <input className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={name} onChange={event => setName(event.target.value)} />
          <input className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={slug} onChange={event => setSlug(event.target.value)} />
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={plan} onChange={event => setPlan(event.target.value as TenantPlan)}><option value="starter">Starter</option><option value="pro">Pro</option><option value="enterprise">Enterprise</option></select>
          <input className="rounded-lg border border-border bg-surface-2 px-3 py-2" type="number" value={leadLockTtlSeconds} onChange={event => setLeadLockTtlSeconds(Number(event.target.value))} />
          <select className="rounded-lg border border-border bg-surface-2 px-3 py-2" value={assignmentAlgorithm} onChange={event => setAssignmentAlgorithm(event.target.value as typeof assignmentAlgorithm)}><option value="round_robin">Round-robin</option><option value="least_busy">Least busy</option><option value="manual">Manual</option></select>
          <Button variant="primary">Criar e provisionar</Button>
        </form>
        {step > 0 ? <div className="mt-5 text-sm text-muted-foreground">Provisionamento em andamento: etapa {step}/3.</div> : null}
      </Card>
    </section>
  );
}
