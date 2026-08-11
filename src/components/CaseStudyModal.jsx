import React from 'react';
import { X, Calendar, UserCheck, Award, Lock, ShieldCheck, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useModalBehavior from '../utils/useModalBehavior';

export default function CaseStudyModal({ project, onClose }) {
  const dialogRef = useModalBehavior(!!project, onClose);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          background: 'rgba(0, 0, 0, 0.45)',
          backdropFilter: 'blur(4px)'
        }}
        onClick={onClose}
      >
        <motion.div
          ref={dialogRef}
          className="drawer-content"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              border: 'none',
              background: '#F0F0F0',
              borderRadius: 0,
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#333'
            }}
          >
            <X size={20} />
          </button>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px', marginTop: '12px' }}>
            {project.tags?.map((tag, idx) => (
              <span 
                key={idx} 
                style={{ 
                  fontFamily: "'Geist Mono', monospace", 
                  fontSize: '12px', 
                  fontWeight: 600, 
                  letterSpacing: '0.5px',
                  background: '#F6F6F6',
                  padding: '4px 12px',
                  border: '1px solid rgba(0,0,0,0.1)',
                  color: '#171717',
                  borderRadius: 0
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '16px', lineHeight: 1.2 }}>
            {project.title}
          </h2>

          {/* External Live Site Link Button */}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                background: 'var(--color-primary)',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontFamily: "'Geist Mono', monospace",
                fontSize: '13px',
                fontWeight: 700,
                marginBottom: '20px',
                borderRadius: 0,
                border: 'none'
              }}
            >
              <ExternalLink size={16} />
              <span>Visit Live Platform ({project.liveUrl.replace('https://', '').replace('www.', '').replace('/', '')})</span>
            </a>
          )}

          {/* Staging / Active Development Status Notice Banner */}
          {project.statusNotice && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              background: '#FEF3C7',
              color: '#92400E',
              fontFamily: "'Geist Mono', monospace",
              fontSize: '13px',
              fontWeight: 700,
              marginBottom: '20px',
              borderRadius: 0,
              border: '1px solid #FCD34D'
            }}>
              <span>Development Status: {project.statusNotice}</span>
            </div>
          )}

          {/* Featured Image (Same cover thumbnail as card grid) */}
          <div style={{ 
            width: '100%', 
            minHeight: '240px',
            maxHeight: '440px', 
            marginBottom: '28px', 
            border: '1px solid rgba(0,0,0,0.1)', 
            borderRadius: 0, 
            overflow: 'hidden',
            background: '#F9F9FB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img 
              src={project.image} 
              alt={project.title}
              style={{ width: '100%', height: 'auto', maxHeight: '440px', objectFit: 'contain', display: 'block' }} 
            />
          </div>

          {/* Meta Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '16px', 
            padding: '20px', 
            background: '#F6F6F6', 
            marginBottom: '32px',
            borderLeft: '4px solid var(--color-electric-blue)',
            borderRadius: 0
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#666', marginBottom: '4px' }}>
                <UserCheck size={14} /> <span>Role</span>
              </div>
              <strong style={{ fontSize: '15px' }}>{project.role}</strong>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#666', marginBottom: '4px' }}>
                <Calendar size={14} /> <span>Timeline</span>
              </div>
              <strong style={{ fontSize: '15px' }}>{project.timeline}</strong>
            </div>
          </div>

          {/* Impact Banner */}
          <div style={{ 
            padding: '20px', 
            background: 'var(--color-electric-blue)', 
            color: '#FFFFFF', 
            marginBottom: '32px',
            borderRadius: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              <Award size={18} /> <span>Key Impact</span>
            </div>
            <p style={{ fontSize: '18px', fontWeight: 600, lineHeight: 1.4 }}>
              {project.impact}
            </p>
          </div>

          {/* Breakdown Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Overview</h4>
              <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#333' }}>{project.overview}</p>
            </div>

            <div>
              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>The Challenge</h4>
              <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#333' }}>{project.challenge}</p>
            </div>

            <div>
              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>The Solution</h4>
              <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#333' }}>{project.solution}</p>
            </div>

            {/* Single Modal Image Showcase (e.g. brilliantroots) */}
            {project.modalImage && (
              <div style={{ marginTop: '12px', width: '100%', borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.1)' }}>
                <img 
                  src={project.modalImage} 
                  alt={`${project.title} Collateral Showcase`} 
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            )}

            {/* Multi-Image Gallery Showcase (e.g. Oriyon) */}
            {project.gallery && project.gallery.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '12px' }}>
                {project.gallery.map((imgSrc, i) => (
                  <div key={i} style={{ width: '100%', borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.1)' }}>
                    <img 
                      src={imgSrc} 
                      alt={`${project.title} Showcase ${i + 1}`} 
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Industry Standard Confidentiality & NDA Disclosure Banner */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            padding: '16px 20px',
            background: '#F8FAF9',
            border: '1px solid rgba(0,0,0,0.08)',
            borderLeft: '4px solid #64748B',
            borderRadius: 0,
            marginTop: '36px',
            marginBottom: '40px'
          }}>
            <ShieldCheck size={20} color="#64748B" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '13px', lineHeight: 1.55, color: '#475569' }}>
              <strong style={{ color: '#0F172A', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                <Lock size={13} color="#0F172A" /> Confidentiality &amp; NDA Disclosure Notice
              </strong>
              To comply with client Non-Disclosure Agreements (NDAs), select proprietary live metrics, unreleased strategic system architectures, and internal trade features have been generalized or omitted. Comprehensive design system token libraries and unredacted case study walkthroughs are available upon request during accredited interview sessions.
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
