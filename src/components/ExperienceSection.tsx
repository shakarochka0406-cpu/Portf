import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { ExperienceItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceSectionProps {
  items: ExperienceItem[];
  onAddRecord: (record: Omit<ExperienceItem, 'id'>) => Promise<void>;
}

export function ExperienceSection({ items, onAddRecord }: ExperienceSectionProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [kind, setKind] = useState<'experience' | 'learning'>('experience');
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [period, setPeriod] = useState('');
  const [tasksText, setTasksText] = useState('');
  const [responsibilitiesText, setResponsibilitiesText] = useState('');
  const [achievementsText, setAchievementsText] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const experienceList = items.filter((item) => item.kind === 'experience');
  const learningList = items.filter((item) => item.kind === 'learning');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim() || !organization.trim() || !period.trim()) {
      setFormError('Заполните должность/направление, организацию и период.');
      return;
    }

    setFormError('');
    setSaving(true);
    try {
      await onAddRecord({
        role: role.trim(),
        organization: organization.trim(),
        period: period.trim(),
        tasks: tasksText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        responsibilities: responsibilitiesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        achievements: achievementsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        kind,
      });

      setRole('');
      setOrganization('');
      setPeriod('');
      setTasksText('');
      setResponsibilitiesText('');
      setAchievementsText('');
      setShowAddForm(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      id="experience"
      className="relative z-10 py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="03 / ОПЫТ И РАЗВИТИЕ"
          line1="ОПЫТ."
          line2="ЭВОЛЮЦИЯ."
          rightSlot={
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="px-5 py-3 min-h-[44px] border border-white/[0.2] hover:border-[#E44732] text-white font-mono text-xs tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showAddForm ? <X size={14} /> : <Plus size={14} />}
              <span>{showAddForm ? 'ЗАКРЫТЬ ФОРМУ' : 'ДОБАВИТЬ ЗАПИСЬ'}</span>
            </button>
          }
        />

        {/* Add Record Drawer */}
        {showAddForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-16 bg-[#0A0A0A] border border-white/[0.15] p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <h3 className="font-mono text-xs tracking-[0.18em] text-white uppercase">
                НОВАЯ ЗАПИСЬ В ХРОНОЛОГИИ
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setKind('experience')}
                  className={`px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase border cursor-pointer ${
                    kind === 'experience'
                      ? 'bg-white text-[#050505] border-white'
                      : 'text-[#858585] border-white/[0.12]'
                  }`}
                >
                  ОПЫТ
                </button>
                <button
                  type="button"
                  onClick={() => setKind('learning')}
                  className={`px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase border cursor-pointer ${
                    kind === 'learning'
                      ? 'bg-white text-[#050505] border-white'
                      : 'text-[#858585] border-white/[0.12]'
                  }`}
                >
                  ОБУЧЕНИЕ И РАЗВИТИЕ
                </button>
              </div>
            </div>

            {formError && (
              <p role="alert" className="font-mono text-xs text-[#E44732]">
                {formError}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="exp-role"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
                >
                  ДОЛЖНОСТЬ / ТРЕК *
                </label>
                <input
                  id="exp-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Например: Продуктовый менеджер"
                  className="w-full bg-[#111111] border border-white/[0.14] text-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E44732]"
                />
              </div>

              <div>
                <label
                  htmlFor="exp-org"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
                >
                  ОРГАНИЗАЦИЯ / КОНТЕКСТ *
                </label>
                <input
                  id="exp-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Например: Цифровая студия"
                  className="w-full bg-[#111111] border border-white/[0.14] text-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E44732]"
                />
              </div>

              <div>
                <label
                  htmlFor="exp-period"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
                >
                  ПЕРИОД *
                </label>
                <input
                  id="exp-period"
                  type="text"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  placeholder="Например: 2026 — НАСТОЯЩЕЕ ВРЕМЯ"
                  className="w-full bg-[#111111] border border-white/[0.14] text-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:border-[#E44732]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="exp-tasks"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
                >
                  ОСНОВНЫЕ ЗАДАЧИ (ПО СТРОКАМ)
                </label>
                <textarea
                  id="exp-tasks"
                  rows={3}
                  value={tasksText}
                  onChange={(e) => setTasksText(e.target.value)}
                  placeholder="Каждая задача с новой строки"
                  className="w-full bg-[#111111] border border-white/[0.14] text-[#D5D5D5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E44732]"
                />
              </div>

              <div>
                <label
                  htmlFor="exp-resp"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
                >
                  ОТВЕТСТВЕННОСТЬ (ПО СТРОКАМ)
                </label>
                <textarea
                  id="exp-resp"
                  rows={3}
                  value={responsibilitiesText}
                  onChange={(e) => setResponsibilitiesText(e.target.value)}
                  placeholder="Ключевая зона ответственности"
                  className="w-full bg-[#111111] border border-white/[0.14] text-[#D5D5D5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E44732]"
                />
              </div>

              <div>
                <label
                  htmlFor="exp-ach"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
                >
                  ДОСТИЖЕНИЯ / РЕЗУЛЬТАТ
                </label>
                <textarea
                  id="exp-ach"
                  rows={3}
                  value={achievementsText}
                  onChange={(e) => setAchievementsText(e.target.value)}
                  placeholder="Практический результат"
                  className="w-full bg-[#111111] border border-white/[0.14] text-[#D5D5D5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E44732]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-3 bg-[#E44732] hover:bg-[#B9372B] text-white font-mono text-xs tracking-[0.14em] uppercase cursor-pointer disabled:opacity-50"
              >
                {saving ? 'СОХРАНЕНИЕ...' : 'СОХРАНИТЬ ЗАПИСЬ'}
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-6 py-3 border border-white/[0.15] text-[#D5D5D5] hover:text-white font-mono text-xs tracking-[0.14em] uppercase cursor-pointer"
              >
                ОТМЕНА
              </button>
            </div>
          </form>
        )}

        {/* Vertical Minimalist Timeline */}
        <div className="relative border-l border-white/[0.14] space-y-14 mb-20 sm:mb-24 ml-1.5">
          {experienceList.map((entry) => (
            <article key={entry.id} className="relative pl-7 sm:pl-11">
              <span
                aria-hidden="true"
                className="absolute left-[-5px] top-2.5 w-[9px] h-[9px] bg-[#050505] border border-[#E44732]"
              />

              <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-tight">
                    {entry.role}
                  </h3>
                  <p className="font-mono text-xs tracking-[0.14em] text-[#858585] uppercase mt-1">
                    {entry.organization}
                  </p>
                </div>
                <span className="font-mono text-xs tracking-[0.16em] text-[#E44732] tabular-nums shrink-0">
                  {entry.period}
                </span>
              </div>

              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#858585] uppercase mb-3">
                    ОСНОВНЫЕ ЗАДАЧИ
                  </h4>
                  <ul className="space-y-2 text-sm text-[#D5D5D5] leading-relaxed">
                    {entry.tasks.map((task, idx) => (
                      <li key={idx}>— {task}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#858585] uppercase mb-3">
                    ОТВЕТСТВЕННОСТЬ
                  </h4>
                  <ul className="space-y-2 text-sm text-[#D5D5D5] leading-relaxed">
                    {entry.responsibilities.map((resp, idx) => (
                      <li key={idx}>— {resp}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#858585] uppercase mb-3">
                    ДОСТИЖЕНИЯ
                  </h4>
                  <ul className="space-y-2 text-sm text-white leading-relaxed">
                    {entry.achievements.map((ach, idx) => (
                      <li key={idx}>— {ach}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* LEARNING & DEVELOPMENT Block */}
        <div className="pt-12 border-t border-white/[0.12]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#E44732] uppercase mb-2">
                НЕПРЕРЫВНОЕ РАЗВИТИЕ
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-white uppercase tracking-tight">
                ОБУЧЕНИЕ И РАЗВИТИЕ
              </h3>
            </div>
            <span className="font-mono text-xs tracking-[0.14em] text-[#555555]">
              АКТУАЛЬНЫЕ НАПРАВЛЕНИЯ
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {learningList.map((track) => (
              <div
                key={track.id}
                className="bg-[#0A0A0A] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.08]">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase">
                      {track.organization}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44732]">
                      {track.period}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl text-white mb-4">
                    {track.role}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#D5D5D5] leading-relaxed">
                    {track.tasks.map((t, i) => (
                      <li key={i}>— {t}</li>
                    ))}
                  </ul>
                </div>

                {track.achievements.length > 0 && (
                  <div className="pt-4 border-t border-white/[0.08] text-xs sm:text-sm text-[#858585]">
                    {track.achievements[0]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
