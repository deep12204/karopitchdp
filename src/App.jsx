import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import AmbientBackground from './components/AmbientBackground';
import GhostCursor from './components/unique/GhostCursor';
import KineticMarquee from './components/unique/KineticMarquee';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import WhoCanApply from './components/WhoCanApply';
import Investors from './components/Investors';
import FeaturedStartups from './components/FeaturedStartups';
import AboutKaroStartup from './components/AboutKaroStartup';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" setLoading={setLoading} />}
      </AnimatePresence>
      <AmbientBackground />
      <GhostCursor />
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease-in', pointerEvents: loading ? 'none' : 'auto', position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Hero />
        <KineticMarquee text="Scale Your Dreams • Pitch to India's Best • Join the Elite" speed={25} />
        <About />
        <HowItWorks />
        <KineticMarquee text="Curated Events • Exclusive Networking • Fast-Track Funding" speed={20} reverse={true} color="var(--accent)" />
        <WhoCanApply />
        <Investors />
        <FeaturedStartups />
        <AboutKaroStartup />
        <CTASection />
        <Footer />
      </div>
    </>
  );
}

export default App;
