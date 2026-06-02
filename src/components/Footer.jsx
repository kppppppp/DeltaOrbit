import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  CheckCircle2,
  Globe,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

 const handleSubscribe = async (e) => {
  e.preventDefault();

  if (!email) return;

  try {
    const response = await fetch(
      'https://formspree.io/f/mqejwvjr',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      }
    );

    if (response.ok) {
      setStatus('success');
      setEmail('');
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    <section
      id="footer"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '75vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
        overflow: 'hidden',
        background: 'transparent',
        padding: '6rem 2rem 3rem'
      }}
    >
      {/* Accent Divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '1px',
          background:
            'linear-gradient(90deg, transparent 0%, var(--accent-cyan) 50%, transparent 100%)',
          boxShadow: '0 0 12px var(--accent-cyan)'
        }}
      />

      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '4rem',
          width: '100%'
        }}
      >
        {/* Top Brand Section */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '760px',
            margin: '0 auto'
          }}
        >
          <div
            className="cyber-badge"
            style={{
              marginBottom: '1rem',
              justifyContent: 'center'
            }}
          >
            <span className="cyber-badge-dot" />
            <span>DIGITAL GROWTH SYSTEM</span>
          </div>

          <h2
            className="gradient-text-white"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 900,
              lineHeight: '1.05',
              marginBottom: '1.25rem',
              letterSpacing: '-0.03em'
            }}
          >
            Delta<span className="gradient-text-cyan">Orbit</span> Tech &
            Media
          </h2>

          <p
            style={{
              maxWidth: '640px',
              margin: '0 auto',
              fontSize: '1rem',
              lineHeight: '1.8',
              color: 'var(--text-secondary)'
            }}
          >
            Powering brands through strategy, design, development,
            and scalable digital experiences built for modern growth.
          </p>
        </div>

        {/* Main Footer Grid */}
        <div
          className="mobile-footer-upper"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '3rem',
            alignItems: 'start'
          }}
        >
          {/* Navigation Columns */}
          <div
            className="mobile-footer-directories"
            style={{
              gridColumn: 'span 8',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem'
            }}
          >
            {/* Company */}
            <div>
              <h4
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--accent-cyan)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  marginBottom: '1.4rem',
                  fontFamily: 'monospace',
                  fontWeight: 'bold'
                }}
              >
                // COMPANY
              </h4>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem'
                }}
              >
                <Link to="/" className="footer-link">
                  01. Home
                </Link>

                <Link to="/about" className="footer-link">
                  02. About Us
                </Link>

                <Link to="/services" className="footer-link">
                  03. Services
                </Link>

                <Link to="/portfolio" className="footer-link">
                  04. Portfolio
                </Link>

                <Link to="/contact" className="footer-link">
                  05. Contact
                </Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--accent-cyan)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  marginBottom: '1.4rem',
                  fontFamily: 'monospace',
                  fontWeight: 'bold'
                }}
              >
                // SERVICES
              </h4>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem'
                }}
              >
                <Link to="/services" className="footer-link">
                  Web Development
                </Link>

                <Link to="/services" className="footer-link">
                  UI/UX Design
                </Link>

                <Link to="/services" className="footer-link">
                  App Development
                </Link>

                <Link to="/services" className="footer-link">
                  Digital Marketing
                </Link>

                <Link to="/services" className="footer-link">
                  SEO Optimization
                </Link>
              </div>
            </div>

            {/* Connect */}
            <div>
              <h4
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--accent-cyan)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  marginBottom: '1.4rem',
                  fontFamily: 'monospace',
                  fontWeight: 'bold'
                }}
              >
                // CONNECT
              </h4>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem'
                }}
              >
                <Link to="/contact" className="footer-link">
                  Get a Quote
                </Link>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  LinkedIn
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  Instagram
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  Facebook
                </a>

                <a
                  href="mailto:hello@deltaorbit.com"
                  className="footer-link"
                >
                  Email Support
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div
            className="mobile-footer-news"
            style={{
              gridColumn: 'span 4'
            }}
          >
            <div
              className="glass-panel"
              style={{
                padding: '2rem',
                borderRadius: '24px',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))'
              }}
            >
              <h4
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--accent-cyan)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  marginBottom: '1rem',
                  fontFamily: 'monospace',
                  fontWeight: 'bold'
                }}
              >
                // NEWSLETTER
              </h4>

              <p
                style={{
                  fontSize: '0.9rem',
                  lineHeight: '1.7',
                  marginBottom: '1.5rem',
                  color: 'var(--text-secondary)'
                }}
              >
                Stay updated with digital insights, agency updates,
                tech trends, and growth strategies.
              </p>

              <AnimatePresence mode="wait">
                {status === 'idle' ? (
                  <motion.form
                    key="newsletter-form"
                    onSubmit={handleSubscribe}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      display: 'flex',
                      position: 'relative'
                    }}
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      style={{
                        width: '100%',
                        padding: '14px 52px 14px 16px',
                        background: 'rgba(255,255,255,0.03)',
                        border:
                          '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '999px',
                        color: '#fff',
                        fontSize: '0.9rem',
                        outline: 'none',
                        transition: 'var(--transition-smooth)'
                      }}
                    />

                    <button
                      type="submit"
                      style={{
                        position: 'absolute',
                        right: '5px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        border: 'none',
                        background:
                          'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow:
                          '0 0 16px rgba(0,242,254,0.25)'
                      }}
                    >
                      <Send size={14} />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="newsletter-success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      color: 'var(--accent-neon-green)',
                      fontSize: '0.88rem',
                      padding: '14px',
                      borderRadius: '999px',
                      border:
                        '1px solid rgba(57,255,20,0.15)',
                      background:
                        'rgba(57,255,20,0.04)'
                    }}
                  >
                    <CheckCircle2 size={16} />
                    <span>Successfully Subscribed</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className="mobile-footer-lower"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '2rem',
            borderTop:
              '1px solid rgba(255,255,255,0.06)',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          {/* Copyright */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.8rem',
              fontSize: '0.82rem',
              color: 'var(--text-muted)'
            }}
          >
            <span>
              © 2025 DeltaOrbit Tech & Media.
            </span>

            <span>•</span>

            <a href="#privacy">Privacy</a>

            <span>•</span>

            <a href="#terms">Terms</a>

            <span>•</span>

            <a href="#cookies">Cookies</a>
          </div>

          {/* Back to top */}
          <Link
            to="/"
            className="glass-panel return-top-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1rem',
              borderRadius: '999px',
              border:
                '1px solid rgba(0,242,254,0.18)',
              color: 'var(--accent-cyan)',
              fontSize: '0.78rem',
              fontFamily: 'monospace',
              transition: 'all 0.3s ease'
            }}
          >
            <ChevronUp
              size={14}
              className="chevron-bounce-up"
            />

            <span>BACK TO TOP</span>
          </Link>

          {/* Socials */}
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              color: 'var(--text-secondary)'
            }}
          >
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="social-anchor"
            >
              LinkedIn
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-anchor"
            >
              Instagram
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="social-anchor"
            >
              Facebook
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="social-anchor"
            >
              <Globe size={18} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link {
          color: var(--text-secondary);
          text-decoration: none;
          transition: var(--transition-fast);
          font-size: 0.92rem;
        }

        .footer-link:hover {
          color: var(--accent-cyan);
          transform: translateX(4px);
        }

        .social-anchor {
          transition: var(--transition-fast);
        }

        .social-anchor:hover {
          color: var(--accent-cyan);
          transform: translateY(-2px);
        }

        .return-top-btn:hover {
          border-color: rgba(0,242,254,0.4) !important;
          box-shadow:
            0 0 18px rgba(0,242,254,0.18) !important;
          transform: translateY(-2px);
        }

        .return-top-btn:hover .chevron-bounce-up {
          animation: bounce-up 1s infinite;
        }

        @keyframes bounce-up {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-4px);
          }
        }

        @media (max-width: 900px) {
          .mobile-footer-upper {
            grid-template-columns: 1fr !important;
          }

          .mobile-footer-directories {
            grid-column: span 12 !important;
            grid-template-columns: repeat(2, 1fr) !important;
          }

          .mobile-footer-news {
            grid-column: span 12 !important;
          }
        }

        @media (max-width: 640px) {
          .mobile-footer-directories {
            grid-template-columns: 1fr !important;
          }

          .mobile-footer-lower {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Footer;