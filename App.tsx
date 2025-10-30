import { Hero } from './components/Hero';
import { InfoSection } from './components/InfoSection';
import { MediaGallery } from './components/MediaGallery';
import { Solutions } from './components/Solutions';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <InfoSection />
      <MediaGallery />
      <Solutions />
      <Footer />
    </div>
  );
}
