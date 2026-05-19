import type { InfrastructureService, OperationalEvent, Tenant } from '../../types/platform-admin.types';

export const mockTenants: Tenant[] = [
  {
    id: 'ten_demo_01',
    name: 'Demo Workspace',
    slug: 'demo',
    plan: 'enterprise',
    status: 'active',
    schemaName: 'tenant_demo',
    createdAt: '2026-04-12T10:20:00Z',
    usersCount: 48,
    contactsCount: 1840,
    pipelinesCount: 5,
    openDealsCount: 214,
    wonDealsCount: 76,
    pipelineValue: 1840000,
    settings: { leadLockTtlSeconds: 900, assignmentAlgorithm: 'round_robin' },
  },
  {
    id: 'ten_atlas_02',
    name: 'Atlas Logistics',
    slug: 'atlas',
    plan: 'pro',
    status: 'active',
    schemaName: 'tenant_atlas',
    createdAt: '2026-04-20T13:42:00Z',
    usersCount: 31,
    contactsCount: 920,
    pipelinesCount: 4,
    openDealsCount: 88,
    wonDealsCount: 31,
    pipelineValue: 740000,
    settings: { leadLockTtlSeconds: 600, assignmentAlgorithm: 'least_busy' },
  },
  {
    id: 'ten_cobalto_03',
    name: 'Cobalto Cloud',
    slug: 'cobalto',
    plan: 'starter',
    status: 'trial',
    schemaName: 'tenant_cobalto',
    createdAt: '2026-04-27T09:10:00Z',
    usersCount: 9,
    contactsCount: 210,
    pipelinesCount: 2,
    openDealsCount: 34,
    wonDealsCount: 5,
    pipelineValue: 122000,
    settings: { leadLockTtlSeconds: 450, assignmentAlgorithm: 'manual' },
  },
];

export const mockInfrastructure: InfrastructureService[] = [
  { id: 'postgres', name: 'PostgreSQL', status: 'healthy', latencyMs: 24, lastCheckedAt: '2026-05-01T20:17:02-03:00', message: 'Schemas de tenants respondendo normalmente.' },
  { id: 'redis', name: 'Redis', status: 'healthy', latencyMs: 8, lastCheckedAt: '2026-05-01T20:17:04-03:00', message: 'Cache e locks com baixa latência.' },
  { id: 'rabbitmq', name: 'RabbitMQ', status: 'degraded', latencyMs: 118, lastCheckedAt: '2026-05-01T20:16:59-03:00', message: 'Fila de migrations com pequeno atraso.' },
  { id: 'api', name: 'API', status: 'healthy', latencyMs: 142, lastCheckedAt: '2026-05-01T20:17:06-03:00', message: 'P95 dentro do SLO operacional.' },
  { id: 'swagger', name: 'Swagger Docs', status: 'healthy', latencyMs: 63, lastCheckedAt: '2026-05-01T20:17:01-03:00', message: 'Documentação protegida disponível.' },
  { id: 'backup', name: 'Backup/Restore', status: 'degraded', latencyMs: 310, lastCheckedAt: '2026-05-01T20:15:44-03:00', message: 'Último backup validado, restore drill pendente.' },
];

export const mockOperationalEvents: OperationalEvent[] = [
  { id: 'evt_01', createdAt: '2026-05-01T20:12:00-03:00', type: 'admin.login', severity: 'info', message: 'Platform admin acessou o console global.' },
  { id: 'evt_02', createdAt: '2026-05-01T19:58:00-03:00', type: 'tenant.created', severity: 'info', tenantName: 'Vector FinOps', message: 'Tenant criado em plano starter trial.' },
  { id: 'evt_03', createdAt: '2026-05-01T19:59:00-03:00', type: 'schema.provisioned', severity: 'info', tenantName: 'Vector FinOps', message: 'Schema tenant_vector_finops provisionado com sucesso.' },
  { id: 'evt_04', createdAt: '2026-05-01T20:04:00-03:00', type: 'health.failed', severity: 'warning', message: 'RabbitMQ respondeu acima do threshold por 2 checks.' },
  { id: 'evt_05', createdAt: '2026-04-29T09:18:00-03:00', type: 'tenant.suspended', severity: 'warning', tenantName: 'PixelCare Saúde', message: 'Tenant suspenso por inadimplência.' },
];
