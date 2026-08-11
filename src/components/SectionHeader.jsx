import React from 'react';

export default function SectionHeader({ title }) {
  return (
    <div className="section-divider-header">
      <h3 className="section-heading-text">{title}</h3>
    </div>
  );
}
