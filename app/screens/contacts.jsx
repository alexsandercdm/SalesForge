/* Contacts list */

const ContactsScreen = () => {
  const [q, setQ] = React.useState('');
  const [activeTags, setActiveTags] = React.useState([]);
  const [selected, setSelected] = React.useState(null);

  const filtered = MOCK.contacts.filter(c => {
    const m = (c.name + c.email + c.phone + c.company).toLowerCase().includes(q.toLowerCase());
    const t = activeTags.length === 0 || c.tags.some(t => activeTags.includes(t));
    return m && t;
  });

  return (
    <div className="page fade-in-up">
      <div className="page-head">
        <div className="titles">
          <h1>Contatos</h1>
          <div className="desc">{TITLES.contacts.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="upload" size={13} /> Importar</button>
          <button className="btn btn-primary"><Icon name="user-plus" size={13} /> Novo contato</button>
        </div>
      </div>

      <div className="filter-row">
        <div className="search-box" style={{ width: 360 }}>
          <Icon name="search" size={14} />
          <input placeholder="Nome, e-mail, telefone..." value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="tag-filter">
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Tags:</span>
          {MOCK.tags.map(t => (
            <button key={t.id}
              className={`chip ${activeTags.includes(t.id) ? 'chip-active' : ''}`}
              style={activeTags.includes(t.id) ? { borderColor: t.color, background: `${t.color.replace(')', ' / 0.1)').replace('oklch(', 'oklch(')}` } : {}}
              onClick={() => setActiveTags(a => a.includes(t.id) ? a.filter(x => x !== t.id) : [...a, t.id])}>
              <span className="swatch" style={{ width: 6, height: 6, borderRadius: 999, background: t.color }}></span>
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Contato</th>
              <th>Empresa · Setor</th>
              <th>Telefone</th>
              <th>Tags</th>
              <th>Atualizado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} onClick={() => setSelected(c)}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar initials={initialsOf(c.name)} color="oklch(0.55 0.18 22)" size={28} />
                    <div>
                      <div className="nm">{c.name} {c.dup && <span className="dup-flag" title="Possível duplicação"><Icon name="copy" size={10} /> dup</span>}</div>
                      <div className="sub">{c.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="nm">{c.company}</div>
                  <div className="sub">{c.cf.setor} · {c.cf.tamanho}</div>
                </td>
                <td><span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{c.phone}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {c.tags.map(t => <Tag key={t} id={t} />)}
                  </div>
                </td>
                <td><span className="sub">{c.last}</span></td>
                <td><Icon name="chevron-right" size={14} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <>
          <div className="drawer-backdrop" onClick={() => setSelected(null)}></div>
          <aside className="drawer">
            <div className="drawer-head">
              <div className="titles">
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--muted-foreground)', marginBottom: 4 }}>#{selected.id.toUpperCase()}</div>
                <h2>{selected.name}</h2>
                <div className="stage-line"><Icon name="building" size={12} /> {selected.company}</div>
              </div>
              <button className="icon-btn" onClick={() => setSelected(null)}><Icon name="x" /></button>
            </div>
            <div className="drawer-body">
              <div className="section-row">
                <div className="field"><span className="k">E-mail</span><span className="v mono" style={{ fontSize: 12 }}>{selected.email}</span></div>
                <div className="field"><span className="k">Telefone</span><span className="v mono">{selected.phone}</span></div>
              </div>
              <div className="section-row">
                <div className="field"><span className="k">Setor</span><span className="v">{selected.cf.setor}</span></div>
                <div className="field"><span className="k">Tamanho</span><span className="v">{selected.cf.tamanho}</span></div>
              </div>
              <div className="section-row full-row">
                <div className="field">
                  <span className="k">Tags</span>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {selected.tags.map(t => <Tag key={t} id={t} />)}
                    <button className="chip"><Icon name="plus" size={11} /> tag</button>
                  </div>
                </div>
              </div>
              <div className="section-row full-row">
                <div className="field">
                  <span className="k">Custom fields</span>
                  <div className="cf-list">
                    {MOCK.customFields.map(cf => (
                      <div key={cf.name} className="cf-item">
                        <span className="cf-name">{cf.name}</span>
                        <span className="cf-val">{selected.cf[cf.name.toLowerCase()] || '—'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {selected.dup && (
                <div className="dup-banner">
                  <Icon name="copy" size={13} />
                  <div>
                    <strong>Possível duplicação detectada</strong>
                    <div style={{ fontSize: 11.5, color: 'var(--muted-foreground)', marginTop: 2 }}>Outro contato com o mesmo telefone foi encontrado. Mesclar registros?</div>
                  </div>
                  <button className="btn btn-secondary btn-sm">Revisar</button>
                </div>
              )}
            </div>
            <div className="drawer-foot">
              <button className="btn btn-secondary"><Icon name="pencil" size={13} /> Editar</button>
              <button className="btn btn-secondary"><Icon name="phone" size={13} /> Ligar</button>
              <div style={{ flex: 1 }}></div>
              <button className="btn btn-primary"><Icon name="plus" size={13} /> Novo deal</button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
};

window.ContactsScreen = ContactsScreen;
