import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div
      className="glass-panel faq-card"
      style={{
        marginBottom: '0.75rem',
        borderRadius: '16px',
        overflow: 'hidden',
        background: isOpen ? 'rgba(7, 7, 12, 0.6)' : 'rgba(7, 7, 12, 0.35)',
        border: '1px solid var(--glass-border)',
        borderColor: isOpen ? 'rgba(0, 242, 254, 0.3)' : 'var(--glass-border)',
        boxShadow: isOpen ? '0 6px 20px rgba(0, 242, 254, 0.04)' : 'none',
        transition: 'var(--transition-smooth)'
      }}
    >
      <button
        onClick={onToggle}
        className="faq-header"
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          padding: '1.25rem 1.75rem',
          background: 'transparent',
          border: 'none',
          textAlign: 'left',
          color: '#fff',
          cursor: 'pointer',
          outline: 'none'
        }}
      >
        <span 
          style={{ 
            fontSize: '1.05rem', 
            fontWeight: '600', 
            fontFamily: 'var(--font-display)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
          className="faq-question-text"
        >
          <HelpCircle size={16} style={{ color: isOpen ? 'var(--accent-cyan)' : 'var(--text-muted)', flexShrink: 0 }} />
          {question}
        </span>
        <div
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: isOpen ? 'rgba(0, 242, 254, 0.1)' : 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderColor: isOpen ? 'rgba(0, 242, 254, 0.3)' : 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isOpen ? 'var(--accent-cyan)' : 'var(--text-secondary)',
            transition: 'var(--transition-smooth)',
            flexShrink: 0
          }}
        >
          {isOpen ? <Minus size={12} /> : <Plus size={12} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, cubicBezier: [0.16, 1, 0.3, 1] }}
          >
            <div
              style={{
                padding: '0 1.75rem 1.5rem 2.5rem',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                lineHeight: '1.5',
                borderTop: '1px solid rgba(255, 255, 255, 0.02)'
              }}
            >
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      question: "How long does it take to build a website?",
      answer: "Timelines vary by project scope. A basic website typically takes 2–4 weeks, while complex custom builds can take 6–12 weeks. We'll give you a clear timeline after our discovery call."
    },
    {
      question: "Do you work with small businesses and startups?",
      answer: "Absolutely. We love working with businesses at every stage. Whether you're just launching or scaling up, we have solutions designed to fit your budget and goals."
    },
    {
      question: "Will my website work on mobile devices?",
      answer: "Yes, always. Every website and application we build is fully responsive and optimised for all screen sizes — mobile, tablet, and desktop."
    },
    {
      question: "Can you handle both design and development?",
      answer: "Yes — that's our speciality. Our in-house team covers UI/UX design, development, content, and marketing so you get a seamless, end-to-end solution."
    }
  ];

  return (
    <section
      id="faq"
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
            <span>INQUIRIES</span>
          </div>
          <h2
            className="gradient-text-white"
            style={{ fontSize: '3rem', lineHeight: '1.15', fontWeight: 800, marginBottom: '0.75rem' }}
          >
            Frequently Asked <span className="gradient-text-cyan">Questions</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Got questions? We've got answers. Explore our core operational FAQs below.
          </p>
        </div>

        {/* Accordions Stack (Capped at 4 items for 100vh visual stability) */}
        <div style={{ maxWidth: '840px', margin: '0 auto', width: '100%' }}>
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>

      </div>

      <style>{`
        .faq-header:hover .faq-question-text {
          color: var(--accent-cyan) !important;
        }
      `}</style>
    </section>
  );
};

export default FAQ;
