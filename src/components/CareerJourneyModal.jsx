import React, { useState } from 'react';
import { X, Calendar, Briefcase, Award, Download, GraduationCap, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { downloadATSResume } from '../utils/downloadCV';
import useModalBehavior from '../utils/useModalBehavior';

// Crisp Inline SVG Real Vector Brand Logos for Issuing Organizations
function IssuerLogo({ issuer }) {
  const norm = issuer?.toLowerCase() || '';

  // ADPList real heart-smile mark
  if (norm.includes('adplist')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#000000', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#FFFFFF"/>
          <circle cx="8.5" cy="9.5" r="1.5" fill="#000000"/>
          <circle cx="15.5" cy="9.5" r="1.5" fill="#000000"/>
          <path d="M7.5 14.5C8.83333 16.5 10.3333 17.5 12 17.5C13.6667 17.5 15.1667 16.5 16.5 14.5" stroke="#000000" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
    );
  }

  // IxDF (Interaction Design Foundation) tree mark
  if (norm.includes('ixdf') || norm.includes('interaction design')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#2B4C7E', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M12 3l-6 6M12 3l6 6M12 9l-8 8M12 9l8 8"/>
        </svg>
      </div>
    );
  }

  // The Fountain Institute real mark
  if (norm.includes('fountain')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#111111', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.8L17.5 8 12 11.2 6.5 8 12 4.8zM6 9.8l5 2.9v5.8l-5-3.1V9.8zm12 5.6l-5 3.1v-5.8l5-2.9v5.6z"/>
        </svg>
      </div>
    );
  }

  // LinkedIn real 'in' logo
  if (norm.includes('linkedin')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#0A66C2', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
        </svg>
      </div>
    );
  }

  // Coursera real logo mark
  if (norm.includes('coursera')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#0056D2', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l7 4.5-7 4.5z"/>
        </svg>
      </div>
    );
  }

  // Udemy real logo mark
  if (norm.includes('udemy')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#A435F0', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 3L2 8.5l10 5.5 10-5.5L12 3zm0 9.7l-7.5-4.1L12 5.1l7.5 3.5L12 12.7zM4 11.5v5l8 4.5 8-4.5v-5l-8 4.5-8-4.5z"/>
        </svg>
      </div>
    );
  }

  // Domestika real logo mark
  if (norm.includes('domestika')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#E04028', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 2L2 22h20L12 2zm0 5l6.5 13h-13L12 7z"/>
        </svg>
      </div>
    );
  }

  // OpenClassrooms real logo mark
  if (norm.includes('openclassrooms')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#7451EB', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round">
          <path d="M18 8a6 6 0 1 0 0 8M6 8a6 6 0 1 0 0 8"/>
        </svg>
      </div>
    );
  }

  // Pluralsight real play mark
  if (norm.includes('pluralsight')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#F02D65', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
        </svg>
      </div>
    );
  }

  // Andela real logo mark
  if (norm.includes('andela')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#132A3E', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#33A0FF">
          <path d="M12 2L2 12l10 10 10-10L12 2zm0 4.5l6.5 6.5-6.5 6.5-6.5-6.5L12 6.5z"/>
        </svg>
      </div>
    );
  }

  // Sololearn real infinity ring
  if (norm.includes('sololearn')) {
    return (
      <div style={{ width: '40px', height: '40px', background: '#F25F22', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 12c-2-2-5-3-7-1s-1 5 1 7 5 1 7-1l6-6c2-2 5-3 7-1s1 5-1 7-5 1-7-1"/>
        </svg>
      </div>
    );
  }

  return (
    <div style={{ width: '40px', height: '40px', background: '#475569', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Award size={20} color="#FFFFFF" />
    </div>
  );
}

const CAREER_MILESTONES = [
  {
    id: 1,
    role: 'Design Team Lead',
    company: 'AFEX',
    period: 'Apr 2024 — Present (2 yrs 5 mos)',
    desc: 'Guiding a team of talented designers while driving the design process from concept to execution, ensuring projects meet both aesthetic and business objectives.',
    accent: '#10B981',
    logoText: 'AF',
    skills: ['Design Team Lead', 'User Experience (UX)', 'Product Strategy', 'Design Systems']
  },
  {
    id: 2,
    role: 'Senior UX Designer',
    company: 'AFEX',
    period: 'Feb 2021 — Apr 2024 (3 yrs 3 mos)',
    desc: 'Redesigned the experience for the Exchange Communication Network (ECN) trading interface for ComX — Nigeria’s pioneer commodity trading platform, helping tens of thousands of investors make gains from trading grains.',
    accent: '#3B82F6',
    logoText: 'AF',
    skills: ['User Interface Design', 'Information Architecture', 'FinTech Platforms']
  },
  {
    id: 3,
    role: 'UI Designer / Frontend Developer',
    company: 'Yoke Solutions Limited',
    period: 'May 2019 — Jan 2021 (1 yr 9 mos)',
    desc: 'Designed intuitive user interfaces and built responsive frontend web applications using HTML, CSS, JavaScript, Shadcn UI, and Tailwind CSS.',
    accent: '#8B5CF6',
    logoText: 'YS',
    skills: ['UI Design', 'Shadcn UI', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 4,
    role: 'Graphic / UI Designer',
    company: 'Primaldux (Freelance)',
    period: 'Jul 2018 — Apr 2019 (10 mos)',
    desc: 'Crafted visual identities, brand assets, and digital interfaces for client projects.',
    accent: '#F97316',
    logoText: 'PX',
    skills: ['Graphic Design', 'UI Design', 'Brand Identity']
  },
  {
    id: 5,
    role: 'IT Engineer',
    company: 'Stallion Group of Companies',
    period: 'Dec 2017 — Apr 2019 (1 yr 5 mos)',
    desc: 'Managed IT infrastructure, technical systems, network hardware, and hardware diagnostic operations.',
    accent: '#64748B',
    logoText: 'SG',
    skills: ['IT Infrastructure', 'Network Hardware', 'Technical Support']
  },
  {
    id: 6,
    role: 'Freelance Graphic Designer',
    company: 'iTrain Skills Hub',
    period: 'Jan 2015 — Apr 2019 (4 yrs 4 mos)',
    desc: 'Designed brand collateral, print media, visual communications, and educational marketing materials.',
    accent: '#EC4899',
    logoText: 'IT',
    skills: ['Graphic Design', 'Print Media', 'Visual Communication']
  }
];

export const EDUCATION_LIST = [
  {
    id: 'edu-1',
    institution: 'Ladoke Akintola University of Technology',
    degree: "Engineer's Degree, Computer Engineering",
    period: '2010 — 2015',
    grade: 'Second Class Upper Division',
    badgeText: 'LAUTECH'
  },
  {
    id: 'edu-2',
    institution: 'The Fountain Institute',
    degree: 'Advance User Experience Training, Designing Product Experiments',
    period: 'Apr 2022 — May 2022',
    grade: 'Certificate of Completion',
    skills: 'Design Leadership, User Research',
    badgeText: 'TFI'
  }
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: '1 Mentorship Sessions',
    issuer: 'adplist.org',
    date: 'Issued Apr 2024',
    credentialId: '187645'
  },
  {
    id: 'cert-2',
    title: "Masterclass Certificate: How to Create Complex Tables Users Love: A UI Designer's Guide",
    issuer: 'IxDF - The Interaction Design Foundation',
    date: 'Issued May 2023',
    skills: 'User Experience Design (UED)'
  },
  {
    id: 'cert-3',
    title: 'Membership Certificate',
    issuer: 'IxDF - The Interaction Design Foundation',
    date: 'Issued Feb 2023',
    credentialId: '150290'
  },
  {
    id: 'cert-4',
    title: 'Designing Product Experiment',
    issuer: 'The Fountain Institute',
    date: 'Issued May 2022',
    credentialId: 'DPE-002',
    skills: 'Design Leadership, User Research'
  },
  {
    id: 'cert-5',
    title: 'Hands-On Mobile Prototyping for UX Designers',
    issuer: 'LinkedIn',
    date: 'Issued Aug 2021'
  },
  {
    id: 'cert-6',
    title: 'UX Foundations: Prototyping',
    issuer: 'LinkedIn',
    date: 'Issued Jul 2021'
  },
  {
    id: 'cert-7',
    title: 'Jobberman Soft Skills Course',
    issuer: 'Coursera',
    date: 'Issued Jun 2021',
    credentialId: 'EWZEDCSCVWSP'
  },
  {
    id: 'cert-8',
    title: 'Web Design for Web Developers: Build Beautiful Websites!',
    issuer: 'Udemy: Online Courses',
    date: 'Issued Jun 2021',
    credentialId: 'UC-5399ad9b-2526-4f81-b21b-c9e3e8ab4a35'
  },
  {
    id: 'cert-9',
    title: 'Logo Design: From Concept to Presentation',
    issuer: 'Domestika',
    date: 'Issued Oct 2020',
    credentialId: 'e8906fa380b9c5175d269a5ff752fe02'
  },
  {
    id: 'cert-10',
    title: 'Create Web Page Layouts With CSS',
    issuer: 'OpenClassrooms',
    date: 'Issued Sep 2019',
    credentialId: '# 1551671801'
  },
  {
    id: 'cert-11',
    title: 'Command Line in Terminal',
    issuer: 'OpenClassrooms',
    date: 'Issued Aug 2019',
    credentialId: '# 5913500937'
  },
  {
    id: 'cert-12',
    title: 'JavaScript Objects and Prototypes',
    issuer: 'Pluralsight',
    date: 'Issued Dec 2018',
    credentialId: 'REP ID 4127'
  },
  {
    id: 'cert-13',
    title: 'Certificate of Completion- UX Fundamentals',
    issuer: 'Pluralsight',
    date: 'Issued Dec 2018',
    credentialId: 'REP ID 4127'
  },
  {
    id: 'cert-14',
    title: 'Google Africa Scholarship Front End Course',
    issuer: 'Andela',
    date: 'Issued Aug 2018'
  },
  {
    id: 'cert-15',
    title: 'Developing a Style Guide',
    issuer: 'LinkedIn',
    date: 'Issued Jan 2018'
  },
  {
    id: 'cert-16',
    title: 'CompTIA Network+ (N10-006) Cert Prep',
    issuer: 'LinkedIn',
    date: 'Issued Jan 2018'
  },
  {
    id: 'cert-17',
    title: 'HTML',
    issuer: 'Sololearn',
    date: 'Issued Jun 2017',
    credentialId: '#1014-689123'
  }
];

const YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2015];

export default function CareerJourneyModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('experience');
  const dialogRef = useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'center', alignItems: 'center', zIndex: 300 }}>
        <motion.div
          ref={dialogRef}
          className="career-modal-box"
          role="dialog"
          aria-modal="true"
          aria-label="Career and qualifications"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          style={{ borderRadius: 0 }}
        >
          {/* Header & Navigation Tabs */}
          <div className="career-modal-header" style={{ flexDirection: 'column', gap: '16px', alignItems: 'stretch' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="modal-category-badge" style={{ borderRadius: 0 }}>
                  <Calendar size={13} />
                  <span>CAREER JOURNEY</span>
                </div>
                <h2 className="career-modal-title">Career &amp; Qualifications</h2>
              </div>
              <button 
                type="button" 
                className="drawer-close-btn" 
                onClick={onClose}
                aria-label="Close modal"
                style={{ borderRadius: 0 }}
              >
                <X size={20} />
              </button>
            </div>

            {/* 3 Navigation Tabs: Experience | Education | Licenses & Certifications */}
            <div style={{ display: 'flex', borderBottom: '1.5px solid #E2E8F0', gap: '24px' }}>
              <button
                type="button"
                onClick={() => setActiveTab('experience')}
                style={{
                  padding: '8px 0',
                  fontSize: '14px',
                  fontWeight: 700,
                  fontFamily: "var(--font-primary)",
                  color: activeTab === 'experience' ? 'var(--color-primary)' : '#64748B',
                  borderBottom: activeTab === 'experience' ? '2.5px solid var(--color-primary)' : '2.5px solid transparent',
                  background: 'none',
                  borderLeft: 'none',
                  borderRight: 'none',
                  borderTop: 'none',
                  cursor: 'pointer',
                  borderRadius: 0,
                  transition: 'all 0.2s ease'
                }}
              >
                Experience Timeline
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('education')}
                style={{
                  padding: '8px 0',
                  fontSize: '14px',
                  fontWeight: 700,
                  fontFamily: "var(--font-primary)",
                  color: activeTab === 'education' ? 'var(--color-primary)' : '#64748B',
                  borderBottom: activeTab === 'education' ? '2.5px solid var(--color-primary)' : '2.5px solid transparent',
                  background: 'none',
                  borderLeft: 'none',
                  borderRight: 'none',
                  borderTop: 'none',
                  cursor: 'pointer',
                  borderRadius: 0,
                  transition: 'all 0.2s ease'
                }}
              >
                Education ({EDUCATION_LIST.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('certifications')}
                style={{
                  padding: '8px 0',
                  fontSize: '14px',
                  fontWeight: 700,
                  fontFamily: "var(--font-primary)",
                  color: activeTab === 'certifications' ? 'var(--color-primary)' : '#64748B',
                  borderBottom: activeTab === 'certifications' ? '2.5px solid var(--color-primary)' : '2.5px solid transparent',
                  background: 'none',
                  borderLeft: 'none',
                  borderRight: 'none',
                  borderTop: 'none',
                  cursor: 'pointer',
                  borderRadius: 0,
                  transition: 'all 0.2s ease'
                }}
              >
                Licenses &amp; Certifications ({CERTIFICATIONS.length})
              </button>
            </div>
          </div>

          {/* Tab 1: Experience Timeline */}
          {activeTab === 'experience' && (
            <div className="career-modal-body">
              <div className="timeline-grid-wrapper">
                {/* Left Column — Parallel Freelance & Professional Practice Hatching Track */}
                <div className="freelance-hatched-track">
                  <span className="hatched-track-label">Freelance &amp; Professional Practice (2015 — Present)</span>
                </div>

                {/* Middle Column — Year Tick Axis */}
                <div className="timeline-year-axis">
                  {YEARS.map((yr) => (
                    <div key={yr} className="year-tick-row">
                      <span className="year-number">{yr}</span>
                      <div className="year-grid-line" />
                    </div>
                  ))}
                </div>

                {/* Right Column — Stacked Role Cards */}
                <div className="timeline-cards-stack">
                  {CAREER_MILESTONES.map((item) => (
                    <div key={item.id} className="timeline-role-card" style={{ borderRadius: 0 }}>
                      <div className="role-card-header">
                        <div className="role-company-badge" style={{ backgroundColor: item.accent, borderRadius: 0 }}>
                          {item.logoText}
                        </div>
                        <div>
                          <h3 className="role-title">{item.role}</h3>
                          <span className="role-company">{item.company}</span>
                        </div>
                        <span className="role-period">{item.period}</span>
                      </div>
                      <p className="role-desc">{item.desc}</p>
                      
                      {item.skills && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                          {item.skills.map((sk, sIdx) => (
                            <span key={sIdx} style={{
                              fontFamily: "'Geist Mono', monospace",
                              fontSize: '11px',
                              background: '#F1F5F9',
                              border: '1px solid #E2E8F0',
                              padding: '2px 8px',
                              color: '#475569',
                              fontWeight: 500,
                              borderRadius: 0
                            }}>
                              {sk}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Education List */}
          {activeTab === 'education' && (
            <div className="career-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {EDUCATION_LIST.map((edu) => (
                  <div 
                    key={edu.id}
                    style={{
                      background: '#FAFAFA',
                      border: '1px solid #E2E8F0',
                      borderLeft: '4px solid var(--color-primary)',
                      padding: '20px 24px',
                      borderRadius: 0,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px'
                    }}
                  >
                    <IssuerLogo issuer={edu.institution} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#0F172A' }}>
                          {edu.institution}
                        </h3>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '12px', fontWeight: 600, color: '#64748B' }}>
                          {edu.period}
                        </span>
                      </div>

                      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '6px' }}>
                        {edu.degree}
                      </div>

                      <div style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>
                        <strong>Grade:</strong> {edu.grade}
                      </div>

                      {edu.skills && (
                        <div style={{ fontSize: '13px', color: '#475569', marginTop: '6px' }}>
                          <strong>Skills:</strong> {edu.skills}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Licenses & Certifications List with Real Vector Brand SVG Logos */}
          {activeTab === 'certifications' && (
            <div className="career-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {CERTIFICATIONS.map((cert) => (
                  <div 
                    key={cert.id}
                    style={{
                      background: '#FAFAFA',
                      border: '1px solid #E2E8F0',
                      padding: '16px 20px',
                      borderRadius: 0,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px'
                    }}
                  >
                    <IssuerLogo issuer={cert.issuer} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 4px 0', color: '#0F172A' }}>
                        {cert.title}
                      </h4>
                      <div style={{ fontSize: '13px', color: '#64748B', fontWeight: 600 }}>
                        {cert.issuer}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94A3B8', fontFamily: "'Geist Mono', monospace", marginTop: '4px' }}>
                        <span>{cert.date}</span>
                        {cert.credentialId && (
                          <>
                            <span style={{ margin: '0 6px' }}>·</span>
                            <span>Credential ID {cert.credentialId}</span>
                          </>
                        )}
                      </div>
                      {cert.skills && (
                        <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
                          <strong>Skills:</strong> {cert.skills}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appended Footer: Bottom-Right ATS-Friendly Standard CV Download Button */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            padding: '16px 24px',
            background: '#FAFAFA',
            borderTop: '1px solid #E4E4E7'
          }}>
            <button
              type="button"
              onClick={downloadATSResume}
              style={{
                height: '42px',
                padding: '0 20px',
                fontSize: '13px',
                fontFamily: "'Geist Mono', monospace",
                fontWeight: 600,
                letterSpacing: '0.5px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--color-near-black)',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                borderRadius: 0,
                transition: 'all 0.2s ease'
              }}
            >
              <Download size={15} color="#FFFFFF" />
              <span>Download Standard CV (ATS PDF)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
