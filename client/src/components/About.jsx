import Reveal from './Reveal.jsx';

const orgChildren = [
  { acc: 'var(--steel)', code: 'VBT · Direct', name: 'Construction', text: 'Project Management Consultancy (PMC)', tag: 'Direct Business', tagClass: 'direct' },
  { acc: 'var(--copper-deep)', code: 'VBT · Direct', name: 'AI Solutions & IT', text: 'IT products, services & applied AI', tag: 'Direct Business', tagClass: 'direct' },
  { acc: 'var(--violet)', code: 'VBT · Direct', name: 'Training & Placement', text: 'Placement-focused training for engineering colleges', tag: 'Direct Business', tagClass: 'direct' },
  { acc: 'var(--teal)', code: 'Group Company', name: 'Sridhar Medi Systems', text: 'Healthcare: MGPS, MOT & Medical Instruments', tag: 'Part of V B Group' },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The Group</p>
          <h2>Different domains. The same discipline.</h2>
          <div className="about-copy" style={{ marginTop: 20 }}>
            <p>
              Whether the deliverable is a construction programme finished on schedule, an AI system
              running in production, a graduate placed in a product company, or a medical gas pipeline
              behind a hospital wall, the engineering discipline is identical: rigorous specification,
              careful execution, and accountability after handover.
            </p>
            <p>
              <strong>V B Technologies Pvt. Ltd</strong> is the group's parent and directly operates
              three businesses: Construction PMC, AI Solutions &amp; IT Services, and Training &amp;
              Placement. Healthcare infrastructure is delivered through our group company,{' '}
              <strong>Sridhar Medi Systems</strong>, a focused specialist in MGPS, modular operation
              theatres, and medical instruments.
            </p>
          </div>
        </Reveal>

        <Reveal className="org" aria-label="Group structure">
          <div className="org-parent">
            <div className="org-code">Parent Company</div>
            <h3>V B Technologies Pvt. Ltd</h3>
            <p>Group governance · Quality standard · Shared delivery processes</p>
          </div>
          <div className="org-stem" />
          <div className="org-rail" />
          <div className="org-drops">
            {orgChildren.map((c) => (
              <div className="org-drop" key={c.name}>
                <div className="org-child" style={{ '--acc': c.acc }}>
                  <div className="org-code">{c.code}</div>
                  <h4>{c.name}</h4>
                  <p>{c.text}</p>
                  {c.tag && <span className={`sub-tag ${c.tagClass || ''}`}>{c.tag}</span>}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
