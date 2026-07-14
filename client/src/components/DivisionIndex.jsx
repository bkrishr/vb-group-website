const tiles = [
  { href: '#construction', code: 'VBT · PMC', name: 'Construction', domain: 'Project Management Consultancy · concept to handover' },
  { href: '#it', code: 'VBT · AI/IT', name: 'AI Solutions & IT', domain: 'IT products, services & applied AI for enterprises' },
  { href: '#training', code: 'VBT · T&P', name: 'Training & Placement', domain: 'Product-company readiness for engineering colleges' },
  { href: '#healthcare', code: 'SMS · HEALTH', name: 'Sridhar Medi Systems', domain: 'MGPS, Modular OTs & Medical Instruments', badge: 'A V B Group Company' },
];

export default function DivisionIndex() {
  return (
    <div className="div-index" aria-label="Business index">
      <div className="wrap div-index-grid">
        {tiles.map((t) => (
          <a className="div-tile" href={t.href} key={t.href}>
            <span className="tile-code">{t.code}</span>
            <span className="tile-arrow" aria-hidden="true">→</span>
            <p className="tile-name">{t.name}</p>
            <p className="tile-domain">{t.domain}</p>
            {t.badge && <span className="tile-badge">{t.badge}</span>}
          </a>
        ))}
      </div>
    </div>
  );
}
