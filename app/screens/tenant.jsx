/* Workspace / Tenant settings */

const TenantScreen = () => {
  return (
    <div className="page fade-in-up page-narrow">
      <div className="page-head">
        <div className="titles">
          <h1>Workspace</h1>
          <div className="desc">{TITLES.tenant.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="external-link" size={13} /> Visualizar como workspace</button>
          <button className="btn btn-primary"><Icon name="save" size={13} /> Salvar alterações</button>
        </div>
      </div>

      <div className="tenant-grid">
        <div className="card card-pad">
          <h3 className="card-title">Identidade</h3>
          <div className="card-sub">Esta empresa aparece para todos os usuários do tenant</div>

          <div className="logo-row">
            <div className="logo-big">{MOCK.tenant.initials}</div>
            <div>
              <button className="btn btn-secondary btn-sm"><Icon name="upload" size={12} /> Upload do logo</button>
              <div style={{ fontSize: 11.5, color: 'var(--muted-foreground)', marginTop: 6 }}>SVG ou PNG · 256×256 mínimo</div>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <label className="label">Nome da empresa</label>
            <input className="input" defaultValue={MOCK.tenant.name} />
          </div>
          <div style={{ marginTop: 12 }}>
            <label className="label">Slug (subdomínio)</label>
            <div className="slug-box">
              <input className="input" defaultValue={MOCK.tenant.slug} style={{ borderRight: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 }} />
              <span className="slug-suffix">.salesforge.example</span>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <label className="label">Domínio personalizado</label>
            <input className="input" defaultValue={MOCK.tenant.domain} />
            <div style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>
              CNAME → cname.salesforge.example · SSL automático via Let's Encrypt
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <h3 className="card-title">White-label</h3>
          <div className="card-sub">Personalize a aparência para usuários finais</div>

          <div className="wl-toggle">
            <Toggle on={MOCK.tenant.whitelabel} onChange={() => {}} label="White-label ativado" />
            <span className="chip" style={{ borderColor: 'oklch(0.55 0.18 22 / 0.4)', color: 'oklch(0.42 0.16 22)' }}>
              <Icon name="sparkles" size={11} /> Plano {MOCK.tenant.plan}
            </span>
          </div>

          <div className="wl-preview">
            <div className="wl-preview-mock" style={{ background: MOCK.tenant.primary }}>
              <div className="wl-mock-side">
                <div className="wl-mock-logo">{MOCK.tenant.initials}</div>
                <div className="wl-mock-line"></div>
                <div className="wl-mock-line short"></div>
                <div className="wl-mock-line"></div>
              </div>
              <div className="wl-mock-content">
                <div className="wl-mock-bar"></div>
                <div className="wl-mock-grid">
                  <div></div><div></div><div></div>
                </div>
              </div>
            </div>
            <div className="wl-preview-meta">
              <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>Preview</span>
              <span className="chip-mini" style={{ background: MOCK.tenant.primary, color: 'white' }}>{MOCK.tenant.primary}</span>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <label className="label">Cor primária</label>
            <div className="color-row">
              {['#5e4cc4', '#c44c4c', '#4cc488', '#c4884c', '#1c1a15'].map(c => (
                <div key={c} className={`color-dot ${c === MOCK.tenant.primary ? 'on' : ''}`} style={{ background: c }}></div>
              ))}
              <input className="input" style={{ width: 110, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }} defaultValue={MOCK.tenant.primary} />
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <h3 className="card-title">Plano e uso</h3>
          <div className="card-sub">Faturamento mensal · ciclo de 30 dias</div>

          <div className="plan-pill">
            <div className="plan-name">{MOCK.tenant.plan}</div>
            <div className="plan-price">R$ 12.800<span>/mês</span></div>
          </div>

          <div className="usage">
            <div className="usage-row">
              <div className="usage-label"><span>Seats</span><span className="mono">{MOCK.tenant.seatsUsed} / {MOCK.tenant.seats}</span></div>
              <div className="progress"><div className="fill" style={{ width: `${(MOCK.tenant.seatsUsed / MOCK.tenant.seats) * 100}%` }}></div></div>
            </div>
            <div className="usage-row">
              <div className="usage-label"><span>Deals/mês</span><span className="mono">214 / 1.000</span></div>
              <div className="progress"><div className="fill" style={{ width: '21%' }}></div></div>
            </div>
            <div className="usage-row">
              <div className="usage-label"><span>Storage</span><span className="mono">3,2 / 50 GB</span></div>
              <div className="progress"><div className="fill" style={{ width: '6%' }}></div></div>
            </div>
          </div>

          <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 14 }}>
            <Icon name="trending-up" size={13} /> Mudar plano
          </button>
        </div>

        <div className="card card-pad">
          <h3 className="card-title">Segurança e infra</h3>
          <div className="card-sub">Multi-tenancy isolada com schema-per-tenant</div>

          <div className="infra-list">
            <div className="infra-row"><Icon name="database" size={14} /> <strong>Schema dedicado:</strong> <code>tenant_demo</code></div>
            <div className="infra-row"><Icon name="shield" size={14} /> <strong>JWT:</strong> RS256 · rotação 12h</div>
            <div className="infra-row"><Icon name="lock-keyhole" size={14} /> <strong>2FA:</strong> obrigatório para ADMIN e EMPRESARIO</div>
            <div className="infra-row"><Icon name="hard-drive" size={14} /> <strong>Backup:</strong> diário · retenção 90 dias</div>
            <div className="infra-row"><Icon name="map-pin" size={14} /> <strong>Região:</strong> sa-east-1 · São Paulo</div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.TenantScreen = TenantScreen;
