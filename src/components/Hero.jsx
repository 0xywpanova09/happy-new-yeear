import { useEffect, useState } from 'react';
import Polaroid from './Polaroid.jsx';
import { site, photos } from '../data/content.js';

const floaters = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 61 + 7) % 100}%`,
  top: `${(i * 37 + 5) % 100}%`,
  char: ['★', '✧', '♡', '✦', '♥', '🎈', '🎉'][i % 7],
  size: 12 + ((i * 7) % 16),
  delay: (i % 9) * 0.9,
  drift: i % 2 === 0
}));

function useCountdown() {
  const compute = () => {
    const diff = Date.parse('2027-01-01T00:00:00') - Date.now();
    if (diff <= 0) return null;
    const s = Math.floor(diff / 1000);
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60
    };
  };
  const [left, setLeft] = useState(compute);
  useEffect(() => {
    const t = setInterval(() => setLeft(compute()), 1000);
    return () => clearInterval(t);
  }, []);
  return left;
}

export default function Hero() {
  const [opened, setOpened] = useState(false);
  const left = useCountdown();

  return (
    <section id="hero" className="section hero" aria-label={`Happy New Year ${site.year}`}>
      <div className="floaters" aria-hidden="true">
        {floaters.map((f, i) => (
          <span
            key={i}
            className={`floater${f.drift ? ' drift' : ''}`}
            style={{ left: f.left, top: f.top, fontSize: f.size, animationDelay: `${f.delay}s` }}
          >
            {f.char}
          </span>
        ))}
      </div>

      <div className="hero-inner">
        <h1 className="hero-title">
          <span className="hero-line" style={{ animation: 'riseIn .8s ease both .15s' }}>HAPPY</span>
          <span className="hero-line" style={{ animation: 'riseIn .8s ease both .45s' }}>NEW YEAR</span>
        </h1>
        <p className="hero-name" style={{ animation: 'riseIn .8s ease both .75s, heartbeat 1.6s ease-in-out 1.55s infinite' }}>Naina ♡</p>
        <p className="hero-subtitle">{site.heroSubtitle}</p>

        <div className="hero-collage">
          <Polaroid image={photos.heroLeft} label="just us" className="hero-photo left" style={{ animationDelay: '1.05s' }} />
          <button
            type="button"
            className={`hero-envelope${opened ? ' opened' : ''}`}
            style={{ animation: 'riseIn .8s ease both 1.2s' }}
            onClick={() => setOpened(true)}
            aria-expanded={opened}
            aria-controls="hero-note"
          >
            <span className="hero-env-flap" />
            <span className="hero-env-front" />
            <span className="hero-env-seal" aria-hidden="true">♥</span>
          </button>
          <Polaroid image={photos.heroRight} label="a little memory" className="hero-photo right" style={{ animationDelay: '1.35s' }} />
        </div>

        <div id="hero-note" className={`hero-note${opened ? ' shown' : ''}`} aria-hidden={!opened}>
          {opened ? site.openSurpriseMessage : site.openSurpriseHint}
        </div>

        {left ? (
          <div className="countdown" aria-label={`${site.countdownHeading}`}>
            <span className="countdown-label">{site.countdownHeading}</span>
            <div className="countdown-cells">
              {[
                [left.days, 'days'],
                [left.hours, 'hrs'],
                [left.minutes, 'min'],
                [left.seconds, 'sec']
              ].map(([value, unit]) => (
                <span className="countdown-cell" key={unit}>
                  <b>{String(value).padStart(2, '0')}</b>
                  <i>{unit}</i>
                </span>
              ))}
            </div>
          </div>
        ) : (
          <p className="countdown-done">{site.countdownDone}</p>
        )}

        <p className="hero-message">{site.heroMessage}</p>
      </div>

      <a className="scroll-cue" href="#envelope" aria-label="Scroll to the next part">
        <span>{site.scrollCue}</span>
        <span className="scroll-cue-arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
