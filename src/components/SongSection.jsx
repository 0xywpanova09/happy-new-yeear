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
  const videoId = extractYouTubeId(site.songUrl);

  return (
    <section id="song" className="section song" aria-label="Play the song">
      <ScrollReveal>
        <SectionHeading eyebrow="one song, one memory">Play the Song</SectionHeading>
      </ScrollReveal>
      <ScrollReveal className="song-stage">
        <div className="vinyl spinning" aria-hidden="true">
          <div className="vinyl-label">
            <img src={photos.song} alt="" />
          </div>
        </div>
        <Polaroid image={photos.song} label="our little moment" className="song-polaroid" />
        {videoId && (
          <iframe
            title="Song player"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </ScrollReveal>
      <p className="section-note">{site.songCaption} ♡</p>
    </section>
  );
}
