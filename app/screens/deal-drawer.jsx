/* Deal detail drawer */

const DealDrawer = ({ deal, onClose }) => {
  if (!deal) return null;
  const c = contactOf(deal.contact);
  const s = stageOf(deal.stage);
  const u = userOf(deal.owner);

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose}></div>
      <aside className="drawer">
        <div className="drawer-head">
          <div className="titles">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--muted-foreground)' }}>#{deal.id.toUpperCase()}</span>
              <HealthPill value={deal.health} />
            </div>
            <h2>{deal.name}</h2>
            <div className="stage-line">
              <Icon name="git-branch" size={12} />
              <span>Pipeline Enterprise</span>
              <Icon name="chevron-right" size={11} />
              <span style={{ color: 'var(--foreground)', fontWeight: 600 }}>{s?.name}</span>
              <span style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace" }}>{s?.prob}% prob.</span>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="x" /></button>
        </div>

        <div className="drawer-body">
          <div className="section-row">
            <div className="field">
              <span className="k">Valor</span>
              <span className="v big">{fmtBRL(deal.value)}</span>
            </div>
            <div className="field">
              <span className="k">Score</span>
              <span className="v big" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {deal.score}
                <span className="progress" style={{ flex: 1 }}><span className="fill" style={{ width: `${deal.score}%` }}></span></span>
              </span>
            </div>
          </div>

          <div className="section-row">
            <div className="field">
              <span className="k">Contato</span>
              <span className="v" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar initials={initialsOf(c.name)} color="oklch(0.55 0.18 22)" size={26} />
                <span>{c.name}<br/><span style={{ fontSize: 11.5, color: 'var(--muted-foreground)', fontWeight: 400 }}>{c.company}</span></span>
              </span>
            </div>
            <div className="field">
              <span className="k">Owner</span>
              <span className="v" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar initials={initialsOf(u.name)} color={u.color} size={26} online={u.status === 'online'} />
                <span>{u.name}<br/><span style={{ fontSize: 11.5, color: 'var(--muted-foreground)', fontWeight: 400 }}><RolePill role={u.role} /> · {u.squad}</span></span>
              </span>
            </div>
          </div>

          <div className="section-row">
            <div className="field">
              <span className="k">Idade no stage</span>
              <span className="v mono">{deal.age} dias</span>
            </div>
            <div className="field">
              <span className="k">E-mail</span>
              <span className="v mono" style={{ fontSize: 11.5 }}>{c.email}</span>
            </div>
            <div className="field">
              <span className="k">Telefone</span>
              <span className="v mono">{c.phone}</span>
            </div>
            <div className="field">
              <span className="k">Setor / Tamanho</span>
              <span className="v">{c.cf.setor} · {c.cf.tamanho}</span>
            </div>
          </div>

          <div className="section-row full-row">
            <div className="field">
              <span className="k">Tags</span>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {deal.tags.map(t => <Tag key={t} id={t} />)}
                <button className="chip" style={{ cursor: 'pointer' }}><Icon name="plus" size={11} /> tag</button>
              </div>
            </div>
          </div>

          <div className="section-row full-row">
            <div className="field">
              <span className="k">RuleTrace · explicação do score</span>
              <div className="rule-trace">
                <div className="rt-row"><span className="rt-rule">ICP match</span> <span className="rt-pts up">+24</span> <span className="rt-why">setor + tamanho dentro do ICP Enterprise</span></div>
                <div className="rt-row"><span className="rt-rule">Champion identificado</span> <span className="rt-pts up">+18</span> <span className="rt-why">tag <code>champion</code> no contato principal</span></div>
                <div className="rt-row"><span className="rt-rule">Engajamento últimos 7d</span> <span className="rt-pts up">+22</span> <span className="rt-why">3 calls + 6 e-mails</span></div>
                <div className="rt-row"><span className="rt-rule">DEF — Decisão</span> <span className="rt-pts up">+14</span> <span className="rt-why">decisor confirmado em call de 32 min</span></div>
                <div className="rt-row"><span className="rt-rule">Idade no stage</span> <span className="rt-pts down">-0</span> <span className="rt-why">{deal.age}d (limite 14d)</span></div>
              </div>
            </div>
          </div>

          <div className="section-row full-row">
            <div className="field">
              <span className="k">Histórico</span>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="ttl">Movido para {s?.name}</div>
                  <div className="meta">Marina Salgado · há {deal.age} dias</div>
                </div>
                <div className="timeline-item">
                  <div className="ttl">Call agendada · 32min</div>
                  <div className="meta">Tiago Vasques · há 6 dias · framework DEF aplicado</div>
                </div>
                <div className="timeline-item">
                  <div className="ttl">Score recalculado: 56 → {deal.score}</div>
                  <div className="meta">Engine · há 6 dias · regras: ICP, Champion, Engajamento</div>
                </div>
                <div className="timeline-item">
                  <div className="ttl">Deal criado a partir de Indicação</div>
                  <div className="meta">Beatriz Yoshino · há {deal.age + 14} dias</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="drawer-foot">
          <button className="btn btn-secondary"><Icon name="pencil" size={13} /> Editar</button>
          <button className="btn btn-secondary"><Icon name="arrow-right-left" size={13} /> Mover stage</button>
          <div style={{ flex: 1 }}></div>
          <button className="btn btn-secondary" style={{ borderColor: 'oklch(0.55 0.21 28 / 0.4)', color: 'oklch(0.42 0.18 28)' }}>
            <Icon name="x-circle" size={13} /> Marcar como perdido
          </button>
          <button className="btn btn-primary" style={{ background: 'linear-gradient(180deg, oklch(0.62 0.16 155), oklch(0.5 0.14 155))', boxShadow: '0 4px 14px oklch(0.62 0.16 155 / 0.3)' }}>
            <Icon name="trophy" size={13} /> Marcar como ganho
          </button>
        </div>
      </aside>
    </>
  );
};

window.DealDrawer = DealDrawer;
