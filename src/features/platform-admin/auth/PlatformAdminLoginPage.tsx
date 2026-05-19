import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { platformAdminApi } from '../../../services/platform-admin-api';

export function PlatformAdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@salesforge.example');
  const [password, setPassword] = useState('admin-demo');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await platformAdminApi.login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao entrar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen grid-cols-[0.95fr_1fr] bg-background">
      <section className="flex flex-col justify-between bg-sidebar px-14 py-11 text-white">
        <div className="font-display text-lg font-extrabold">SalesForge CRM Admin</div>
        <div>
          <div className="mb-6 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">Global control plane</div>
          <h1 className="max-w-xl font-display text-6xl font-extrabold leading-[0.95] tracking-[-0.045em]">Operação multi-tenant sob controle.</h1>
          <p className="mt-6 max-w-xl text-sidebar-foreground/75">Console administrativo para provisionar tenants, acompanhar infraestrutura e auditar eventos críticos da plataforma DEF CRM.</p>
        </div>
        <div className="text-xs text-sidebar-muted">JWT global · RBAC por Policy classes · Swagger protegido</div>
      </section>
      <section className="grid place-items-center p-8">
        <Card className="w-full max-w-md p-6">
          <form onSubmit={submit}>
            <h2 className="font-display text-3xl font-bold">Entrar no Admin</h2>
            <p className="mt-1 text-sm text-muted-foreground">Credenciais globais, separadas dos usuários dos tenants.</p>
            <label className="mt-6 block text-xs font-bold uppercase tracking-wide text-muted-foreground">E-mail</label>
            <input className="mt-2 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm" value={email} onChange={event => setEmail(event.target.value)} />
            <label className="mt-4 block text-xs font-bold uppercase tracking-wide text-muted-foreground">Senha</label>
            <input className="mt-2 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm" type="password" value={password} onChange={event => setPassword(event.target.value)} />
            {error ? <div className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-700">{error}</div> : null}
            <Button className="mt-5 w-full" variant="primary" disabled={loading}>{loading ? 'Validando acesso...' : 'Entrar'}</Button>
          </form>
        </Card>
      </section>
    </main>
  );
}
