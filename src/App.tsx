import { useEffect, useState } from 'react';
import Lenis from 'lenis';

import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Marquee from './components/sections/Marquee';
import FeaturedDrop from './components/sections/FeaturedDrop';
import CollectionGrid from './components/sections/CollectionGrid';
import Lookbook from './components/sections/Lookbook';
import BrandStatement from './components/sections/BrandStatement';
import MaterialsCraft from './components/sections/MaterialsCraft';
import SocialProof from './components/sections/SocialProof';
import Newsletter from './components/sections/Newsletter';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ease-out
      touchMultiplier: 2,
    });

    // We use standard requestAnimationFrame for Lenis loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#FF0000] selection:text-white">
      {/* Global Grain Texture */}
      <div className="bg-noise" />

      {/* Global Custom Cursor */}
     <div className="hidden md:block">
        <Cursor />
     </div>

      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Main Content - conditionally animate in or just keep behind loader */}
      <div 
        className="w-full relative z-10" 
        style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease-out' }}
      >
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <FeaturedDrop />
          <CollectionGrid />
          <Lookbook />
          <BrandStatement />
          <MaterialsCraft />
          <SocialProof />
          <Newsletter />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
