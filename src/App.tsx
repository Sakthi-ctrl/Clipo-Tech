import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { ClipoFeed, type Clip } from './components/ClipoFeed';
import { FutureRoadmap } from './components/FutureRoadmap';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { CTABanner } from './components/CTABanner';
import { Footer } from './components/Footer';
import './index.css';

function App() {
  const [clips, setClips] = useState<Clip[]>([
    {
      id: '1',
      name: 'Sakthi Demos — Clip 1',
      duration: '50s',
      ago: '6d ago',
      avatar: 'S',
      likesCount: 12,
      liked: false
    },
    {
      id: '2',
      name: 'Sakthi Demos — Clip 2',
      duration: '35s',
      ago: '6d ago',
      avatar: 'S',
      likesCount: 8,
      liked: false
    }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  const handleCapture = () => {
    // Generate new clip ID dynamically based on count
    const nextId = (clips.length + 1).toString();
    const newClip: Clip = {
      id: nextId,
      name: `Sakthi Demos — Clip ${nextId}`,
      duration: '30s',
      ago: 'Just now',
      avatar: 'S',
      likesCount: 0,
      liked: false,
      isNew: true
    };

    setClips((prev) => [newClip, ...prev]);
    setNotification(`Clipo Saved: Clip ${nextId} uploaded to the cloud!`);

    // Reset notification banner after 4 seconds
    setTimeout(() => {
      setNotification(null);
    }, 4000);

    // Remove green background highlight after 2.5 seconds
    setTimeout(() => {
      setClips((prev) =>
        prev.map((c) => (c.id === nextId ? { ...c, isNew: false } : c))
      );
    }, 2500);
  };

  const handleLikeToggle = (id: string) => {
    setClips((prev) =>
      prev.map((clip) => {
        if (clip.id === id) {
          const liked = !clip.liked;
          return {
            ...clip,
            liked,
            likesCount: liked ? clip.likesCount + 1 : clip.likesCount - 1
          };
        }
        return clip;
      })
    );
  };

  const handleDeleteClip = (id: string) => {
    if (window.confirm('Are you sure you want to delete this clip?')) {
      setClips((prev) => prev.filter((clip) => clip.id !== id));
      setNotification('Clip successfully deleted from cloud.');
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <>
      <Navbar />
      <Hero onCapture={handleCapture} clipsCount={clips.length} />
      <TrustBar />
      <Features />
      <HowItWorks />
      <ClipoFeed
        clips={clips}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onLikeToggle={handleLikeToggle}
        onDeleteClip={handleDeleteClip}
      />
      <FutureRoadmap />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />

      {/* Floating interactive notification */}
      {notification && (
        <div className="notification-banner">
          {notification}
        </div>
      )}
    </>
  );
}

export default App;
