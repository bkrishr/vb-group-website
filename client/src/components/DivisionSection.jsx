import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import Infographic from './Infographics.jsx';

// Generic business/division section driven by the content data module.
export default function DivisionSection({ business }) {
  const accentVar = `var(--${business.accent === 'copper' ? 'copper-deep' : business.accent})`;
  return (
    <section className="division" id={business.id} data-accent={business.accent}>
      <div className="wrap">
        <Reveal as="p" className="parent-line">{business.parentLine}</Reveal>
        <Reveal className="division-head">
          <span className="div-code-chip">{business.code}</span>
          <h2>{business.name}</h2>
        </Reveal>
        <Reveal as="p" className="division-sub">{business.sub}</Reveal>
        <Reveal><Infographic id={business.id} /></Reveal>
        <Reveal className="cards">
          {business.cards.map((card) => (
            <article className="card" key={card.title}>
              <div className="card-icon" aria-hidden="true"><Icon name={card.icon} /></div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <ul>
                {card.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          ))}
        </Reveal>
        <Reveal className="division-note" style={{ borderLeftColor: accentVar }}>
          <strong style={{ color: accentVar }}>{business.note.title}</strong>
          {business.note.text}
        </Reveal>
      </div>
    </section>
  );
}
