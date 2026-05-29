import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Quote, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const testimonialsData = [
    {
      quote: "DeltaOrbit completely transformed our online presence. Within 3 months of working with them, our website traffic doubled and our inquiry rate went through the roof. Truly a team that delivers.",
      clientName: "Rohan Sharma",
      designation: "Founder & CEO",
      companyName: "ApexScale Solutions",
      borderGlow: 'rgba(0, 242, 254, 0.35)'
    },
    {
      quote: "Professional, creative, and always on time. The team at DeltaOrbit understood our vision better than we did and turned it into a stunning brand experience. Highly recommended!",
      clientName: "Priya Patel",
      designation: "Chief Marketing Officer",
      companyName: "OmniVibe Media",
      borderGlow: 'rgba(225, 0, 255, 0.35)'
    },
    {
      quote: "Our e-commerce revenue grew by 40% after DeltaOrbit rebuilt our store and ran our ad campaigns. Best investment we've made in our business.",
      clientName: "Vikram Singh",
      designation: "E-Commerce Director",
      companyName: "Heritage Crafts India",
      borderGlow: 'rgba(79, 172, 254, 0.35)'
    }
  ];

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
      }, 5000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isPlaying, testimonialsData.length]);

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  return (
    <section
      id="testimonials"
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
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px' }}>
          <div className="cyber-badge" style={{ marginBottom: '0.75rem' }}>
            <span className="cyber-badge-dot" />
            <span>TESTIMONIALS</span>
          </div>
          <h2
            className="gradient-text-white"
            style={{ fontSize: '3rem', lineHeight: '1.15', fontWeight: 800, marginBottom: '0.75rem' }}
          >
            What Our Clients Say — <span className="gradient-text-cyan">Real Results.</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            We work as an integrated engineering partner to propel business growth.
          </p>
        </div>

        {/* Carousel Slide */}
        <div style={{ position: 'relative', maxWidth: '840px', margin: '0 auto', width: '100%' }}>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.98 }}
              transition={{ duration: 0.35, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="glass-panel"
              style={{
                padding: '3rem',
                background: 'rgba(7, 7, 12, 0.45)',
                border: '1px solid var(--glass-border)',
                borderColor: testimonialsData[activeIndex].borderGlow.replace('0.35', '0.2'),
                borderRadius: '24px',
                boxShadow: `0 10px 35px -10px ${testimonialsData[activeIndex].borderGlow.replace('0.35', '0.05')}`,
                minHeight: '260px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
              className="mobile-testimonial-card"
            >
              <Quote
                size={60}
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  color: testimonialsData[activeIndex].borderGlow.replace('0.35', '0.04'),
                  transform: 'scaleX(-1)'
                }}
              />

              <p
                style={{
                  fontSize: '1.2rem',
                  lineHeight: '1.6',
                  color: 'var(--text-primary)',
                  fontWeight: '500',
                  fontFamily: 'var(--font-display)',
                  marginBottom: '1.75rem',
                  position: 'relative',
                  zIndex: 2
                }}
                className="mobile-testimonial-quote"
              >
                "{testimonialsData[activeIndex].quote}"
              </p>

              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                  paddingTop: '1rem'
                }}
                className="mobile-testimonial-meta"
              >
                <div>
                  <h4 style={{ fontSize: '1.1rem', color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '2px' }}>
                    {testimonialsData[activeIndex].clientName}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {testimonialsData[activeIndex].designation},{' '}
                    <span style={{ color: 'var(--accent-cyan)' }}>{testimonialsData[activeIndex].companyName}</span>
                  </p>
                </div>

                <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-muted)' }} className="desktop-only">
                  SYS.SEC_TESTIMONIAL_0{activeIndex + 1}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', marginTop: '1.75rem' }}>
            <button
              onClick={handlePrev}
              className="glass-panel interactive-hover"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(0, 242, 254, 0.4)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="glass-panel interactive-hover"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '100px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                fontSize: '0.7rem',
                fontFamily: 'monospace',
                color: isPlaying ? 'var(--accent-cyan)' : 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              {isPlaying ? (
                <>
                  <Pause size={10} />
                  <span>AUTOPLAY ON</span>
                </>
              ) : (
                <>
                  <Play size={10} />
                  <span>PAUSED</span>
                </>
              )}
            </button>

            <button
              onClick={handleNext}
              className="glass-panel interactive-hover"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(0, 242, 254, 0.4)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
            >
              <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-testimonial-card {
            padding: 2rem 1.5rem !important;
          }
          .mobile-testimonial-quote {
            font-size: 1rem !important;
            margin-bottom: 1.5rem !important;
          }
          .mobile-testimonial-meta {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 10px;
          }
          .desktop-only {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
