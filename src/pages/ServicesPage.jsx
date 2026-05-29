import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Services from '../components/Services';
import Process from '../components/Process';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const ServicesPage = () => (
  <>
    <SEO
      title="Services | DeltaOrbit Tech & Media"
      description="Explore DeltaOrbit's full suite of digital services — web development, app development, digital marketing, UI/UX design, e-commerce, CRM, and video production."
      keywords="web development services, app development, digital marketing, UI UX design, e-commerce solutions, CRM development, video production agency"
    />
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ position: 'relative', width: '100%', paddingTop: '100px' }}
    >
      {/* Page Hero Banner */}
      <div style={{ textAlign: 'center', padding: '4rem 2rem 2rem', position: 'relative', zIndex: 2 }}>
        <div className="cyber-badge" style={{ justifyContent: 'center', marginBottom: '1rem', display: 'inline-flex' }}>
          <span className="cyber-badge-dot" />
          <span>BENTO SERVICES</span>
        </div>
        <h1
          className="gradient-text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}
        >
          What We <span className="gradient-text-orbit">Build</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          From pixel-perfect interfaces to high-converting campaigns — a complete arsenal of digital capabilities.
        </p>
      </div>

      <div id="services">
        <Services />
      </div>

      <motion.div
        id="process"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <Process />
      </motion.div>
    </motion.main>
  </>
);

export default ServicesPage;
