/* App entrypoint */

const App = () => {
  const [authed, setAuthed] = React.useState(false);
  const [route, setRoute] = React.useState('dashboard');
  const [openDeal, setOpenDeal] = React.useState(null);

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  return (
    <div className="app-shell">
      <Sidebar route={route} setRoute={(r) => { setRoute(r); setOpenDeal(null); }} />
      <div className="main">
        <Topbar route={route} setRoute={setRoute} />
        {route === 'dashboard' && <DashboardScreen onOpenDeal={setOpenDeal} setRoute={setRoute} />}
        {route === 'kanban'    && <KanbanScreen onOpenDeal={setOpenDeal} />}
        {route === 'contacts'  && <ContactsScreen />}
        {route === 'pipelines' && <PipelinesScreen />}
        {route === 'users'     && <UsersScreen />}
        {route === 'tenant'    && <TenantScreen />}
        {route === 'scoring'   && <ScoringScreen />}
        {route === 'api'       && <ApiScreen />}
      </div>
      {openDeal && <DealDrawer deal={openDeal} onClose={() => setOpenDeal(null)} />}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
