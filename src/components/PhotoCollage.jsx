import Polaroid from './Polaroid.jsx';
import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { collagePhotos, site } from '../data/content.js';

export default function PhotoCollage() {
  return (
    <section id="collage" className="section collage" aria-label="Photo collage">
      <ScrollReveal>
        <SectionHeading eyebrow="snaps & smiles">Our little collage</SectionHeading>
      </ScrollReveal>
      <ScrollReveal className="collage-stage stripe-frame green">
        <div className="tape tape-a" aria-hidden="true" />
        <div className="tape tape-b" aria-hidden="true" />
        <div className="collage-grid">
          {collagePhotos.map((photo, i) => (
            <Polaroid
              key={i}
              image={photo.image}
              emoji={['📸', '💞', '🌷', '☀️'][i % 4]}
              label={photo.caption}
              className="collage-photo"
            />
          ))}
        </div>
        <p className="collage-message">{site.collageMessage}</p>
      </ScrollReveal>
    </section>
  );
}
