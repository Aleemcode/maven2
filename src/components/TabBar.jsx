import React from 'react';

function TabButton({ label, tabKey, activeTab, onTabChange, className }) {
  return (
    <button
      type="button"
      className={`tab-item ${className} ${activeTab === tabKey ? 'active' : 'inactive'}`}
      onClick={() => onTabChange(tabKey)}
      aria-pressed={activeTab === tabKey}
    >
      {label}
    </button>
  );
}

export default function TabBar({ activeTab, onTabChange, onOpenPalette }) {
  return (
    <div className="tab-row-container">
      {/* Timeline track bar extending behind badges */}
      <div className="timeline-track" />

      {/* 3 Navigation Tab Badges */}
      <div className="tab-badges-group">
        <TabButton
          label="Product"
          tabKey="product"
          className="product-tab"
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
        <TabButton
          label="Brand"
          tabKey="brand"
          className="brand-tab"
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
        <TabButton
          label="AI Experimentation"
          tabKey="ai-exp"
          className="aiexp-tab"
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      </div>

      {/* Right-docked jump / search control (opens the command palette) */}
      <button
        type="button"
        className="tab-jump-btn"
        onClick={onOpenPalette}
        aria-label="Search or jump to anything"
      >
        <svg className="tab-jump-icon" width="14" height="14" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span className="tab-jump-label">Jump to anything</span>
        <span className="tab-jump-kbd">⌘K</span>
      </button>
    </div>
  );
}
