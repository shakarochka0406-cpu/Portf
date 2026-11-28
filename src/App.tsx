import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { initialPortfolioState } from './data/portfolioData';
import type {
  ExperienceItem,
  PortfolioState,
  ProjectStatus,
} from './types/portfolio';
import {
  addExperienceRecord,
  updateProjectInList,
  updateSkillsInGroup,
} from './utils/portfolioLogic';
import { GridOverlay } from './components/GridOverlay';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectCaseStudy } from './components/ProjectCaseStudy';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'shakar_portfolio_state_v2';
const SECTION_IDS = ['home', 'about', 'projects', 'experience', 'contact'] as const;

function parseSlugFromHash(): string | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/projects\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioState>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as Partial<PortfolioState>;
        if (parsed.projects?.length && parsed.experience?.length && parsed.skills?.length) {
          return {
            projects: parsed.projects,
            experience: parsed.experience,
            skills: parsed.skills,
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return initialPortfolioState;
  });

  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(() =>
    parseSlugFromHash()
  );
  const [activeSection, setActiveSection] = useState<string>('home');

  // Hydrate persisted portfolio state from backend API
  useEffect(() => {
    let cancelled = false;
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PortfolioState | null) => {
        if (!cancelled && data && data.projects?.length) {
          setPortfolio(data);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        // Offline/localStorage fallback already active
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Track currently visible section for Navbar active indicator
  useEffect(() => {
    if (activeProjectSlug !== null) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeProjectSlug]);

  // Sync URL hash changes (browser Back / Forward)
  useEffect(() => {
    const onHashChange = () => {
      setActiveProjectSlug(parseSlugFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const persistPortfolio = useCallback(async (nextState: PortfolioState) => {
    setPortfolio(nextState);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage quota errors
    }

    try {
      await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextState),
      });
    } catch {
      // LocalStorage still keeps edits resiliently
    }
  }, []);

  const handleSelectProject = useCallback((slug: string) => {
    setActiveProjectSlug(slug);
    window.location.hash = `#/projects/${slug}`;
  }, []);

  const handleBackToProjects = useCallback(() => {
    setActiveProjectSlug(null);
    window.location.hash = '#projects';
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const handleNavigateSection = useCallback(
    (href: string) => {
      const id = href.replace(/^#/, '');
      setActiveSection(id);
      if (activeProjectSlug !== null) {
        setActiveProjectSlug(null);
        window.location.hash = href;
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.location.hash = href;
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeProjectSlug]
  );

  const handleUpdateProject = useCallback(
    async (
      projectId: string,
      patch: { summary: string; status: ProjectStatus }
    ) => {
      const nextProjects = updateProjectInList(portfolio.projects, projectId, patch);
      await persistPortfolio({ ...portfolio, projects: nextProjects });
    },
    [portfolio, persistPortfolio]
  );

  const handleAddExperience = useCallback(
    async (record: Omit<ExperienceItem, 'id'>) => {
      const nextExperience = addExperienceRecord(portfolio.experience, record);
      await persistPortfolio({ ...portfolio, experience: nextExperience });
    },
    [portfolio, persistPortfolio]
  );

  const handleUpdateSkillGroup = useCallback(
    async (groupId: string, nextItems: string[]) => {
      const nextSkills = updateSkillsInGroup(portfolio.skills, groupId, nextItems);
      await persistPortfolio({ ...portfolio, skills: nextSkills });
    },
    [portfolio, persistPortfolio]
  );

  const activeProject = activeProjectSlug
    ? portfolio.projects.find((p) => p.slug === activeProjectSlug) ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#D5D5D5] relative overflow-x-clip">
        <GridOverlay />
        <Navbar
          onNavigateSection={handleNavigateSection}
          activeProjectSlug={activeProjectSlug}
          activeSection={activeSection}
        />

        {activeProject ? (
          <ProjectCaseStudy
            project={activeProject}
            allProjects={portfolio.projects}
            onBack={handleBackToProjects}
            onSelectProject={handleSelectProject}
            onUpdateProject={handleUpdateProject}
            onNavigateContact={() => handleNavigateSection('#contact')}
          />
        ) : (
          <main>
            <HeroSection onNavigate={handleNavigateSection} />
            <AboutSection />
            <ProjectsSection
              projects={portfolio.projects}
              onSelectProject={handleSelectProject}
              onUpdateProject={handleUpdateProject}
            />
            <ExperienceSection
              items={portfolio.experience}
              onAddRecord={handleAddExperience}
            />
            <SkillsSection
              skills={portfolio.skills}
              onUpdateGroup={handleUpdateSkillGroup}
            />
            <PhilosophySection />
            <ContactSection />
          </main>
        )}

        <Footer onNavigateSection={handleNavigateSection} />
      </div>
    </MotionConfig>
  );
}
