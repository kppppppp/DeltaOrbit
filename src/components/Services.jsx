import React from 'react';
import { 
  Laptop, Globe, Smartphone, Palette, Code, Film, ShoppingCart, 
  Settings, ArrowRight, CheckCircle, BarChart3, Star, Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const servicesData = [
    {
      id: 'marketing',
      title: 'Digital Marketing',
      isFlagship: true,
      shortDesc: "Data-driven campaigns that put your brand in front of the right people at the right time. We don't just run ads — we build growth engines.",
      icon: <BarChart3 size={36} />,
      glowColor: 'var(--accent-cyan)',
      glowClass: 'neon-glow-cyan',
      subServices: ['Search Engine Optimization (SEO)', 'Meta Ads Suite', 'Google Ads Campaigns', 'Semantic Content Marketing', 'Email Revenue Campaigns'],
      detailedDesc: 'DeltaOrbit engineers modern growth funnels. By merging advanced semantic SEO, precise behavioral ad bidding, and high-frequency content campaigns, we maximize your organic visibility and Return on Ad Spend (ROAS).'
    },
    {
      id: 'webdev',
      title: 'Website Development',
      isFlagship: true,
      shortDesc: 'Fast, responsive, and beautifully designed websites that reflect your brand identity and convert visitors into loyal customers.',
      icon: <Laptop size={36} />,
      glowColor: 'var(--accent-blue)',
      glowClass: 'neon-glow-cyan',
      subServices: ['Custom React/Next.js Build', 'Cinematic Landing Pages', 'Headless CMS Integration', 'Core Web Vitals Optimization'],
      detailedDesc: 'We construct lightweight, ultra-high-speed corporate and product websites using modern web development frameworks. Fully responsive across device viewports, accessible, and structured with SEO semantic hierarchies.'
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      isFlagship: false,
      shortDesc: "Interfaces that don't just look stunning — they feel intuitive. We design digital experiences your users will love and keep coming back to.",
      icon: <Palette size={32} />,
      glowColor: 'var(--accent-purple)',
      glowClass: 'neon-glow-magenta',
      subServices: ['Scientific User Research', 'Interactive Wireframing', 'High-Fidelity Prototyping', 'Scalable Design Systems'],
      detailedDesc: 'Our UI/UX designers employ scientific user research, robust component layout wireframes, and scalable Design Systems to map fluid, high-conversion interfaces.'
    },
    {
      id: 'wordpress',
      title: 'WordPress Development',
      isFlagship: false,
      shortDesc: 'Custom WordPress websites built for speed, security, and scalability. Easy for you to manage, impossible for your competitors to ignore.',
      icon: <Code size={32} />,
      glowColor: 'var(--accent-magenta)',
      glowClass: 'neon-glow-magenta',
      subServices: ['Custom Theme Development', 'Tailor-Made Plugin Builds', 'WooCommerce Configurations', 'Persistent Security Hardening'],
      detailedDesc: 'Tailor-made WordPress architectures engineered from clean, optimized code. No pre-built templates. We develop custom plugins, build WooCommerce e-stores, and provide persistent security audits.'
    },
    {
      id: 'video',
      title: 'Video Production & Media',
      isFlagship: false,
      shortDesc: 'High-quality video content that tells your story, elevates your brand, and drives real engagement on every platform.',
      icon: <Film size={32} />,
      glowColor: 'var(--accent-neon-green)',
      glowClass: 'neon-glow-cyan',
      subServices: ['Cinematic Brand Films', 'Vertical Reels & Shorts', 'Conversion Ad Creatives', 'Motion Graphics Animation'],
      detailedDesc: 'Cinematic creative media campaigns tailored to seize viewers attention. From scriptwriting to final rendering, we engineer scroll-stopping ad creatives, vector motion graphics, and social shorts.'
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Solutions',
      isFlagship: false,
      shortDesc: 'We build online stores that sell. From product pages to secure payment gateways — a seamless shopping experience that maximises conversions.',
      icon: <ShoppingCart size={32} />,
      glowColor: 'var(--accent-cyan)',
      glowClass: 'neon-glow-cyan',
      subServices: ['Shopify Custom Build', 'WooCommerce Stores', 'Custom Headless Storefronts', 'Payment Portal Integrations'],
      detailedDesc: 'We develop secure, responsive digital storefronts configured for heavy traffic. We integrate merchant payment portals, optimized checkout systems, and active conversion tracking.'
    },
    {
      id: 'crm',
      title: 'CRM Software & Automation',
      isFlagship: false,
      shortDesc: 'Custom CRM solutions that streamline your sales pipeline, automate follow-ups, and give your team a 360° view of every customer.',
      icon: <Settings size={32} />,
      glowColor: 'var(--accent-purple)',
      glowClass: 'neon-glow-magenta',
      subServices: ['Custom CRM Engineering', 'Third-Party API Handshakes', 'Workflow Automatons', 'Business Intelligence Dashboards'],
      detailedDesc: 'Unify your business operations under one custom CRM ecosystem. We automate sales follow-ups, program secure API pipelines, and build visual business intelligence dashboards.'
    }
  ];

  const handleLaunchIntake = (e, serviceTitle) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Auto-select the clicked service
    setTimeout(() => {
      const select = document.getElementById('contact-service-select');
      if (select) {
        select.value = serviceTitle;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }, 800);
  };

  return (
    <section
      id="services"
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
            <span>SOLUTIONS INDEX</span>
          </div>
          <h2
            className="gradient-text-white"
            style={{ fontSize: '3rem', lineHeight: '1.1', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}
          >
            What We Do — <span className="gradient-text-cyan">Full-Spectrum Digital Solutions</span>
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '640px', margin: '0 auto' }}>
            Everything your brand needs to scale online. Spaced out sequentially as an interactive, fully detailed capability directory.
          </p>
        </div>

        {/* Scrollable Vertical List Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', marginTop: '2rem' }}>
          {servicesData.map((svc, idx) => {
            const isEven = idx % 2 === 0;
            const isFlagship = svc.isFlagship;

            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: 'spring', stiffness: 50, damping: 15, delay: 0.05 }}
                className={`glass-panel ${svc.glowClass}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(12, 1fr)',
                  gap: '2.5rem',
                  padding: isFlagship ? '3.5rem 3rem' : '3rem 2.5rem',
                  background: isFlagship 
                    ? 'linear-gradient(135deg, rgba(7, 7, 12, 0.7) 0%, rgba(0, 242, 254, 0.02) 100%)' 
                    : 'rgba(7, 7, 12, 0.5)',
                  border: '1px solid rgba(0, 242, 254, 0.2)',
                  borderRadius: '28px',
                  boxShadow: isFlagship ? '0 15px 40px rgba(0, 242, 254, 0.05)' : 'none',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Visual Flagship Header Badge */}
                {isFlagship && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      background: 'rgba(0, 242, 254, 0.08)',
                      border: '1px solid rgba(0, 242, 254, 0.25)',
                      padding: '4px 10px',
                      borderRadius: '100px'
                    }}
                  >
                    <Star size={10} style={{ color: 'var(--accent-cyan)', fill: 'var(--accent-cyan)' }} />
                    <span style={{ fontSize: '0.625rem', fontFamily: 'monospace', color: 'var(--accent-cyan)', fontWeight: 'bold', letterSpacing: '0.08em' }}>
                      FLAGSHIP CAPABILITY
                    </span>
                  </div>
                )}

                {/* Left Block: Identity (5 Columns) */}
                <div 
                  style={{ 
                    gridColumn: 'span 5', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '1.25rem',
                    order: isEven ? 1 : 2
                  }}
                  className="mobile-service-column-identity"
                >
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '16px', 
                    background: 'rgba(255, 255, 255, 0.02)', 
                    border: `1px solid ${isFlagship ? 'rgba(0, 242, 254, 0.2)' : 'rgba(255, 255, 255, 0.05)'}`, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: svc.glowColor || 'var(--accent-cyan)',
                    boxShadow: isFlagship ? '0 0 15px rgba(0, 242, 254, 0.15)' : 'none'
                  }}>
                    {svc.icon}
                  </div>

                  <div>
                    <h3 style={{ fontSize: isFlagship ? '2rem' : '1.75rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                      {svc.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                      {svc.shortDesc}
                    </p>
                  </div>

                  <div>
                    <button
                      onClick={(e) => handleLaunchIntake(e, svc.title)}
                      className="cyber-btn cyber-btn-secondary interactive-hover"
                      style={{ padding: '0.65rem 1.5rem', fontSize: '0.82rem', borderRadius: '100px', cursor: 'pointer' }}
                    >
                      <span>Get Started</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>

                {/* Right Block: Capabilities List (7 Columns) */}
                <div 
                  style={{ 
                    gridColumn: 'span 7', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '1.5rem',
                    order: isEven ? 2 : 1,
                    borderLeft: isEven ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                    borderRight: !isEven ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                    paddingLeft: isEven ? '2.5rem' : '0',
                    paddingRight: !isEven ? '2.5rem' : '0'
                  }}
                  className="mobile-service-column-deliverables"
                >
                  <div>
                    <h4 style={{ fontSize: '0.8rem', color: svc.glowColor || 'var(--accent-cyan)', fontFamily: 'monospace', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                      // STRATEGIC CAPABILITIES
                    </h4>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                      {svc.detailedDesc}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                      // DELIVERABLES AND SERVICES
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {svc.subServices.map((sub, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <CheckCircle size={16} style={{ color: svc.glowColor || 'var(--accent-cyan)', flexShrink: 0 }} />
                          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .glass-panel {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 2rem !important;
          }
          .mobile-service-column-identity {
            grid-column: span 12 !important;
            order: 1 !important;
          }
          .mobile-service-column-deliverables {
            grid-column: span 12 !important;
            order: 2 !important;
            border-left: none !important;
            border-right: none !important;
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
