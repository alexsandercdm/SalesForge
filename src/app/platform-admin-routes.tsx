import { Navigate, RouteObject } from 'react-router-dom';
import { PlatformAdminLayout } from '../layouts/PlatformAdminLayout';
import { PlatformAdminLoginPage } from '../features/platform-admin/auth/PlatformAdminLoginPage';
import { PlatformAdminDashboardPage } from '../features/platform-admin/dashboard/PlatformAdminDashboardPage';
import { CreateTenantPage } from '../features/platform-admin/tenants/CreateTenantPage';
import { EditTenantPage } from '../features/platform-admin/tenants/EditTenantPage';
import { TenantDetailPage } from '../features/platform-admin/tenants/TenantDetailPage';
import { TenantsListPage } from '../features/platform-admin/tenants/TenantsListPage';
import { PlatformHealthPage } from '../features/platform-admin/health/PlatformHealthPage';
import { OperationalLogsPage } from '../features/platform-admin/logs/OperationalLogsPage';

export const platformAdminRoutes: RouteObject[] = [
  { path: '/admin/login', element: <PlatformAdminLoginPage /> },
  {
    path: '/admin',
    element: <PlatformAdminLayout />,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <PlatformAdminDashboardPage /> },
      { path: 'tenants', element: <TenantsListPage /> },
      { path: 'tenants/new', element: <CreateTenantPage /> },
      { path: 'tenants/:tenantId', element: <TenantDetailPage /> },
      { path: 'tenants/:tenantId/edit', element: <EditTenantPage /> },
      { path: 'health', element: <PlatformHealthPage /> },
      { path: 'logs', element: <OperationalLogsPage /> },
    ],
  },
];
