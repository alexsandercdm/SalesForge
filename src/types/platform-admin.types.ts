export type TenantStatus = 'active' | 'trial' | 'suspended';
export type TenantPlan = 'starter' | 'pro' | 'enterprise';
export type InfrastructureStatus = 'healthy' | 'degraded' | 'down';
export type OperationalEventSeverity = 'info' | 'warning' | 'error';

export type Tenant = {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  plan: TenantPlan;
  status: TenantStatus;
  schemaName: string;
  createdAt: string;
  usersCount: number;
  contactsCount: number;
  pipelinesCount: number;
  openDealsCount: number;
  wonDealsCount: number;
  pipelineValue: number;
  settings: {
    leadLockTtlSeconds: number;
    assignmentAlgorithm: 'round_robin' | 'least_busy' | 'manual';
  };
};

export type InfrastructureService = {
  id: string;
  name: string;
  status: InfrastructureStatus;
  latencyMs: number;
  lastCheckedAt: string;
  message: string;
};

export type OperationalEvent = {
  id: string;
  createdAt: string;
  type:
    | 'tenant.created'
    | 'schema.provisioned'
    | 'migrations.applied'
    | 'health.failed'
    | 'admin.login'
    | 'plan.changed'
    | 'tenant.suspended'
    | 'tenant.reactivated';
  severity: OperationalEventSeverity;
  tenantId?: string;
  tenantName?: string;
  message: string;
};

export type CreateTenantInput = Pick<Tenant, 'name' | 'slug' | 'logoUrl' | 'plan'> & {
  settings: Tenant['settings'];
};

export type UpdateTenantInput = Pick<Tenant, 'logoUrl' | 'plan' | 'status' | 'settings'>;
