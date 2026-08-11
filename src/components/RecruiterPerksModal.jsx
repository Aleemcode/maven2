import React from 'react';
import { X, Gift, BookOpen, Layers, PenTool, ExternalLink, Sparkles, Headphones, Wand2, Code2, Compass, Eye, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useModalBehavior from '../utils/useModalBehavior';

const PERKS_LIST = [
  {
    id: 'perk-1',
    category: 'DESIGN LEADERSHIP & INTERVIEWS',
    title: 'Dive Club (YouTube Channel)',
    desc: 'In-depth interviews with world-class product designers and design engineers.',
    url: 'https://www.youtube.com/@joindiveclub',
    icon: Video,
    accent: '#FF0000',
    actionText: 'Watch Channel'
  },
  {
    id: 'perk-2',
    category: 'SUPERCHARGE DESIGN',
    title: 'Visual Communication for UI Designers',
    desc: 'Mastering typography hierarchy, spatial rhythm, and graphic clarity.',
    url: 'https://supercharge.design/blog/visual-communication-for-ui-designers',
    icon: BookOpen,
    accent: '#3B82F6',
    actionText: 'Read Article'
  },
  {
    id: 'perk-3',
    category: 'TASTE & ART DIRECTION',
    title: 'How to Develop an Eye for Visual Design',
    desc: 'Deconstructing visual balance, optical alignment, and aesthetic discipline.',
    url: 'https://supercharge.design/blog/how-to-develop-an-eye-for-visual-design',
    icon: Eye,
    accent: '#8B5CF6',
    actionText: 'Read Guide'
  },
  {
    id: 'perk-4',
    category: 'DESIGN CRAFT',
    title: 'How to Build Your UI Taste as a Designer',
    desc: 'Curating high-grade UI reference libraries and sharpening design intuition.',
    url: 'https://supercharge.design/articles/how-to-build-your-ui-taste-as-a-designer',
    icon: Sparkles,
    accent: '#10B981',
    actionText: 'Explore Article'
  },
  {
    id: 'perk-5',
    category: 'AI & DESIGN PHILOSOPHY',
    title: 'The Brief: Taste and AI (Design Better)',
    desc: 'Exploring how human taste and agency steer generative AI design tools.',
    url: 'https://designbetterpodcast.com/p/the-brief-taste-and-ai',
    icon: Headphones,
    accent: '#F59E0B',
    actionText: 'Listen Podcast'
  },
  {
    id: 'perk-6',
    category: 'CREATIVE DISCIPLINE',
    title: 'How to Train Your Taste (Readymag)',
    desc: 'Practical exercises to refine your visual taste and aesthetic judgment.',
    url: 'https://blog.readymag.com/how-to-train-your-taste/',
    icon: PenTool,
    accent: '#EC4899',
    actionText: 'Read Post'
  },
  {
    id: 'perk-7',
    category: 'MICRO-INTERACTIONS',
    title: 'Design Spells',
    desc: 'Curated gallery of magic micro-interactions and subtle UI polish.',
    url: 'https://designspells.com/',
    icon: Wand2,
    accent: '#6366F1',
    actionText: 'Visit Spells'
  },
  {
    id: 'perk-8',
    category: 'FRONTEND ANIMATION',
    title: 'Animate Text (Pixel Point Skills)',
    desc: 'Interactive techniques for animating typography in modern web engineering.',
    url: 'https://pixelpoint.io/skills/animate-text/',
    icon: Code2,
    accent: '#06B6D4',
    actionText: 'View Tutorial'
  },
  {
    id: 'perk-9',
    category: 'UX RESEARCH & BENCHMARKS',
    title: 'UX Tools Blog',
    desc: 'Data-driven insights, practical UX design benchmarks, and tool breakdowns.',
    url: 'https://www.uxtools.co/blog',
    icon: Compass,
    accent: '#14B8A6',
    actionText: 'Explore Tools'
  },
  {
    id: 'perk-10',
    category: 'ENGINEERING BENCHMARKS',
    title: 'Skills.sh Directory',
    desc: 'Curated directory of high-frequency tech skills and developer benchmarks.',
    url: 'https://www.skills.sh/',
    icon: Layers,
    accent: '#64748B',
    actionText: 'Open Skills'
  }
];

export default function RecruiterPerksModal({ isOpen, onClose }) {
  const dialogRef = useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'center', alignItems: 'center', zIndex: 300 }}>
        <motion.div
          ref={dialogRef}
          className="perks-modal-box"
          role="dialog"
          aria-modal="true"
          aria-label="Recruiter perks and resources"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          style={{ borderRadius: 0, maxWidth: '840px', maxHeight: '85vh', overflowY: 'auto' }}
        >
          {/* Header */}
          <div className="perks-modal-header">
            <div>
              <div className="modal-category-badge" style={{ borderRadius: 0 }}>
                <Gift size={13} />
                <span>RECRUITER GIFTS &amp; VAULT</span>
              </div>
              <h2 className="perks-modal-title">Curated Perks &amp; Inspiration Vault</h2>
              <p className="perks-modal-sub">
                A thank-you gift for visiting my portfolio. Hand-curated design engineering guides, taste-crafting resources, and UI benchmarks.
              </p>
            </div>
            <button 
              type="button" 
              className="drawer-close-btn" 
              onClick={onClose}
              aria-label="Close modal"
              style={{ borderRadius: 0 }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Content — 2-Column Resource Grid */}
          <div className="perks-modal-body">
            <div className="perks-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '16px' }}>
              {PERKS_LIST.map((perk) => {
                const IconComponent = perk.icon;

                return (
                  <div key={perk.id} className="perk-card" style={{ borderRadius: 0 }}>
                    <div className="perk-card-header">
                      <div className="perk-icon-wrapper" style={{ backgroundColor: perk.accent, borderRadius: 0 }}>
                        <IconComponent size={18} color="#FFFFFF" />
                      </div>
                      <span className="perk-category">{perk.category}</span>
                    </div>

                    <h3 className="perk-title">{perk.title}</h3>
                    <p className="perk-desc">{perk.desc}</p>

                    <a
                      href={perk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="perk-claim-btn"
                      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', borderRadius: 0 }}
                    >
                      <span>{perk.actionText}</span>
                      <ExternalLink size={14} />
                      <span className="btn-corner-bracket top-left" />
                      <span className="btn-corner-bracket top-right" />
                      <span className="btn-corner-bracket bottom-left" />
                      <span className="btn-corner-bracket bottom-right" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
