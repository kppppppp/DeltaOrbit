import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Info, Layers, Star, Compass, ArrowRight, Code, TrendingUp, Globe, Palette, Building, ShoppingCart, Activity } from 'lucide-react';

const coordinates = [
  {
    id: 'about',
    coordNum: '01',
    badge: '// MISSION LOG',
    title: 'About Us',
    description: 'A team of digital pioneers fusing advanced technology, creative designs, and performance media strategy to launch brands into orbit.',
    icon: <Info size={18} style={{ color: 'var(--accent-cyan)' }} />, // small styled icon
    largeIcon: <Info size={140} />, // large backdrop icon
    route: '/about',
    color: '#00f2fe', // Cyan Accent
    frequency: 329.63, // E4
    glowClass: 'glow-cyan'
  },
  {
    id: 'services',
    coordNum: '02',
    badge: '// BENTO SOLUTIONS',
    title: 'Services',
    description: 'From custom React/Next.js frameworks and headless e‑commerce stores to targeted data‑driven ad bidding and cinematic vertical short films.',
    icon: <Layers size={18} style={{ color: 'var(--accent-blue)' }} />, // small styled icon
    largeIcon: <Layers size={140} />, // large backdrop icon
    route: '/services',
    color: '#e100ff', // Magenta Accent
    frequency: 392.00, // G4
    glowClass: 'glow-magenta'
  },
  {
    id: 'why-us',
    coordNum: '03',
    badge: '// STABILITY PILLARS',
    title: 'Why Choose Us',
    description: 'Discover the core pillars that anchor our brand authority, built upon results‑driven engineering, direct communication, and transparent pipelines.',
    icon: <Star size={18} style={{ color: 'var(--accent-purple)' }} />, // small styled icon
    largeIcon: <Star size={140} />, // large backdrop icon
    route: '/about', // Navigates to About page which hosts the Why Choose Us timeline
    color: '#4facfe', // Blue Accent
    frequency: 440.00, // A4
    glowClass: 'glow-blue'
  },
  {
    id: 'portfolio',
    coordNum: '04',
    badge: '// PROJECT TELEMETRY',
    title: 'Portfolio',
    description: 'A stellar showcase of high‑performance custom applications, interactive scientific charts, and high‑ROI multi‑channel campaign case studies.',
    icon: <Compass size={18} style={{ color: 'var(--accent-magenta)' }} />, // small styled icon
    largeIcon: <Compass size={140} />, // large backdrop icon
    route: '/portfolio',
    color: '#e100ff', // Magenta Accent
    frequency: 523.25, // C5
    glowClass: 'glow-magenta'
  }
];

const SiteDirectory = () => {
  // Web Audio Synth chime sweep for premium hover feedback
  const playHoverChime = (freq) => {
    // Only synthesize when global audio state is active
    if (window.delta_audio_enabled === false) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      // Deep space smooth sine wave
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Low-pass filter to create a warm, non-harsh futuristic chime
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(850, ctx.currentTime);

      // Smooth click-free envelope (rapid 15ms attack, gradual 350ms decay)
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc.start();
      osc.stop(ctx.currentTime + 0.40);
    } catch (e) {
      console.warn("Chime AudioContext error: ", e);
    }
  };

  return (
    <section className="ed-section directory-section" style={{ position: 'relative', width: '100%', padding: '8rem 2rem 5rem' }}>
      {/* Editorial Title Banner */}
      <div style={{ textAlign: 'center', marginBottom: '6rem', position: 'relative', zIndex: 2 }}>
        <div className="cyber-badge" style={{ justifyContent: 'center', marginBottom: '1.25rem', display: 'inline-flex' }}>
          <span className="cyber-badge-dot" />
          <span>PORTAL NAVIGATION</span>
        </div>
        <h2
          className="gradient-text-white"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}
        >
          Core <span className="gradient-text-fusion">Navigation</span>
        </h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Synchronize with our core agency operations. Launch the desired digital coordinate vector below.
        </p>
      </div>

      {/* Grid-Free Vertical Stack */}
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '5rem', // Spacious stack spacing
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}
      >
        {coordinates.map((coord, index) => {
          const SmallIcon = coord.icon;
    const LargeIcon = coord.largeIcon;

          return (
            <motion.div
              key={coord.id}
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ type: 'spring', stiffness: 50, damping: 15 }}
              onMouseEnter={() => playHoverChime(coord.frequency)}
              className={`directory-card-wrapper ${coord.glowClass}`}
              style={{
                width: '100%',
                maxWidth: '1400px', // Increased width for a larger card
                position: 'relative'
              }}
            >
              <Link 
                to={coord.route}
                className="glass-panel directory-card-inner"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '4rem 4.5rem', // Larger padding for spacious card appearance
                  borderRadius: '24px',
                  background: 'rgba(7, 7, 12, 0.45)', // Cinematic Glassmorphism background
                  border: '1px solid rgba(255, 255, 255, 0.05)', // Translucent border
                  backdropFilter: 'blur(24px)', // Deep blur
                  WebkitBackdropFilter: 'blur(24px)',
                  position: 'relative',
                  overflow: 'hidden',
                  width: '100%',
                  textDecoration: 'none',
                  transition: 'border-color 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                {/* Giant Technical Backdrop Icon for 3D Coordinate Depth */}
                <div 
                  className="card-backdrop-icon-wrapper"
                  style={{
                    position: 'absolute',
                    right: '-40px',
                    bottom: '-40px',
                    zIndex: 0,
                    opacity: 0.03, // Ultra-low opacity
                    color: coord.color,
                    pointerEvents: 'none',
                    transform: 'rotate(-12deg) scale(2.2)',
                    transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {LargeIcon}
                </div>

                {/* Card Content Layer */}
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  {/* Cyber Badge Section */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div 
                      className="cyber-badge" 
                      style={{ 
                        background: 'rgba(255, 255, 255, 0.02)', 
                        borderColor: 'rgba(255, 255, 255, 0.05)',
                        color: coord.color
                      }}
                    >
                      <span 
                        className="cyber-badge-dot" 
                        style={{ 
                          background: coord.color, 
                          boxShadow: `0 0 6px ${coord.color}`,
                          animation: 'pulse-glow 2.5s infinite' 
                        }} 
                      />
                      <span style={{ fontSize: '0.68rem', letterSpacing: '0.12em' }}>{coord.badge}</span>
                    </div>

{SmallIcon}
                  </div>

                  {/* Header & Title */}
                  <h3 
                    style={{ 
                      fontSize: '2.2rem', 
                      fontWeight: '800', 
                      marginBottom: '1rem', 
                      letterSpacing: '-0.02em',
                      color: 'var(--text-primary)'
                    }}
                  >
                    {coord.title}
                  </h3>

                  {/* Descriptive Copy */}
                  <p 
                    style={{ 
                      fontSize: '1.1rem', 
                      lineHeight: '1.7', 
                      color: 'var(--text-secondary)', 
                      maxWidth: '620px', 
                      marginBottom: coord.id === 'services' ? '1.5rem' : '2.5rem' 
                    }}
                  >
                    {coord.description}
                  </p>

                  {coord.id === 'services' && (
                    <div 
                      style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
                        gap: '1.5rem', 
                        marginBottom: '2.5rem',
                        marginTop: '1.5rem',
                        width: '100%'
                      }}
                    >
                      {/* Card 1: Digital Marketing */}
                      <div 
                        className="service-subcard"
                        style={{
                          background: 'rgba(11, 15, 25, 0.65)',
                          border: '1px solid rgba(255, 255, 255, 0.03)',
                          borderRadius: '16px',
                          padding: '2.25rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.25rem',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      >
                        <div style={{ 
                          width: '42px', 
                          height: '42px', 
                          borderRadius: '10px', 
                          background: 'rgba(0, 242, 254, 0.06)', 
                          border: '1px solid rgba(0, 242, 254, 0.25)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: 'var(--accent-cyan)'
                        }}>
                          <TrendingUp size={20} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
                            Digital Marketing
                          </h4>
                          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                            Data-driven campaigns that put your brand in front of the right audience. We build high-ROI engines to drive growth and organic search rankings.
                          </p>
                        </div>
                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                          Learn more <ArrowRight size={14} className="subcard-arrow" />
                        </div>
                      </div>

                      {/* Card 2: Website Development */}
                      <div 
                        className="service-subcard"
                        style={{
                          background: 'rgba(11, 15, 25, 0.65)',
                          border: '1px solid rgba(255, 255, 255, 0.03)',
                          borderRadius: '16px',
                          padding: '2.25rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.25rem',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      >
                        <div style={{ 
                          width: '42px', 
                          height: '42px', 
                          borderRadius: '10px', 
                          background: 'rgba(0, 242, 254, 0.06)', 
                          border: '1px solid rgba(0, 242, 254, 0.25)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: 'var(--accent-cyan)'
                        }}>
                          <Code size={20} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
                            Website Development
                          </h4>
                          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                            We build fully responsive, lightning-fast static and dynamic web systems. Clean code guarantees smooth performance and user satisfaction.
                          </p>
                        </div>
                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                          Learn more <ArrowRight size={14} className="subcard-arrow" />
                        </div>
                      </div>

                      {/* Card 3: UI/UX Design */}
                      <div 
                        className="service-subcard"
                        style={{
                          background: 'rgba(11, 15, 25, 0.65)',
                          border: '1px solid rgba(255, 255, 255, 0.03)',
                          borderRadius: '16px',
                          padding: '2.25rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.25rem',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      >
                        <div style={{ 
                          width: '42px', 
                          height: '42px', 
                          borderRadius: '10px', 
                          background: 'rgba(0, 242, 254, 0.06)', 
                          border: '1px solid rgba(0, 242, 254, 0.25)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: 'var(--accent-cyan)'
                        }}>
                          <Palette size={20} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
                            UI/UX Design
                          </h4>
                          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                            Interfaces that don't just look stunning — they feel intuitive. We design digital experiences your users will love and keep coming back to.
                          </p>
                        </div>
                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                          Learn more <ArrowRight size={14} className="subcard-arrow" />
                        </div>
                      </div>
                    </div>
                  )}

                  {coord.id === 'portfolio' && (
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                          gap: '1.5rem',
                          marginBottom: '2.5rem',
                          marginTop: '1.5rem',
                          width: '100%'
                        }}
                      >
                        {/* Card 1: UrbanNest Real Estate Platform */}
                        <div className="service-subcard" style={{
                          background: 'rgba(11, 15, 25, 0.65)',
                          border: '1px solid rgba(255, 255, 255, 0.03)',
                          borderRadius: '16px',
                          padding: '2.25rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.25rem',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}>
                          <div style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '10px',
                            background: 'rgba(0, 242, 254, 0.06)',
                            border: '1px solid rgba(0, 242, 254, 0.25)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-cyan)'
                          }}>
                            <Building size={20} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
                              UrbanNest Real Estate Platform
                            </h4>
                            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                              A high‑performance web app for real‑estate listings, interactive maps, and client management.
                            </p>
                          </div>
                          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                            Learn more <ArrowRight size={14} className="subcard-arrow" />
                          </div>
                        </div>

                        {/* Card 2: BoldBrew E-Commerce Scale-Up */}
                        <div className="service-subcard" style={{
                          background: 'rgba(11, 15, 25, 0.65)',
                          border: '1px solid rgba(255, 255, 255, 0.03)',
                          borderRadius: '16px',
                          padding: '2.25rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.25rem',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}>
                          <div style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '10px',
                            background: 'rgba(0, 242, 254, 0.06)',
                            border: '1px solid rgba(0, 242, 254, 0.25)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-cyan)'
                          }}>
                            <ShoppingCart size={20} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
                              BoldBrew E‑Commerce Scale‑Up
                            </h4>
                            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                              Scalable online store platform with advanced analytics, dynamic product feeds, and fast checkout.
                            </p>
                          </div>
                          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                            Learn more <ArrowRight size={14} className="subcard-arrow" />
                          </div>
                        </div>

                        {/* Card 3: PulseTrack Fitness App */}
                        <div className="service-subcard" style={{
                          background: 'rgba(11, 15, 25, 0.65)',
                          border: '1px solid rgba(255, 255, 255, 0.03)',
                          borderRadius: '16px',
                          padding: '2.25rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.25rem',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}>
                          <div style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '10px',
                            background: 'rgba(0, 242, 254, 0.06)',
                            border: '1px solid rgba(0, 242, 254, 0.25)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-cyan)'
                          }}>
                            <Activity size={20} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
                              PulseTrack Fitness App
                            </h4>
                            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                              Mobile fitness tracking platform with real‑time analytics, social challenges, and personalized workouts.
                            </p>
                          </div>
                          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                            Learn more <ArrowRight size={14} className="subcard-arrow" />
                          </div>
                        </div>
                      </div>
                    )}

                  <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center' }}>
                    <span 
                      className="directory-cta-text"
                      style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        fontFamily: 'var(--font-display)', 
                        fontWeight: '700', 
                        fontSize: '0.88rem', 
                        letterSpacing: '0.08em', 
                        textTransform: 'uppercase', 
                        color: coord.color,
                        transition: 'letter-spacing 0.3s ease'
                      }}
                    >
                      Learn More
                      <motion.span
                        className="cta-arrow-icon"
                        style={{ display: 'inline-flex', alignItems: 'center' }}
                        variants={{
                          hover: { x: 6 }
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                      >
                        <ArrowRight size={15} strokeWidth={2.5} />
                      </motion.span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Styled Neon Glow Coordinates */}
      <style>{`
        /* Dynamic border and box shadow glow effects */
        .directory-card-wrapper {
          border-radius: 24px;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .glow-cyan:hover .directory-card-inner {
          border-color: rgba(0, 242, 254, 0.35) !important;
          box-shadow: 0 0 35px rgba(0, 242, 254, 0.08), inset 0 0 20px rgba(0, 242, 254, 0.03) !important;
        }
        
        .glow-magenta:hover .directory-card-inner {
          border-color: rgba(225, 0, 255, 0.35) !important;
          box-shadow: 0 0 35px rgba(225, 0, 255, 0.08), inset 0 0 20px rgba(225, 0, 255, 0.03) !important;
        }
        
        .glow-blue:hover .directory-card-inner {
          border-color: rgba(79, 172, 254, 0.35) !important;
          box-shadow: 0 0 35px rgba(79, 172, 254, 0.08), inset 0 0 20px rgba(79, 172, 254, 0.03) !important;
        }

        /* 3D Parallax Rotation Vector hover effect */
        .directory-card-wrapper:hover .card-backdrop-icon-wrapper {
          transform: rotate(-8deg) scale(2.35) !important;
          opacity: 0.06 !important;
        }

        /* Expand letter spacing slightly on hover */
        .directory-card-wrapper:hover .directory-cta-text {
          letter-spacing: 0.12em !important;
        }

        /* Lift card slightly on hover */
        .directory-card-wrapper:hover {
          transform: translateY(-4px);
        }

        /* Hover animation triggers for the nested ArrowRight */
        .directory-card-wrapper:hover .cta-arrow-icon {
          transform: translateX(6px) !important;
        }

        /* Service Subcard Interactive Hover Animations */
        .service-subcard {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        
        .service-subcard:hover {
          background: rgba(11, 15, 25, 0.95) !important;
          border-color: rgba(0, 242, 254, 0.35) !important;
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 15px 35px rgba(0, 242, 254, 0.1) !important;
        }
        
        .service-subcard:hover .subcard-arrow {
          transform: translateX(4px) !important;
        }
        
        .subcard-arrow {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        @media (max-width: 768px) {
          .directory-card-inner {
            padding: 2rem 2rem !important;
          }
          .directory-section {
            padding: 5rem 1.25rem 3rem !important;
          }
          .directory-card-inner h3 {
            font-size: 1.8rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default SiteDirectory;
