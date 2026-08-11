import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TAB_EXECUTIVE_STATEMENTS = {
  product: [
    {
      id: 'p1',
      lead: "Architecting high-frequency fintech & enterprise systems",
      sub: " — turning complex liquidity ledgers and trading mechanics into intuitive, high-agency user experiences."
    },
    {
      id: 'p2',
      lead: "Bridging product strategy with production code",
      sub: " to engineer scalable design systems, accelerate cross-functional velocity, and eliminate technical debt."
    },
    {
      id: 'p3',
      lead: "Deep systems-thinking intuition",
      sub: " forged through years of shipping high-impact products across Pan-African commodities and digital financial markets."
    }
  ],
  brand: [
    {
      id: 'b1',
      lead: "Crafting purpose-driven visual identity systems",
      sub: " — anchoring transformative agricultural tech and enterprise brands with instant market authority and trust."
    },
    {
      id: 'b2',
      lead: "Unifying physical collateral & digital touchpoints",
      sub: " to ensure crisp, uncompromising brand consistency across print guidelines, apparel, mobile apps, and design tokens."
    },
    {
      id: 'b3',
      lead: "Design execution with strategic precision",
      sub: " building authentic brand narratives that resonate with global investors, enterprise customers, and local communities."
    }
  ],
  'ai-exp': [
    {
      id: 'a1',
      lead: "Pioneering generative UI & intelligent web engines",
      sub: " — exploring the frontier of LLM semantic search, real-time WebGL shaders, and dynamic Radix design token pipelines."
    },
    {
      id: 'a2',
      lead: "Reimagining traditional software paradigms",
      sub: " to build uncommon, physical-first interfaces like 3D campus operating systems and generative wisdom tools."
    },
    {
      id: 'a3',
      lead: "Rapid prototyping from prompt to production",
      sub: " fusing cutting-edge AI capabilities with clean frontend code to deliver sub-second user delight and system rigor."
    }
  ]
};

export default function StackedExecutiveText({ activeTab = 'product' }) {
  const statements = TAB_EXECUTIVE_STATEMENTS[activeTab] || TAB_EXECUTIVE_STATEMENTS.product;

  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={activeTab}
        className="stacked-executive-container"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {statements.map((item) => (
          <p key={item.id} className="stacked-tagline-paragraph">
            <span className="tagline-lead">{item.lead}</span>
            <span className="tagline-sub">{item.sub}</span>
          </p>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
