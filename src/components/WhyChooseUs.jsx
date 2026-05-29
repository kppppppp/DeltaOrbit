import React from 'react';
import { Layers, Lightbulb, Compass, Zap, Flame, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
  const chooseUsData = [
    {
      num: '01',
      title: 'One Agency. Everything You Need.',
      desc: 'DeltaOrbit brings every digital capability under one roof, ensuring cohesive strategy and faster execution. No vendor fragmentation, just unified growth.',
      icon: <Layers size={22} style={{ color: 'var(--accent-cyan)' }} />,
      glowClass: 'neon-glow-cyan'
    },
    {
      num: '02',
      title: 'Strategy Before Execution',
      desc: 'We start with "what works." Every project begins with a deep dive into your business goals, behavioral target audiences, and technical audits before a single line of code is written.',
      icon: <Compass size={22} style={{ color: 'var(--accent-blue)' }} />,
      glowClass: 'neon-glow-cyan'
    },
    {
      num: '03',
      title: 'Transparent Processes',
      desc: "You'll always know what's happening, when, and why. We believe in direct engineering transparency, robust communications, and distinct weekly milestone deliverables.",
      icon: <Lightbulb size={22} style={{ color: 'var(--accent-purple)' }} />,
      glowClass: 'neon-glow-magenta'
    },
    {
      num: '04',
      title: 'Built for Results',
      desc: "A beautiful website that doesn't convert is just art. Our entire development, design, and marketing systems are scientific tools engineered for lead capture and financial scaling.",
      icon: <Zap size={22} style={{ color: 'var(--accent-magenta)' }} />,
      glowClass: 'neon-glow-magenta'
    },
    {
      num: '05',
      title: 'Dedicated Support, Always',
      desc: 'We provide persistent optimization, security hardening, and structural maintenance support so your brand assets keep evolving alongside browser technologies.',
      icon: <Flame size={22} style={{ color: 'var(--accent-neon-green)' }} />,
      glowClass: 'neon-glow-cyan'
    }
  ];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="why-us"
      style={{
        position: 'relative',
        width: '100%',
        zIndex: 2,
        overflow: 'hidden',
        background: 'transparent',
        padding: '8rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div className="cyber-badge" style={{ marginBottom: '0.6rem', justifyContent: 'center' }}>
            <span className="cyber-badge-dot" />
            <span>WHY DELTAORBIT</span>
          </div>
          <h2
            className="gradient-text-white"
            style={{ fontSize: '3rem', lineHeight: '1.1', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}
          >
            One Agency. <span className="gradient-text-cyan">Unlimited Possibilities.</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '600px', margin: '0 auto' }}>
            The digital world is crowded. Here is how we construct stable digital vectors to guide our partners to their target orbits.
          </p>
        </div>

        {/* Cinematic Alternating Scroll Timeline */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '4rem', marginTop: '2rem' }}>
          
          {/* Vertical timeline center line (hidden on mobile) */}
          <div
            className="desktop-only"
            style={{
              position: 'absolute',
              left: '50%',
              top: '40px',
              bottom: '40px',
              width: '1px',
              background: 'linear-gradient(180deg, rgba(0, 242, 254, 0.05) 0%, rgba(0, 242, 254, 0.3) 50%, rgba(225, 0, 255, 0.05) 100%)',
              transform: 'translateX(-50%)',
              pointerEvents: 'none',
              zIndex: 0
            }}
          />

          {chooseUsData.map((item, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: isEven ? 'flex-start' : 'flex-end',
                  alignItems: 'center',
                  width: '100%',
                  position: 'relative',
                  zIndex: 1
                }}
              >
                {/* Timeline Center Node (hidden on mobile) */}
                <div
                  className="desktop-only"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(7, 7, 12, 0.95)',
                    border: `1.5px solid ${isEven ? 'var(--accent-cyan)' : 'var(--accent-magenta)'}`,
                    boxShadow: `0 0 10px ${isEven ? 'rgba(0, 242, 254, 0.3)' : 'rgba(225, 0, 255, 0.3)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'monospace',
                    fontSize: '0.68rem',
                    color: '#fff',
                    fontWeight: 'bold'
                  }}
                >
                  {item.num}
                </div>

                {/* Step Card (Occupies 46% width on desktop to align left/right of center line) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                  onMouseMove={handleMouseMove}
                  className={`glass-panel bento-card ${item.glowClass} why-card`}
                  style={{
                    width: '46%',
                    padding: '2.5rem',
                    background: 'rgba(7, 7, 12, 0.45)',
                    minHeight: '210px',
                    border: '1px solid var(--glass-border)',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden'
                  }}
                >
                  {/* Glowing Spotlight Overlay */}
                  <div className="why-spotlight" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

                  <div style={{ zIndex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                      <div style={{ 
                        width: '44px', 
                        height: '44px', 
                        borderRadius: '10px', 
                        background: 'rgba(255, 255, 255, 0.02)', 
                        border: '1px solid rgba(255, 255, 255, 0.05)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        {item.icon}
                      </div>
                      <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: isEven ? 'var(--accent-cyan)' : 'var(--accent-magenta)', fontWeight: 'bold', letterSpacing: '0.05em' }}>
                        // STRATEGIC PROCESS {item.num}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.01em' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}

        </div>

        {/* Dedicated "Ready to Upgrade" Viewport Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          className="glass-panel neon-glow-cyan"
          style={{
            maxWidth: '900px',
            margin: '6rem auto 0 auto',
            padding: '4rem 3rem',
            background: 'linear-gradient(135deg, rgba(7, 7, 12, 0.6) 0%, rgba(0, 242, 254, 0.02) 100%)',
            borderColor: 'rgba(0, 242, 254, 0.18)',
            boxShadow: '0 0 35px rgba(0, 242, 254, 0.05)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            borderRadius: '28px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle inside glowing orb */}
          <div
            style={{
              position: 'absolute',
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, transparent 70%)',
              filter: 'blur(30px)',
              top: '-30px',
              right: '-30px',
              pointerEvents: 'none'
            }}
          />

          <div className="cyber-badge">
            <span className="cyber-badge-dot" />
            <span>ACCELERATION TELEMETRY</span>
          </div>

          <h3 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', lineHeight: '1.15' }}>
            Ready to Upgrade Your <br /><span className="gradient-text-cyan">Digital Trajectory?</span>
          </h3>
          
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.65' }}>
            Let's craft a bespoke cybernetic scaling framework for your brand today. Tap the directive below to launch the lead intake database.
          </p>

          <button
            onClick={handleScrollToContact}
            className="cyber-btn cyber-btn-primary interactive-hover"
            style={{ fontSize: '0.88rem', padding: '10px 24px', borderRadius: '100px', marginTop: '0.5rem', cursor: 'pointer' }}
          >
            <span>Start Your Project</span>
            <ArrowRight size={14} />
          </button>
        </motion.div>

      </div>

      <style>{`
        .why-card {
          position: relative;
        }
        .why-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(400px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255, 255, 255, 0.04), transparent 50%);
          z-index: 1;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .why-card:hover::before {
          opacity: 1;
        }
        .why-card:hover {
          border-color: rgba(0, 242, 254, 0.35) !important;
          box-shadow: 0 12px 25px rgba(0, 242, 254, 0.08) !important;
          transform: translateY(-4px) scale(1.01);
        }

        @media (max-width: 900px) {
          .desktop-only {
            display: none !important;
          }
          .why-card {
            width: 100% !important;
            padding: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;
