import { useRef, useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { apologyScenes } from '../data/content.js';

function SceneCard({ scene, index }) {
  const [reply, setReply] = useState(null);
  const [dodges, setDodges] = useState(0);
  const cardRef = useRef(null);

  // The playful "No" hops a short distance but always stays clickable
  // and inside the card, so forgiveness is never trapped.
  const dodgeStyle =
    scene.dodge && dodges > 0
      ? { transform: `translate(${(dodges % 2 ? 26 : -18) * (dodges % 4 < 2 ? 1 : -1)}px, ${(dodges % 3 ? -8 : 6) * (dodges % 2 ? 1 : -1)}px)` }
      : undefined;

  const dodge = () => {
    if (!scene.dodge) return;
    setDodges((v) => v + 1);
  };

  return (
    <ScrollReveal className="stripe-frame yellow scene-card" style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="speech" role="status">{scene.prompt}</div>
      <div className="animal" aria-hidden="true">{scene.animal}</div>
      {reply ? (
        <div className="reply-box">
          <span className="reply-text">{reply}</span>
          <button type="button" className="pill-btn ghost" onClick={() => setReply(null)}>
            choose again ↺
          </button>
        </div>
      ) : (
        <div className="choices" ref={cardRef}>
          <button type="button" className="pill-btn" onClick={() => setReply(scene.choices[0])}>
            {scene.choices[0]}
          </button>
          <button
            type="button"
            className="pill-btn"
            style={dodgeStyle}
            onMouseEnter={dodge}
            onFocus={dodge}
            onClick={() => setReply(scene.choices[1])}
          >
            {scene.choices[1]}
          </button>
        </div>
      )}
    </ScrollReveal>
  );
}

export default function SorryScenes() {
  return (
    <section id="sorry" className="section sorry" aria-label="Sorry website">
      <ScrollReveal>
        <SectionHeading eyebrow="little scenes">The Sorry Website</SectionHeading>
      </ScrollReveal>
      <p className="section-sub">A few little scenes to say sorry — pick whatever feels right. 💗</p>
      <div className="scene-grid">
        {apologyScenes.map((scene, i) => (
          <SceneCard scene={scene} index={i} key={`${scene.prompt}-${i}`} />
        ))}
      </div>
      <p className="section-note">No pressure at all. A real apology gives someone time and space. 💗</p>
    </section>
  );
}
