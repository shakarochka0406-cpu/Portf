import { Check, X } from 'lucide-react';
import { STATUS_LABELS } from '../config/siteConfig';
import type { ProjectStatus } from '../types/portfolio';

export const PROJECT_STATUS_OPTIONS: ProjectStatus[] = [
  'In Development',
  'Active Prototype',
  'Concept & Architecture',
  'Research Concept',
  'Paused / Archive',
];

interface ProjectEditFormProps {
  idPrefix: string;
  status: ProjectStatus;
  summary: string;
  saving: boolean;
  onStatusChange: (status: ProjectStatus) => void;
  onSummaryChange: (summary: string) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel?: string;
}

export function ProjectEditForm({
  idPrefix,
  status,
  summary,
  saving,
  onStatusChange,
  onSummaryChange,
  onSave,
  onCancel,
  saveLabel = 'СОХРАНИТЬ',
}: ProjectEditFormProps) {
  return (
    <div className="space-y-4 pt-4 border-t border-white/[0.08]">
      <div>
        <label
          htmlFor={`${idPrefix}-status`}
          className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
        >
          СТАТУС ПРОЕКТА
        </label>
        <select
          id={`${idPrefix}-status`}
          value={status}
          onChange={(e) => onStatusChange(e.target.value as ProjectStatus)}
          className="w-full sm:w-80 bg-[#111111] border border-white/[0.15] text-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:border-[#E44732]"
        >
          {PROJECT_STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {STATUS_LABELS[option]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-summary`}
          className="block font-mono text-[11px] tracking-[0.14em] text-[#858585] uppercase mb-1.5"
        >
          КРАТКОЕ ОПИСАНИЕ
        </label>
        <textarea
          id={`${idPrefix}-summary`}
          rows={3}
          value={summary}
          onChange={(e) => onSummaryChange(e.target.value)}
          className="w-full bg-[#111111] border border-white/[0.15] text-[#D5D5D5] px-3.5 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-[#E44732]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={saving || !summary.trim()}
          onClick={onSave}
          className="px-5 py-2.5 min-h-[40px] bg-[#E44732] hover:bg-[#B9372B] text-white font-mono text-[11px] tracking-[0.14em] uppercase inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
        >
          <Check size={14} />
          <span>{saving ? 'СОХРАНЕНИЕ...' : saveLabel}</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 min-h-[40px] border border-white/[0.15] text-[#D5D5D5] hover:text-white font-mono text-[11px] tracking-[0.14em] uppercase inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <X size={14} />
          <span>ОТМЕНА</span>
        </button>
      </div>
    </div>
  );
}
