import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, Sparkles, Terminal } from 'lucide-react';

const Hero = () => {
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const subTitleRef = useRef(null);
  const ctaRef = useRef(null);
  const locatorRef = useRef(null);

  // 1. Trigger GSAP Reveal Animations on Mount
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

    tl.fromTo(badgeRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, delay: 0.2 })
      .fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, '-=0.9')
      .fromTo(subTitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '-=0.9')
      .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.9')
      .fromTo(locatorRef.current, { opacity: 0 }, { opacity: 1 }, '-=0.4');
  }, []);

  const handleScrollTo = (e, sectionId) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '80px 24px 40px 24px',
        textAlign: 'center',
        zIndex: 2,
        overflow: 'hidden'
      }}
    >
      {/* 1. Coordinate Grid Laser Line Background */}
      <div className="grid-bg-overlay" />

      {/* Cyber Orb background glow */}
      <div 
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '610px',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, rgba(225, 0, 255, 0.04) 50%, transparent 100%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div style={{ maxWidth: '960px', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '1.75rem', alignItems: 'center' }}>
        
        {/* Trust badge */}
        <div 
          ref={badgeRef} 
          style={{ 
          display: 'inline-flex',
           marginTop: '40px',
            marginBottom: '0px'
            }}
            >
          <div className="cyber-badge neon-glow-cyan">
            <span className="cyber-badge-dot" />
            <Sparkles size={12} style={{ color: 'var(--accent-cyan)' }} />
            <span>Trusted by 50+ brands across industries</span>
          </div>
        </div>

        {/* Main Headline */}
        <h1
          ref={titleRef}
          className="gradient-text-white"
          style={{
            fontSize: '5.10rem',
            lineHeight: '1.08',
            letterSpacing: '-0.035em',
            fontFamily: 'var(--font-display)',
            fontWeight: 900
          }}
        >
          We Build Brands That<br />
          <span className="flow-gradient-text">Move</span>,{' '}
          <span className="flow-gradient-text">Scale</span>{' '}
          & <span className="flow-gradient-text">Dominate</span>
        </h1>

        {/* Sub headline */}
        <p
          ref={subTitleRef}
          style={{
            maxWidth: '780px',
            fontSize: '1.25rem',
            lineHeight: '1.65',
            color: 'var(--text-secondary)',
            fontWeight: '400',
            margin: '0.5rem auto 1.5rem auto'
          }}
        >
          DeltaOrbit Tech & Media is a full‑service digital agency powering businesses with cutting‑edge technology, bold creative, and data‑driven marketing - all under one orbit.
        </p>

        {/* Call to Actions */}
        <div 
          ref={ctaRef} 
          style={{ 
            display: 'flex', 
            gap: '1.25rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap' 
          }}
        >
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="cyber-btn cyber-btn-primary neon-glow-cyan"
            style={{ minWidth: '180px' }}
          >
            Start Your Project
          </a>
          <a
            href="#services"
            onClick={(e) => handleScrollTo(e, 'services')}
            className="cyber-btn cyber-btn-secondary"
            style={{ minWidth: '180px' }}
          >
            Explore Our Services
          </a>
        </div>

      </div>

      {/* Floating coordinates indicator (Bottom Scroll) */}
      <div 
        ref={locatorRef} 
        style={{ 
          marginTop: 'auto', 
          paddingTop: '3rem',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '8px', 
          zIndex: 2 
        }}
      >
        <span 
          style={{ 
            fontFamily: 'monospace', 
            fontSize: '0.75rem', 
            color: 'var(--text-muted)', 
            letterSpacing: '0.15em',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Terminal size={12} style={{ color: 'var(--accent-cyan)' }} />
          SYSTEM.ORBIT_LOCATOR // ACTIVE
        </span>
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, 'about')}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(255, 255, 255, 0.02)',
            boxShadow: 'inset 0 0 10px rgba(255, 255, 255, 0.02)',
            animation: 'bounce-indicator 2s infinite ease-in-out'
          }}
          className="interactive-hover"
        >
          <ChevronDown size={18} style={{ color: 'var(--accent-cyan)' }} />
        </a>
      </div>

      <style>{`
        @keyframes bounce-indicator {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); border-color: rgba(0, 242, 254, 0.3); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
