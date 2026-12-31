import { useEffect, useRef, useState } from 'react';
import { site } from '../data/content.js';

function extractYouTubeId(url) {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return match ? match[1] : '';
}

export default function MusicPlayer() {
  const [muted, setMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const frameRef = useRef(null);
  const readyRef = useRef(false);
  const playingRef = useRef(false);
  const videoId = extractYouTubeId(site.musicUrl);

  const send = (func, args = []) => {
    frameRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
    );
  };

  useEffect(() => {
    if (!videoId) return undefined;

    const onMessage = (e) => {
      let data;
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (data?.event === 'onReady') {
        readyRef.current = true;
        send('setVolume', [35]);
        send('seekTo', [21, true]);
        send('playVideo');
      }
      if (data?.event === 'onStateChange') {
        // 1 = playing, 2 = paused
        playingRef.current = data.info === 1;
        setIsPlaying(playingRef.current);
        if (data.info === 1) {
          readyRef.current = true;
          send('setVolume', [35]);
        }
      }
    };
    window.addEventListener('message', onMessage);

    // Keep nudging the player until it really starts (some browsers
    // drop the first autoplay attempt).
    let tries = 0;
    const starter = setInterval(() => {
      tries += 1;
      if (!playingRef.current && tries <= 40) {
        send('seekTo', [21, true]);
        send('playVideo');
      }
    }, 250);

    return () => {
      window.removeEventListener('message', onMessage);
      clearInterval(starter);
    };
  }, [videoId]);

  // Sound switches on with the visitor's very first tap anywhere.
  useEffect(() => {
    if (!videoId) return undefined;
    let attempts = 0;
    const unmute = () => {
      send('unMute');
      send('setVolume', [35]);
      send('playVideo');
      attempts += 1;
      if (attempts >= 5) {
        setMuted(false);
        window.removeEventListener('pointerdown', unmute);
        window.removeEventListener('keydown', unmute);
      }
    };
    window.addEventListener('pointerdown', unmute);
    window.addEventListener('keydown', unmute);
    return () => {
      window.removeEventListener('pointerdown', unmute);
      window.removeEventListener('keydown', unmute);
    };
  }, [videoId]);

  if (!videoId) return null;

  return (
    <div className={`music-player show${muted ? '' : ' playing'}`}>
      <iframe
        ref={frameRef}
        title="Background music player"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&mute=1&autoplay=1&playsinline=1&start=21&controls=0&loop=1&playlist=${videoId}`}
        allow="autoplay; encrypted-media"
        style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none', border: 0 }}
      />
      <button
        type="button"
        className="music-btn"
        onClick={() => {
          if (muted) {
            send('unMute');
            send('setVolume', [35]);
            send('playVideo');
            setMuted(false);
          } else {
            send('mute');
            setMuted(true);
          }
        }}
        aria-pressed={!muted}
        aria-label={muted ? `Turn on sound — ${site.musicNote}` : `Mute background music — ${site.musicNote}`}
      >
        <span className="music-disc" aria-hidden="true">♫</span>
        <span className="music-text">{muted ? 'tap for sound ♪' : site.musicNote}</span>
      </button>
    </div>
  );
}
