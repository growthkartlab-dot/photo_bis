import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhySoraDe from './components/WhySoraDe';
import HowItWorks from './components/HowItWorks';
import Gallery from './components/Gallery';
import Packages from './components/Packages';
import Events from './components/Events';
import Reviews from './components/Reviews';
import InstagramFeed from './components/InstagramFeed';
import LocationFAQ from './components/LocationFAQ';
import Booking from './components/Booking';
import Footer from './components/Footer';
import PhotoboothApp from './components/PhotoboothApp';

export default function App() {
  const [isStudioOpen, setIsStudioOpen] = useState(false);

  // Prevent scrolling on the main page when the studio is open
  useEffect(() => {
    if (isStudioOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isStudioOpen]);

  return (
    <div className="min-h-screen bg-sora-cream selection:bg-sora-rose selection:text-white font-sans overflow-x-hidden">
      <Navbar onOpenStudio={() => setIsStudioOpen(true)} />
      
      <main>
        <Hero onOpenStudio={() => setIsStudioOpen(true)} />
        <WhySoraDe />
        <HowItWorks />
        <Gallery />
        <Packages />
        <Events />
        <Reviews />
        <InstagramFeed />
        <LocationFAQ />
        <Booking />
      </main>

      <Footer />

      {/* Photobooth Application Canvas Overlay */}
      {isStudioOpen && (
        <PhotoboothApp onClose={() => setIsStudioOpen(false)} />
      )}
    </div>
  );
}
