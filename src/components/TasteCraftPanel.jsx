import React from 'react';
import { X, Palette, Sparkles, Sliders, Check, Grid, Box, Waves, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useModalBehavior from '../utils/useModalBehavior';

const SOFT_PALETTES = [
  { name: 'Soft Cobalt', value: '#3B82F6' },
  { name: 'Soft Sage', value: '#10B981' },
  { name: 'Soft Teal', value: '#14B8A6' },
  { name: 'Soft Copper', value: '#F97316' },
  { name: 'Soft Violet', value: '#8B5CF6' },
  { name: 'Soft Rose', value: '#EC4899' },
];

const PATTERN_VARIANTS = [
  { id: 'pixel-matrix', name: 'Pixel Dither Matrix', desc: 'Generative dither matrix fading down', icon: Grid },
  { id: 'isometric', name: 'Isometric Wireframe', desc: '3D tactile engineering cube grid', icon: Box },
  { id: 'stipple-wave', name: 'Stipple Radial Wave', desc: 'Concentric stipple dot matrix', icon: Waves },
  { id: 'tech-cross', name: 'Tech Crosshair Grid', desc: 'Minimalist registration marks & fine grid', icon: Crosshair },
];

export default function TasteCraftPanel({ 
  isOpen, 
  onClose, 
  activeColor, 
  onColorChange, 
  patternVariant, 
  onPatternChange 
}) {
  const dialogRef = useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="taste-panel-overlay" onClick={onClose}>
        <motion.div
          ref={dialogRef}
          className="taste-panel-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Taste crafting studio"
          onClick={(e) => e.stopPropagation()}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        >
          {/* Header */}
          <div className="taste-panel-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="taste-panel-badge-icon">
                <Palette size={20} color="#FFFFFF" />
              </div>
              <div>
                <h3 className="taste-panel-title">Taste Crafting Studio</h3>
                <p className="taste-panel-subtitle">Fine-tune soft color palette & vector margin pattern</p>
              </div>
            </div>

            <button type="button" className="drawer-close-btn" onClick={onClose} aria-label="Close panel">
              <X size={22} />
            </button>
          </div>

          <div className="taste-panel-body">
            {/* SECTION 1: Cool Soft Tone Palette */}
            <div className="taste-section">
              <label className="taste-section-label">
                <Sliders size={16} /> <span>1. Select Primary Color Tone</span>
              </label>

              <div className="taste-color-grid">
                {SOFT_PALETTES.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    className={`taste-color-card ${activeColor === color.value ? 'active' : ''}`}
                    onClick={() => onColorChange(color.value)}
                  >
                    <span className="color-preview-circle" style={{ backgroundColor: color.value }}>
                      {activeColor === color.value && <Check size={13} color="#FFFFFF" />}
                    </span>
                    <span className="color-card-name">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SECTION 2: Outer Margin Vector Pattern */}
            <div className="taste-section" style={{ marginTop: '28px' }}>
              <label className="taste-section-label">
                <Sparkles size={16} /> <span>2. Outer Margin Vector Pattern</span>
              </label>

              <div className="taste-pattern-stack">
                {PATTERN_VARIANTS.map((pat) => {
                  const IconComp = pat.icon;
                  return (
                    <button
                      key={pat.id}
                      type="button"
                      className={`taste-pattern-card ${patternVariant === pat.id ? 'active' : ''}`}
                      onClick={() => onPatternChange(pat.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <IconComp size={18} color={patternVariant === pat.id ? 'var(--color-primary)' : '#71717A'} />
                          <span className="pattern-card-title">{pat.name}</span>
                        </div>
                        {patternVariant === pat.id && <Check size={16} color="var(--color-primary)" />}
                      </div>
                      <span className="pattern-card-desc">{pat.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="taste-panel-footer">
            <button 
              type="button" 
              className="cta-button-dashed" 
              onClick={onClose}
              style={{ width: '100%', height: '48px', fontSize: '15px', fontWeight: 600 }}
            >
              <span>Apply & Close Studio</span>
              <span className="btn-corner-bracket top-left" />
              <span className="btn-corner-bracket top-right" />
              <span className="btn-corner-bracket bottom-left" />
              <span className="btn-corner-bracket bottom-right" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
