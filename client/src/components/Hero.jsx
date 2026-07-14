export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap hero-inner">
        <p className="eyebrow">V B Technologies Group · Four Businesses · One Standard</p>
        <h1>
          Construction PMC. AI&nbsp;&amp;&nbsp;IT solutions. Training&nbsp;&amp;&nbsp;placement. Hospital
          infrastructure. Delivered to <em>one standard</em>.
        </h1>
        <p className="hero-sub">
          V B Technologies Pvt. Ltd delivers end-to-end Project Management Consultancy (PMC) for
          construction, AI solutions &amp; enterprise software, and placement-focused training for
          engineering colleges, while our group company, Sridhar Medi Systems, builds hospital
          infrastructure: medical gas pipeline systems (MGPS), modular operation theatres (MOT),
          and medical instruments.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#about">Explore the group</a>
          <a className="btn btn-ghost" href="#contact">Start a project</a>
        </div>

        <svg className="schematic" viewBox="0 0 1140 170" role="img"
          aria-label="Schematic showing V B Technologies feeding four business lines">
          <path d="M0 110 H130 V70 H300 M300 70 H360 V110 H520 M520 110 H580 V70 H750 M750 70 H810 V110 H1140"
            fill="none" stroke="var(--copper)" strokeWidth="2" />
          <circle cx="230" cy="70" r="6" fill="var(--paper)" stroke="var(--steel)" strokeWidth="2.5" />
          <circle cx="450" cy="110" r="6" fill="var(--paper)" stroke="var(--copper-deep)" strokeWidth="2.5" />
          <circle cx="675" cy="70" r="6" fill="var(--paper)" stroke="var(--violet)" strokeWidth="2.5" />
          <circle cx="920" cy="110" r="6" fill="var(--paper)" stroke="var(--teal)" strokeWidth="2.5" />
          <text x="230" y="50" textAnchor="middle" className="node-label">CONSTRUCTION · PMC</text>
          <text x="450" y="140" textAnchor="middle" className="node-label">AI SOLUTIONS &amp; IT</text>
          <text x="675" y="50" textAnchor="middle" className="node-label">TRAINING &amp; PLACEMENT</text>
          <text x="920" y="140" textAnchor="middle" className="node-label">HEALTHCARE · SRIDHAR MEDI SYSTEMS</text>
          <text x="14" y="100">V B TECHNOLOGIES</text>
        </svg>
      </div>
    </div>
  );
}
