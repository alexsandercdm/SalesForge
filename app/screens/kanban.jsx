/* Kanban Screen — drag/drop deals between stages */

const KanbanCard = ({ deal, onOpen, onDragStart, onDragEnd, dragging }) => {
  const c = contactOf(deal.contact);
  const u = userOf(deal.owner);
  return (
    <div
      className={`kanban-card ${dragging ? 'dragging' : ''}`}
      draggable
      onClick={() => onOpen(deal)}
      onDragStart={(e) => { onDragStart(deal); e.dataTransfer.effectAllowed = 'move'; }}
      onDragEnd={onDragEnd}
    >
      <div className="top">
        <span>#{deal.id.toUpperCase()}</span>
        <HealthPill value={deal.health} />
      </div>
      <div className="deal-name">{deal.name}</div>
      <div className="contact">
        <Avatar initials={initialsOf(c.name)} color={u?.color || 'oklch(0.55 0.18 22)'} size={20} />
        <span className="nm">{c.name} · {c.company}</span>
      </div>
      <div className="tags-row">
        {deal.tags.map(t => <Tag key={t} id={t} />)}
      </div>
      <div className="meta-row">
        <Score value={deal.score} />
        <span className="value">{fmtBRL(deal.value)}</span>
      </div>
    </div>
  );
};

const KanbanScreen = ({ onOpenDeal }) => {
  const [activePipeline, setActivePipeline] = React.useState('p1');
  const [deals, setDeals] = React.useState(MOCK.deals);
  const [dragging, setDragging] = React.useState(null);
  const [overStage, setOverStage] = React.useState(null);

  const stages = MOCK.pipelines.find(p => p.id === activePipeline)?.stages || MOCK.stages;

  const moveTo = (deal, stageId) => {
    setDeals(prev => prev.map(d => d.id === deal.id ? { ...d, stage: stageId } : d));
  };

  return (
    <div className="page fade-in-up" style={{ paddingBottom: 28, display: 'flex', flexDirection: 'column' }}>
      <div className="page-head">
        <div className="titles">
          <h1>Kanban de Deals</h1>
          <div className="desc">{TITLES.kanban.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="filter" size={13} /> Filtros</button>
          <button className="btn btn-secondary"><Icon name="users" size={13} /> Owner: Todos</button>
          <button className="btn btn-primary"><Icon name="plus" size={13} /> Novo deal</button>
        </div>
      </div>

      <div className="kanban-toolbar">
        <div className="pipeline-tabs">
          {MOCK.pipelines.map(p => (
            <div key={p.id}
              className={`pipeline-tab ${activePipeline === p.id ? 'active' : ''}`}
              onClick={() => setActivePipeline(p.id)}>
              <Icon name="git-branch" size={12} />
              {p.name}
              <span className="badge">{p.deals}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}></div>
        <span className="chip"><Icon name="dollar-sign" size={12} /> {fmtBRL(MOCK.pipelines.find(p => p.id === activePipeline)?.value || 0)} em pipeline</span>
        <span className="chip"><Icon name="trending-up" size={12} /> Win rate 31%</span>
      </div>

      <div className="kanban">
        {stages.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage.id);
          const total = stageDeals.reduce((s, d) => s + d.value, 0);
          const colCls = stage.type === 'ganho' ? 'col-won' : stage.type === 'perdido' ? 'col-lost' : '';
          return (
            <div
              key={stage.id}
              className={`kanban-col ${colCls} ${overStage === stage.id ? 'drag-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOverStage(stage.id); }}
              onDragLeave={() => setOverStage(s => s === stage.id ? null : s)}
              onDrop={(e) => {
                e.preventDefault();
                if (dragging) moveTo(dragging, stage.id);
                setOverStage(null);
              }}
            >
              <div className="kanban-col-head">
                <span className="dot" style={{ background: stage.color }}></span>
                <span className="name">{stage.name}</span>
                <span className="count">{stageDeals.length}</span>
              </div>
              <div style={{ padding: '8px 16px 4px', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted-foreground)', fontFamily: "'JetBrains Mono', monospace" }}>
                <span>{stage.prob}% prob.</span>
                <span>{fmtBRL(total)}</span>
              </div>
              <div className="kanban-col-body">
                {stageDeals.map(d => (
                  <KanbanCard
                    key={d.id}
                    deal={d}
                    onOpen={onOpenDeal}
                    onDragStart={setDragging}
                    onDragEnd={() => { setDragging(null); setOverStage(null); }}
                    dragging={dragging?.id === d.id}
                  />
                ))}
                {stageDeals.length === 0 && (
                  <div style={{ padding: '20px 8px', textAlign: 'center', fontSize: 11.5, color: 'var(--muted-foreground)' }}>
                    {dragging ? 'Solte aqui' : 'Sem deals'}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

window.KanbanScreen = KanbanScreen;
