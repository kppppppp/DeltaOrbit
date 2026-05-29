import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import SiteDirectory from '../components/SiteDirectory';
import StartProject from '../components/StartProject';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const HomePage = () => (
  <>
    <SEO
      title="DeltaOrbit Tech & Media | Digital Marketing, Web & App Development Agency"
      description="DeltaOrbit Tech & Media is a full-service digital agency offering web development, app development, digital marketing, UI/UX, e-commerce, video production, and CRM solutions."
      keywords="Digital marketing agency India, Website development company, App development agency, UI UX design services, E-commerce development, DeltaOrbit Tech & Media"
    />
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ position: 'relative', width: '100%' }}
    >
      <div id="hero">
        <Hero />
      </div>

      <motion.div
        id="stats"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <Stats />
      </motion.div>

      <SiteDirectory />

      {/* Client Telemetry / Stories Section Banner */}
      <div style={{ textAlign: 'center', padding: '6rem 2rem 2rem', position: 'relative', zIndex: 2 }}>
        <div className="cyber-badge" style={{ justifyContent: 'center', marginBottom: '1rem', display: 'inline-flex' }}>
          <span>CLIENT TELEMETRY</span>
        </div>
        <h2
          className="gradient-text-white"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}
        >
          Client <span className="gradient-text-fusion">Stories</span>
        </h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Real results from real brands. Hear directly from our partners who took the leap into orbit.
        </p>
      </div>

      <motion.div
        id="testimonials"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <Testimonials />
      </motion.div>

      <motion.div
        id="faq"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <FAQ />
      </motion.div>
      {/* Start Your Project CTA */}
      <section style={{ padding: '4rem 1.5rem 6rem' }}>
        <div className="container">
          <StartProject />
        </div>
      </section>
    </motion.main>
  </>
);

export default HomePage;
