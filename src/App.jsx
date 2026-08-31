import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Palette } from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import Sidebar from './components/Sidebar';
import HeaderHero from './components/HeaderHero';
import TabBar from './components/TabBar';
import ProjectCard from './components/ProjectCard';
import PixelMatrixPattern from './components/PixelMatrixPattern';
import StackedExecutiveText from './components/StackedExecutiveText';
import MobileNavBar from './components/MobileNavBar';
import { portfolioProjects } from './data/portfolioData';

// Overlays are never needed on first paint — split them out of the
// initial bundle so the page renders sooner.
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'));
const ContactModal = lazy(() => import('./components/ContactModal'));
const TasteCraftPanel = lazy(() => import('./components/TasteCraftPanel'));
const CareerJourneyModal = lazy(() => import('./components/CareerJourneyModal'));
const RecruiterPerksModal = lazy(() => import('./components/RecruiterPerksModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));

// Radix Color System Scale Tokens (Hue-Matched Neutrals & Accents)
export const RADIX_COLOR_SCALES = {
  '#3B82F6': {
    name: 'Soft Cobalt',
    primary: '#3B82F6',
    bgSubtle: '#F8FAFC',
    borderSubtle: '#CBD5E1',
    textMuted: '#64748B',
    badgeSubtle: '#F1F5F9'
  },
  '#10B981': {
    name: 'Soft Sage',
    primary: '#10B981',
    bgSubtle: '#F4FBF7',
    borderSubtle: '#C6EAD8',
    textMuted: '#475569',
    badgeSubtle: '#ECFDF5'
  },
  '#F97316': {
    name: 'Soft Copper',
    primary: '#F97316',
    bgSubtle: '#FFFDFB',
    borderSubtle: '#FED7AA',
    textMuted: '#78350F',
    badgeSubtle: '#FFF7ED'
  },
  '#8B5CF6': {
    name: 'Soft Violet',
    primary: '#8B5CF6',
    bgSubtle: '#FAF5FF',
    borderSubtle: '#DDD6FE',
    textMuted: '#6B21A8',
    badgeSubtle: '#F5F3FF'
  },
  '#EC4899': {
    name: 'Soft Rose',
    primary: '#EC4899',
    bgSubtle: '#FFF5F8',
    borderSubtle: '#FBCFE8',
    textMuted: '#831843',
    badgeSubtle: '#FDF2F8'
  },
  '#14B8A6': {
    name: 'Soft Teal',
    primary: '#14B8A6',
    bgSubtle: '#F0FDFA',
    borderSubtle: '#99F6E4',
    textMuted: '#115E59',
    badgeSubtle: '#CCFBF1'
  }
};

const hexToRgb = (hex) => {
  let c = hex.replace('#', '');
  if (c.length === 3) c = c.split('').map(x => x + x).join('');
  const num = parseInt(c, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
};

export default function App() {
  const [activeTab, setActiveTab] = useState('product');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isTastePanelOpen, setIsTastePanelOpen] = useState(false);
  const [isCareerOpen, setIsCareerOpen] = useState(false);
  const [isPerksOpen, setIsPerksOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Play the intro choreography once per session
  const [introPlaying] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (sessionStorage.getItem('intro-played')) return false;
    sessionStorage.setItem('intro-played', 'true');
    return true;
  });

  // ⌘K / Ctrl+K opens the command palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  
  // Taste Customization States (Radix Color Default: Soft Cobalt #3B82F6)
  const [activeColor, setActiveColor] = useState('#3B82F6');
  const [vectorVariant, setVectorVariant] = useState('tech-cross');

  // Dynamically update Radix Color System CSS custom properties
  useEffect(() => {
    const scale = RADIX_COLOR_SCALES[activeColor] || RADIX_COLOR_SCALES['#3B82F6'];
    const { r, g, b } = hexToRgb(scale.primary);

    document.documentElement.style.setProperty('--color-primary', scale.primary);
    document.documentElement.style.setProperty('--color-electric-blue', scale.primary);
    document.documentElement.style.setProperty('--radix-bg-subtle', scale.bgSubtle);
    document.documentElement.style.setProperty('--radix-border-subtle', scale.borderSubtle);
    document.documentElement.style.setProperty('--radix-text-muted', scale.textMuted);
    document.documentElement.style.setProperty('--radix-badge-subtle', scale.badgeSubtle);
    document.documentElement.style.setProperty('--color-primary-alpha', `rgba(${r}, ${g}, ${b}, 0.35)`);
    document.documentElement.style.setProperty('--color-primary-subtle', `rgba(${r}, ${g}, ${b}, 0.05)`);
  }, [activeColor]);

  // Filter projects directly based on active tab category ('product', 'brand', 'ai-exp')
  const filteredProjects = portfolioProjects.filter(
    (proj) => proj.category === activeTab
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className={`portfolio-viewport-wrapper all-lines-primary${introPlaying ? ' intro-play' : ''}`}>
      {/* Keyboard skip link — first focusable element */}
      <a className="skip-link" href="#main-content">Skip to content</a>

      {/* Native Dynamic Vector Pattern Canvas */}
      <PixelMatrixPattern variant={vectorVariant} />

      {/* Sleek Floating Action Button (FAB) for Taste Crafting Studio */}
      <button
        type="button"
        className="taste-fab-button"
        onClick={() => setIsTastePanelOpen(true)}
        title="Open Taste Crafting Studio"
        aria-label="Open Taste Crafting Studio"
      >
        <Palette size={22} color="#FFFFFF" />
      </button>

      <div className="portfolio-canvas">
        {/* Intentional 4 Vertical Grid Lines (x: 56, x: 598, x: 618, x: 1384) */}
        <div className="vertical-divider-outer-left" />
        <div className="vertical-divider-left" />
        <div className="vertical-divider-right" />
        <div className="vertical-divider-outer-right" />

        <main className={`portfolio-grid canvas-texture-paper${activeTab === 'product' ? ' is-home' : ''}`}>
          {/* Left Column — Lanyard Badge Personal Card */}
          <Sidebar 
            onOpenContact={() => setIsContactOpen(true)} 
            onOpenCareer={() => setIsCareerOpen(true)}
            onOpenPerks={() => setIsPerksOpen(true)}
          />

          {/* Right Column — Main Content Stream */}
          <section className="main-content-column" id="main-content" tabIndex={-1}>
            {/* Fixed Sticky Header Group (Top Shader Banner + 3 Navigation Tabs) */}
            <div className="right-header-sticky-group">
              <HeaderHero activeColor={activeColor} />
              <TabBar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onOpenPalette={() => setIsPaletteOpen(true)}
              />
            </div>

            {/* Stacked Executive Text Flow */}
            <StackedExecutiveText activeTab={activeTab} />

            {/* Clean Project Cards Stream (No redundant mid-page section header) */}
            <div className="project-cards-stack">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelectProject={(proj) => setSelectedProject(proj)}
                />
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Overlays — all code-split; each renders null until opened */}
      <Suspense fallback={null}>
        {isTastePanelOpen && (
          <TasteCraftPanel
            isOpen={isTastePanelOpen}
            onClose={() => setIsTastePanelOpen(false)}
            activeColor={activeColor}
            onColorChange={setActiveColor}
            patternVariant={vectorVariant}
            onPatternChange={setVectorVariant}
          />
        )}

        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        {isContactOpen && (
          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
          />
        )}

        {isCareerOpen && (
          <CareerJourneyModal
            isOpen={isCareerOpen}
            onClose={() => setIsCareerOpen(false)}
          />
        )}

        {isPerksOpen && (
          <RecruiterPerksModal
            isOpen={isPerksOpen}
            onClose={() => setIsPerksOpen(false)}
          />
        )}
      </Suspense>

      {/* Native fixed bottom navigation — mobile only */}
      <MobileNavBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenPalette={() => setIsPaletteOpen(true)}
      />

      {/* ⌘K Command Palette */}
      <Suspense fallback={null}>
        {isPaletteOpen && (
          <CommandPalette
            isOpen={isPaletteOpen}
            onClose={() => setIsPaletteOpen(false)}
            onSelectTab={setActiveTab}
            onSelectProject={setSelectedProject}
            onOpenContact={() => setIsContactOpen(true)}
            onOpenCareer={() => setIsCareerOpen(true)}
            onOpenPerks={() => setIsPerksOpen(true)}
          />
        )}
      </Suspense>
    </div>
    </MotionConfig>
  );
}
