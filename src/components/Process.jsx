import React from 'react';
import { Search, Compass, Terminal, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProcessCard = ({ stepNum, title, desc, icon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15, type: 'spring', damping: 20 }}
      className="glass-panel process-card interactive-hover"
      style={{
        flex: 1,
        padding: '2rem 1.5rem',
        background: 'rgba(7, 7, 12, 0.45)',
        borderRadius: '24px',
        border: '1px solid var(--glass-border)',
        transition: 'var(--transition-smooth)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minHeight: '260px'
      }}
    >
      {/* Step index badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: 'var(--accent-cyan)',
            fontWeight: '600',
            letterSpacing: '0.1em'
          }}
        >
          // PHASE {stepNum}
        </span>
      </div>

      <div>
        <h3
          style={{
            fontSize: '1.25rem',
            color: '#fff',
            fontFamily: 'var(--font-display)',
            fontWeight: '700',
            marginBottom: '0.5rem'
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
          {desc}
        </p>
      </div>

      {/* Decorative technical coordinates */}
      <div style={{ marginTop: 'auto', fontFamily: 'monospace', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
        SYS.STATE_0{stepNum}_ACTIVE
      </div>
    </motion.div>
  );
};

const Process = () => {
  const steps = [
    {
      stepNum: '01',
      title: 'Discovery & Strategy',
      desc: 'We dive deep into your business goals, target audience, and competition to establish a solid strategic foundation.',
      icon: <Search size={18} style={{ color: 'var(--accent-cyan)' }} />
    },
    {
      stepNum: '02',
      title: 'Design & Plan',
      desc: 'Our creative team crafts highly interactive prototypes, wireframes, and design specs to map your brand experience.',
      icon: <Compass size={18} style={{ color: 'var(--accent-blue)' }} />
    },
    {
      stepNum: '03',
      title: 'Build & Execute',
      desc: 'Our developers and marketers assemble your digital framework, coding for speed, responsive indexing, and sales.',
      icon: <Terminal size={18} style={{ color: 'var(--accent-purple)' }} />
    },
    {
      stepNum: '04',
      title: 'Launch & Optimize',
      desc: 'We go live, coordinate real-time tracking, analyze metrics, and run continuous campaigns to scale growth.',
      icon: <ShieldCheck size={18} style={{ color: 'var(--accent-magenta)' }} />
    }
  ];

  return (
    <section
      id="process"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px' }}>
          <div className="cyber-badge" style={{ marginBottom: '0.75rem' }}>
            <span className="cyber-badge-dot" />
            <span>METHODOLOGY</span>
          </div>
          <h2
            className="gradient-text-white"
            style={{ fontSize: '3rem', lineHeight: '1.15', fontWeight: 800, marginBottom: '0.75rem' }}
          >
            How We Work — <span className="gradient-text-cyan">A Proven 4-Step Pipeline</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            We take your strategic concepts and scale them into high-converting, robust digital ecosystems.
          </p>
        </div>

        {/* Horizontal Timeline Track */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '1.25rem', 
            width: '100%', 
            position: 'relative' 
          }}
          className="mobile-stack"
        >
          {/* Laser horizontal connecting rail in the background */}
          <div
            style={{
              position: 'absolute',
              left: '50px',
              right: '50px',
              top: '40px',
              height: '1px',
              background: 'linear-gradient(90deg, var(--accent-cyan) 0%, rgba(225,0,255,0.25) 70%, transparent 100%)',
              zIndex: 0
            }}
            className="desktop-only"
          />

          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <ProcessCard
                stepNum={step.stepNum}
                title={step.title}
                desc={step.desc}
                icon={step.icon}
                index={idx}
              />
              {/* Optional connector arrow for desktop */}
              {idx < steps.length - 1 && (
                <div 
                  className="desktop-only"
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    color: 'rgba(255,255,255,0.06)',
                    zIndex: 2 
                  }}
                >
                  <ArrowRight size={16} style={{ color: 'rgba(0, 242, 254, 0.2)' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      </div>

      <style>{`
        .process-card:hover {
          border-color: rgba(0, 242, 254, 0.3) !important;
          box-shadow: 0 10px 30px rgba(0, 242, 254, 0.08) !important;
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  );
};

export default Process;
