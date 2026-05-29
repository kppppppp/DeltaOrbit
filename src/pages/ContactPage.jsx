import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import CTA from '../components/CTA';
import Contact from '../components/Contact';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const ContactPage = () => (
  <>
    <SEO
      title="Contact Us | DeltaOrbit Tech & Media"
      description="Ready to launch your digital project? Get in touch with DeltaOrbit Tech & Media today. Let's build something extraordinary together."
      keywords="contact DeltaOrbit, start a project, digital agency contact, hire digital agency, web development inquiry"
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
          <span>PROJECT PORTAL</span>
        </div>
        <h1
          className="gradient-text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}
        >
          Start Your <span className="gradient-text-cyan">Project</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Have a vision? Let's talk. We're ready to turn your ideas into a high-performance digital reality.
        </p>
      </div>

      <motion.div
        id="cta"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <CTA />
      </motion.div>

      <motion.div
        id="contact"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <Contact />
      </motion.div>
    </motion.main>
  </>
);

export default ContactPage;
