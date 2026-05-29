import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * StartProject component – a premium CTA section used on the portfolio page.
 * Mirrors the visual language of other glass‑morphism components with subtle neon glow.
 */
const StartProject = () => {
  const handleClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="start-project"
      style={{
        margin: '5rem 0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <motion.div
        className="glass-panel"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          maxWidth: '960px',
          width: '100%',
          padding: '3rem 2rem',
          background: 'rgba(7, 7, 12, 0.6)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '24px',
          boxShadow: '0 0 30px rgba(0,0,0,0.4)',
          textAlign: 'center',
        }}
      >
        <div className="cyber-badge" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem',
          color: 'var(--accent-cyan)',
          border: '1px solid rgba(0,255,255,0.25)',
          borderRadius: '12px',
          padding: '0.25rem 0.75rem',
          background: 'rgba(0,255,255,0.05)',
        }}>
          <Sparkles size={14} />
          <span>LET'S LAUNCH</span>
        </div>
        <h2
          className="gradient-text-white"
          style={{
            fontSize: '2.8rem',
            fontWeight: 900,
            lineHeight: 1.2,
            marginBottom: '1rem',
          }}
        >
          Ready to Ignite Your Next Digital Venture?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '720px', margin: '0 auto' }}>
          Partner with DeltaOrbit to transform ideas into high‑performance, future‑ready experiences. Our crew of engineers, designers, and growth hackers stand by to craft your custom orbit.
        </p>
      <Link
        to="/contact"
        className="cyber-btn cyber-btn-primary"
        style={{
          marginTop: '2rem',
          padding: '1rem 2rem',
          borderRadius: '999px',
          fontSize: '1rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <ArrowRight size={16} />
        Start Your Project
      </Link>
      </motion.div>
    </section>
  );
};

export default StartProject;
