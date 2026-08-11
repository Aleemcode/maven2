import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, onSelectProject }) {
  const open = () => onSelectProject(project);

  // Cursor-following light pass — a spotlight reads more "technical drawing"
  // than a 3D tilt, which would fight the flat blueprint language.
  const trackCursor = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      className="project-card"
      onClick={open}
      onMouseMove={trackCursor}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View case study: ${project.title}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
    >
      <img
        src={project.image}
        alt={project.title}
        className="project-card-image"
        loading="lazy"
      />

      {/* Cursor spotlight */}
      <span className="card-spotlight" aria-hidden="true" />

      {/* Bespoke Electric Blue Architectural Hover Overlay */}
      <div className="project-card-overlay">
        {/* 4 Corner L-Brackets */}
        <span className="card-corner-bracket corner-tl" />
        <span className="card-corner-bracket corner-tr" />
        <span className="card-corner-bracket corner-bl" />
        <span className="card-corner-bracket corner-br" />

        {/* Top Section: Title & Tags */}
        <div className="card-overlay-top">
          <h4 className="card-overlay-title">{project.title}</h4>
          <p className="card-overlay-tags">{project.tags?.join(' • ')}</p>
        </div>

        {/* Bottom Section: VIEW CASE STUDY + Arrow */}
        <div className="card-overlay-bottom">
          <span className="card-overlay-action-text">VIEW CASE STUDY</span>
          <div className="card-overlay-arrow">
            <ArrowUpRight size={22} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
