/* API & Docs screen */

const ApiScreen = () => {
  const endpoints = [
    { method: 'POST',   path: '/auth/login',                 desc: 'Autenticação · retorna JWT' },
    { method: 'GET',    path: '/tenants/:slug',              desc: 'Workspace do tenant atual' },
    { method: 'GET',    path: '/users',                      desc: 'Lista membros · filtros por role e squad' },
    { method: 'POST',   path: '/users',                      desc: 'Convidar usuário · role obrigatória' },
    { method: 'GET',    path: '/contacts',                   desc: 'Lista paginada · busca · tags · custom fields' },
    { method: 'POST',   path: '/contacts',                   desc: 'Cria contato · checa duplicação automática' },
    { method: 'GET',    path: '/pipelines',                  desc: 'Pipelines do tenant · stages aninhados' },
    { method: 'POST',   path: '/pipelines/:id/stages',       desc: 'Adiciona stage ordenado' },
    { method: 'GET',    path: '/deals',                      desc: 'Lista deals · filtra por pipeline, stage, owner' },
    { method: 'PATCH',  path: '/deals/:id/move',             desc: 'Move deal entre stages · valida policy' },
    { method: 'POST',   path: '/deals/:id/win',              desc: 'Marca como ganho · dispara hooks' },
    { method: 'POST',   path: '/deals/:id/lose',             desc: 'Marca como perdido · motivo obrigatório' },
    { method: 'POST',   path: '/scoring/rules',              desc: 'CRUD de regras de score' },
    { method: 'GET',    path: '/scoring/trace/:dealId',      desc: 'RuleTrace · explicação do score' },
  ];

  const methodColor = {
    GET: 'oklch(0.55 0.13 245)',
    POST: 'oklch(0.62 0.16 155)',
    PATCH: 'oklch(0.7 0.16 82)',
    DELETE: 'oklch(0.55 0.21 28)',
  };

  return (
    <div className="page fade-in-up page-narrow">
      <div className="page-head">
        <div className="titles">
          <h1>API & Documentação</h1>
          <div className="desc">{TITLES.api.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="download" size={13} /> openapi.yaml</button>
          <button className="btn btn-primary"><Icon name="external-link" size={13} /> Abrir Swagger UI</button>
        </div>
      </div>

      <div className="api-banner">
        <div className="api-banner-mark"><Icon name="braces" size={20} /></div>
        <div style={{ flex: 1 }}>
          <div className="api-banner-title">A API do SalesForge CRM está documentada e protegida.</div>
          <div className="api-banner-sub">OpenAPI 3.1 · gerado automaticamente a partir das policy classes do backend. Todos os endpoints requerem JWT e respeitam o RBAC do tenant.</div>
        </div>
        <div className="api-banner-meta">
          <div><span className="k">VERSION</span><span className="v">v1.0</span></div>
          <div><span className="k">UPTIME</span><span className="v">99,98%</span></div>
          <div><span className="k">P95</span><span className="v">142ms</span></div>
        </div>
      </div>

      <div className="api-layout">
        <div className="card card-pad">
          <h3 className="card-title">Autenticação</h3>
          <div className="card-sub">JWT assinado em RS256 · payload inclui <code>tenant_id</code> e <code>role</code></div>
          <pre className="code-block">{`POST /auth/login
{
  "email": "marina@demo.example",
  "password": "••••••••"
}

→ 200 OK
{
  "access_token": "eyJhbGciOiJSUzI1NiI...",
  "expires_in": 43200,
  "tenant": "demo",
  "role": "CLOSER"
}`}</pre>

          <h3 className="card-title" style={{ marginTop: 24 }}>Headers obrigatórios</h3>
          <pre className="code-block">{`Authorization: Bearer <jwt>
X-Tenant-Slug: demo
Content-Type: application/json`}</pre>
        </div>

        <div className="card card-pad">
          <h3 className="card-title">Endpoints disponíveis</h3>
          <div className="card-sub">{endpoints.length} endpoints · agrupados por recurso</div>
          <div className="endpoint-list">
            {endpoints.map(e => (
              <div className="endpoint-row" key={e.path + e.method}>
                <span className="ep-method" style={{ background: `${methodColor[e.method]}1f`, color: methodColor[e.method] }}>{e.method}</span>
                <code className="ep-path">{e.path}</code>
                <span className="ep-desc">{e.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="api-extras">
        <div className="card card-pad extra-card">
          <Icon name="git-merge" size={18} />
          <div className="x-title">CI/CD com cobertura</div>
          <div className="x-desc">Pipeline com testes unitários, integração e contract tests · cobertura mínima 85%.</div>
        </div>
        <div className="card card-pad extra-card">
          <Icon name="webhook" size={18} />
          <div className="x-title">Webhooks</div>
          <div className="x-desc">Eventos: <code>deal.won</code>, <code>deal.lost</code>, <code>deal.moved</code>, <code>contact.created</code>.</div>
        </div>
        <div className="card card-pad extra-card">
          <Icon name="shield-check" size={18} />
          <div className="x-title">Policy classes</div>
          <div className="x-desc">RBAC enforcement no backend via Policy classes · negação por padrão.</div>
        </div>
      </div>
    </div>
  );
};

window.ApiScreen = ApiScreen;
