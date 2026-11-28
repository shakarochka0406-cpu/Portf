import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Pencil,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, STATUS_LABELS } from '../config/siteConfig';
import type { Project, ProjectStatus } from '../types/portfolio';
import { getAdjacentProjects } from '../utils/portfolioLogic';
import { EditorialImage } from './EditorialImage';
import { ProjectEditForm } from './ProjectEditForm';

interface ProjectCaseStudyProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onSelectProject: (slug: string) => void;
  onUpdateProject: (
    projectId: string,
    patch: { summary: string; status: ProjectStatus }
  ) => Promise<void>;
  onNavigateContact: () => void;
}

export function ProjectCaseStudy({
  project,
  allProjects,
  onBack,
  onSelectProject,
  onUpdateProject,
  onNavigateContact,
}: ProjectCaseStudyProps) {
  const { previous, next } = getAdjacentProjects(allProjects, project.slug);
  const [lightboxImage, setLightboxImage] = useState<{
    url: string;
    caption: string;
  } | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draftSummary, setDraftSummary] = useState(project.summary);
  const [draftStatus, setDraftStatus] = useState<ProjectStatus>(project.status);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setIsEditing(false);
    setDraftSummary(project.summary);
    setDraftStatus(project.status);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project.id, project.summary, project.status]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxImage) {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const handleSave = async () => {
    if (!draftSummary.trim()) return;
    setSaving(true);
    try {
      await onUpdateProject(project.id, {
        summary: draftSummary.trim(),
        status: draftStatus,
      });
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="relative z-10 pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Breadcrumb Bar */}
        <div className="pb-8 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="font-mono text-xs tracking-[0.16em] text-[#D5D5D5] hover:text-white uppercase inline-flex items-center gap-2.5 cursor-pointer py-2"
          >
            <ArrowLeft size={15} className="text-[#E44732]" />
            <span>НАЗАД К ПРОЕКТАМ</span>
          </button>

          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#858585]">
            <span>ПРОЕКТ {project.number}</span>
            <span aria-hidden="true">/</span>
            <span>{CATEGORY_LABELS[project.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="text-white tabular-nums">{project.year}</span>
          </div>
        </div>

        {/* 1. Название проекта & 2. Краткое описание */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-12 sm:py-16 border-b border-white/[0.08]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="font-mono text-xs tracking-[0.16em] text-[#E44732] uppercase">
              СТАДИЯ: {STATUS_LABELS[project.status]}
              {project.isConcept ? ' · КОНЦЕПТУАЛЬНАЯ РАЗРАБОТКА' : ''}
            </span>

            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="font-mono text-[11px] tracking-[0.14em] text-[#858585] hover:text-white uppercase inline-flex items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 cursor-pointer"
              >
                <Pencil size={12} />
                <span>РЕДАКТИРОВАТЬ ОПИСАНИЕ / СТАТУС</span>
              </button>
            )}
          </div>

          <h1 className="font-serif font-normal text-white uppercase tracking-[-0.02em] leading-[0.95] text-[clamp(2.5rem,5.5vw,5rem)] text-balance mb-6">
            {project.title}
          </h1>

          {isEditing ? (
            <div className="max-w-3xl bg-[#0A0A0A] border border-white/[0.15] p-6">
              <ProjectEditForm
                idPrefix="cs"
                status={draftStatus}
                summary={draftSummary}
                saving={saving}
                onStatusChange={setDraftStatus}
                onSummaryChange={setDraftSummary}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                saveLabel="СОХРАНИТЬ ИЗМЕНЕНИЯ"
              />
            </div>
          ) : (
            <p className="max-w-3xl text-lg sm:text-xl text-[#D5D5D5] leading-relaxed">
              {project.summary}
            </p>
          )}
        </motion.header>

        {/* 8. Скриншоты интерфейса (Primary Visual Showcase) */}
        <section aria-label="Скриншоты интерфейса" className="py-12 border-b border-white/[0.08]">
          {project.caseStudy.screenshots.map((shot, i) => (
            <div key={i} className="bg-[#0A0A0A] border border-white/[0.1] p-3 sm:p-4">
              <div className="relative group">
                <EditorialImage
                  src={shot.url}
                  alt={`${project.title} — ${shot.caption}`}
                  aspectClass="aspect-video"
                  loading="eager"
                />
                <button
                  type="button"
                  onClick={() => setLightboxImage(shot)}
                  aria-label="Увеличить скриншот интерфейса"
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#050505]/90 border border-white/25 text-white hover:border-[#E44732] font-mono text-[11px] tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Maximize2 size={13} />
                  <span>УВЕЛИЧИТЬ</span>
                </button>
              </div>
              <p className="pt-3 px-1 font-mono text-xs text-[#858585]">
                РИС. 0{i + 1} — {shot.caption}
              </p>
            </div>
          ))}
        </section>

        {/* 3. Проблема & 4. Цель разработки */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-white/[0.08]">
          <section className="py-12 lg:pr-12 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#E44732] uppercase mb-4">
              03 / ПРОБЛЕМА
            </h2>
            <p className="text-base sm:text-lg text-[#D5D5D5] leading-relaxed">
              {project.caseStudy.problem}
            </p>
          </section>

          <section className="py-12 lg:pl-12">
            <h2 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-4">
              04 / ЦЕЛЬ РАЗРАБОТКИ
            </h2>
            <p className="text-base sm:text-lg text-[#D5D5D5] leading-relaxed">
              {project.caseStudy.goal}
            </p>
          </section>
        </div>

        {/* 5. Архитектура решения & 6. Процесс реализации */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-white/[0.08]">
          <section className="py-12 lg:pr-12 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <h2 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-6">
              05 / АРХИТЕКТУРА РЕШЕНИЯ
            </h2>
            <ul className="space-y-4">
              {project.caseStudy.architecture.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-[#D5D5D5]">
                  <span className="font-mono text-xs text-[#E44732] pt-1 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="py-12 lg:pl-12">
            <h2 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-6">
              06 / ПРОЦЕСС РЕАЛИЗАЦИИ
            </h2>
            <ol className="space-y-4">
              {project.caseStudy.process.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4 text-[#D5D5D5]">
                  <span className="font-mono text-xs text-[#858585] pt-1 tabular-nums shrink-0">
                    ЭТАП 0{idx + 1}
                  </span>
                  <span className="text-base leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 7. Использованные технологии, 9. Результат & 10. Ссылка на проект */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/[0.08]">
          <section className="lg:col-span-5 py-12 lg:pr-12 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <h2 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-5">
              07 / ИСПОЛЬЗОВАННЫЕ ТЕХНОЛОГИИ
            </h2>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {project.caseStudy.technologies.map((tech) => (
                <li
                  key={tech}
                  className="py-3 font-mono text-xs tracking-[0.12em] text-[#D5D5D5]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-7 py-12 lg:pl-12 flex flex-col justify-between gap-8">
            <div>
              <h2 className="font-mono text-xs tracking-[0.2em] text-[#E44732] uppercase mb-4">
                09 / РЕЗУЛЬТАТ И ТЕКУЩИЙ ЭТАП
              </h2>
              <p className="text-base sm:text-lg text-[#D5D5D5] leading-relaxed">
                {project.caseStudy.result}
              </p>
            </div>

            <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-1">
                  10 / ССЫЛКА НА ПРОЕКТ
                </span>
                <span className="text-sm text-[#D5D5D5]">
                  {project.caseStudy.projectLinkLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={onNavigateContact}
                className="px-6 py-3 bg-[#E44732] hover:bg-[#B9372B] text-white font-mono text-xs tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{project.caseStudy.projectLinkLabel}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </section>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Навигация по проектам"
          className="pt-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {previous ? (
            <button
              type="button"
              onClick={() => onSelectProject(previous.slug)}
              className="p-6 bg-[#0A0A0A] border border-white/[0.1] hover:border-white/30 text-left transition-colors cursor-pointer group"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#858585] inline-flex items-center gap-2 mb-3">
                <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
                <span>ПРЕДЫДУЩИЙ ПРОЕКТ</span>
              </span>
              <span className="block font-serif text-xl sm:text-2xl text-white uppercase">
                {previous.number} — {previous.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {next && (
            <button
              type="button"
              onClick={() => onSelectProject(next.slug)}
              className="p-6 bg-[#0A0A0A] border border-white/[0.1] hover:border-white/30 text-left sm:text-right transition-colors cursor-pointer group"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#858585] inline-flex items-center sm:justify-end gap-2 mb-3">
                <span>СЛЕДУЮЩИЙ ПРОЕКТ</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="block font-serif text-xl sm:text-2xl text-white uppercase">
                {next.number} — {next.title}
              </span>
            </button>
          )}
        </nav>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Увеличенный просмотр интерфейса"
          className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-sm p-4 sm:p-8 flex flex-col items-center justify-center"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="max-w-6xl w-full bg-[#0A0A0A] border border-white/[0.15] p-3 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
              <span className="font-mono text-xs text-[#D5D5D5]">
                {project.title} — {lightboxImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Закрыть просмотр"
                className="w-10 h-10 flex items-center justify-center border border-white/[0.15] text-white hover:border-[#E44732] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.caption}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain bg-[#050505]"
            />
          </div>
        </div>
      )}
    </main>
  );
}
