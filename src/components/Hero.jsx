import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, Sparkles, Terminal } from 'lucide-react';

const METABALLS = [
  { size: 280, color: 'rgba(0, 242, 254, 0.85)', anim: 'metaFloat1', duration: '18s' },
  { size: 220, color: 'rgba(127, 0, 255, 0.80)', anim: 'metaFloat2', duration: '22s' },
  { size: 300, color: 'rgba(225, 0, 255, 0.70)', anim: 'metaFloat3', duration: '20s' },
  { size: 180, color: 'rgba(79, 172, 254, 0.75)', anim: 'metaFloat4', duration: '16s' },
  { size: 240, color: 'rgba(0, 242, 254, 0.65)', anim: 'metaFloat5', duration: '24s' },
  { size: 160, color: 'rgba(225, 0, 255, 0.80)', anim: 'metaFloat6', duration: '14s' },
];

const Hero = () => {
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const subTitleRef = useRef(null);
  const ctaRef = useRef(null);
  const locatorRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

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

  // Parallax mouse movement
  useEffect(() => {
    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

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
      {/* ═══ Metaball Animated Background ═══ */}
      {/* The blur+contrast on this container creates the organic blob-merge effect */}
      <div
        style={{
          position: 'absolute',
          inset: '-20%',
          width: '140%',
          height: '140%',
          filter: 'blur(40px) contrast(12)',
          background: 'rgba(3, 3, 10, 1)',
          pointerEvents: 'none',
          zIndex: 0,
          transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        {METABALLS.map((ball, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${ball.size}px`,
              height: `${ball.size}px`,
              borderRadius: '50%',
              background: ball.color,
              animation: `${ball.anim} ${ball.duration} ease-in-out infinite`,
              mixBlendMode: 'screen',
            }}
          />
        ))}
      </div>

      {/* Gradient overlay for text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 80% 70% at 50% 45%, transparent 0%, rgba(3, 3, 10, 0.8) 70%),
            linear-gradient(180deg, rgba(3, 3, 10, 0.6) 0%, transparent 30%, transparent 70%, rgba(3, 3, 10, 0.9) 100%)
          `,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Coordinate Grid Laser Line Background */}
      <div className="grid-bg-overlay" style={{ zIndex: 1 }} />

      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 3,
        display: 'flex',
        flexDirection: 'column',
        gap: '1.75rem',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0, 0, 0, 0.45)',
        padding: '2rem',
        borderRadius: '0',
      }}>

        
        {/* Trust badge */}
        <div 
          ref={badgeRef} 
          style={{ 
            display: 'inline-flex',
         marginTop: window.innerWidth <= 768 ? '300px' : '0px',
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
            fontSize: '5.20rem',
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
          zIndex: 3 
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

        /* ═══ Metaball Float Paths ═══ */
        @keyframes metaFloat1 {
          0%   { top: 10%; left: 15%; transform: scale(1); }
          25%  { top: 35%; left: 60%; transform: scale(1.2); }
          50%  { top: 65%; left: 40%; transform: scale(0.9); }
          75%  { top: 25%; left: 75%; transform: scale(1.1); }
          100% { top: 10%; left: 15%; transform: scale(1); }
        }

        @keyframes metaFloat2 {
          0%   { top: 60%; left: 70%; transform: scale(1); }
          25%  { top: 20%; left: 30%; transform: scale(1.15); }
          50%  { top: 40%; left: 55%; transform: scale(0.85); }
          75%  { top: 70%; left: 20%; transform: scale(1.1); }
          100% { top: 60%; left: 70%; transform: scale(1); }
        }

        @keyframes metaFloat3 {
          0%   { top: 30%; left: 45%; transform: scale(1.1); }
          25%  { top: 55%; left: 15%; transform: scale(0.9); }
          50%  { top: 15%; left: 65%; transform: scale(1.2); }
          75%  { top: 50%; left: 80%; transform: scale(0.95); }
          100% { top: 30%; left: 45%; transform: scale(1.1); }
        }

        @keyframes metaFloat4 {
          0%   { top: 70%; left: 25%; transform: scale(1); }
          25%  { top: 45%; left: 50%; transform: scale(1.3); }
          50%  { top: 20%; left: 75%; transform: scale(0.8); }
          75%  { top: 55%; left: 40%; transform: scale(1.15); }
          100% { top: 70%; left: 25%; transform: scale(1); }
        }

        @keyframes metaFloat5 {
          0%   { top: 50%; left: 80%; transform: scale(0.9); }
          25%  { top: 15%; left: 45%; transform: scale(1.1); }
          50%  { top: 60%; left: 20%; transform: scale(1.25); }
          75%  { top: 30%; left: 60%; transform: scale(0.85); }
          100% { top: 50%; left: 80%; transform: scale(0.9); }
        }

        @keyframes metaFloat6 {
          0%   { top: 20%; left: 85%; transform: scale(1); }
          25%  { top: 65%; left: 55%; transform: scale(1.2); }
          50%  { top: 45%; left: 10%; transform: scale(0.9); }
          75%  { top: 10%; left: 40%; transform: scale(1.15); }
          100% { top: 20%; left: 85%; transform: scale(1); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
