import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { promises, site } from '../data/content.js';

export default function Promises() {
  return (
    <section id="promises" className="section promises" aria-label="Promises for the new year">
      <ScrollReveal>
        <SectionHeading eyebrow="my word for this year">{site.promisesTitle}</SectionHeading>
      </ScrollReveal>
      <p className="section-sub">{site.promisesIntro}</p>
      <div className="promises-grid">
        {promises.map((promise, i) => (
          <ScrollReveal
            as="article"
            className={`promise-card stripe-frame ${i % 2 ? 'yellow' : 'green'}`}
            key={promise.title}
            style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
          >
            <span className="promise-emoji" aria-hidden="true">{promise.emoji}</span>
            <h3>{promise.title}</h3>
            <p>{promise.text}</p>
            <span className="promise-sticker" aria-hidden="true">{['✨', '💗', '⭐'][i % 3]}</span>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
