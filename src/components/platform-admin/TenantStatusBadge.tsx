import type { TenantStatus } from '../../types/platform-admin.types';

const styles: Record<TenantStatus, string> = {
  active: 'bg-emerald-500/10 text-emerald-700',
  trial: 'bg-amber-500/15 text-amber-700',
  suspended: 'bg-red-500/10 text-red-700',
};

const labels: Record<TenantStatus, string> = {
  active: 'Ativo',
  trial: 'Trial',
  suspended: 'Suspenso',
};

export function TenantStatusBadge({ status }: { status: TenantStatus }) {
  return <span className={`rounded-full px-2 py-1 text-[11px] font-bold uppercase tracking-wide ${styles[status]}`}>{labels[status]}</span>;
}
