import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TAGLINE_STATEMENTS = [
  {
    id: 1,
    lead: "Obsessed with user agency & taste",
    sub: " — a design philosophy forged through my architectural re-engineering of Telegram."
  },
  {
    id: 2,
    lead: "Bridging product strategy & code",
    sub: " to build intentional, system-level interfaces that connect dots and close technical gaps."
  },
  {
    id: 3,
    lead: "Deep systems thinking intuition",
    sub: " built from years of shipping complex fintech & trading platforms, mapping user journeys instantly as requirements land."
  }
];

export default function VerticalTaglineScroll() {
  const [index, setIndex] = useState(0);

  // Auto-advance loop every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TAGLINE_STATEMENTS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentStatement = TAGLINE_STATEMENTS[index];

  return (
    <div className="vertical-tagline-container">
      {/* Animated Tagline Viewport */}
      <div className="vertical-tagline-viewport">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentStatement.id}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
            className="hero-tagline"
            style={{ margin: 0 }}
          >
            <span className="tagline-lead">{currentStatement.lead}</span>
            <span className="tagline-sub">{currentStatement.sub}</span>
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Step Indicators [01] [02] [03] */}
      <div className="tagline-step-controls">
        {TAGLINE_STATEMENTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`tagline-step-btn ${index === idx ? 'active' : ''}`}
            onClick={() => setIndex(idx)}
            aria-label={`Jump to statement 0${item.id}`}
          >
            0{item.id}
          </button>
        ))}
      </div>
    </div>
  );
}
