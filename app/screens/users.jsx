/* Users / Squads / Workspace / Scoring / API screens */

const UsersScreen = () => {
  const [tab, setTab] = React.useState('users');
  return (
    <div className="page fade-in-up">
      <div className="page-head">
        <div className="titles">
          <h1>Usuários e Times</h1>
          <div className="desc">{TITLES.users.desc}</div>
        </div>
        <div className="actions">
          <button className="btn btn-secondary"><Icon name="users" size={13} /> Novo squad</button>
          <button className="btn btn-primary"><Icon name="user-plus" size={13} /> Convidar usuário</button>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab==='users'?'active':''}`} onClick={() => setTab('users')}>Membros · {MOCK.users.length}</button>
        <button className={`tab ${tab==='squads'?'active':''}`} onClick={() => setTab('squads')}>Squads · {MOCK.squads.length}</button>
        <button className={`tab ${tab==='roles'?'active':''}`} onClick={() => setTab('roles')}>Roles RBAC</button>
      </div>

      {tab === 'users' && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Membro</th>
                <th>Role</th>
                <th>Squad</th>
                <th>Status</th>
                <th>Última atividade</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {MOCK.users.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar initials={initialsOf(u.name)} color={u.color} size={30} online={u.status==='online'} />
                      <div>
                        <div className="nm">{u.name}</div>
                        <div className="sub">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><RolePill role={u.role} /></td>
                  <td>{u.squad}</td>
                  <td>
                    <span className={`status-${u.status}`}>
                      <span className="status-dot"></span>
                      {u.status === 'online' ? 'Online' : u.status === 'away' ? 'Ausente' : 'Offline'}
                    </span>
                  </td>
                  <td><span className="sub">{u.last}</span></td>
                  <td><Icon name="more-horizontal" size={14} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'squads' && (
        <div className="squad-grid">
          {MOCK.squads.map(s => (
            <div className="card card-pad" key={s.name}>
              <div className="squad-head">
                <div className="squad-mark"><Icon name="users" size={16} /></div>
                <div>
                  <div className="squad-name">{s.name}</div>
                  <div className="squad-leader">Liderado por {s.leader}</div>
                </div>
                <button className="icon-btn"><Icon name="more-horizontal" /></button>
              </div>
              <div className="squad-focus">{s.focus}</div>
              <div className="squad-stats">
                <span><strong>{s.members}</strong> membros</span>
                <span>·</span>
                <span><strong>{Math.floor(Math.random()*8)+3}</strong> deals abertos</span>
              </div>
              <div className="squad-avatars">
                {MOCK.users.filter(u => u.squad === s.name).map(u => (
                  <Avatar key={u.id} initials={initialsOf(u.name)} color={u.color} size={26} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'roles' && (
        <div className="roles-grid">
          {[
            { r: 'EMPRESARIO', desc: 'Acesso total · billing · governance · audit log', perms: ['Tenant', 'Billing', 'Audit', 'Users', 'Pipelines', 'Deals'] },
            { r: 'ADMIN',      desc: 'Configuração do workspace · usuários · pipelines · scoring', perms: ['Users', 'Pipelines', 'Scoring', 'Deals', 'Reports'] },
            { r: 'GESTOR',     desc: 'Visão completa do squad · forecasting · reassign', perms: ['Squad', 'Reports', 'Deals (own squad)', 'Users (read)'] },
            { r: 'CLOSER',     desc: 'Gerencia seus próprios deals · move stages · win/lose', perms: ['Deals (own)', 'Contacts', 'Activities'] },
            { r: 'SDR',        desc: 'Qualifica e cria deals · sem permissão de fechar', perms: ['Contacts', 'Deals (create)', 'Activities'] },
          ].map(role => (
            <div className="card card-pad" key={role.r}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <RolePill role={role.r} />
              </div>
              <div className="role-desc">{role.desc}</div>
              <div className="role-perms">
                {role.perms.map(p => <span key={p} className="chip" style={{ fontSize: 11 }}><Icon name="check" size={10} /> {p}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

window.UsersScreen = UsersScreen;
