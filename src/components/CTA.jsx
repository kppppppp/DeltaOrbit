import React from 'react';
import { ArrowRight, Sparkles, Command } from 'lucide-react';
import { motion } from 'framer-motion';

const CTA = () => {
  const handleLaunchPortal = (e) => {
    e.preventDefault();
    const portal = document.getElementById('contact');
    if (portal) {
      portal.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="cta"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        overflow: 'hidden',
        background: 'transparent',
        padding: '6rem 2rem'
      }}
    >
      {/* Laser horizontal divider accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          width: '80%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, var(--accent-magenta) 50%, transparent 100%)',
          boxShadow: '0 0 10px var(--accent-magenta)'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div 
          className="glass-panel neon-glow-magenta"
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '4rem 3rem',
            background: 'linear-gradient(135deg, rgba(7, 7, 12, 0.65) 0%, rgba(225, 0, 255, 0.02) 100%)',
            borderRadius: '30px',
            border: '1px solid rgba(225, 0, 255, 0.15)',
            boxShadow: '0 0 40px rgba(225, 0, 255, 0.05)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Internal ambient glowing purple orb */}
          <div
            style={{
              position: 'absolute',
              width: '250px',
              height: '250px',
              background: 'radial-gradient(circle, rgba(225, 0, 255, 0.1) 0%, transparent 70%)',
              filter: 'blur(30px)',
              top: '-50px',
              right: '-50px',
              pointerEvents: 'none'
            }}
          />

          <div className="cyber-badge" style={{ borderColor: 'rgba(225, 0, 255, 0.35)', color: 'var(--accent-magenta)', boxShadow: 'inset 0 0 10px rgba(225, 0, 255, 0.05)' }}>
            <Sparkles size={14} style={{ color: 'var(--accent-magenta)' }} />
            <span>ACCELERATION DIRECTIVE</span>
          </div>

          <h2 
            className="gradient-text-white"
            style={{ 
              fontSize: '3rem', 
              fontWeight: 900, 
              lineHeight: '1.1', 
              letterSpacing: '-0.02em',
              maxWidth: '720px'
            }}
          >
            Ready to Upgrade Your <span style={{ background: 'var(--gradient-orbit)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Digital Orbit?</span>
          </h2>

          <p 
            style={{ 
              fontSize: '1.05rem', 
              color: 'var(--text-secondary)', 
              lineHeight: '1.65', 
              maxWidth: '680px',
              margin: '0 auto' 
            }}
          >
            Upload your project parameters to our secure matrix intake portal. Connect with our engineering and growth divisions to map your acceleration blueprints.
          </p>

          <div style={{ marginTop: '1rem' }}>
            <button
              onClick={handleLaunchPortal}
              className="cyber-btn cyber-btn-accent interactive-hover"
              style={{ padding: '1rem 2.5rem', borderRadius: '100px', cursor: 'pointer' }}
            >
              <Command size={16} />
              <span>LAUNCH PORTAL DIRECTIVE</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
