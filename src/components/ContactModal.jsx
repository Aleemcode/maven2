import React, { useState } from 'react';
import { X, CheckCircle, AlertTriangle, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useModalBehavior from '../utils/useModalBehavior';

// Set VITE_FORMSPREE_ID in .env (create a free form at https://formspree.io)
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || 'YOUR_FORM_ID';
const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;
const FALLBACK_EMAIL = 'aleemakinyoola@gmail.com';

export default function ContactModal({ isOpen, onClose }) {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const dialogRef = useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
        onClose();
      }, 2500);
    } catch (err) {
      console.error('[ContactModal] submit failed:', err);
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'center', alignItems: 'center' }}>
        <motion.div
          ref={dialogRef}
          className="contact-modal-box"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Contact form"
        >
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            style={{ position: 'absolute', top: '20px', right: '20px', margin: 0 }}
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {status === 'success' ? (
            <div className="contact-status-panel">
              <CheckCircle size={54} color="#2A29FF" style={{ margin: '0 auto 16px' }} />
              <h3 className="contact-status-heading">Message Received!</h3>
              <p className="contact-status-copy">
                Thanks for reaching out! Aleem will get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <div>
              <h3 className="contact-form-heading">Let's Work Together</h3>
              <p className="contact-form-copy">
                Have a product, brand design, or design engineering project in mind? Reach out below.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Project Brief</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    rows={4}
                    required
                    placeholder="Tell me about your product scope, timeline, and goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {status === 'error' && (
                  <p className="contact-error-note" role="alert">
                    <AlertTriangle size={14} />
                    <span>
                      Couldn't send your message. Please try again, or email{' '}
                      <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a> directly.
                    </span>
                  </p>
                )}

                <button
                  type="submit"
                  className="cta-button-dashed"
                  disabled={status === 'sending'}
                  style={{ width: '100%', height: '54px', fontSize: '18px', marginTop: '12px' }}
                >
                  <span>{status === 'sending' ? 'Sending…' : 'Send Inquiry'}</span>
                  <span className="btn-corner-bracket top-left" />
                  <span className="btn-corner-bracket top-right" />
                  <span className="btn-corner-bracket bottom-left" />
                  <span className="btn-corner-bracket bottom-right" />
                </button>

                <p className="contact-direct-note">
                  <Mail size={13} />
                  <span>
                    or email me directly at{' '}
                    <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>
                  </span>
                </p>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
