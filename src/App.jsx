import Hero from './components/Hero.jsx';
import WelcomeNote from './components/WelcomeNote.jsx';
import TenThings from './components/TenThings.jsx';
import SorryScenes from './components/SorryScenes.jsx';
import ApologyLetter from './components/ApologyLetter.jsx';
import MemoriesBook from './components/MemoriesBook.jsx';
import PhotoCollage from './components/PhotoCollage.jsx';
import Promises from './components/Promises.jsx';
import SongSection from './components/SongSection.jsx';
import FinalMessage from './components/FinalMessage.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';

const ambientStars = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 43 + 11) % 100}%`,
  top: `${(i * 67 + 3) % 100}%`,
  char: ['✿', '❀', '✿', '♡', '❁', '✿', '★'][i % 7],
  size: 14 + (i % 4) * 8,
  delay: (i % 7) * 0.8
}));

export default function App() {
  return (
    <main className="app-shell">
      <MusicPlayer />
      <div className="ambient" aria-hidden="true">
        {ambientStars.map((s, i) => (
          <span key={i} className="twinkle" style={{ left: s.left, top: s.top, fontSize: s.size, animationDelay: `${s.delay}s` }}>
            {s.char}
          </span>
        ))}
      </div>
      <Hero />
      <WelcomeNote />
      <TenThings />
      <SorryScenes />
      <ApologyLetter />
      <MemoriesBook />
      <PhotoCollage />
      <Promises />
      <SongSection />
      <FinalMessage />
    </main>
  );
}
