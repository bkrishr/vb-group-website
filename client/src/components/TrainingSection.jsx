import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import Infographic from './Infographics.jsx';
import { api } from '../api/client.js';
import { fallbackTracks, pipelineSteps } from '../data/content.js';

// Training tracks are fetched from MongoDB via /api/tracks so the curriculum
// can be updated without redeploying. Falls back to static data if API is down.
export default function TrainingSection() {
  const [tracks, setTracks] = useState(fallbackTracks);

  useEffect(() => {
    api.getTracks()
      .then((data) => { if (Array.isArray(data) && data.length) setTracks(data); })
      .catch(() => { /* keep fallback */ });
  }, []);

  return (
    <section className="division" id="training" data-accent="violet">
      <div className="wrap">
        <Reveal as="p" className="parent-line">V B Technologies Pvt. Ltd · Direct Business</Reveal>
        <Reveal className="division-head">
          <span className="div-code-chip">VBT · T&amp;P</span>
          <h2>Training &amp; Placement</h2>
        </Reveal>
        <Reveal as="p" className="division-sub">
          Placement-focused training for engineering colleges: preparing students to crack
          product-company interviews with a curriculum that runs from aptitude fundamentals to
          Agentic AI and CUDA GPU programming, taught by engineers who build production systems
          in our AI &amp; IT business.
        </Reveal>

        <Reveal><Infographic id="training" /></Reveal>

        <Reveal className="track-grid">
          {tracks.map((t) => (
            <div className="track" key={t.code}>
              <span className="track-num">{t.code}</span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                <div className="tags">
                  {(t.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal className="pipeline">
          <h3>The Placement Pipeline: How We Work With Colleges</h3>
          <div className="pipeline-steps">
            {pipelineSteps.map((s) => (
              <div className="pstep" key={s.title}>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="division-note" style={{ borderLeftColor: 'var(--violet)' }}>
          <strong style={{ color: 'var(--violet)' }}>Taught by practitioners</strong>
          Our trainers are the same engineers who ship AI systems and full-stack products in our IT
          business. Students learn what companies actually use, and interview the way companies
          actually interview.
        </Reveal>
      </div>
    </section>
  );
}
