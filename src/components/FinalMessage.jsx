import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { site } from '../data/content.js';

export default function FinalMessage() {
  return (
    <section id="final" className="section final" aria-label="Final message">
      <ScrollReveal>
        <SectionHeading eyebrow="one last thing">{site.finalHeading}</SectionHeading>
      </ScrollReveal>
      <ScrollReveal className="graph-frame final-frame">
        <div className="final-stickers" aria-hidden="true">
          <span className="final-star s1">✦</span>
          <span className="final-star s2">♡</span>
          <span className="final-animal">🐹</span>
          <span className="final-star s3">✧</span>
        </div>
        <p className="final-message">{site.finalMessage}</p>
        <p className="final-closing">{site.finalClosing}</p>
        <a className="pill-btn" href="#hero">Back to the beginning ↑</a>
      </ScrollReveal>
      <footer className="site-footer">made with a little bit of love &amp; lots of memories ♡</footer>
    </section>
  );
}
