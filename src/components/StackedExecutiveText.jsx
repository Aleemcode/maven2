import React, { useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

const TAB_EXECUTIVE_STATEMENTS = {
  product: [
    {
      id: 'p1',
      lead: "I design the trading systems behind Africa's commodity markets",
      sub: " — turning volatile ledgers and match engines into interfaces traders move real money through, without hesitating."
    },
    {
      id: 'p2',
      lead: "I design in the grain of the front-end, not just Figma",
      sub: " — so what I hand developers is buildable from day one, and with AI I can prototype it in working code myself."
    },
    {
      id: 'p3',
      lead: "Five years and tens of thousands of daily users in",
      sub: ", I read complex systems on instinct — across commodities, fintech, and trading infrastructure."
    }
  ],
  brand: [
    {
      id: 'b1',
      lead: "I build brand systems that earn trust on first contact",
      sub: " — for agri-tech ventures, cooperatives, and companies scaling across Africa."
    },
    {
      id: 'b2',
      lead: "One identity, everywhere it lands",
      sub: " — print guidelines, apparel, packaging, and the app screen. I keep it tight across all of them."
    },
    {
      id: 'b3',
      lead: "I design with intent, not decoration",
      sub: " — building brand stories that hold up in front of investors, enterprise customers, and the communities they serve."
    }
  ],
  'ai-exp': [
    {
      id: 'a1',
      lead: "I prototype at the edge of what's shipping",
      sub: " — LLM search, live WebGL, generative interfaces — taking my own ideas from prompt to a working build."
    },
    {
      id: 'a2',
      lead: "I throw out the generic SaaS playbook",
      sub: ", building physical-first interfaces like a 3D campus you actually operate instead of another dashboard."
    },
    {
      id: 'a3',
      lead: "I close the gap between design and working code",
      sub: " — my front-end command plus AI turns an idea into a usable prototype fast, without waiting on a full build cycle."
    }
  ]
};

// One word whose colour "emerges" from dim to full as the reader scrolls past it.
function RevealWord({ children, className, progress, start, end }) {
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  return (
    <motion.span className={className} style={{ opacity }}>
      {children}
    </motion.span>
  );
}

function RevealStatement({ lead, sub }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  // Reveal as the line travels up from ~85% to ~38% of the viewport height.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.38'],
  });

  // Reduced motion (or SSR safety): show the finished text, no scroll effect.
  if (reduceMotion) {
    return (
      <p ref={ref} className="stacked-tagline-paragraph">
        <span className="tagline-lead">{lead}</span>
        <span className="tagline-sub">{sub}</span>
      </p>
    );
  }

  // Tokenise lead+sub while preserving exact whitespace and punctuation.
  const full = lead + sub;
  const runs = full.match(/\s+|\S+/g) || [];
  const wordCount = runs.filter((r) => /\S/.test(r)).length || 1;

  let offset = 0;
  let wordIndex = 0;

  return (
    <p ref={ref} className="stacked-tagline-paragraph reveal-paragraph">
      {runs.map((run, i) => {
        const startOffset = offset;
        offset += run.length;
        const cls = startOffset < lead.length ? 'tagline-lead' : 'tagline-sub';

        if (!/\S/.test(run)) {
          // Whitespace run — keep it in flow (colour is irrelevant for spaces).
          return (
            <span key={i} className={cls}>
              {run}
            </span>
          );
        }

        const wi = wordIndex++;
        // A ~3-word-wide soft edge, so several words fade together instead of
        // a single hard wipe.
        const start = Math.max(0, (wi - 1) / wordCount);
        const end = Math.min(1, (wi + 2) / wordCount);
        return (
          <RevealWord
            key={i}
            className={cls}
            progress={scrollYProgress}
            start={start}
            end={end}
          >
            {run}
          </RevealWord>
        );
      })}
    </p>
  );
}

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
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {statements.map((item) => (
          <RevealStatement key={item.id} lead={item.lead} sub={item.sub} />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
