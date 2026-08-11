import React from 'react';
import useScrambleText from '../utils/useScrambleText';

function TabButton({ label, tabKey, activeTab, onTabChange, className }) {
  const { display, scrambleProps } = useScrambleText(label);

  return (
    <button
      type="button"
      className={`tab-item ${className} ${activeTab === tabKey ? 'active' : 'inactive'}`}
      onClick={() => onTabChange(tabKey)}
      aria-pressed={activeTab === tabKey}
      {...scrambleProps}
    >
      {display}
    </button>
  );
}

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <div className="tab-row-container">
      {/* Timeline track bar extending behind badges */}
      <div className="timeline-track" />

      {/* 3 Navigation Tab Badges */}
      <div style={{ display: 'flex', alignItems: 'flex-start', zIndex: 5 }}>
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
    </div>
  );
}
