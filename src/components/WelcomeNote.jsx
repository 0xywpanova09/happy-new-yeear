import Envelope from './Envelope.jsx';
import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { site } from '../data/content.js';

export default function WelcomeNote() {
  return (
    <section id="envelope" className="section welcome" aria-label="A note for you">
      <ScrollReveal>
        <SectionHeading eyebrow="for you">First, a little note</SectionHeading>
      </ScrollReveal>
      <Envelope note={site.envelopeNote} />
    </section>
  );
}
