import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const AboutPage = () => (
  <>
    <SEO
      title="About Us | DeltaOrbit Tech & Media"
      description="Learn about DeltaOrbit Tech & Media — our mission, team, values, and what makes us the leading full-service digital agency. Discover our pillars of excellence."
      keywords="About DeltaOrbit, digital agency team, our mission, full-service agency, why choose us"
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
          <span>MISSION LOG</span>
        </div>
        <h1
          className="gradient-text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}
        >
          Who We <span className="gradient-text-cyan">Are</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          A team of digital pioneers fusing technology, creativity and strategy to launch your brand into orbit.
        </p>
      </div>

      <motion.div
        id="about"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <About />
      </motion.div>

      <motion.div
        id="why-us"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      >
        <WhyChooseUs />
      </motion.div>
    </motion.main>
  </>
);

export default AboutPage;
