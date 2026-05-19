import { useEffect, useState } from 'react';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { Tenant } from '../../../types/platform-admin.types';

export function PlatformAdminDashboardPage() {
  const [tenants, setTenants] = useState<Tenant[]>([]);

  useEffect(() => {
    platformAdminApi.listTenants().then(setTenants);
  }, []);

  const totalUsers = tenants.reduce((sum, tenant) => sum + tenant.usersCount, 0);
  const mrr = tenants.reduce((sum, tenant) => sum + ({ starter: 1800, pro: 6200, enterprise: 12800 }[tenant.plan]), 0);

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title="Dashboard Platform Admin" description="Visão global dos tenants, receita estimada e sinais operacionais da plataforma." />
      <div className="grid grid-cols-6 gap-4">
        {[
          ['Total tenants', tenants.length],
          ['Ativos', tenants.filter(tenant => tenant.status === 'active').length],
          ['Trial', tenants.filter(tenant => tenant.status === 'trial').length],
          ['Suspensos', tenants.filter(tenant => tenant.status === 'suspended').length],
          ['Usuários', totalUsers],
          ['MRR estimado', new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(mrr)],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</div>
            <div className="mt-3 font-display text-3xl font-extrabold">{value}</div>
          </Card>
        ))}
      </div>
    </section>
  );
}
