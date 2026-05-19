/* Dashboard */

const KPI = ({ label, icon, value, unit, delta, deltaDir = 'up', sparkColor }) => (
  <div className="kpi">
    <Spark color={sparkColor} />
    <div className="kpi-label"><Icon name={icon} size={12} /> {label}</div>
    <div className="kpi-value">{value}{unit && <span className="unit">{unit}</span>}</div>
    {delta != null && (
      <div className={`kpi-delta ${deltaDir}`}>
        <Icon name={deltaDir === 'up' ? 'trending-up' : 'trending-down'} size={12} />
        {delta}
      </div>
    )}
  </div>
);

const DashboardScreen = ({ onOpenDeal, setRoute }) => {
  return (
    <div className="page fade-in-up">
      <div className="page-head">
        <div className="titles">
          <h1>Bom dia, Marina.</h1>
          <div className="desc">Você tem <strong>3 deals em negociação</strong> e <strong>2 cards em rescue</strong>. Score médio do seu pipeline está em <strong>72</strong>.</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="filter" size={13} /> Este mês</button>
          <button className="btn btn-primary"><Icon name="plus" size={13} /> Novo deal</button>
        </div>
      </div>

      <div className="kpi-grid">
        <KPI label="Deals abertos" icon="folder-open" value="14" delta="+3 vs. mês anterior" sparkColor="oklch(0.55 0.13 245)" />
        <KPI label="Valor em pipeline" icon="banknote" value="R$ 1,84" unit="M" delta="+12,4%" sparkColor="oklch(0.55 0.18 22)" />
        <KPI label="Deals ganhos" icon="trophy" value="9" delta="+2" sparkColor="oklch(0.58 0.11 162)" />
        <KPI label="Deals perdidos" icon="x-circle" value="4" delta="-1" deltaDir="down" sparkColor="oklch(0.55 0.21 28)" />
        <KPI label="Score médio" icon="gauge" value="72" delta="+4 pts" sparkColor="oklch(0.64 0.13 82)" />
      </div>

      <div className="dash-grid">
        <div className="card card-pad">
          <div className="card-head-row">
            <div>
              <h3 className="card-title">Pipelines em andamento</h3>
              <div className="card-sub">Distribuição por stage · top 3 pipelines</div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setRoute('pipelines')}>Ver todos <Icon name="chevron-right" size={12} /></button>
          </div>

          {MOCK.pipelines.map(p => (
            <div className="pipe-row" key={p.id}>
              <div className="pipe-row-top">
                <div>
                  <div className="pipe-name">{p.name}</div>
                  <div className="pipe-meta"><span className="chip-mini">{p.framework}</span> {p.deals} deals · {fmtBRL(p.value)}</div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => setRoute('kanban')}><Icon name="external-link" size={12} /></button>
              </div>
              <div className="pipe-strip">
                {[
                  ['oklch(0.55 0.13 245)', 28],
                  ['oklch(0.55 0.13 245 / 0.7)', 22],
                  ['oklch(0.55 0.18 22 / 0.7)', 18],
                  ['oklch(0.55 0.18 22)', 12],
                  ['oklch(0.62 0.16 155)', 14],
                  ['oklch(0.55 0.21 28 / 0.5)', 6],
                ].map(([c, w], i) => (
                  <div key={i} className="seg" style={{ background: c, width: `${w}%` }}></div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ marginTop: 24 }}>
            <h3 className="card-title">Health do pipeline principal</h3>
            <div className="card-sub">Distribuição entre os 14 deals abertos</div>
            <div className="health-bar">
              <div className="health-seg" style={{ background: 'oklch(0.62 0.16 155)', width: '52%' }}><span>HEALTHY · 7</span></div>
              <div className="health-seg" style={{ background: 'oklch(0.7 0.16 82)', width: '21%' }}><span>STALLED · 3</span></div>
              <div className="health-seg" style={{ background: 'oklch(0.55 0.21 28)', width: '15%' }}><span>RESCUE · 2</span></div>
              <div className="health-seg" style={{ background: 'oklch(0.55 0.13 245)', width: '12%' }}><span>UPSELL · 2</span></div>
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <div className="card-head-row">
            <div>
              <h3 className="card-title">Atividade recente</h3>
              <div className="card-sub">Últimas movimentações da equipe</div>
            </div>
            <button className="btn btn-ghost btn-sm"><Icon name="history" size={12} /></button>
          </div>
          <div className="feed">
            {MOCK.activity.map((a, i) => (
              <div className="feed-row" key={i}>
                <div className={`feed-icon fi-${a.kind}`}>
                  <Icon name={a.kind === 'won' ? 'trophy' : a.kind === 'lost' ? 'x-circle' : a.kind === 'move' ? 'arrow-right-left' : a.kind === 'note' ? 'sticky-note' : 'phone-call'} />
                </div>
                <div>
                  <div className="text"><strong>{a.who}</strong> {a.what} <strong>{a.target}</strong></div>
                  <div className="sub">{a.detail}</div>
                </div>
                <div className="time">{a.when}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

window.DashboardScreen = DashboardScreen;
