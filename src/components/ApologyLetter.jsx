import Polaroid from './Polaroid.jsx';
import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { apologyLetter, photos } from '../data/content.js';

export default function ApologyLetter() {
  return (
    <section id="letter" className="section letter" aria-label="A little note from my heart">
      <ScrollReveal>
        <SectionHeading eyebrow="from my heart">A little note</SectionHeading>
      </ScrollReveal>
      <div className="letter-layout">
        <ScrollReveal className="letter-side">
          <div className="starburst" aria-hidden="true">✦</div>
          <Polaroid image={photos.letter} label="favourite memory" className="letter-polaroid" />
          <span className="float-sticker" aria-hidden="true">🐻</span>
        </ScrollReveal>
        <ScrollReveal className="letter-paper" style={{ transitionDelay: '0.12s' }}>
          <div className="tape tape-a" aria-hidden="true" />
          <div className="tape tape-b" aria-hidden="true" />
          <h3>{apologyLetter.heading}</h3>
          {apologyLetter.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="signoff">
            {apologyLetter.signoff.split('\n').map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>
          <span className="letter-heart" aria-hidden="true">♥</span>
        </ScrollReveal>
      </div>
    </section>
  );
}
