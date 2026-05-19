/* Mock data layer for SalesForge CRM prototype */

window.MOCK = (() => {
  const tenant = {
    name: 'Demo Workspace',
    slug: 'demo',
    plan: 'Growth',
    seats: 28,
    seatsUsed: 19,
    primary: '#5e4cc4',
    initials: 'DW',
    whitelabel: true,
    domain: 'crm.demo.example',
  };

  const me = {
    name: 'Marina Salgado',
    role: 'CLOSER',
    email: 'marina@demo.example',
    initials: 'MS',
    color: 'linear-gradient(135deg, oklch(0.55 0.18 22), oklch(0.6 0.15 45))',
  };

  const users = [
    { id: 1, name: 'Marina Salgado',  role: 'CLOSER',     squad: 'Enterprise SP',  email: 'marina@demo.example',  status: 'online', last: 'agora',           color: 'oklch(0.6 0.18 25)' },
    { id: 2, name: 'Tiago Vasques',   role: 'CLOSER',     squad: 'Enterprise SP',  email: 'tiago@demo.example',   status: 'online', last: 'agora',           color: 'oklch(0.55 0.13 245)' },
    { id: 3, name: 'Beatriz Yoshino', role: 'SDR',        squad: 'Inbound BR',     email: 'bia@demo.example',     status: 'online', last: 'há 2 min',        color: 'oklch(0.6 0.13 325)' },
    { id: 4, name: 'Caio Marquesi',   role: 'SDR',        squad: 'Inbound BR',     email: 'caio@demo.example',    status: 'away',   last: 'há 18 min',       color: 'oklch(0.62 0.13 82)' },
    { id: 5, name: 'Paula Rezende',   role: 'GESTOR',     squad: 'Liderança',      email: 'paula@demo.example',   status: 'online', last: 'agora',           color: 'oklch(0.55 0.16 200)' },
    { id: 6, name: 'Rodrigo Lemos',   role: 'EMPRESARIO', squad: 'Diretoria',      email: 'rodrigo@demo.example', status: 'offline',last: 'há 4 horas',      color: 'oklch(0.5 0.05 60)' },
    { id: 7, name: 'Lia Kohatsu',     role: 'CLOSER',     squad: 'Enterprise RJ',  email: 'lia@demo.example',     status: 'online', last: 'agora',           color: 'oklch(0.55 0.13 162)' },
    { id: 8, name: 'Pedro Bastos',    role: 'ADMIN',      squad: '—',              email: 'pedro@demo.example',   status: 'online', last: 'agora',           color: 'oklch(0.3 0.012 55)' },
    { id: 9, name: 'Ana Carolina Sá', role: 'SDR',        squad: 'Outbound LATAM', email: 'ana@demo.example',     status: 'offline',last: 'há 1 dia',        color: 'oklch(0.55 0.18 22)' },
  ];

  const squads = [
    { name: 'Enterprise SP', leader: 'Paula Rezende', members: 4, focus: 'Tickets > R$ 80k em São Paulo' },
    { name: 'Enterprise RJ', leader: 'Paula Rezende', members: 3, focus: 'Tickets > R$ 80k no Rio' },
    { name: 'Inbound BR',    leader: 'Tiago Vasques', members: 5, focus: 'MQLs do site e webinars' },
    { name: 'Outbound LATAM',leader: 'Tiago Vasques', members: 3, focus: 'Cold outbound em LATAM' },
  ];

  const tags = [
    { id: 't1', name: 'Quente',     color: 'oklch(0.55 0.18 22)' },
    { id: 't2', name: 'Indicação',  color: 'oklch(0.62 0.13 82)' },
    { id: 't3', name: 'ICP',        color: 'oklch(0.55 0.13 245)' },
    { id: 't4', name: 'Trial',      color: 'oklch(0.58 0.11 162)' },
    { id: 't5', name: 'Renovação',  color: 'oklch(0.52 0.13 325)' },
    { id: 't6', name: 'Champion',   color: 'oklch(0.4 0.05 280)' },
  ];

  const contacts = [
    { id: 'c1', name: 'Henrique Falcão',     email: 'h.falcao@atlas.example', phone: '+55 11 98444-2210', company: 'Atlas Logistics', tags: ['t1','t3'],  cf: { setor: 'Logística', tamanho: '500-1000' }, dup: false, last: 'há 2 dias' },
    { id: 'c2', name: 'Camila Sant’Anna',    email: 'csantanna@orbit.example',       phone: '+55 21 99221-0033', company: 'Orbit Payments',  tags: ['t1','t6'],  cf: { setor: 'Fintech',   tamanho: '100-500' },  dup: false, last: 'hoje' },
    { id: 'c3', name: 'Thiago Albuquerque',  email: 'thiago@papelaria.tec',      phone: '+55 11 95001-7788', company: 'Papelaria Tecnológica', tags: ['t2'],   cf: { setor: 'Varejo',    tamanho: '50-100' },   dup: true,  last: 'há 5 dias' },
    { id: 'c4', name: 'Sofia Vidigal',       email: 'sofia@cardume.com.br',      phone: '+55 11 92044-1209', company: 'Cardume Mídia',     tags: ['t3','t4'],  cf: { setor: 'Mídia',     tamanho: '50-100' },   dup: false, last: 'há 6 horas' },
    { id: 'c5', name: 'Bernardo Ulhôa',      email: 'b.ulhoa@parquetech.com',    phone: '+55 31 98012-4453', company: 'Parquetech',         tags: ['t5','t6'],  cf: { setor: 'Indústria', tamanho: '1000+' },    dup: false, last: 'ontem' },
    { id: 'c6', name: 'Luiza Bressan',       email: 'lbressan@arara.app',        phone: '+55 51 99883-2117', company: 'Arara App',          tags: ['t4'],       cf: { setor: 'SaaS',      tamanho: '10-50' },    dup: false, last: 'há 3 dias' },
    { id: 'c7', name: 'Daniel Yamaguchi',    email: 'daniel@tatuapehealth.com',  phone: '+55 11 97712-9090', company: 'Tatuapé Health',     tags: ['t1','t3'],  cf: { setor: 'Saúde',     tamanho: '100-500' },  dup: false, last: 'há 2 horas' },
    { id: 'c8', name: 'Renata Bittencourt',  email: 'renata@bonsai.studio',      phone: '+55 11 91212-0987', company: 'Bonsai Studio',      tags: ['t2','t3'],  cf: { setor: 'Agência',   tamanho: '10-50' },    dup: false, last: 'há 1 semana' },
    { id: 'c9', name: 'Gustavo Penteado',    email: 'gp@vector.example',          phone: '+55 11 99441-2261', company: 'Vector Industrial',   tags: ['t1'],       cf: { setor: 'Indústria', tamanho: '500-1000' }, dup: false, last: 'agora' },
    { id: 'c10',name: 'Helena Marquetto',    email: 'hmarquetto@kinetic.example',     phone: '+55 21 99877-1144', company: 'Kinetic Labs',         tags: ['t3'],       cf: { setor: 'SaaS',      tamanho: '50-100' },   dup: true,  last: 'há 4 dias' },
  ];

  const pipelines = [
    {
      id: 'p1', name: 'Pipeline Enterprise', framework: 'DEF', deals: 14, value: 1840000, default: true,
      stages: [
        { id: 's1', name: 'Qualificação',    type: 'aberto',  prob: 10, color: 'oklch(0.55 0.13 245)' },
        { id: 's2', name: 'Diagnóstico DEF', type: 'aberto',  prob: 25, color: 'oklch(0.55 0.13 245)' },
        { id: 's3', name: 'Proposta',        type: 'aberto',  prob: 50, color: 'oklch(0.55 0.13 245)' },
        { id: 's4', name: 'Negociação',      type: 'aberto',  prob: 75, color: 'oklch(0.55 0.13 245)' },
        { id: 's5', name: 'Ganho',           type: 'ganho',   prob: 100, color: 'oklch(0.62 0.16 155)' },
        { id: 's6', name: 'Perdido',         type: 'perdido', prob: 0,   color: 'oklch(0.55 0.21 28)' },
      ],
    },
    { id: 'p2', name: 'Pipeline Inbound',  framework: 'BANT', deals: 22, value: 660000, stages: [] },
    { id: 'p3', name: 'Renovações',        framework: 'GPCT', deals: 9,  value: 1240000, stages: [] },
  ];

  const stages = pipelines[0].stages;

  // Deals: per stage
  const deals = [
    { id: 'd1', name: 'Plataforma Atlas', contact: 'c1', stage: 's2', value: 184000, score: 78, health: 'HEALTHY', tags: ['t1','t3'], owner: 1, age: 4 },
    { id: 'd2', name: 'CRM White-label Orbit', contact: 'c2', stage: 's3', value: 312000, score: 84, health: 'HEALTHY', tags: ['t1','t6'], owner: 1, age: 7 },
    { id: 'd3', name: 'Squad Outbound Papelaria', contact: 'c3', stage: 's1', value: 22000, score: 41, health: 'STALLED', tags: ['t2'], owner: 3, age: 22 },
    { id: 'd4', name: 'Cardume — Mídia + CRM', contact: 'c4', stage: 's2', value: 92000, score: 66, health: 'HEALTHY', tags: ['t3','t4'], owner: 7, age: 9 },
    { id: 'd5', name: 'Parquetech — renovação 2026', contact: 'c5', stage: 's4', value: 480000, score: 91, health: 'UPSELL', tags: ['t5','t6'], owner: 1, age: 12 },
    { id: 'd6', name: 'Arara App — pacote Trial', contact: 'c6', stage: 's1', value: 14000, score: 38, health: 'RESCUE', tags: ['t4'], owner: 4, age: 30 },
    { id: 'd7', name: 'Tatuapé Health — onboard', contact: 'c7', stage: 's3', value: 220000, score: 73, health: 'HEALTHY', tags: ['t1','t3'], owner: 2, age: 5 },
    { id: 'd8', name: 'Bonsai — projeto piloto', contact: 'c8', stage: 's2', value: 38000, score: 52, health: 'STALLED', tags: ['t2','t3'], owner: 3, age: 19 },
    { id: 'd9', name: 'Vector — implantação SP', contact: 'c9', stage: 's4', value: 540000, score: 88, health: 'HEALTHY', tags: ['t1'], owner: 7, age: 11 },
    { id: 'd10',name: 'Kinetic Labs — POC', contact: 'c10', stage: 's1', value: 18000, score: 44, health: 'RESCUE', tags: ['t3'], owner: 9, age: 25 },
    { id: 'd11',name: 'Atlas — extensão WMS', contact: 'c1', stage: 's3', value: 86000, score: 70, health: 'HEALTHY', tags: ['t1'], owner: 1, age: 6 },
    { id: 'd12',name: 'Orbit — multi-tenant',   contact: 'c2', stage: 's4', value: 410000, score: 92, health: 'UPSELL', tags: ['t1','t6'], owner: 2, age: 14 },
    { id: 'd13',name: 'Cardume — selo de saúde', contact: 'c4', stage: 's5', value: 64000, score: 100, health: 'HEALTHY', tags: ['t3'], owner: 7, age: 38 },
    { id: 'd14',name: 'Bonsai — selo de saúde',  contact: 'c8', stage: 's6', value: 24000, score: 0, health: 'RESCUE', tags: ['t3'], owner: 3, age: 41 },
  ];

  const activity = [
    { kind: 'won',  who: 'Lia Kohatsu',     what: 'fechou',            target: 'Cardume — selo de saúde', detail: 'R$ 64.000', when: 'há 12 min' },
    { kind: 'move', who: 'Marina Salgado',  what: 'moveu',             target: 'Plataforma Atlas',     detail: 'Diagnóstico DEF → Proposta', when: 'há 38 min' },
    { kind: 'note', who: 'Beatriz Yoshino', what: 'adicionou nota em', target: 'Arara App — pacote Trial', detail: '“Decisor pediu segunda demo na 6ª”', when: 'há 1 hora' },
    { kind: 'call', who: 'Tiago Vasques',   what: 'registrou call com',target: 'Henrique Falcão',          detail: '32 min · Atlas',         when: 'há 2 horas' },
    { kind: 'lost', who: 'Caio Marquesi',   what: 'perdeu',            target: 'Bonsai — selo de saúde',   detail: 'Motivo: orçamento',          when: 'há 3 horas' },
    { kind: 'move', who: 'Marina Salgado',  what: 'moveu',             target: 'Vector — implantação SP',  detail: 'Proposta → Negociação',      when: 'ontem' },
  ];

  const customFields = [
    { name: 'Setor',     type: 'select', values: ['Logística','SaaS','Fintech','Varejo','Saúde','Indústria','Mídia','Agência'] },
    { name: 'Tamanho',   type: 'select', values: ['10-50','50-100','100-500','500-1000','1000+'] },
    { name: 'CNPJ',      type: 'mono',   values: [] },
    { name: 'Origem',    type: 'select', values: ['Inbound','Indicação','Outbound','Evento'] },
  ];

  return { tenant, me, users, squads, tags, contacts, pipelines, stages, deals, activity, customFields };
})();

window.fmtBRL = (n) => {
  if (n == null) return '—';
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(n);
};
window.tagOf = (id) => MOCK.tags.find(t => t.id === id);
window.contactOf = (id) => MOCK.contacts.find(c => c.id === id);
window.stageOf = (id) => MOCK.stages.find(s => s.id === id);
window.userOf = (id) => MOCK.users.find(u => u.id === id);
