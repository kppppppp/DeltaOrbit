import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Zap, BarChart2, Film, Globe } from 'lucide-react';
import StartProject from '../components/StartProject';

/* ─── Project Data ──────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    badge: 'WEB DEVELOPMENT',
    title: 'UrbanNest Real Estate Platform',
    client: 'UrbanNest Realty',
    narrative: {
      problem: 'Their legacy site had 8-second load times, no mobile optimisation, and zero lead capture.',
      solution: 'Built a blazing-fast Next.js headless platform with dynamic property listings, virtual tour embeds, and an AI-powered search filter.',
      result: 'Organic traffic tripled in 3 months; contact-form conversions jumped 4×.',
    },
    metric: '+300% Organic Traffic',
    metricSub: '4× Lead Conversions',
    icon: <Globe size={20} />,
    accentColor: 'var(--accent-cyan)',
    gradientFrom: 'rgba(0,242,254,0.12)',
    gradientTo: 'rgba(0,242,254,0.02)',
    glowClass: 'neon-glow-cyan',
    path: '/contact',
  },
  {
    id: 2,
    badge: 'DIGITAL MARKETING',
    title: 'BoldBrew E-Commerce Scale-Up',
    client: 'BoldBrew Coffee Co.',
    narrative: {
      problem: 'High ad spend with 0.8% ROAS; social channels were stagnant with low engagement.',
      solution: 'Restructured Meta Ads funnels, launched 12 UGC-style short-film creatives, and automated email flows via Klaviyo.',
      result: 'ROAS climbed to 4.1× within 60 days; email revenue grew 68%.',
    },
    metric: '4.1× ROAS',
    metricSub: '+68% Email Revenue',
    icon: <TrendingUp size={20} />,
    accentColor: 'var(--accent-magenta)',
    gradientFrom: 'rgba(180,0,255,0.12)',
    gradientTo: 'rgba(180,0,255,0.02)',
    glowClass: 'neon-glow-magenta',
    path: '/contact',
  },
  {
    id: 3,
    badge: 'UI/UX + APP DEV',
    title: 'PulseTrack Fitness App',
    client: 'PulseTrack Inc.',
    narrative: {
      problem: 'Complex onboarding flow caused 70% drop-off before the first workout.',
      solution: 'Redesigned the full UX with progressive onboarding, gamified streaks, and a custom React Native build with sub-100ms interactions.',
      result: 'Onboarding completion hit 91%; Day-30 retention improved from 18% to 49%.',
    },
    metric: '91% Onboarding Completion',
    metricSub: 'Retention 18% → 49%',
    icon: <Zap size={20} />,
    accentColor: 'var(--accent-neon-green)',
    gradientFrom: 'rgba(57,255,20,0.10)',
    gradientTo: 'rgba(57,255,20,0.02)',
    glowClass: 'neon-glow-cyan',
    path: '/contact',
  },
  {
    id: 4,
    badge: 'VIDEO PRODUCTION',
    title: 'NovaSkin Brand Film',
    client: 'NovaSkin Cosmetics',
    narrative: {
      problem: 'Needed a cinematic brand video to launch a premium skincare line on Instagram Reels and YouTube Shorts.',
      solution: 'Produced a 60-second vertical short film with 4K close-ups, colour-graded editorial look, and custom soundtrack.',
      result: '2.1M views in the first week; 18K new Instagram followers; product sold out in 72 hours.',
    },
    metric: '2.1M Views / Week',
    metricSub: 'Product Sold Out in 72 hrs',
    icon: <Film size={20} />,
    accentColor: 'var(--accent-magenta)',
    gradientFrom: 'rgba(255,0,128,0.10)',
    gradientTo: 'rgba(255,0,128,0.02)',
    glowClass: 'neon-glow-magenta',
    path: '/contact',
  },
  {
    id: 5,
    badge: 'DATA & ANALYTICS',
    title: 'DataSphere BI Dashboard',
    client: 'DataSphere Analytics',
    narrative: {
      problem: 'Executives were drowning in disconnected spreadsheets with no real-time visibility into KPIs.',
      solution: 'Engineered a React + D3.js business intelligence dashboard connected via REST APIs to their existing CRM and ERP.',
      result: 'Decision-cycle time cut by 55%; the CFO called it "the clearest picture we\'ve ever had."',
    },
    metric: '55% Faster Decisions',
    metricSub: 'Real-Time KPI Visibility',
    icon: <BarChart2 size={20} />,
    accentColor: 'var(--accent-cyan)',
    gradientFrom: 'rgba(0,120,255,0.12)',
    gradientTo: 'rgba(0,120,255,0.02)',
    glowClass: 'neon-glow-cyan',
    path: '/contact',
  },
];

/* ─── Client Logos (text-based for now) ─────────────────────── */
const clientNames = ['UrbanNest Realty', 'BoldBrew Co.', 'PulseTrack Inc.', 'NovaSkin', 'DataSphere', 'OrbitX Labs'];

/* ─── Band animation variant ────────────────────────────────── */
const bandVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 16, delay: i * 0.07 },
  }),
};

const PortfolioPage = () => (
  <>
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'relative', width: '100%' }}
    >
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{ padding: '7rem 2rem 4rem', textAlign: 'center' }}>
        <div className="cyber-badge" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          <span className="cyber-badge-dot" />
          <span>PROJECT TELEMETRY</span>
        </div>
        <h1 className="gradient-text-white" style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem' }}>
          Our Work in <span className="gradient-text-fusion">Orbit</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
          Real problems. Real solutions. Measurable results. Here's how we've launched brands into orbit.
        </p>
      </section>

      {/* ── Project Bands ─────────────────────────────────────── */}
      <section style={{ padding: '0 1.5rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={bandVariant}
              className={`glass-panel ${proj.glowClass}`}
              style={{ width: '100%', padding: '3rem', position: 'relative', overflow: 'hidden' }}
            >
              {/* Top: badge + title */}
              <div style={{ marginBottom: '2rem' }}>
                <div className="cyber-badge" style={{ marginBottom: '0.75rem', fontSize: '0.65rem' }}>
                  <span className="cyber-badge-dot" />
                  <span>{proj.badge}</span>
                </div>
                <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.2rem)', fontWeight: 800, color: '#fff', marginBottom: '0.25rem' }}>
                  {proj.title}
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Client: {proj.client}</p>
              </div>

              {/* Two-column: narrative + visual */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'start', flexWrap: 'wrap' }} className="portfolio-grid-col">
                {/* Narrative */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[['Problem', proj.narrative.problem], ['Solution', proj.narrative.solution], ['Result', proj.narrative.result]].map(([label, text]) => (
                    <div key={label}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: proj.accentColor, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
                      <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: '0.2rem' }}>{text}</p>
                    </div>
                  ))}
                </div>

                {/* Visual placeholder + metric */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {/* Placeholder visual */}
                  <div style={{
                    width: '100%',
                    height: '220px',
                    borderRadius: '12px',
                    background: `linear-gradient(135deg, ${proj.gradientFrom}, ${proj.gradientTo})`,
                    border: `1px solid ${proj.accentColor}22`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}>
                    <div style={{ color: proj.accentColor, opacity: 0.7 }}>{proj.icon}</div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', letterSpacing: '0.06em' }}>CASE STUDY VISUAL</span>
                  </div>

                  {/* Metric */}
                  <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.6rem', fontWeight: 900, color: proj.accentColor }}>{proj.metric}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{proj.metricSub}</div>
                  </div>
                </div>
              </div>

              {/* Learn More */}
              <div style={{ marginTop: '2rem' }}>
                <Link
                  to={proj.path}
                  className="cyber-btn cyber-btn-secondary interactive-hover"
                  style={{ padding: '0.55rem 1.4rem', fontSize: '0.85rem', borderRadius: '8px', width: 'fit-content', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  Learn More <ArrowRight size={13} className="overview-arrow" />
                </Link>
              </div>

              {/* Bottom glow line */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '2px', background: `linear-gradient(90deg, transparent, ${proj.accentColor}30, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Client Logos Strip ────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 14 }}
        style={{ padding: '5rem 1.5rem 2rem' }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="cyber-badge" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
            <span className="cyber-badge-dot" />
            <span>TRUSTED BY</span>
          </div>
          <h3 className="gradient-text-white" style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '2rem' }}>Our Clients</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
            {clientNames.map((name) => (
              <div
                key={name}
                className="glass-panel"
                style={{ padding: '0.75rem 1.75rem', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.04em' }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Creative Media Highlights ─────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 50, damping: 14, delay: 0.1 }}
        style={{ padding: '4rem 1.5rem' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="cyber-badge" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              <span className="cyber-badge-dot" />
              <span>CREATIVE STUDIO</span>
            </div>
            <h3 className="gradient-text-white" style={{ fontSize: '1.8rem', fontWeight: 800 }}>
              Creative Media <span className="gradient-text-fusion">Highlights</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Short films, branded visuals, and interactive snippets from our creative studio.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { label: 'Brand Film — NovaSkin', color: 'var(--accent-magenta)', sub: '60s Vertical Short · 2.1M Views' },
              { label: 'Motion Graphics — DataSphere', color: 'var(--accent-cyan)', sub: 'Animated Infographics · Brand Kit' },
              { label: 'Product Reel — BoldBrew', color: 'var(--accent-neon-green)', sub: 'UGC Series · 12 Creatives' },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-panel neon-glow-cyan"
                style={{ padding: '2rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center', minHeight: '180px', justifyContent: 'center' }}
              >
                <Film size={28} style={{ color: item.color }} />
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>{item.label}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Start Your Project CTA ────────────────────────────── */}
      <section style={{ padding: '4rem 1.5rem 6rem' }}>
        <div className="container">
          <StartProject />
        </div>
      </section>
    </motion.main>

    <style>{`
      .glass-panel:hover .overview-arrow {
        transform: translateX(4px);
        color: var(--accent-cyan);
      }
      @media (max-width: 768px) {
        .portfolio-grid-col {
          grid-template-columns: 1fr !important;
        }
      }
    `}</style>
  </>
);

export default PortfolioPage;
