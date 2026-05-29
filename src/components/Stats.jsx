import React, { useEffect, useState, useRef } from 'react';

const StatCard = ({ targetNum, suffix, label, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;

          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * targetNum));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [targetNum, duration]);

  return (
    <div
      ref={cardRef}
      className="glass-panel stat-card interactive-hover"
      style={{
        padding: '2rem 1.5rem',
        borderRadius: '20px',
        textAlign: 'center',
        background: 'rgba(7, 7, 12, 0.45)',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid var(--glass-border)',
        transition: 'var(--transition-smooth)'
      }}
    >
      {/* Structural coordinate highlights */}
      <div style={{ position: 'absolute', top: '8px', left: '8px', width: '4px', height: '4px', borderTop: '1px solid rgba(255,255,255,0.2)', borderLeft: '1px solid rgba(255,255,255,0.2)' }} />
      <div style={{ position: 'absolute', bottom: '8px', right: '8px', width: '4px', height: '4px', borderBottom: '1px solid rgba(255,255,255,0.2)', borderRight: '1px solid rgba(255,255,255,0.2)' }} />

      <span
        style={{
          fontSize: '3.75rem',
          fontWeight: 900,
          fontFamily: 'var(--font-display)',
          lineHeight: '1',
          letterSpacing: '-0.02em',
          display: 'block'
        }}
        className="gradient-text-white stat-number-glow"
      >
        {count}
        {suffix}
      </span>
      <span
        style={{
          fontSize: '0.85rem',
          fontFamily: 'var(--font-sans)',
          fontWeight: '500',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}
      >
        {label}
      </span>

      <div className="cyber-bar" style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '30%', height: '2px', borderRadius: '100px', transition: 'var(--transition-smooth)' }} />
    </div>
  );
};

const Stats = () => {
  const statsList = [
    { targetNum: 50, suffix: '+', label: 'Happy Clients', glowColor: 'var(--accent-cyan)' },
    { targetNum: 100, suffix: '+', label: 'Projects Delivered', glowColor: 'var(--accent-magenta)' },
    { targetNum: 5, suffix: '+', label: 'Years Experience', glowColor: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta))' },
    { targetNum: 10, suffix: '+', label: 'Services Offered', glowColor: '#fff' }
  ];

  return (
    <section
      id="stats"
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
        
        {/* Subtle coordinate subtitle */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h3 
            style={{ 
              fontSize: '1rem', 
              color: 'var(--text-secondary)', 
              fontFamily: 'var(--font-display)', 
              fontWeight: '500',
              letterSpacing: '0.2em',
              textTransform: 'uppercase'
            }}
          >
            // TELEMETRY METRICS // SCALE DOMINANCE
          </h3>
        </div>

        {/* Grid panel */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '1.5rem' 
          }}
          className="mobile-stats-grid"
        >
          {statsList.map((stat, index) => (
            <StatCard
              key={index}
              targetNum={stat.targetNum}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

      </div>

      <style>{`
        .stat-card:hover {
          transform: translateY(-4px);
        }
        .stat-card:hover .cyber-bar {
          width: 70%;
        }
        .stat-card:nth-child(1):hover {
          border-color: rgba(0, 242, 254, 0.4);
          box-shadow: 0 8px 25px rgba(0, 242, 254, 0.15);
        }
        .stat-card:nth-child(1) .cyber-bar {
          background: var(--accent-cyan);
        }
        .stat-card:nth-child(2):hover {
          border-color: rgba(225, 0, 255, 0.4);
          box-shadow: 0 8px 25px rgba(225, 0, 255, 0.15);
        }
        .stat-card:nth-child(2) .cyber-bar {
          background: var(--accent-magenta);
        }
        .stat-card:nth-child(3):hover {
          border-color: rgba(0, 242, 254, 0.3);
          box-shadow: 0 8px 25px rgba(79, 172, 254, 0.15);
        }
        .stat-card:nth-child(3) .cyber-bar {
          background: linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta));
        }
        .stat-card:nth-child(4):hover {
          border-color: rgba(255, 255, 255, 0.25);
          box-shadow: 0 8px 25px rgba(255, 255, 255, 0.08);
        }
        .stat-card:nth-child(4) .cyber-bar {
          background: #fff;
        }
        .stat-number-glow {
          text-shadow: 0 0 15px rgba(255, 255, 255, 0.05);
        }
        .stat-card:nth-child(1):hover .stat-number-glow {
          text-shadow: 0 0 20px rgba(0, 242, 254, 0.35);
        }
        .stat-card:nth-child(2):hover .stat-number-glow {
          text-shadow: 0 0 20px rgba(225, 0, 255, 0.35);
        }

        @media (max-width: 900px) {
          .mobile-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 500px) {
          .mobile-stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Stats;
