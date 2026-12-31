import Polaroid from './Polaroid.jsx';
import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { hateList, photos } from '../data/content.js';

const stickers = ['⭐', '💗', '🌸', '✨', '🧸', '🌷'];

export default function TenThings() {
  return (
    <section id="ten-things" className="section ten" aria-label="Ten things I hate about you">
      <ScrollReveal>
        <SectionHeading eyebrow="the playful part">10 things I hate about you</SectionHeading>
      </ScrollReveal>
      <ScrollReveal className="stripe-frame green ten-frame">
        <div className="tape tape-a" aria-hidden="true" />
        <div className="tape tape-b" aria-hidden="true" />
        <div className="ten-heading">
          <span className="ten-number" aria-hidden="true">10</span>
          <div className="ten-heading-text">
            <span className="ten-small">things</span>
            <strong>I Hate About You</strong>
          </div>
          <Polaroid image={photos.tenThings} label="oops, lovely" className="ten-polaroid" />
        </div>
        <ol className="ten-grid">
          {hateList.map(([title, text], i) => (
            <li className="hate-item" key={title}>
              <span className="number">{i + 1}.</span>
              <div className="hate-copy">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span className="sticker" aria-hidden="true">{stickers[i % stickers.length]}</span>
            </li>
          ))}
        </ol>
        <p className="ten-footer">(okay… maybe I don't hate any of these) ♡</p>
      </ScrollReveal>
    </section>
  );
}
