import type { CreateTenantInput, Tenant, UpdateTenantInput } from '../types/platform-admin.types';
import { mockInfrastructure, mockOperationalEvents, mockTenants } from './mocks/platform-admin.mocks';

const wait = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));
let tenants: Tenant[] = [...mockTenants];

export const platformAdminApi = {
  async login(email: string, password: string) {
    await wait(600);
    if (!email.endsWith('@salesforge.example') || !password) throw new Error('Credenciais inválidas para Platform Admin.');
    return { token: 'mock-platform-admin-jwt', user: { name: 'Marina Salgado', role: 'PLATFORM_ADMIN' } };
  },

  async listTenants() {
    await wait();
    return tenants;
  },

  async getTenant(id: string) {
    await wait();
    return tenants.find(tenant => tenant.id === id) ?? null;
  },

  async createTenant(input: CreateTenantInput) {
    await wait(1200);
    const tenant: Tenant = {
      id: `ten_${Date.now()}`,
      ...input,
      status: 'trial',
      schemaName: `tenant_${input.slug.replaceAll('-', '_')}`,
      createdAt: new Date().toISOString(),
      usersCount: 1,
      contactsCount: 0,
      pipelinesCount: 0,
      openDealsCount: 0,
      wonDealsCount: 0,
      pipelineValue: 0,
    };
    tenants = [tenant, ...tenants];
    return tenant;
  },

  async updateTenant(id: string, input: UpdateTenantInput) {
    await wait();
    tenants = tenants.map(tenant => tenant.id === id ? { ...tenant, ...input } : tenant);
    return tenants.find(tenant => tenant.id === id) ?? null;
  },

  async getInfrastructureHealth() {
    await wait();
    return mockInfrastructure;
  },

  async listOperationalEvents() {
    await wait();
    return mockOperationalEvents;
  },
};
