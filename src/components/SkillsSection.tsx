import { useState } from 'react';
import { Check, Pencil, Plus, X } from 'lucide-react';
import type { SkillGroup } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface SkillsSectionProps {
  skills: SkillGroup[];
  onUpdateGroup: (groupId: string, nextItems: string[]) => Promise<void>;
}

export function SkillsSection({ skills, onUpdateGroup }: SkillsSectionProps) {
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [draftItems, setDraftItems] = useState<string[]>([]);
  const [newSkillText, setNewSkillText] = useState('');
  const [saving, setSaving] = useState(false);

  const startEdit = (group: SkillGroup) => {
    setEditingGroupId(group.id);
    setDraftItems([...group.items]);
    setNewSkillText('');
  };

  const addDraftSkill = () => {
    const trimmed = newSkillText.trim();
    if (!trimmed) return;
    if (!draftItems.includes(trimmed)) {
      setDraftItems((prev) => [...prev, trimmed]);
    }
    setNewSkillText('');
  };

  const removeDraftSkill = (index: number) => {
    setDraftItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSave = async (groupId: string) => {
    setSaving(true);
    try {
      await onUpdateGroup(groupId, draftItems);
      setEditingGroupId(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      id="skills"
      className="relative z-10 py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="04 / КОМПЕТЕНЦИИ И ИНСТРУМЕНТЫ"
          line1="НАВЫКИ."
          line2="СТРУКТУРА КОМПЕТЕНЦИЙ."
          size="md"
          rightSlot={
            <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
              Восемь ключевых направлений компетенций без искусственных
              процентных шкал. Список каждого направления можно редактировать.
            </p>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.08]">
          {skills.map((group, idx) => {
            const isEditing = editingGroupId === group.id;
            return (
              <div
                key={group.id}
                className="p-6 sm:p-7 bg-[#050505]/70 hover:bg-[#0A0A0A] transition-colors duration-200 border-r border-b border-white/[0.08] flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/[0.08]">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#E44732] tabular-nums">
                      0{idx + 1}
                    </span>

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(group)}
                        aria-label={`Редактировать навыки: ${group.title}`}
                        className="font-mono text-[10px] tracking-[0.12em] text-[#555555] hover:text-white uppercase inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Pencil size={11} />
                        <span>ИЗМЕНИТЬ</span>
                      </button>
                    )}
                  </div>

                  <h3 className="font-mono text-xs tracking-[0.12em] text-white uppercase font-medium mb-5 leading-snug">
                    {group.title}
                  </h3>

                  {isEditing ? (
                    <div className="space-y-3">
                      <ul className="space-y-2">
                        {draftItems.map((skill, sIdx) => (
                          <li
                            key={sIdx}
                            className="flex items-center justify-between gap-2 text-xs text-[#D5D5D5] bg-[#111111] border border-white/[0.1] px-2.5 py-1.5"
                          >
                            <span className="truncate">{skill}</span>
                            <button
                              type="button"
                              onClick={() => removeDraftSkill(sIdx)}
                              aria-label={`Удалить ${skill}`}
                              className="text-[#858585] hover:text-[#E44732] cursor-pointer shrink-0"
                            >
                              <X size={13} />
                            </button>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center gap-1.5 pt-1">
                        <input
                          type="text"
                          value={newSkillText}
                          onChange={(e) => setNewSkillText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addDraftSkill();
                            }
                          }}
                          placeholder="Новый навык..."
                          aria-label="Название нового навыка"
                          className="min-w-0 flex-1 bg-[#111111] border border-white/[0.15] text-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#E44732]"
                        />
                        <button
                          type="button"
                          onClick={addDraftSkill}
                          aria-label="Добавить навык"
                          className="p-2 bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => handleSave(group.id)}
                          className="px-3 py-1.5 bg-[#E44732] text-white font-mono text-[10px] tracking-[0.12em] uppercase inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check size={12} />
                          <span>{saving ? '...' : 'СОХРАНИТЬ'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingGroupId(null)}
                          className="px-3 py-1.5 border border-white/[0.15] text-[#858585] hover:text-white font-mono text-[10px] tracking-[0.12em] uppercase cursor-pointer"
                        >
                          ОТМЕНА
                        </button>
                      </div>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="text-sm text-[#D5D5D5] leading-snug border-b border-white/[0.04] pb-2 last:border-b-0 last:pb-0"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
