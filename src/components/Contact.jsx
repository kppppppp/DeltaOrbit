import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    goals: ''
  });

  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'submitting', 'success'

  const servicesList = [
    'General Inquiry',
    'Digital Marketing',
    'Website Development',
    'UI/UX Design',
    'WordPress Development',
    'Video Production & Media',
    'E-Commerce Solutions',
    'CRM Software & Automation'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required fields.");
      return;
    }
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
    }, 2000);
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        overflow: 'hidden',
        background: 'transparent',
        padding: '0 2rem'
      }}
    >
      {/* Upper Content: Contact Enquiry Grid */}
      <div className="container mobile-contact-layout" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem', alignItems: 'center' }}>
        
        {/* Left Column: Brief details */}
        <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '1.25rem' }} className="mobile-contact-sidebar">
          <div>
            <div className="cyber-badge" style={{ marginBottom: '0.6rem' }}>
              <span className="cyber-badge-dot" />
              <span>CONTACT PORTAL</span>
            </div>
            <h2 className="gradient-text-white" style={{ fontSize: '2.8rem', fontWeight: 900, lineHeight: '1.15', marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
              Let's Build <br /><span className="gradient-text-cyan">Something Great</span>
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Have a project in mind? Want to scale your brand digitally? Drop us an email, give us a call, or fill in our high-speed intake portal.
            </p>
          </div>

          {/* Details grids */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem', marginTop: '0.75rem' }} className="mobile-stats-grid">
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Mail size={18} style={{ color: 'var(--accent-cyan)' }} />
              <div style={{ fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontFamily: 'monospace' }}>EMAIL</span>
                <a href="mailto:hello@deltaorbit.com" style={{ color: '#fff', fontWeight: '500' }}>hello@deltaorbit.com</a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Phone size={18} style={{ color: 'var(--accent-blue)' }} />
              <div style={{ fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontFamily: 'monospace' }}>PHONE</span>
                <a href="tel:+919876543210" style={{ color: '#fff', fontWeight: '500' }}>+91 98765 43210</a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <MapPin size={18} style={{ color: 'var(--accent-purple)' }} />
              <div style={{ fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontFamily: 'monospace' }}>LOCATION</span>
                <span style={{ color: '#fff', fontWeight: '500' }}>Bangalore, India</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Clock size={18} style={{ color: 'var(--accent-magenta)' }} />
              <div style={{ fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontFamily: 'monospace' }}>HOURS</span>
                <span style={{ color: '#fff', fontWeight: '500' }}>Mon-Sat, 9am - 7pm IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Lead Form */}
        <div style={{ gridColumn: 'span 7' }} className="mobile-contact-form">
          <div 
            className="glass-panel neon-glow-cyan" 
            style={{ 
              padding: '2.5rem', 
              background: 'rgba(7, 7, 12, 0.45)',
              borderRadius: '24px',
              border: '1px solid var(--glass-border)',
              minHeight: '400px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <AnimatePresence mode="wait">
              {formStatus === 'idle' && (
                <motion.form key="lead-form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleFormSubmit}>
                  
                  {/* Name & Company (side-by-side to save height) */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <div className="cyber-input-wrapper" style={{ marginBottom: '1.25rem' }}>
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="cyber-input" placeholder=" " required id="c-name" />
                      <label className="cyber-label" htmlFor="c-name">Full Name *</label>
                    </div>
                    <div className="cyber-input-wrapper" style={{ marginBottom: '1.25rem' }}>
                      <input type="text" name="companyName" value={formData.companyName} onChange={handleInputChange} className="cyber-input" placeholder=" " id="c-comp" />
                      <label className="cyber-label" htmlFor="c-comp">Company Name</label>
                    </div>
                  </div>

                  {/* Email & Phone (side-by-side to save height) */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <div className="cyber-input-wrapper" style={{ marginBottom: '1.25rem' }}>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="cyber-input" placeholder=" " required id="c-mail" />
                      <label className="cyber-label" htmlFor="c-mail">Email Address *</label>
                    </div>
                    <div className="cyber-input-wrapper" style={{ marginBottom: '1.25rem' }}>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="cyber-input" placeholder=" " required id="c-phone" />
                      <label className="cyber-label" htmlFor="c-phone">Phone Number *</label>
                    </div>
                  </div>

                  {/* Service selector */}
                  <div className="cyber-input-wrapper" style={{ marginBottom: '1.25rem' }}>
                    <select name="service" value={formData.service} onChange={handleInputChange} className="cyber-input" id="contact-service-select" required>
                      {servicesList.map((srv, idx) => (
                        <option key={idx} value={srv} style={{ background: '#0a0a0f', color: '#fff' }}>{srv}</option>
                      ))}
                    </select>
                    <label className="cyber-label" htmlFor="contact-service-select" style={{ transform: 'translateY(-1.7rem) scale(0.85)', color: 'var(--accent-cyan)' }}>
                      Service Interested In
                    </label>
                  </div>

                  {/* Project goals */}
                  <div className="cyber-input-wrapper" style={{ marginBottom: '1.25rem' }}>
                    <textarea name="goals" value={formData.goals} onChange={handleInputChange} className="cyber-input" placeholder=" " rows="3" style={{ resize: 'none' }} id="c-goals" />
                    <label className="cyber-label" htmlFor="c-goals">Project Goals</label>
                  </div>

                  <button type="submit" className="cyber-btn cyber-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', borderRadius: '100px' }}>
                    <Send size={14} style={{ marginRight: '8px' }} /> Send My Enquiry
                  </button>
                </motion.form>
              )}

              {formStatus === 'submitting' && (
                <motion.div key="c-submitting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', textAlign: 'center' }}>
                  <Loader2 size={44} className="spin-loader" style={{ color: 'var(--accent-cyan)' }} />
                  <div>
                    <h4 style={{ fontSize: '1.2rem', color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '4px', fontWeight: 800 }}>CONNECTING PORTAL...</h4>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>// ORBIT_DB.UPLOAD_LEAD_DATA //</p>
                  </div>
                </motion.div>
              )}

              {formStatus === 'success' && (
                <motion.div key="c-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', textAlign: 'center' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(57, 255, 20, 0.08)', border: '2px solid rgba(57, 255, 20, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-neon-green)' }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.6rem', color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '6px', fontWeight: 800 }}>Enquiry Transmitted!</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto', lineHeight: '1.5' }}>
                      Thank you, <strong style={{ color: 'var(--accent-cyan)' }}>{formData.fullName}</strong>. Your project parameters are uploaded. We will reach you at <strong style={{ color: '#fff' }}>{formData.email}</strong> within 24 hours.
                    </p>
                  </div>
                  <button onClick={() => setFormStatus('idle')} className="cyber-btn cyber-btn-secondary" style={{ fontSize: '0.78rem', padding: '8px 16px', borderRadius: '100px', marginTop: '0.5rem' }}>
                    Reset Portal
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>

      <style>{`
        .spin-loader {
          animation: spin-loader-key 1.5s linear infinite;
        }
        @keyframes spin-loader-key {
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 960px) {
          .mobile-contact-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .mobile-contact-sidebar {
            grid-column: span 12 !important;
          }
          .mobile-contact-form {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
