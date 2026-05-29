import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2, Globe, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle', 'success'

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('success');
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  const triggerDevPanel = (e) => {
    e.preventDefault();
    window.dispatchEvent(new KeyboardEvent('keydown', {
      ctrlKey: true,
      shiftKey: true,
      key: 'd',
      bubbles: true
    }));
  };

  return (
    <section
      id="footer"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
        overflow: 'hidden',
        background: 'transparent',
        padding: '0 2rem'
      }}
    >
      {/* Laser horizontal accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, var(--accent-cyan) 50%, transparent 100%)',
          boxShadow: '0 0 12px var(--accent-cyan)'
        }}
      />

      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', width: '100%' }}>
        
        {/* Upper Brand Info & Cinematic Mission Statement */}
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <div className="cyber-badge" style={{ marginBottom: '0.75rem', justifyContent: 'center' }}>
            <span className="cyber-badge-dot" />
            <span>ORBIT RESOLUTION</span>
          </div>
          <h2 className="gradient-text-white" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: '1.1', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Delta<span className="gradient-text-cyan">Orbit</span> Tech & Media
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.65', maxWidth: '640px', margin: '0 auto' }}>
            Fusing scientific technology, pixel design layouts, and performance digital strategies to elevate your brand into lightspeed channels. Your vision, our persistent orbit.
          </p>
        </div>

        {/* Middle Footer Grid: Links & Newsletter */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(12, 1fr)', 
            gap: '3rem',
            alignItems: 'start'
          }}
          className="mobile-footer-upper"
        >
          {/* Sitemaps Directory Links */}
          <div 
            style={{ 
              gridColumn: 'span 8',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem'
            }}
            className="mobile-footer-directories"
          >
            {/* System Navigation Directory */}
            <div>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.25rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
                // SYSTEM NAV
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
                <Link to="/" style={{ color: 'var(--text-secondary)' }} className="footer-link">01. Space Vector</Link>
                <Link to="/about" style={{ color: 'var(--text-secondary)' }} className="footer-link">02. Mission Log</Link>
                <Link to="/" style={{ color: 'var(--text-secondary)' }} className="footer-link">03. Telemetry Metrics</Link>
                <Link to="/about" style={{ color: 'var(--text-secondary)' }} className="footer-link">05. Choice Pillars</Link>
              </div>
            </div>

            {/* Capability Index Directory */}
            <div>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.25rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
                // SERVICES CAP
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
                <Link to="/services" style={{ color: 'var(--text-secondary)' }} className="footer-link">Bento Solutions</Link>
                <Link to="/services" style={{ color: 'var(--text-secondary)' }} className="footer-link">Milestone Timeline</Link>
                <Link to="/portfolio" style={{ color: 'var(--text-secondary)' }} className="footer-link">Client Telemetry</Link>
                <Link to="/portfolio" style={{ color: 'var(--text-secondary)' }} className="footer-link">Inquiry FAQs</Link>
              </div>
            </div>

            {/* Channels & Connect Directory */}
            <div>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.25rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
                // CHANNELS CONNECT
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
                <Link to="/contact" style={{ color: 'var(--text-secondary)' }} className="footer-link">Contact Intake</Link>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} className="footer-link">LinkedIn Signal</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} className="footer-link">Instagram Portal</a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} className="footer-link">Facebook Grid</a>
              </div>
            </div>
          </div>

          {/* Futuristic Newsletter Box */}
          <div style={{ gridColumn: 'span 4' }} className="mobile-footer-news">
            <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
              // TECH INTEL SUITE
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
              Unleash digital acceleration inside your inbox. Subscribe to our free monthly intelligence releases.
            </p>

            <AnimatePresence mode="wait">
              {status === 'idle' ? (
                <motion.form
                  key="news-form"
                  onSubmit={handleSubscribe}
                  style={{ display: 'flex', position: 'relative' }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email command"
                    required
                    style={{
                      width: '100%',
                      padding: '10px 48px 10px 14px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '100px',
                      color: '#fff',
                      fontSize: '0.82rem',
                      outline: 'none',
                      transition: 'var(--transition-smooth)'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.06)'}
                  />
                  <button
                    type="submit"
                    style={{
                      position: 'absolute',
                      right: '4px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      border: 'none',
                      background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <Send size={12} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="news-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    color: 'var(--accent-neon-green)',
                    fontSize: '0.82rem',
                    fontFamily: 'monospace',
                    padding: '10px 14px',
                    border: '1px solid rgba(57, 255, 20, 0.15)',
                    background: 'rgba(57, 255, 20, 0.03)',
                    borderRadius: '100px'
                  }}
                >
                  <CheckCircle2 size={14} />
                  <span>SUBSCRIBED FOR FREE</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Lower Footer (Copyright, Socials, Dev Anchor) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            paddingTop: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
          className="mobile-footer-lower"
        >
          {/* Copyright, incorporating secret Dev Panel trigger */}
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>© 2025 DeltaOrbit Tech & Media. All rights reserved. | </span>
            <a href="#privacy" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
            <span> | </span>
            <a href="#terms" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Terms of Service</a>
            {/* Secret developer console trigger orb */}
            <span
              onClick={triggerDevPanel}
              className="interactive-hover"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: '10px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'rgba(0, 242, 254, 0.25)',
                border: '1.5px solid var(--accent-cyan)',
                cursor: 'pointer',
                boxShadow: '0 0 6px var(--accent-cyan)',
                opacity: 0.5,
                transition: 'var(--transition-fast)'
              }}
              title="Telemetry Console Override"
            />
          </div>

          {/* Return to Top Link */}
          <Link
            to="/"
            className="glass-panel return-orbit-btn interactive-hover"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '100px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(0, 242, 254, 0.2)',
              color: 'var(--accent-cyan)',
              fontSize: '0.72rem',
              fontFamily: 'monospace',
              cursor: 'pointer',
              outline: 'none',
              boxShadow: '0 0 10px rgba(0, 242, 254, 0.05)',
              transition: 'all 0.3s ease'
            }}
          >
            <ChevronUp size={12} className="chevron-bounce-up" />
            <span>RETURN TO ORBIT [01]</span>
          </Link>

          {/* Social Network Signals */}
          <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-anchor">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-anchor">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-anchor">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-anchor"><Globe size={18} /></a>
          </div>

        </div>

      </div>

      <style>{`
        .footer-link {
          text-decoration: none;
          transition: var(--transition-fast);
        }
        .footer-link:hover {
          color: var(--accent-cyan) !important;
          transform: translateX(4px);
        }
        .social-anchor {
          transition: var(--transition-fast);
        }
        .social-anchor:hover {
          color: var(--accent-cyan) !important;
          transform: translateY(-2px);
        }
        .return-orbit-btn:hover {
          border-color: rgba(0, 242, 254, 0.45) !important;
          box-shadow: 0 0 15px rgba(0, 242, 254, 0.2) !important;
          transform: translateY(-1px);
        }
        .return-orbit-btn:hover .chevron-bounce-up {
          animation: bounce-up-pulse 1.2s infinite ease-in-out;
        }
        @keyframes bounce-up-pulse {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @media (max-width: 900px) {
          .mobile-footer-upper {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .mobile-footer-directories {
            grid-column: span 12 !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1rem !important;
          }
          .mobile-footer-news {
            grid-column: span 12 !important;
            max-width: 100%;
          }
        }
        @media (max-width: 600px) {
          .mobile-footer-directories {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .mobile-footer-lower {
            flex-direction: column-reverse !important;
            text-align: center;
            align-items: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Footer;
