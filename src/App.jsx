import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

import SEO from './components/SEO';
import CustomCursor from './components/CustomCursor';
import CyberCanvas from './components/CyberCanvas';
import AudioAmbience from './components/AudioAmbience';
import DevControlPanel from './components/DevControlPanel';
import Header from './components/Header';
import Footer from './components/Footer';
import IntroPreloader from './components/IntroPreloader';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';

function AppShell() {
  const location = useLocation();

  // Show preloader only once per browser session
  const [isIntroActive, setIsIntroActive] = useState(
    () => !sessionStorage.getItem('delta_intro_done')
  );

  const [scrollWarp, setScrollWarp] = useState(false);
  const [transitionTrigger, setTransitionTrigger] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Developer Control Dashboard Configurations
  const [particleCount, setParticleCount] = useState(220);
  const [particleSpeed, setParticleSpeed] = useState(1.0);
  const [glowOpacity, setGlowOpacity] = useState(0.15);
  const [gridSize, setGridSize] = useState(60);
  const [showGrid, setShowGrid] = useState(true);
  const [audioVolume, setAudioVolume] = useState(0.35);

  const scrollTimeoutRef = useRef(null);
  const prevPath = useRef(location.pathname);

  // Fire audio transition on route change
  useEffect(() => {
    if (prevPath.current !== location.pathname) {
      prevPath.current = location.pathname;
      setTransitionTrigger((prev) => prev + 1);
      // Scroll to top on page change
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname]);

  // Scroll-linked Starfield Warp Acceleration
  useEffect(() => {
    if (isIntroActive) return;
    const handleScrollWarp = () => {
      setScrollWarp(true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => setScrollWarp(false), 300);
    };
    window.addEventListener('scroll', handleScrollWarp);
    return () => {
      window.removeEventListener('scroll', handleScrollWarp);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [isIntroActive]);

  // Show/hide scroll-to-top FAB
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('delta_intro_done', '1');
    setIsIntroActive(false);
  };

  return (
    <>
      {/* Cinematic Glowing Status Preloader */}
      <AnimatePresence>
        {isIntroActive && (
          <IntroPreloader
            key="preloader"
            onComplete={handleIntroComplete}
            volume={audioVolume}
          />
        )}
      </AnimatePresence>

      {/* Trailing Custom Cursor */}
      <CustomCursor />

      {/* 3D Warp Starfield background — always mounted, never unmounts on route change */}
      <CyberCanvas
        particleCount={particleCount}
        particleSpeed={particleSpeed}
        glowOpacity={glowOpacity}
        gridSize={gridSize}
        showGrid={showGrid}
        warpActive={scrollWarp}
      />

      {/* Web Audio Synth & sweeping swoosh trigger */}
      <AudioAmbience volume={audioVolume} transitionTrigger={transitionTrigger} />

      {/* Hidden Dev console settings panel */}
      <DevControlPanel
        particleCount={particleCount}
        setParticleCount={setParticleCount}
        particleSpeed={particleSpeed}
        setParticleSpeed={setParticleSpeed}
        glowOpacity={glowOpacity}
        setGlowOpacity={setGlowOpacity}
        gridSize={gridSize}
        setGridSize={setGridSize}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        audioVolume={audioVolume}
        setAudioVolume={setAudioVolume}
      />

      {/* Glass navigation header */}
      <Header />

      {/* Animated page routes */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Fallback — redirect unknown paths to home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AnimatePresence>

      {/* Footer — always present on every page */}
      <Footer />

      {/* Floating Return to Top FAB */}
      <AnimatePresence>
        {showScrollTop && !isIntroActive && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="glass-panel interactive-hover return-orbit-fab"
            style={{
              position: 'fixed',
              bottom: '80px',
              right: '24px',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--glass-bg)',
              border: '1px solid rgba(0, 242, 254, 0.25)',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.15)',
              color: 'var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 9998,
              outline: 'none',
              transition: 'var(--transition-smooth)'
            }}
            title="Return to Top"
          >
            <ChevronUp size={22} className="chevron-bounce-up-glow" />
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        .chevron-bounce-up-glow {
          transition: var(--transition-fast);
        }
        .return-orbit-fab:hover .chevron-bounce-up-glow {
          animation: bounce-up-key-glow 1.2s infinite ease-in-out;
        }
        @keyframes bounce-up-key-glow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .return-orbit-fab:hover {
          border-color: rgba(0, 242, 254, 0.45) !important;
          box-shadow: 0 0 20px rgba(0, 242, 254, 0.35) !important;
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .return-orbit-fab {
            bottom: 24px !important;
            right: 80px !important;
          }
        }
      `}</style>
    </>
  );
}

function App() {
  return <AppShell />;
}

export default App;
