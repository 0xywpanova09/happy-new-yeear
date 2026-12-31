import { useState } from 'react';
import ScrollReveal from './ScrollReveal.jsx';

export default function Envelope({ note }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="envelope-scene">
      <ScrollReveal className={`envelope-big${open ? ' open' : ''}`}>
        <button
          type="button"
          className="envelope-tap"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="envelope-note"
        >
          <span className="envelope-body" />
          <span className="envelope-flap" />
          <span className="envelope-heart" aria-hidden="true">♥</span>
          <span className="envelope-hint">{open ? 'tap to close' : 'tap to open'}</span>
        </button>
        <div id="envelope-note" className={`envelope-note${open ? ' shown' : ''}`} aria-hidden={!open}>
          <p>{note}</p>
        </div>
      </ScrollReveal>
    </div>
  );
}
