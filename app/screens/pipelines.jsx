/* Pipelines configuration screen */

const PipelinesScreen = () => {
  const [active, setActive] = React.useState('p1');
  const pipeline = MOCK.pipelines.find(p => p.id === active);
  const stages = pipeline?.stages?.length ? pipeline.stages : MOCK.pipelines[0].stages;

  return (
    <div className="page fade-in-up">
      <div className="page-head">
        <div className="titles">
          <h1>Pipelines</h1>
          <div className="desc">{TITLES.pipelines.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-primary"><Icon name="plus" size={13} /> Novo pipeline</button>
        </div>
      </div>

      <div className="pipelines-layout">
        <div className="pipelines-list">
          {MOCK.pipelines.map(p => (
            <div key={p.id} className={`pipe-list-item ${active === p.id ? 'active' : ''}`} onClick={() => setActive(p.id)}>
              <div className="pli-top">
                <div className="pli-name">{p.name}</div>
                {p.default && <span className="chip" style={{ padding: '1px 8px', fontSize: 10 }}>Padrão</span>}
              </div>
              <div className="pli-meta">
                <span className="chip-mini">{p.framework}</span>
                <span>{p.deals} deals</span>
                <span>·</span>
                <span>{fmtBRL(p.value)}</span>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="card card-pad">
            <div className="card-head-row">
              <div>
                <h3 className="card-title">{pipeline?.name}</h3>
                <div className="card-sub">Framework comercial · stages · probabilidade · cor</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-secondary btn-sm"><Icon name="copy" size={12} /> Duplicar</button>
                <button className="btn btn-secondary btn-sm"><Icon name="settings-2" size={12} /> Configurar</button>
              </div>
            </div>

            <div className="framework-row">
              <span className="label" style={{ marginBottom: 0, marginRight: 12 }}>Framework</span>
              {['DEF','BANT','SPIN','GPCT'].map(fw => (
                <button key={fw}
                  className={`fw-pill ${pipeline?.framework === fw ? 'active' : ''}`}>
                  {fw}
                </button>
              ))}
              <span style={{ fontSize: 11.5, color: 'var(--muted-foreground)', marginLeft: 12 }}>
                {pipeline?.framework === 'DEF' && 'Diagnóstico · Estratégia · Fechamento'}
                {pipeline?.framework === 'BANT' && 'Budget · Authority · Need · Timing'}
                {pipeline?.framework === 'SPIN' && 'Situation · Problem · Implication · Need-payoff'}
                {pipeline?.framework === 'GPCT' && 'Goals · Plans · Challenges · Timeline'}
              </span>
            </div>

            <div style={{ marginTop: 24 }}>
              <span className="label">Stages</span>
              <div className="stage-builder">
                {stages.map((s, i) => (
                  <React.Fragment key={s.id}>
                    <div className="stage-block">
                      <div className="head">
                        <button className="grip" style={{ background: 'none', border: 0, padding: 0 }}><Icon name="grip-vertical" size={14} /></button>
                        <span className="dot" style={{ background: s.color }}></span>
                        <span className="name">{s.name}</span>
                      </div>
                      <span className={`type-pill type-${s.type}`}>{s.type}</span>
                      <div className="meta">
                        <span><Icon name="percent" size={11} /> {s.prob}% prob.</span>
                        <span><Icon name="folder" size={11} /> {MOCK.deals.filter(d => d.stage === s.id).length} deals</span>
                      </div>
                    </div>
                    {i < stages.length - 1 && <div className="stage-arrow"><Icon name="chevron-right" /></div>}
                  </React.Fragment>
                ))}
                <button className="stage-add" title="Adicionar stage">
                  <Icon name="plus" size={16} />
                </button>
              </div>
            </div>

            <div className="pipe-config-grid">
              <div className="cfg-card">
                <div className="cfg-name"><Icon name="bell" size={13} /> Auto-rotting</div>
                <div className="cfg-val">Cards ficam <strong>amarelos</strong> em 14d, <strong>vermelhos</strong> em 28d</div>
                <Toggle on={true} onChange={() => {}} />
              </div>
              <div className="cfg-card">
                <div className="cfg-name"><Icon name="shuffle" size={13} /> Round-robin</div>
                <div className="cfg-val">Distribuir novos deals entre <strong>4 closers</strong></div>
                <Toggle on={true} onChange={() => {}} />
              </div>
              <div className="cfg-card">
                <div className="cfg-name"><Icon name="check-check" size={13} /> Required fields</div>
                <div className="cfg-val">Bloquear movimentação para <strong>Negociação</strong> sem proposta anexa</div>
                <Toggle on={false} onChange={() => {}} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.PipelinesScreen = PipelinesScreen;
