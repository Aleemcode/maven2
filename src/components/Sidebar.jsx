import React, { useEffect, useState } from 'react';
import { Calendar, Gift } from 'lucide-react';

// TODO: replace X / Instagram / Dribbble / LinkedIn with real profile URLs
const SOCIALS = [
  { label: 'X / Twitter', href: 'https://x.com/aleemakinyoola', icon: 'x' },
  { label: 'Instagram', href: 'https://instagram.com/aleemakinyoola', icon: 'instagram' },
  { label: 'Dribbble', href: 'https://dribbble.com/aleemakinyoola', icon: 'dribbble' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aleemakinyoola', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/Aleemcode', icon: 'github' },
];

const SOCIAL_SVGS = {
  x: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z"/>
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
  dribbble: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/>
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/>
      <path d="M8.56 2.75c4.37 6 6 9.42 8 18.5"/>
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  github: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  ),
};

function useAbujaTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Lagos',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    const tick = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(tick);
  }, []);

  return time;
}

export default function Sidebar({ onOpenContact, onOpenCareer, onOpenPerks }) {
  const abujaTime = useAbujaTime();
  return (
    <aside className="sidebar-sticky-wrapper">
      {/* Lanyard Top Attachment (Ribbon & Clip) */}
      <div className="lanyard-header">
        <div className="lanyard-ribbon" />
        <div className="badge-clip-body" />
        <div className="badge-clip-tongue" />
      </div>

      {/* Outer Badge Container Base */}
      <div className="outer-badge-base">
        {/* Cutout hole for clip */}
        <div className="lanyard-cutout-hole" />

        {/* Inner White Card */}
        <div className="inner-badge-card">
          {/* Clean Photo Avatar Frame */}
          <div className="photo-wrapper">
            <div className="photo-dashed-border" />
            
            {/* 4 Corner Crosshairs */}
            <span className="crosshair-mark crosshair-tl">+</span>
            <span className="crosshair-mark crosshair-tr">+</span>
            <span className="crosshair-mark crosshair-bl">+</span>
            <span className="crosshair-mark crosshair-br">+</span>

            <img 
              src="/assets/profile.jpg" 
              alt="Aleem Akinyoola" 
              className="photo-avatar"
            />
          </div>

          {/* Name & Title */}
          <h2 className="card-name">Aleem Akinyoola</h2>
          <p className="card-title">Product Designer | Design Engineer</p>

          {/* Social Icons Row */}
          <div className="social-icons-row">
            {SOCIALS.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-outline"
                aria-label={label}
              >
                {SOCIAL_SVGS[icon]}
              </a>
            ))}
          </div>

          {/* Availability spec row */}
          <div className="availability-row">
            <span className="availability-dot" aria-hidden="true" />
            <span className="availability-label">Available for work</span>
            <span className="availability-time">{abujaTime} WAT · Abuja</span>
          </div>

          {/* Bio Headline */}
          <p className="card-bio">
            Five years designing the products behind Africa's commodity markets — with the front-end command to bring them to life.
          </p>

          {/* Primary CTA Button */}
          <button 
            className="cta-button-dashed" 
            onClick={onOpenContact}
            type="button"
          >
            <span>Get Started</span>
            <span className="btn-corner-bracket top-left" />
            <span className="btn-corner-bracket top-right" />
            <span className="btn-corner-bracket bottom-left" />
            <span className="btn-corner-bracket bottom-right" />
          </button>

          {/* Secondary Quick Action Buttons: Career Journey & Recruiter Perks */}
          <div className="sidebar-quick-actions">
            <button
              type="button"
              className="sidebar-quick-btn"
              onClick={onOpenCareer}
            >
              <Calendar size={15} />
              <span>Career Journey</span>
              <span className="btn-corner-bracket top-left" />
              <span className="btn-corner-bracket top-right" />
              <span className="btn-corner-bracket bottom-left" />
              <span className="btn-corner-bracket bottom-right" />
            </button>

            <button
              type="button"
              className="sidebar-quick-btn"
              onClick={onOpenPerks}
            >
              <Gift size={15} />
              <span>Recruiter Perks</span>
              <span className="btn-corner-bracket top-left" />
              <span className="btn-corner-bracket top-right" />
              <span className="btn-corner-bracket bottom-left" />
              <span className="btn-corner-bracket bottom-right" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile-only scroll cue (progressive disclosure that the page scrolls) */}
      <div className="scroll-cue" aria-hidden="true">
        <span className="scroll-cue-label">Scroll</span>
        <span className="scroll-cue-arrow">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </span>
      </div>
    </aside>
  );
}
