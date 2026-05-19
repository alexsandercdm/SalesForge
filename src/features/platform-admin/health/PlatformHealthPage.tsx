import { useEffect, useState } from 'react';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { InfrastructureService } from '../../../types/platform-admin.types';

export function PlatformHealthPage() {
  const [services, setServices] = useState<InfrastructureService[]>([]);

  useEffect(() => {
    platformAdminApi.getInfrastructureHealth().then(setServices);
  }, []);

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title="Health / Infraestrutura" description="Status técnico da plataforma: dependências, latência, última verificação e mensagens operacionais." />
      <div className="grid grid-cols-3 gap-4">
        {services.map(service => (
          <Card key={service.id} className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{service.name}</h3>
              <span className="rounded-full bg-secondary px-2 py-1 text-xs font-bold uppercase">{service.status}</span>
            </div>
            <div className="mt-4 font-display text-3xl font-extrabold">{service.latencyMs}<span className="text-sm text-muted-foreground">ms</span></div>
            <div className="mt-2 font-mono text-xs text-muted-foreground">{service.lastCheckedAt}</div>
            <p className="mt-3 text-sm text-muted-foreground">{service.message}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
