/* Login screen */

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = React.useState('marina@demo.example');
  const [password, setPassword] = React.useState('••••••••••');
  const [loading, setLoading] = React.useState(false);
  const [err, setErr] = React.useState(null);

  const submit = (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    setTimeout(() => {
      if (!email.includes('@')) { setErr('E-mail inválido.'); setLoading(false); return; }
      onLogin();
    }, 700);
  };

  return (
    <div className="login-shell fade-in">
      <div className="login-side">
        <div className="login-brand">
          <div className="mark">SF</div>
          <div>
            <div className="name">SalesForge <span style={{ color: 'oklch(0.78 0.16 25)' }}>CRM</span></div>
            <div className="sub">DEF CRM</div>
          </div>
        </div>
        <div className="login-pull">
          <div className="eyebrow-mini">Multi-tenant · JWT · RBAC</div>
          <h1>O closer fecha. <br/>O CRM resolve o resto.</h1>
          <p>Pipelines, scoring com RuleTrace, deal health e kanban — sob o framework <strong>DEF</strong>, integrado nativamente com BANT, SPIN e GPCT.</p>
          <div className="login-stats">
            <div><div className="n">14</div><div className="l">deals abertos</div></div>
            <div><div className="n">R$ 1,84M</div><div className="l">em pipeline</div></div>
            <div><div className="n">31%</div><div className="l">win rate</div></div>
          </div>
        </div>
        <div className="login-foot">
          <span>v1.0 · API</span>
          <span className="dot-sep">·</span>
          <span>OpenAPI 3.1</span>
          <span className="dot-sep">·</span>
          <span>schema-per-tenant</span>
        </div>
      </div>

      <div className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <div className="tenant-tag"><span className="dot"></span>Demo Workspace · workspace</div>
          <h2>Entrar</h2>
          <p className="sub">Acesse seu pipeline de vendas.</p>

          <label className="label">E-mail corporativo</label>
          <div className="input-icon">
            <Icon name="mail" size={14} />
            <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <label className="label" style={{ marginTop: 14 }}>Senha</label>
            <a className="link-min">Esqueci a senha</a>
          </div>
          <div className="input-icon">
            <Icon name="lock" size={14} />
            <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          {err && <div className="form-error"><Icon name="circle-alert" size={13} /> {err}</div>}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 18, justifyContent: 'center' }} disabled={loading}>
            {loading ? <><Icon name="loader-2" size={14} className="spin"/> Autenticando…</> : <>Entrar <Icon name="arrow-right" size={14} /></>}
          </button>

          <div className="sso-row">
            <button type="button" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
              <Icon name="key-round" size={14} /> SSO Empresarial
            </button>
            <button type="button" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
              <Icon name="fingerprint" size={14} /> Passkey
            </button>
          </div>

          <div className="form-foot">
            <Icon name="shield-check" size={12} />
            <span>JWT assinado · sessão de 12h · 2FA opcional pelo admin</span>
          </div>
        </form>
      </div>
    </div>
  );
};

window.LoginScreen = LoginScreen;
