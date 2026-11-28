import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Pencil } from 'lucide-react';
import { CATEGORY_LABELS, STATUS_LABELS } from '../config/siteConfig';
import type { Project, ProjectCategory, ProjectStatus } from '../types/portfolio';
import { filterProjects } from '../utils/portfolioLogic';
import { EditorialImage } from './EditorialImage';
import { ProjectEditForm } from './ProjectEditForm';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (slug: string) => void;
  onUpdateProject: (
    projectId: string,
    patch: { summary: string; status: ProjectStatus }
  ) => Promise<void>;
}

const CATEGORIES: ProjectCategory[] = [
  'ALL',
  'PRODUCT & CRM',
  'SYSTEMS & LMS',
  'SAAS & AUTOMATION',
  'RESEARCH & OSINT',
];

export function ProjectsSection({
  projects,
  onSelectProject,
  onUpdateProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftSummary, setDraftSummary] = useState('');
  const [draftStatus, setDraftStatus] = useState<ProjectStatus>('In Development');
  const [savingId, setSavingId] = useState<string | null>(null);

  const visibleProjects = filterProjects(projects, activeCategory);

  const startEditing = (project: Project) => {
    setEditingId(project.id);
    setDraftSummary(project.summary);
    setDraftStatus(project.status);
  };

  const handleSave = async (projectId: string) => {
    if (!draftSummary.trim()) return;
    setSavingId(projectId);
    try {
      await onUpdateProject(projectId, {
        summary: draftSummary.trim(),
        status: draftStatus,
      });
      setEditingId(null);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section
      id="projects"
      className="relative z-10 py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="02 / ИЗБРАННЫЕ СИСТЕМЫ И КОНЦЕПТЫ"
          line1="ИЗБРАННЫЕ РАБОТЫ."
          line2="РЕАЛЬНЫЕ ИДЕИ."
          rightSlot={
            <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
              Проекты разной степени зрелости — от активных прототипов до
              исследовательских концепций. Каждый кейс раскрывает проблему,
              архитектуру решения и текущий этап.
            </p>
          }
        />

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Фильтр проектов по категориям"
          className="flex flex-wrap items-center gap-2 pb-10 border-b border-white/[0.1]"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 min-h-[42px] font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'bg-white text-[#050505] border-white font-medium'
                    : 'bg-transparent text-[#858585] border-white/[0.12] hover:text-white hover:border-white/30'
                }`}
              >
                {CATEGORY_LABELS[category]}
              </button>
            );
          })}
        </div>

        {/* Editorial Monograph Plates */}
        <div className="divide-y divide-white/[0.1] border-b border-white/[0.1]">
          {visibleProjects.map((project, index) => {
            const isEditing = editingId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Editorial Index & Copy Rail */}
                <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between gap-6">
                  <div>
                    {/* Index + Unboxed Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-white/[0.08] font-mono text-[11px] tracking-[0.14em]">
                      <div className="flex items-center gap-2 text-[#858585]">
                        <span className="text-white tabular-nums">
                          ПРОЕКТ {project.number}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{CATEGORY_LABELS[project.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <span
                        className={
                          project.isConcept
                            ? 'text-[#858585] uppercase'
                            : 'text-[#E44732] uppercase'
                        }
                      >
                        {STATUS_LABELS[project.status]}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-4 mb-4">
                      <span
                        aria-hidden="true"
                        className="font-serif text-3xl sm:text-4xl text-[#555555] group-hover:text-[#E44732] transition-colors duration-300 tabular-nums shrink-0"
                      >
                        {project.number}
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.02] text-white tracking-[-0.015em] uppercase">
                        {project.title}
                      </h3>
                    </div>

                    {isEditing ? (
                      <ProjectEditForm
                        idPrefix={project.id}
                        status={draftStatus}
                        summary={draftSummary}
                        saving={savingId === project.id}
                        onStatusChange={setDraftStatus}
                        onSummaryChange={setDraftSummary}
                        onSave={() => handleSave(project.id)}
                        onCancel={() => setEditingId(null)}
                      />
                    ) : (
                      <p className="text-[#D5D5D5] text-sm sm:text-base leading-relaxed max-w-xl">
                        {project.summary}
                      </p>
                    )}
                  </div>

                  {/* Action Controls */}
                  {!isEditing && (
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.slug)}
                        className="px-6 py-3 min-h-[44px] bg-white text-[#050505] hover:bg-[#E44732] hover:text-white font-mono text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center gap-2.5 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>СМОТРЕТЬ КЕЙС</span>
                        <ArrowUpRight size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => startEditing(project)}
                        aria-label={`Редактировать проект ${project.title}`}
                        className="px-3 py-2 min-h-[40px] font-mono text-[11px] tracking-[0.14em] text-[#858585] hover:text-white uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Pencil size={12} />
                        <span>РЕДАКТИРОВАТЬ</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Editorial Cover Plate */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.slug)}
                    aria-label={`Открыть кейс ${project.title}`}
                    className="block w-full text-left bg-[#0A0A0A] border border-white/[0.1] group-hover:border-white/25 p-2.5 sm:p-3.5 transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E44732]"
                  >
                    <EditorialImage
                      src={project.image}
                      alt={`${project.title} — интерфейс и архитектура`}
                      aspectClass="aspect-[16/10]"
                      fallbackLabel={`ПРОЕКТ ${project.number} — ${project.title}`}
                    />
                    <div className="pt-3 px-1 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#555555] group-hover:text-[#858585] transition-colors">
                      <span>МАКЕТ {project.number} / ИНТЕРФЕЙС И АРХИТЕКТУРА СИСТЕМЫ</span>
                      <span className="text-[#E44732] whitespace-nowrap shrink-0">ОТКРЫТЬ КЕЙС →</span>
                    </div>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
