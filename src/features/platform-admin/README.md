# Platform Admin Frontend

## Rotas

- `/admin/login`
- `/admin/dashboard`
- `/admin/tenants`
- `/admin/tenants/new`
- `/admin/tenants/:tenantId`
- `/admin/tenants/:tenantId/edit`
- `/admin/health`
- `/admin/logs`

## Checklist de integração backend

- Substituir `platformAdminApi.login` por `/auth/login` global de Platform Admin.
- Conectar `listTenants`, `getTenant`, `createTenant` e `updateTenant` aos endpoints protegidos por RBAC.
- Exibir estados reais de provisionamento: tenant criado, schema PostgreSQL, migrations e confirmação.
- Trocar mocks de health por endpoint de health agregado DB/Redis/RabbitMQ/API/Swagger/Backup.
- Puxar logs operacionais de auditoria com paginação e filtros por severidade, tipo e tenant.
- Validar permissões por Policy classes antes de ações destrutivas como suspensão/reativação.
- Adicionar testes de rota, filtros, criação de tenant e edição de settings permitidos.
