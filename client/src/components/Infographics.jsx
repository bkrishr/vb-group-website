// One at-a-glance schematic per business, in the site's engineering style.
// Rendered between a section's intro and its cards. Returns null for unknown ids.

function ConstructionGraphic() {
  return (
    <svg viewBox="0 0 1080 212" role="img"
      aria-label="PMC provides owner oversight across all project phases">
      <text x="20" y="20" className="strong">PMC AT A GLANCE · SINGLE POINT OF CONTROL ACROSS EVERY PHASE</text>
      <rect x="20" y="38" width="1040" height="22" fill="var(--paper-2)" stroke="var(--steel)" strokeWidth="1.5" />
      <text x="32" y="53" className="strong">V B TECHNOLOGIES · OWNER'S OVERSIGHT</text>
      <text x="1048" y="53" textAnchor="end">END TO END</text>
      <line x1="20" y1="60" x2="20" y2="198" stroke="var(--line)" strokeDasharray="3 4" />
      <line x1="1060" y1="60" x2="1060" y2="198" stroke="var(--line)" strokeDasharray="3 4" />
      <text x="20" y="88">01 PLAN · FEASIBILITY, DESIGN &amp; TENDER</text>
      <rect x="20" y="96" width="330" height="20" fill="#fff" stroke="var(--steel)" strokeWidth="1.5" />
      <line x1="350" y1="106" x2="370" y2="146" stroke="var(--steel)" />
      <text x="370" y="128">02 BUILD · QUALITY, COST &amp; SCHEDULE CONTROL</text>
      <rect x="370" y="136" width="440" height="20" fill="#fff" stroke="var(--steel)" strokeWidth="1.5" />
      <line x1="810" y1="146" x2="830" y2="186" stroke="var(--steel)" />
      <text x="830" y="168">03 HANDOVER · CLOSE-OUT</text>
      <rect x="830" y="176" width="230" height="20" fill="#fff" stroke="var(--steel)" strokeWidth="1.5" />
    </svg>
  );
}

function ItGraphic() {
  return (
    <svg viewBox="0 0 1080 186" role="img"
      aria-label="How the AI and IT business transforms manual processes into intelligent systems">
      <text x="20" y="20" className="strong">AT A GLANCE · FROM MANUAL PROCESS TO INTELLIGENT SYSTEM</text>
      <rect x="20" y="52" width="270" height="104" fill="#fff" stroke="var(--ink)" strokeWidth="1.5" />
      <text x="36" y="76" className="strong">YOUR BUSINESS TODAY</text>
      <text x="36" y="100">· MANUAL PROCESSES</text>
      <text x="36" y="118">· SCATTERED DATA</text>
      <text x="36" y="136">· REPETITIVE WORK</text>
      <line x1="290" y1="104" x2="392" y2="104" stroke="var(--copper)" strokeWidth="2" />
      <polygon points="392,98 404,104 392,110" fill="var(--copper)" />
      <rect x="404" y="40" width="290" height="128" fill="var(--paper-2)" stroke="var(--copper-deep)" strokeWidth="2" />
      <text x="420" y="66" className="accent">V B · AI + SOFTWARE LAYER</text>
      <text x="420" y="92">LLM · AI AGENTS · ML MODELS</text>
      <text x="420" y="110">MERN · MEAN · APIs · ERP / CRM</text>
      <text x="420" y="128">CLOUD · GPU · SECURITY</text>
      <text x="420" y="152" className="strong">BUILT, DEPLOYED &amp; SUPPORTED</text>
      <line x1="694" y1="104" x2="784" y2="104" stroke="var(--copper)" strokeWidth="2" />
      <polygon points="784,98 796,104 784,110" fill="var(--copper)" />
      <rect x="796" y="52" width="264" height="104" fill="#fff" stroke="var(--ink)" strokeWidth="1.5" />
      <text x="812" y="76" className="strong">OUTCOMES</text>
      <text x="812" y="100">· AUTOMATED WORKFLOWS</text>
      <text x="812" y="118">· FASTER DECISIONS</text>
      <text x="812" y="136">· SYSTEMS THAT SCALE</text>
    </svg>
  );
}

function TrainingGraphic() {
  const steps = [
    { x: 20, top: 160, code: 'T1', label: 'APTITUDE & VERBAL' },
    { x: 188, top: 136, code: 'T2', label: 'DSA · JAVA / PY' },
    { x: 356, top: 112, code: 'T3', label: 'MERN · MEAN' },
    { x: 524, top: 88, code: 'T4', label: 'DATA SCI & ML' },
    { x: 692, top: 64, code: 'T5', label: 'AGENTIC AI' },
    { x: 860, top: 40, code: 'T6', label: 'CUDA GPU' },
  ];
  return (
    <svg viewBox="0 0 1080 232" role="img"
      aria-label="Training curriculum climbs from fundamentals to frontier skills ending in placement">
      <text x="20" y="20" className="strong">AT A GLANCE · SKILL ALTITUDE, FUNDAMENTALS TO FRONTIER</text>
      <line x1="20" y1="212" x2="1060" y2="212" stroke="var(--line)" />
      {steps.map((s) => (
        <g key={s.code}>
          <rect x={s.x} y={s.top} width="150" height={212 - s.top} fill="var(--paper-2)" stroke="var(--violet)" strokeWidth="1.2" />
          <text x={s.x + 10} y={s.top + 18} className="violet-t">{s.code}</text>
          <text x={s.x + 10} y={s.top + 34}>{s.label}</text>
        </g>
      ))}
      <polyline points="95,160 263,136 431,112 599,88 767,64 935,40 1006,34" fill="none" stroke="var(--violet)" strokeWidth="2" />
      <polygon points="1004,28 1016,34 1004,40" fill="var(--violet)" />
      <circle cx="1038" cy="34" r="17" fill="#fff" stroke="var(--violet)" strokeWidth="2" />
      <text x="1038" y="38" textAnchor="middle" fontSize="9" className="violet-t">OFFER</text>
    </svg>
  );
}

function HealthcareGraphic() {
  return (
    <svg viewBox="0 0 1080 212" role="img"
      aria-label="Medical gas flows from the manifold plant through valves and alarms to operation theatres and bed-head panels">
      <text x="20" y="20" className="strong">AT A GLANCE · LIFE-CRITICAL FLOW, PLANT TO PATIENT</text>
      <rect x="20" y="86" width="184" height="56" fill="#fff" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="32" y="108" className="strong">MANIFOLD / PLANT</text>
      <text x="32" y="128">O2 · N2O · AIR · VAC</text>
      <line x1="204" y1="114" x2="980" y2="114" stroke="var(--copper)" strokeWidth="2.5" />
      <rect x="324" y="108" width="12" height="12" transform="rotate(45 330 114)" fill="var(--paper)" stroke="var(--copper-deep)" strokeWidth="2" />
      <text x="330" y="146" textAnchor="middle">AVSU VALVE</text>
      <circle cx="470" cy="114" r="7" fill="var(--paper)" stroke="var(--teal)" strokeWidth="2.5" />
      <text x="470" y="146" textAnchor="middle">ALARM SYSTEM</text>
      <line x1="640" y1="114" x2="640" y2="72" stroke="var(--copper)" strokeWidth="2.5" />
      <circle cx="640" cy="114" r="4" fill="var(--copper)" />
      <rect x="556" y="28" width="168" height="44" fill="#fff" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="570" y="46" className="strong">MODULAR OT (MOT)</text>
      <text x="570" y="62">LAMINAR FLOW · HVAC</text>
      <line x1="850" y1="114" x2="850" y2="152" stroke="var(--copper)" strokeWidth="2.5" />
      <circle cx="850" cy="114" r="4" fill="var(--copper)" />
      <rect x="760" y="152" width="200" height="44" fill="#fff" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="774" y="170" className="strong">BED-HEAD PANEL</text>
      <text x="774" y="186">WARD &amp; ICU OUTLETS</text>
      <polygon points="980,108 992,114 980,120" fill="var(--copper)" />
      <text x="1000" y="110">AMC</text>
      <text x="1000" y="124">24/7</text>
    </svg>
  );
}

const graphics = {
  construction: ConstructionGraphic,
  it: ItGraphic,
  training: TrainingGraphic,
  healthcare: HealthcareGraphic,
};

export default function Infographic({ id }) {
  const Graphic = graphics[id];
  if (!Graphic) return null;
  return (
    <div className="infographic">
      <Graphic />
    </div>
  );
}
