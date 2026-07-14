import Reveal from './Reveal.jsx';

const cells = [
  { num: '4', lbl: 'Business lines', text: 'Construction, AI & IT, Training & Placement, and Healthcare: specialist teams, not generalists stretched thin.' },
  { num: '1', lbl: 'Quality standard', text: 'Shared group governance: documented processes, tested deliverables, and clear handover in every business.' },
  { num: 'E2E', lbl: 'Turnkey delivery', text: 'From specification through installation to after-sales support and AMC, accountable after handover.' },
  { num: '∞', lbl: 'Long-term partnership', text: 'Hospitals, developers, enterprises, and colleges: many clients engage more than one business of the group.' },
];

export default function WhySection() {
  return (
    <section className="why">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">Why V B Group</p>
          <h2>One group. One point of accountability.</h2>
        </Reveal>
        <Reveal className="why-grid">
          {cells.map((c) => (
            <div className="why-cell" key={c.lbl}>
              <div className="num">{c.num}</div>
              <div className="lbl">{c.lbl}</div>
              <p>{c.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
