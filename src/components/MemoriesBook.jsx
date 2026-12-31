import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { memories, site } from '../data/content.js';

function PhotoSlot({ image = '', emoji = '🌅' }) {
  return (
    <div className="photo-slot">
      {image ? (
        <img className="slot-img" src={image} alt="" loading="lazy" />
      ) : (
        <span className="slot-emoji" aria-hidden="true">{emoji}</span>
      )}
      <span className="slot-camera" aria-hidden="true">📷</span>
    </div>
  );
}

const emojis = ['🌅', '🌷', '🌙', '☀️', '🍂', '❄️'];

export default function MemoriesBook() {
  return (
    <section id="memories" className="section memories" aria-label="Our 2026 memory book">
      <ScrollReveal>
        <SectionHeading eyebrow="january → december">{site.memoriesTitle}</SectionHeading>
      </ScrollReveal>
      <div className="graph-frame memories-frame">
        <div className="memories-grid">
          {memories.map(([month, text, image], i) => (
            <ScrollReveal
              as="article"
              className={`month-card tilt-${i % 5}`}
              key={month}
              style={{ transitionDelay: `${(i % 4) * 0.07}s` }}
            >
              <h3>{month}</h3>
              <PhotoSlot image={image} emoji={emojis[i % emojis.length]} />
              <p>{text}</p>
              <span className="mini-heart" aria-hidden="true">♥</span>
            </ScrollReveal>
          ))}
        </div>
        <p className="memories-closing">{site.memoriesClosing}</p>
      </div>
    </section>
  );
}
