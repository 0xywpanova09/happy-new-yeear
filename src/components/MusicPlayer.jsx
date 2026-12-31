import { useEffect, useRef, useState } from 'react';
import { site } from '../data/content.js';

function extractYouTubeId(url) {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return match ? match[1] : '';
}

export default function MusicPlayer() {
  const [on, setOn] = useState(false);
  const [visible, setVisible] = useState(false);
  const frameRef = useRef(null);
  const videoId = extractYouTubeId(site.musicUrl);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, []);

  const send = (func, args = []) => {
    frameRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
    );
  };

  const toggle = () => {
    if (!on) {
      setOn(true);
      // The iframe loads muted, unmute once it is ready to start softly.
      setTimeout(() => {
        send('unMute');
        send('setVolume', [35]);
        send('playVideo');
      }, 1400);
    } else {
      send('pauseVideo');
      setOn(false);
    }
  };

  if (!videoId) return null;

  return (
    <div className={`music-player${visible ? ' show' : ''}${on ? ' playing' : ''}`}>
      {on && (
        <iframe
          ref={frameRef}
          title="Background music player"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&mute=1&playsinline=1&controls=0`}
          allow="autoplay; encrypted-media"
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none', border: 0 }}
        />
      )}
      <button
        type="button"
        className="music-btn"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? 'Pause background music' : `Play background music softly — ${site.musicNote}`}
      >
        <span className="music-disc" aria-hidden="true">♫</span>
        <span className="music-text">{on ? site.musicNote : 'play our song ♪'}</span>
      </button>
    </div>
  );
}
