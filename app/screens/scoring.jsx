/* Scoring & Health screen */

const ScoringScreen = () => {
  const [rules, setRules] = React.useState([
    { id: 'r1', name: 'ICP match', cond: 'Setor ∈ ICP AND Tamanho ≥ 100', pts: 24, on: true },
    { id: 'r2', name: 'Champion identificado', cond: 'tag = "champion" no contato', pts: 18, on: true },
    { id: 'r3', name: 'Engajamento últimos 7d', cond: 'calls ≥ 2 OR e-mails ≥ 4', pts: 22, on: true },
    { id: 'r4', name: 'DEF — Decisão confirmada', cond: 'def.decisao_confirmada = true', pts: 14, on: true },
    { id: 'r5', name: 'Idade no stage > 14d', cond: 'days_in_stage > 14', pts: -8, on: true },
    { id: 'r6', name: 'Sem atividade 7d', cond: 'last_touch_days > 7', pts: -12, on: true },
    { id: 'r7', name: 'Renovação próxima', cond: 'has_tag("renovacao") AND end_date < 60d', pts: 10, on: false },
  ]);

  const total = rules.filter(r => r.on).reduce((s, r) => s + Math.max(r.pts, 0), 0);

  return (
    <div className="page fade-in-up">
      <div className="page-head">
        <div className="titles">
          <h1>Scoring & Health</h1>
          <div className="desc">{TITLES.scoring.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="play" size={13} /> Re-rodar engine</button>
          <button className="btn btn-primary"><Icon name="plus" size={13} /> Nova regra</button>
        </div>
      </div>

      <div className="scoring-layout">
        <div className="card card-pad">
          <div className="card-head-row">
            <div>
              <h3 className="card-title">Regras de score</h3>
              <div className="card-sub">Aplicadas em ordem · pontuação somada · cap em 100</div>
            </div>
            <span className="chip"><Icon name="zap" size={11} /> {rules.filter(r => r.on).length} ativas</span>
          </div>

          <div className="rules-list">
            {rules.map(r => (
              <div key={r.id} className={`rule-row ${!r.on ? 'off' : ''}`}>
                <Toggle on={r.on} onChange={(v) => setRules(rs => rs.map(x => x.id === r.id ? { ...x, on: v } : x))} />
                <div className="rule-meta">
                  <div className="rule-name">{r.name}</div>
                  <code className="rule-cond">{r.cond}</code>
                </div>
                <div className={`rule-pts ${r.pts >= 0 ? 'up' : 'down'}`}>
                  {r.pts >= 0 ? '+' : ''}{r.pts}
                </div>
                <button className="icon-btn" style={{ width: 28, height: 28 }}><Icon name="more-horizontal" size={13} /></button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card card-pad">
            <h3 className="card-title">Preview · deal exemplo</h3>
            <div className="card-sub">Atlas Logistics · R$ 184.000</div>
            <div className="score-preview">
              <svg viewBox="0 0 100 100" className="score-ring">
                <circle cx="50" cy="50" r="42" stroke="oklch(0.92 0.005 80)" strokeWidth="8" fill="none" />
                <circle cx="50" cy="50" r="42" stroke="url(#sg)" strokeWidth="8" fill="none"
                  strokeDasharray="263.9" strokeDashoffset={263.9 - (263.9 * 78 / 100)}
                  strokeLinecap="round" transform="rotate(-90 50 50)" />
                <defs>
                  <linearGradient id="sg" x1="0" x2="1">
                    <stop offset="0%" stopColor="oklch(0.62 0.16 155)" />
                    <stop offset="60%" stopColor="oklch(0.7 0.16 82)" />
                    <stop offset="100%" stopColor="oklch(0.55 0.18 22)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="score-num">78<span>/100</span></div>
              <HealthPill value="HEALTHY" />
            </div>
          </div>

          <div className="card card-pad">
            <h3 className="card-title">Thresholds de health</h3>
            <div className="card-sub">Quando um deal vira Stalled, Rescue ou Upsell</div>
            <div className="threshold-list">
              <div className="th-row">
                <span className="health health-stalled">Stalled</span>
                <span className="th-rule">Sem atividade <strong>≥ 7d</strong> em stage aberto</span>
              </div>
              <div className="th-row">
                <span className="health health-rescue">Rescue</span>
                <span className="th-rule">Score <strong>&lt; 50</strong> ou idade no stage <strong>&gt; 28d</strong></span>
              </div>
              <div className="th-row">
                <span className="health health-upsell">Upsell</span>
                <span className="th-rule">Tag <code>renovacao</code> + score <strong>≥ 80</strong></span>
              </div>
              <div className="th-row">
                <span className="health health-healthy">Healthy</span>
                <span className="th-rule">Default · todas as outras condições</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.ScoringScreen = ScoringScreen;
