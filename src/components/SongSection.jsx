import { useState } from 'react';
import Polaroid from './Polaroid.jsx';
import SectionHeading from './SectionHeading.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import { site, photos } from '../data/content.js';

function extractYouTubeId(url) {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return match ? match[1] : '';
}

export default function SongSection() {
  const [videoId, setVideoId] = useState(extractYouTubeId(site.songUrl));
  const [invalid, setInvalid] = useState(false);
  const [playing, setPlaying] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const value = new FormData(form).get('song-url') || '';
    const id = extractYouTubeId(String(value));
    if (id) {
      setVideoId(id);
      setInvalid(false);
      setPlaying(true);
    } else {
      setInvalid(true);
      setPlaying(false);
    }
  };

  return (
    <section id="song" className="section song" aria-label="Play the song">
      <ScrollReveal>
        <SectionHeading eyebrow="one song, one memory">Play the Song</SectionHeading>
      </ScrollReveal>
      <ScrollReveal className="graph-frame song-frame">
        <div className="song-layout">
          <div className="song-visual">
            <div className={`vinyl${playing ? ' spinning' : ''}`} aria-hidden="true">
              <div className="vinyl-label">♫</div>
            </div>
            <Polaroid image={photos.song} label="our little moment" className="song-polaroid" />
          </div>
          <div className="song-info">
            <p className="song-caption">{site.songCaption}</p>
            {playing && videoId ? (
              <iframe
                title="Song player"
                src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="video-placeholder">
                <span className="play-icon" aria-hidden="true">▶</span>
                <span>{playing ? "Hmm, that link didn't work. Try another one." : 'The music waits for you below.'}</span>
              </div>
            )}
            <form className="song-form" onSubmit={handleSubmit}>
              <label htmlFor="song-url">Paste an official YouTube link</label>
              <input
                id="song-url"
                name="song-url"
                className="song-input"
                type="url"
                inputMode="url"
                placeholder="https://www.youtube.com/watch?v=…"
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? 'song-url-error' : undefined}
              />
              <button type="submit" className="pill-btn">Play this song ▶</button>
              {invalid && (
                <span id="song-url-error" className="song-error" role="alert">
                  That doesn't look like a YouTube link — try copying it straight from the video page.
                </span>
              )}
            </form>
          </div>
        </div>
      </ScrollReveal>
      <p className="section-note">Nothing plays automatically — you choose when the music starts. ♡</p>
    </section>
  );
}
