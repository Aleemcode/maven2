import React from 'react';

const CATEGORIES = [
  { key: 'product', label: 'Product' },
  { key: 'brand', label: 'Brand' },
  { key: 'ai-exp', label: 'AI' },
];

// Native-style fixed bottom navigation — mobile only (shown via CSS media query).
export default function MobileNavBar({ activeTab, onTabChange, onOpenPalette }) {
  return (
    <nav className="mobile-nav-bar" aria-label="Primary">
      {CATEGORIES.map((c) => (
        <button
          key={c.key}
          type="button"
          className={`mnav-item${activeTab === c.key ? ' active' : ''}`}
          onClick={() => onTabChange(c.key)}
          aria-pressed={activeTab === c.key}
        >
          <span className="mnav-indicator" aria-hidden="true" />
          <span className="mnav-label">{c.label}</span>
        </button>
      ))}

      <span className="mnav-divider" aria-hidden="true" />

      <button
        type="button"
        className="mnav-item mnav-search"
        onClick={onOpenPalette}
        aria-label="Search or jump to anything"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span className="mnav-label">Search</span>
      </button>
    </nav>
  );
}
