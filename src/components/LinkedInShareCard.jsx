import React from 'react';

export default function LinkedInShareCard() {
  return (
    <div className="linkedin-card-container">
      {/* 4 Corner L-Brackets */}
      <span className="card-corner-bracket top-left" style={{ opacity: 1, borderColor: 'var(--color-primary)' }} />
      <span className="card-corner-bracket top-right" style={{ opacity: 1, borderColor: 'var(--color-primary)' }} />
      <span className="card-corner-bracket bottom-left" style={{ opacity: 1, borderColor: 'var(--color-primary)' }} />
      <span className="card-corner-bracket bottom-right" style={{ opacity: 1, borderColor: 'var(--color-primary)' }} />

      {/* Grid Pattern Overlay */}
      <div className="linkedin-card-header">
        <div className="linkedin-badge-tag">
          <span>DESIGN ENGINEERING AUDIT</span>
        </div>
        <h1 className="linkedin-title">Aleem Akinyoola</h1>
        <p className="linkedin-subtitle">Lead Product Designer &amp; Design Engineer</p>
      </div>

      <div className="linkedin-score-badge">
        <span className="score-number">9.8</span>
        <span className="score-denom">/ 10</span>
        <span className="score-level">Staff / Lead Level</span>
      </div>

      {/* Metrics Grid */}
      <div className="linkedin-metrics-grid">
        <div className="metric-item">
          <div className="metric-header">
            <span>Token Architecture</span>
            <strong>9.8 / 10</strong>
          </div>
          <div className="metric-bar-bg">
            <div className="metric-bar-fill" style={{ width: '98%' }} />
          </div>
        </div>

        <div className="metric-item">
          <div className="metric-header">
            <span>Spatial Layout &amp; Grid</span>
            <strong>9.9 / 10</strong>
          </div>
          <div className="metric-bar-bg">
            <div className="metric-bar-fill" style={{ width: '99%' }} />
          </div>
        </div>

        <div className="metric-item">
          <div className="metric-header">
            <span>Motion &amp; Interaction</span>
            <strong>9.6 / 10</strong>
          </div>
          <div className="metric-bar-bg">
            <div className="metric-bar-fill" style={{ width: '96%' }} />
          </div>
        </div>

        <div className="metric-item">
          <div className="metric-header">
            <span>Design System Intuition</span>
            <strong>9.9 / 10</strong>
          </div>
          <div className="metric-bar-bg">
            <div className="metric-bar-fill" style={{ width: '99%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
