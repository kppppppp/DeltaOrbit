import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Orbit } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home',         path: '/' },
    { label: 'About Us',     path: '/about' },
    { label: 'Services',     path: '/services' },
    { label: 'Portfolio',    path: '/portfolio' },
    { label: 'Contact',      path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 48px)',
        maxWidth: '1200px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        borderRadius: '16px',
        zIndex: 999,
        background: 'rgba(7, 7, 12, 0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        transition: 'var(--transition-smooth)'
      }}
    >
      {/* Brand Logo */}
      <Link
        to="/"
        onClick={() => setMobileMenuOpen(false)}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '800', fontSize: '1.25rem' }}
      >
        <div style={{ display: 'flex', position: 'relative' }}>
          <Orbit
            size={22}
            className="logo-core"
            style={{
              color: 'var(--accent-cyan)',
              animation: 'spin 12s linear infinite'
            }}
          />
          <span
            className="logo-ring"
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              border: '1.5px dashed var(--accent-magenta)',
              borderRadius: '50%',
              transform: 'scale(1.4) rotate(45deg)',
              boxShadow: '0 0 10px rgba(225, 0, 255, 0.25)',
              animation: 'spin-reverse 15s linear infinite'
            }}
          />
        </div>
        <span className="gradient-text-white" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}>
          Delta<span style={{ color: 'var(--accent-cyan)' }}>Orbit</span>
        </span>
      </Link>

      {/* Desktop Nav */}
      <nav style={{ display: 'flex', gap: '1.75rem', height: '100%', alignItems: 'center' }} className="desktop-nav">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              fontSize: '0.85rem',
              fontWeight: '500',
              color: isActive(link.path) ? 'var(--text-primary)' : 'var(--text-secondary)',
              position: 'relative',
              padding: '6px 0',
              transition: 'var(--transition-fast)'
            }}
            className="hover-underline-anim"
          >
            {link.label}
            {isActive(link.path) && (
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta))',
                  borderRadius: '100px',
                  boxShadow: '0 0 8px var(--accent-cyan)'
                }}
              />
            )}
          </Link>
        ))}
      </nav>

      {/* CTA Button */}
      <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center' }}>
        <Link
          to="/contact"
          className="cyber-btn cyber-btn-primary"
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.82rem', borderRadius: '8px' }}
        >
          Start Your Project
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="mobile-toggle"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          display: 'none',
          padding: '4px'
        }}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="glass-panel mobile-nav-panel"
          style={{
            position: 'fixed',
            top: '80px',
            left: 0,
            width: '100%',
            background: 'rgba(5, 5, 10, 0.96)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            zIndex: 998,
            boxShadow: '0 20px 40px rgba(0,0,0,0.8)'
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '1.05rem',
                fontWeight: '600',
                color: isActive(link.path) ? 'var(--accent-cyan)' : 'var(--text-primary)',
                padding: '6px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'block'
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="cyber-btn cyber-btn-primary"
            style={{ width: '100%', marginTop: '1rem', textAlign: 'center', justifyContent: 'center' }}
          >
            Start Your Project
          </Link>
        </div>
      )}

      <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          100% { transform: scale(1.4) rotate(-315deg); }
        }
        .logo-core {
          transition: transform 0.3s ease;
        }
        header:hover .logo-core {
          color: var(--accent-magenta) !important;
        }
        .hover-underline-anim:hover {
          color: var(--text-primary) !important;
        }
        @media (max-width: 820px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
