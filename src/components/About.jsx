import React, { useState } from 'react';
import { Target, Eye, Lightbulb, Shield, Award, Paintbrush, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission'); // 'mission' or 'values'

  const coreValues = [
    {
      title: 'Innovation',
      desc: "We stay ahead of digital trends so you don't have to.",
      icon: <Lightbulb size={22} style={{ color: 'var(--accent-cyan)' }} />,
      glowColor: 'rgba(0, 242, 254, 0.25)'
    },
    {
      title: 'Transparency',
      desc: 'Clear communication, honest timelines, no hidden costs.',
      icon: <Shield size={22} style={{ color: 'var(--accent-blue)' }} />,
      glowColor: 'rgba(79, 172, 254, 0.25)'
    },
    {
      title: 'Results-First',
      desc: 'Every strategy is tied to measurable business outcomes.',
      icon: <Award size={22} style={{ color: 'var(--accent-purple)' }} />,
      glowColor: 'rgba(127, 0, 255, 0.25)'
    },
    {
      title: 'Creativity',
      desc: 'Bold ideas executed with precision and purpose.',
      icon: <Paintbrush size={22} style={{ color: 'var(--accent-magenta)' }} />,
      glowColor: 'rgba(225, 0, 255, 0.25)'
    },
    {
      title: 'Partnership',
      desc: "Your growth is our growth. We're in this together.",
      icon: <Users size={22} style={{ color: 'var(--accent-neon-green)' }} />,
      glowColor: 'rgba(57, 255, 20, 0.25)'
    }
  ];

  const teamMembers = [
    {
      name: "Alex Mercer",
      role: "Website Development Specialist",
      experience: "5+ Years Exp",
      info: "Architects scalable, high-performance web systems with clean code, robust backend architectures, dynamic API interfaces, and state-of-the-art deployment pipelines.",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&q=80",
      glow: 'rgba(0, 242, 254, 0.35)'
    },
    {
      name: "Elena Rostova",
      role: "App Development Engineer",
      experience: "4+ Years Exp",
      info: "Specializes in building cross-platform native mobile apps with buttery-smooth interfaces, ultra-responsive tactile state management controls, and offline caching structures.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80",
      glow: 'rgba(79, 172, 254, 0.35)'
    },
    {
      name: "Marcus Vance",
      role: "UI/UX Design Director",
      experience: "6+ Years Exp",
      info: "Crafts immersive structural interaction flows, user behavior wireframes, and gorgeous, pixel-perfect design ecosystems ensuring visual-aesthetic dominance.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80",
      glow: 'rgba(225, 0, 255, 0.35)'
    },
    {
      name: "Siddharth Nair",
      role: "WordPress Core Developer",
      experience: "5+ Years Exp",
      info: "Engineers complex customized themes, modular plugin layers, headless decoupled layouts, and high-security transactional configurations for global ecommerce lines.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
      glow: 'rgba(57, 255, 20, 0.35)'
    },
    {
      name: "Kiara Advani",
      role: "DeltaOrbit Media Producer",
      experience: "3+ Years Exp",
      info: "Blends full-spectrum digital campaign visibility frameworks with high-fidelity cinematic content, interactive motion animations, and targeted tracking layouts.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80",
      glow: 'rgba(255, 110, 0, 0.35)'
    },
    {
      name: "Devon Lane",
      role: "CRM Software Architect",
      experience: "7+ Years Exp",
      info: "Designs data integrations, automated company workflow operations pipelines, bespoke business process systems, and client data security dashboards.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80",
      glow: 'rgba(127, 0, 255, 0.35)'
    }
  ];

  return (
    <section
      id="about"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        overflow: 'hidden',
        padding: '5rem 0'
      }}
    >
      <div className="container" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px' }}>
          <div className="cyber-badge" style={{ marginBottom: '0.75rem' }}>
            <span className="cyber-badge-dot" />
            <span>ABOUT US</span>
          </div>
          <h2
            className="gradient-text-white"
            style={{ fontSize: '3rem', lineHeight: '1.15', fontWeight: 800, marginBottom: '0.75rem' }}
          >
            At the Intersection of <span className="gradient-text-cyan">Technology</span> & <span className="gradient-text-orbit">Creativity</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            DeltaOrbit Tech & Media is a results-driven digital agency. We partner with startups, SMEs, and established brands to design, develop, and market digital experiences that leave a lasting impact.
          </p>
        </div>

        {/* Short & Full About Grid */}
        <div className="bento-grid" style={{ marginTop: '0' }}>
          <div 
            className="glass-panel bento-card neon-glow-cyan" 
            style={{ 
              gridColumn: 'span 7', 
              justifyContent: 'center', 
              background: 'rgba(7, 7, 12, 0.45)',
              minHeight: '220px',
              padding: '2rem'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>
              Our Philosophy
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem', fontSize: '0.95rem', lineHeight: '1.5' }}>
              Founded with one mission — to make powerful digital tools accessible to every business — DeltaOrbit has grown into a comprehensive tech powerhouse.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
              Our team of developers, designers, and marketers collaborates seamlessly to deliver solutions that aren't just visually stunning, but strategically built to perform. We amplify stories across every digital platform.
            </p>
          </div>

          <div 
            className="glass-panel bento-card neon-glow-magenta" 
            style={{ 
              gridColumn: 'span 5', 
              justifyContent: 'center', 
              background: 'linear-gradient(135deg, rgba(225, 0, 255, 0.02) 0%, rgba(127, 0, 255, 0.04) 100%)',
              borderColor: 'rgba(225, 0, 255, 0.15)',
              minHeight: '220px',
              padding: '2rem',
              position: 'relative'
            }}
          >
            <p 
              style={{ 
                fontSize: '1.2rem', 
                fontWeight: '500', 
                color: '#fff', 
                lineHeight: '1.5',
                fontStyle: 'italic',
                fontFamily: 'var(--font-display)',
                position: 'relative',
                zIndex: 2
              }}
            >
              "We don't just deliver services — we build digital ecosystems that drive real, measurable growth. From the first pixel to the final campaign click — we handle it all."
            </p>
            <span 
              style={{ 
                display: 'block', 
                marginTop: '1rem', 
                fontSize: '0.8rem', 
                fontFamily: 'monospace', 
                letterSpacing: '0.1em', 
                color: 'var(--accent-magenta)' 
              }}
            >
              // SYSTEM.ORBIT_ECOSYSTEM //
            </span>
          </div>
        </div>

        {/* Tab Selection */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <div 
            className="glass-panel" 
            style={{ 
              display: 'flex', 
              padding: '4px', 
              borderRadius: '100px', 
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}
          >
            <button
              onClick={() => setActiveTab('mission')}
              style={{
                border: 'none',
                background: activeTab === 'mission' ? 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))' : 'transparent',
                color: activeTab === 'mission' ? '#fff' : 'var(--text-secondary)',
                padding: '8px 20px',
                borderRadius: '100px',
                fontSize: '0.85rem',
                fontWeight: '600',
                fontFamily: 'var(--font-display)',
                boxShadow: activeTab === 'mission' ? '0 4px 12px rgba(0, 242, 254, 0.25)' : 'none',
                transition: 'var(--transition-smooth)'
              }}
              className="interactive-hover"
            >
              Mission & Vision
            </button>
            <button
              onClick={() => setActiveTab('values')}
              style={{
                border: 'none',
                background: activeTab === 'values' ? 'linear-gradient(135deg, var(--accent-purple), var(--accent-magenta))' : 'transparent',
                color: activeTab === 'values' ? '#fff' : 'var(--text-secondary)',
                padding: '8px 20px',
                borderRadius: '100px',
                fontSize: '0.85rem',
                fontWeight: '600',
                fontFamily: 'var(--font-display)',
                boxShadow: activeTab === 'values' ? '0 4px 12px rgba(225, 0, 255, 0.25)' : 'none',
                transition: 'var(--transition-smooth)'
              }}
              className="interactive-hover"
            >
              Core Values
            </button>
          </div>

          <div style={{ width: '100%' }}>
            <AnimatePresence mode="wait">
              {activeTab === 'mission' ? (
                <motion.div
                  key="mission-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}
                  className="mobile-stack"
                >
                  <div 
                    className="glass-panel" 
                    style={{ 
                      padding: '1.75rem 2rem', 
                      background: 'rgba(7, 7, 12, 0.3)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      borderRadius: '20px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Target size={20} style={{ color: 'var(--accent-cyan)' }} />
                      <h4 style={{ fontSize: '1.25rem', color: '#fff', fontFamily: 'var(--font-display)' }}>Our Mission</h4>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                      To empower businesses through innovative technology and creative media solutions that fuel growth, build authority, and create lasting digital impact. DeltaOrbit is your one-stop digital growth partner.
                    </p>
                  </div>

                  <div 
                    className="glass-panel" 
                    style={{ 
                      padding: '1.75rem 2rem', 
                      background: 'rgba(7, 7, 12, 0.3)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      borderRadius: '20px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Eye size={20} style={{ color: 'var(--accent-magenta)' }} />
                      <h4 style={{ fontSize: '1.25rem', color: '#fff', fontFamily: 'var(--font-display)' }}>Our Vision</h4>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                      To be the most trusted digital transformation partner for brands across India and beyond, recognized for engineering futuristic, high-performance platforms that future-proof commercial assets.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="values-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}
                  className="mobile-stack"
                >
                  {coreValues.map((val, idx) => (
                    <div
                      key={idx}
                      className="glass-panel interactive-hover"
                      style={{
                        padding: '1.25rem 1rem',
                        background: 'rgba(7, 7, 12, 0.35)',
                        borderRadius: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem',
                        alignItems: 'center',
                        textAlign: 'center',
                        transition: 'var(--transition-smooth)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = val.glowColor.replace('0.25', '0.5');
                        e.currentTarget.style.boxShadow = `0 4px 20px ${val.glowColor}`;
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--glass-border)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'rgba(255, 255, 255, 0.02)',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {val.icon}
                      </div>
                      <h5 style={{ fontSize: '1rem', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: '650' }}>
                        {val.title}
                      </h5>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        {val.desc}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ==================== MEET THE TEAM CAROUSEL SECTION ==================== */}
        <div style={{ marginTop: '2rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Header */}
          <div style={{ marginBottom: '2.5rem', width: '100%', textAlign: 'center' }}>
            <div className="cyber-badge" style={{ marginBottom: '0.5rem', display: 'inline-flex' }}>
              <span className="cyber-badge-dot" style={{ backgroundColor: 'var(--accent-blue)' }} />
              <span>EXPERT SQUAD</span>
            </div>
            <h3 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)' }}>
              Meet the Masters Behind the <span className="gradient-text-orbit">Orbit</span>
            </h3>
          </div>

          {/* Full-width container fitting 3 cards in view side-by-side */}
          <div style={{ width: '100%', position: 'relative' }} className="swiper-multi-card-container">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              slidesPerGroup={1}
              loop={true}
              autoplay={{
                delay: 2800,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1.5,
                  centeredSlides: true,
                },
                900: {
                  slidesPerView: 2,
                  centeredSlides: false,
                },
                1200: {
                  slidesPerView: 3,
                  centeredSlides: false,
                }
              }}
              style={{ width: '100%', padding: '15px 0' }}
            >
              {teamMembers.map((member, i) => (
                <SwiperSlide key={i} style={{ height: 'auto' }}>
                  <motion.div
                    whileHover={{ 
                      y: -10,
                      scale: 1.01,
                      rotateX: 2,
                      rotateY: -2
                    }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="cyber-animated-border-card"
                    style={{
                      position: 'relative',
                      borderRadius: '24px',
                      padding: '2px',
                      overflow: 'hidden',
                      height: '335px', /* Tightened frame layout height to wipe out bottom dead-space */
                      display: 'flex',
                      flexDirection: 'column',
                      cursor: 'grab',
                      perspective: '1200px',
                      '--glow-color': member.glow
                    }}
                  >
                    {/* Infinite Running Border Line Gradient */}
                    <div className="animated-border-line" style={{
                      background: `conic-gradient(from 0deg, transparent 25%, ${member.glow.replace('0.35', '1')} 50%, transparent 75%, ${member.glow.replace('0.35', '1')} 100%)`
                    }} />

                    {/* Content Core Body Mask layer */}
                    <div
                      style={{
                        background: 'rgba(9, 9, 15, 0.95)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '22px',
                        padding: '1.75rem 1.5rem', /* Reduced structural vertical padding */
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        position: 'relative',
                        zIndex: 2,
                      }}
                    >
                      <div style={{
                        position: 'absolute',
                        top: '14px',
                        right: '16px',
                        fontFamily: 'monospace',
                        fontSize: '0.65rem',
                        color: 'rgba(255,255,255,0.15)',
                        letterSpacing: '1px'
                      }}>
                        // NODE_0{i+1}
                      </div>

                      {/* Row container side by side for bigger photo layout alignment */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                        {/* Enlarged Developer Photo Image Wrapper Layout */}
                        <div style={{
                          width: '100px', /* Upgraded size value for visibility */
                          height: '100px',
                          borderRadius: '20px',
                          padding: '2px',
                          background: 'linear-gradient(135deg, rgba(255,255,255,0.18), transparent)',
                          boxShadow: `0 0 20px ${member.glow}`,
                          overflow: 'hidden',
                          flexShrink: 0
                        }}>
                          <img 
                            src={member.image} 
                            alt={member.name} 
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              borderRadius: '18px'
                            }} 
                          />
                        </div>
                        
                        <div>
                          <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#fff', margin: '0 0 0.35rem 0', fontFamily: 'var(--font-display)', lineHeight: '1.2' }}>
                            {member.name}
                          </h4>
                          <span style={{ 
                            fontSize: '0.7rem', 
                            fontFamily: 'monospace', 
                            color: member.glow.replace('0.35', '1'),
                            fontWeight: 'bold',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08rem'
                          }}>
                            {member.experience}
                          </span>
                        </div>
                      </div>

                      <div style={{ 
                        width: '100%', 
                        height: '1px', 
                        background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.01) 100%)',
                        margin: '0.2rem 0'
                      }} />

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <span style={{ 
                          fontSize: '0.95rem', 
                          fontWeight: '650', 
                          color: 'rgba(255, 255, 255, 0.95)',
                          lineHeight: '1.3'
                        }}>
                          {member.role}
                        </span>
                        <p style={{ 
                          fontSize: '0.82rem', 
                          color: 'var(--text-secondary)', 
                          lineHeight: '1.45',
                          margin: 0
                        }}>
                          {member.info}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Carousel and card animation helper styles */}
          <style>{`
            .cyber-animated-border-card:hover {
              box-shadow: 0 20px 40px var(--glow-color);
              transition: box-shadow 0.4s ease-in-out;
            }
            .animated-border-line {
              position: absolute;
              top: -60%;
              left: -60%;
              width: 220%;
              height: 220%;
              animation: rotateBorder 4s linear infinite;
              z-index: 1;
            }
            @keyframes rotateBorder {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
        {/* ======================================================================== */}

      </div>

      <style>{`
        @media (max-width: 900px) {
          .mobile-stack {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;