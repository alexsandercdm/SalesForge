/* Reusable presentation components */

const toLucideExportName = (name) => String(name || '')
  .split(/[-_\s]+/)
  .filter(Boolean)
  .map(part => part[0].toUpperCase() + part.slice(1))
  .join('');

const svgAttrMap = {
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
};

const normalizeSvgAttrs = (attrs = {}) => Object.fromEntries(
  Object.entries(attrs).map(([key, value]) => [svgAttrMap[key] || key, value])
);

const renderLucideNode = ([tag, attrs, children], key) => React.createElement(
  tag,
  { key, ...normalizeSvgAttrs(attrs) },
  children?.map((child, index) => renderLucideNode(child, index))
);

const Icon = ({ name, size = 16, style = {}, className = '' }) => {
  const iconNode = window.lucide?.icons?.[toLucideExportName(name)];

  if (!iconNode) {
    return <span className={className} style={{ width: size, height: size, ...style }} aria-hidden="true"></span>;
  }

  return (
    <svg
      className={`lucide lucide-${name} ${className}`.trim()}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      {iconNode.map((node, index) => renderLucideNode(node, index))}
    </svg>
  );
};

const Avatar = ({ initials, color = 'oklch(0.55 0.18 22)', size = 28, online = false }) => (
  <div className="avatar-wrap" style={{ width: size, height: size }}>
    <div className="avatar" style={{
      width: size, height: size,
      background: color.includes('linear-gradient') ? color : `linear-gradient(135deg, ${color}, oklch(from ${color} calc(l * 0.85) c h))`,
      fontSize: size * 0.42,
    }}>{initials}</div>
    {online && <div className="online-dot"></div>}
  </div>
);

const initialsOf = (name) => name.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();

const Tag = ({ id }) => {
  const t = tagOf(id);
  if (!t) return null;
  return (
    <span className="tag">
      <span className="swatch" style={{ background: t.color }}></span>
      {t.name}
    </span>
  );
};

const HealthPill = ({ value }) => {
  const map = { HEALTHY: 'health-healthy', STALLED: 'health-stalled', RESCUE: 'health-rescue', UPSELL: 'health-upsell' };
  const labels = { HEALTHY: 'Healthy', STALLED: 'Stalled', RESCUE: 'Rescue', UPSELL: 'Upsell' };
  return <span className={`health ${map[value]}`}>{labels[value]}</span>;
};

const RolePill = ({ role }) => <span className={`role-pill role-${role}`}>{role}</span>;

const Score = ({ value }) => (
  <span className="score">
    <span className="score-bar"><span className="fill" style={{ width: `${value}%` }}></span></span>
    {value}
  </span>
);

const Spark = ({ data = [4,7,5,9,8,12,11,14,16,13,17,20], color = 'oklch(0.55 0.18 22)' }) => {
  const w = 56, h = 32;
  const max = Math.max(...data), min = Math.min(...data);
  const path = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  return (
    <svg className="kpi-spark" viewBox={`0 0 ${w} ${h}`} fill="none">
      <path d={path} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Toggle = ({ on, onChange, label }) => (
  <div className={`toggle ${on ? 'on' : ''}`} onClick={() => onChange(!on)}>
    <div className="track"><div className="knob"></div></div>
    {label && <span className="lbl">{label}</span>}
  </div>
);

Object.assign(window, { Icon, Avatar, initialsOf, Tag, HealthPill, RolePill, Score, Spark, Toggle });
