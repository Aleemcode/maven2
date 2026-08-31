import React, { useState } from 'react';
import { X, Calendar, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { downloadATSResume } from '../utils/downloadCV';
import useModalBehavior from '../utils/useModalBehavior';

// On-brand monogram: initials in a blueprint frame with corner brackets.
// Replaces inaccurate hand-drawn "brand logos" with one authentic system
// that speaks the portfolio's own architectural language.
const ISSUER_LABELS = [
  ['adplist', 'AD'],
  ['ixdf', 'IX'],
  ['interaction design', 'IX'],
  ['fountain', 'TF'],
  ['linkedin', 'in'],
  ['coursera', 'CO'],
  ['udemy', 'UD'],
  ['domestika', 'DO'],
  ['openclassrooms', 'OC'],
  ['pluralsight', 'PS'],
  ['andela', 'AN'],
  ['sololearn', 'SL'],
  ['ladoke', 'LT'],
  ['lautech', 'LT'],
];

function labelFor(name) {
  const n = (name || '').toLowerCase();
  for (const [key, val] of ISSUER_LABELS) {
    if (n.includes(key)) return val;
  }
  const letters = (name || '').replace(/[^A-Za-z]/g, '');
  return (letters.slice(0, 2) || '··').toUpperCase();
}

function Monogram({ text, size = 40 }) {
  return (
    <div className="cj-monogram" style={{ width: size, height: size }} aria-hidden="true">
      <span className="cj-mono-br tl" />
      <span className="cj-mono-br tr" />
      <span className="cj-mono-br bl" />
      <span className="cj-mono-br br" />
      <span className="cj-mono-text">{text}</span>
    </div>
  );
}

function IssuerLogo({ issuer }) {
  return <Monogram text={labelFor(issuer)} />;
}

const CAREER_MILESTONES = [
  {
    id: 1,
    role: 'Design Team Lead',
    company: 'AFEX',
    period: 'Apr 2024 — Present (2 yrs 5 mos)',
    desc: 'Guiding a team of talented designers while driving the design process from concept to execution, ensuring projects meet both aesthetic and business objectives.',
    logoText: 'AF',
    skills: ['Design Team Lead', 'User Experience (UX)', 'Product Strategy', 'Design Systems']
  },
  {
    id: 2,
    role: 'Senior UX Designer',
    company: 'AFEX',
    period: 'Feb 2021 — Apr 2024 (3 yrs 3 mos)',
    desc: 'Redesigned the experience for the Exchange Communication Network (ECN) trading interface for ComX — Nigeria’s pioneer commodity trading platform, helping tens of thousands of investors make gains from trading grains.',
    logoText: 'AF',
    skills: ['User Interface Design', 'Information Architecture', 'FinTech Platforms']
  },
  {
    id: 3,
    role: 'UI Designer / Frontend Developer',
    company: 'Yoke Solutions Limited',
    period: 'May 2019 — Jan 2021 (1 yr 9 mos)',
    desc: 'Designed intuitive user interfaces and built responsive frontend web applications using HTML, CSS, JavaScript, Shadcn UI, and Tailwind CSS.',
    logoText: 'YS',
    skills: ['UI Design', 'Shadcn UI', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 4,
    role: 'Graphic / UI Designer',
    company: 'Primaldux (Freelance)',
    period: 'Jul 2018 — Apr 2019 (10 mos)',
    desc: 'Crafted visual identities, brand assets, and digital interfaces for client projects.',
    logoText: 'PX',
    skills: ['Graphic Design', 'UI Design', 'Brand Identity']
  },
  {
    id: 5,
    role: 'IT Engineer',
    company: 'Stallion Group of Companies',
    period: 'Dec 2017 — Apr 2019 (1 yr 5 mos)',
    desc: 'Managed IT infrastructure, technical systems, network hardware, and hardware diagnostic operations.',
    logoText: 'SG',
    skills: ['IT Infrastructure', 'Network Hardware', 'Technical Support']
  },
  {
    id: 6,
    role: 'Freelance Graphic Designer',
    company: 'iTrain Skills Hub',
    period: 'Jan 2015 — Apr 2019 (4 yrs 4 mos)',
    desc: 'Designed brand collateral, print media, visual communications, and educational marketing materials.',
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
  { id: 'cert-1', title: '1 Mentorship Sessions', issuer: 'adplist.org', date: 'Issued Apr 2024', credentialId: '187645' },
  { id: 'cert-2', title: "Masterclass Certificate: How to Create Complex Tables Users Love: A UI Designer's Guide", issuer: 'IxDF - The Interaction Design Foundation', date: 'Issued May 2023', skills: 'User Experience Design (UED)' },
  { id: 'cert-3', title: 'Membership Certificate', issuer: 'IxDF - The Interaction Design Foundation', date: 'Issued Feb 2023', credentialId: '150290' },
  { id: 'cert-4', title: 'Designing Product Experiment', issuer: 'The Fountain Institute', date: 'Issued May 2022', credentialId: 'DPE-002', skills: 'Design Leadership, User Research' },
  { id: 'cert-5', title: 'Hands-On Mobile Prototyping for UX Designers', issuer: 'LinkedIn', date: 'Issued Aug 2021' },
  { id: 'cert-6', title: 'UX Foundations: Prototyping', issuer: 'LinkedIn', date: 'Issued Jul 2021' },
  { id: 'cert-7', title: 'Jobberman Soft Skills Course', issuer: 'Coursera', date: 'Issued Jun 2021', credentialId: 'EWZEDCSCVWSP' },
  { id: 'cert-8', title: 'Web Design for Web Developers: Build Beautiful Websites!', issuer: 'Udemy: Online Courses', date: 'Issued Jun 2021', credentialId: 'UC-5399ad9b-2526-4f81-b21b-c9e3e8ab4a35' },
  { id: 'cert-9', title: 'Logo Design: From Concept to Presentation', issuer: 'Domestika', date: 'Issued Oct 2020', credentialId: 'e8906fa380b9c5175d269a5ff752fe02' },
  { id: 'cert-10', title: 'Create Web Page Layouts With CSS', issuer: 'OpenClassrooms', date: 'Issued Sep 2019', credentialId: '# 1551671801' },
  { id: 'cert-11', title: 'Command Line in Terminal', issuer: 'OpenClassrooms', date: 'Issued Aug 2019', credentialId: '# 5913500937' },
  { id: 'cert-12', title: 'JavaScript Objects and Prototypes', issuer: 'Pluralsight', date: 'Issued Dec 2018', credentialId: 'REP ID 4127' },
  { id: 'cert-13', title: 'Certificate of Completion- UX Fundamentals', issuer: 'Pluralsight', date: 'Issued Dec 2018', credentialId: 'REP ID 4127' },
  { id: 'cert-14', title: 'Google Africa Scholarship Front End Course', issuer: 'Andela', date: 'Issued Aug 2018' },
  { id: 'cert-15', title: 'Developing a Style Guide', issuer: 'LinkedIn', date: 'Issued Jan 2018' },
  { id: 'cert-16', title: 'CompTIA Network+ (N10-006) Cert Prep', issuer: 'LinkedIn', date: 'Issued Jan 2018' },
  { id: 'cert-17', title: 'HTML', issuer: 'Sololearn', date: 'Issued Jun 2017', credentialId: '#1014-689123' }
];

const YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2015];

const CJ_TABS = [
  { key: 'experience', label: 'Experience' },
  { key: 'education', label: 'Education' },
  { key: 'certifications', label: 'Certifications' },
];

export default function CareerJourneyModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('experience');
  const dialogRef = useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const counts = { experience: CAREER_MILESTONES.length, education: EDUCATION_LIST.length, certifications: CERTIFICATIONS.length };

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
        >
          {/* Header & Navigation Tabs */}
          <div className="career-modal-header">
            <div className="cj-header-top">
              <div>
                <div className="modal-category-badge">
                  <Calendar size={13} />
                  <span>CAREER JOURNEY</span>
                </div>
                <h2 className="career-modal-title">Career &amp; Qualifications</h2>
              </div>
              <button type="button" className="drawer-close-btn cj-close" onClick={onClose} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <div className="cj-tabs" role="tablist">
              {CJ_TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.key}
                  className={`cj-tab${activeTab === t.key ? ' active' : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                  <span className="cj-tab-count">{counts[t.key]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab 1: Experience Timeline */}
          {activeTab === 'experience' && (
            <div className="career-modal-body">
              <div className="timeline-grid-wrapper">
                <div className="freelance-hatched-track">
                  <span className="hatched-track-label">Freelance &amp; Professional Practice (2015 — Present)</span>
                </div>

                <div className="timeline-year-axis">
                  {YEARS.map((yr) => (
                    <div key={yr} className="year-tick-row">
                      <span className="year-number">{yr}</span>
                      <div className="year-grid-line" />
                    </div>
                  ))}
                </div>

                <div className="timeline-cards-stack">
                  {CAREER_MILESTONES.map((item) => (
                    <div key={item.id} className="timeline-role-card">
                      <div className="role-card-header">
                        <Monogram text={item.logoText} />
                        <div className="role-head-text">
                          <h3 className="role-title">{item.role}</h3>
                          <span className="role-company">{item.company}</span>
                        </div>
                        <span className="role-period">{item.period}</span>
                      </div>
                      <p className="role-desc">{item.desc}</p>

                      {item.skills && (
                        <div className="cj-skill-row">
                          {item.skills.map((sk, sIdx) => (
                            <span key={sIdx} className="cj-skill-chip">{sk}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Education */}
          {activeTab === 'education' && (
            <div className="career-modal-body">
              <div className="cj-list">
                {EDUCATION_LIST.map((edu) => (
                  <div key={edu.id} className="cj-record cj-record-edu">
                    <IssuerLogo issuer={edu.institution} />
                    <div className="cj-record-body">
                      <div className="cj-record-top">
                        <h3 className="cj-record-title">{edu.institution}</h3>
                        <span className="cj-record-period">{edu.period}</span>
                      </div>
                      <div className="cj-record-degree">{edu.degree}</div>
                      <div className="cj-record-meta"><strong>Grade:</strong> {edu.grade}</div>
                      {edu.skills && <div className="cj-record-meta"><strong>Skills:</strong> {edu.skills}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Licenses & Certifications */}
          {activeTab === 'certifications' && (
            <div className="career-modal-body">
              <div className="cj-list">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="cj-record">
                    <IssuerLogo issuer={cert.issuer} />
                    <div className="cj-record-body">
                      <h4 className="cj-record-title cj-record-title-sm">{cert.title}</h4>
                      <div className="cj-record-issuer">{cert.issuer}</div>
                      <div className="cj-record-credential">
                        <span>{cert.date}</span>
                        {cert.credentialId && (
                          <>
                            <span className="cj-dot">·</span>
                            <span>Credential ID {cert.credentialId}</span>
                          </>
                        )}
                      </div>
                      {cert.skills && <div className="cj-record-meta"><strong>Skills:</strong> {cert.skills}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer: ATS CV download */}
          <div className="cj-footer">
            <button type="button" className="cj-download-btn" onClick={downloadATSResume}>
              <Download size={15} />
              <span>Download Standard CV (ATS PDF)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
