import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CornerDownLeft } from 'lucide-react';
import { portfolioProjects } from '../data/portfolioData';

const TAB_LABELS = {
  product: 'Product',
  brand: 'Brand',
  'ai-exp': 'AI Experimentation',
};

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectTab,
  onSelectProject,
  onOpenContact,
  onOpenCareer,
  onOpenPerks,
}) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const actions = useMemo(() => {
    const nav = Object.entries(TAB_LABELS).map(([key, label]) => ({
      id: `tab-${key}`,
      group: 'Navigate',
      label: `View ${label} work`,
      run: () => onSelectTab(key),
    }));

    const projects = portfolioProjects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Case studies',
      label: project.title,
      hint: TAB_LABELS[project.category],
      run: () => {
        onSelectTab(project.category);
        onSelectProject(project);
      },
    }));

    const utilities = [
      { id: 'contact', group: 'Actions', label: 'Get in touch', run: onOpenContact },
      { id: 'career', group: 'Actions', label: 'Career journey & CV', run: onOpenCareer },
      { id: 'perks', group: 'Actions', label: 'Recruiter perks', run: onOpenPerks },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        run: () => navigator.clipboard?.writeText('aleemakinyoola@gmail.com'),
      },
    ];

    return [...nav, ...projects, ...utilities];
  }, [onSelectTab, onSelectProject, onOpenContact, onOpenCareer, onOpenPerks]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint || '').toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => setCursor(0), [query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setCursor(0);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Keep the highlighted row in view during keyboard navigation
  useEffect(() => {
    const active = listRef.current?.querySelector('[data-active="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [cursor]);

  if (!isOpen) return null;

  const choose = (action) => {
    if (!action) return;
    onClose();
    action.run();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((c) => (results.length ? (c + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => (results.length ? (c - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[cursor]);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      <div className="palette-overlay" onClick={onClose}>
        <motion.div
          className="palette-box"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.16 }}
        >
          <span className="btn-corner-bracket top-left" />
          <span className="btn-corner-bracket top-right" />
          <span className="btn-corner-bracket bottom-left" />
          <span className="btn-corner-bracket bottom-right" />

          <div className="palette-search-row">
            <Search size={16} />
            <input
              ref={inputRef}
              className="palette-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to a project, tab, or action…"
              aria-label="Search commands"
              aria-controls="palette-results"
            />
            <kbd className="palette-kbd">ESC</kbd>
          </div>

          <div className="palette-results" id="palette-results" role="listbox" ref={listRef}>
            {results.length === 0 && (
              <p className="palette-empty">No match for "{query}"</p>
            )}
            {results.map((action, i) => {
              const showGroup = action.group !== lastGroup;
              lastGroup = action.group;
              return (
                <React.Fragment key={action.id}>
                  {showGroup && <p className="palette-group">{action.group}</p>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={i === cursor}
                    data-active={i === cursor}
                    className={`palette-item ${i === cursor ? 'active' : ''}`}
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => choose(action)}
                  >
                    <span className="palette-item-label">{action.label}</span>
                    {action.hint && <span className="palette-item-hint">{action.hint}</span>}
                    {i === cursor && <CornerDownLeft size={13} />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <div className="palette-footer">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>esc close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
