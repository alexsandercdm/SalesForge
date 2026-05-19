import { useEffect, useState } from 'react';
import { AdminPageHeader } from '../../../components/platform-admin/AdminPageHeader';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';
import type { OperationalEvent } from '../../../types/platform-admin.types';

export function OperationalLogsPage() {
  const [events, setEvents] = useState<OperationalEvent[]>([]);

  useEffect(() => {
    platformAdminApi.listOperationalEvents().then(setEvents);
  }, []);

  return (
    <section className="flex-1 overflow-auto p-7">
      <AdminPageHeader title="Logs / Eventos Operacionais" description="Auditoria simples para criação de tenants, provisionamento, migrations, health checks e alterações administrativas." />
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="p-4">Data/hora</th><th>Tipo</th><th>Severidade</th><th>Tenant</th><th>Mensagem</th></tr></thead>
          <tbody>{events.map(event => <tr key={event.id} className="border-b border-border"><td className="p-4 font-mono text-xs">{event.createdAt}</td><td><code>{event.type}</code></td><td>{event.severity}</td><td>{event.tenantName ?? '-'}</td><td>{event.message}</td></tr>)}</tbody>
        </table>
      </Card>
    </section>
  );
}
