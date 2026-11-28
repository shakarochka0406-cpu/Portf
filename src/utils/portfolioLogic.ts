import type {
  ContactFormInput,
  ContactValidationResult,
  ExperienceItem,
  Project,
  ProjectCategory,
  ProjectStatus,
  SkillGroup,
} from '../types/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Укажите имя (минимум 2 символа).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Введите корректный email адрес.';
  }

  if (subject.length < 3) {
    errors.subject = 'Укажите тему сообщения (минимум 3 символа).';
  }

  if (message.length < 10) {
    errors.message = 'Сообщение должно содержать минимум 10 символов.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createSubmissionFingerprint(input: ContactFormInput): string {
  return [
    input.email.trim().toLowerCase(),
    input.subject.trim().toLowerCase(),
    input.message.trim().toLowerCase(),
  ].join('::');
}

export function filterProjects(projects: Project[], category: ProjectCategory): Project[] {
  if (category === 'ALL') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentProjects(
  projects: Project[],
  currentSlug: string
): { previous: Project | null; next: Project | null } {
  const index = projects.findIndex((p) => p.slug === currentSlug);
  if (index === -1 || projects.length === 0) {
    return { previous: null, next: null };
  }
  const previous = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];
  return {
    previous: projects.length > 1 ? previous : null,
    next: projects.length > 1 ? next : null,
  };
}

export function updateProjectInList(
  projects: Project[],
  projectId: string,
  patch: { summary?: string; status?: ProjectStatus }
): Project[] {
  return projects.map((project) => {
    if (project.id !== projectId) return project;
    const nextSummary = patch.summary !== undefined ? patch.summary.trim() : project.summary;
    const nextStatus = patch.status !== undefined ? patch.status : project.status;
    return {
      ...project,
      summary: nextSummary || project.summary,
      status: nextStatus,
      isConcept: nextStatus === 'Concept & Architecture' || nextStatus === 'Research Concept',
    };
  });
}

export function addExperienceRecord(
  items: ExperienceItem[],
  newRecord: Omit<ExperienceItem, 'id'>
): ExperienceItem[] {
  const role = newRecord.role.trim();
  const organization = newRecord.organization.trim();
  const period = newRecord.period.trim();
  if (!role || !organization || !period) {
    return items;
  }

  const record: ExperienceItem = {
    ...newRecord,
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    role,
    organization,
    period,
    tasks: newRecord.tasks.map((t) => t.trim()).filter(Boolean),
    responsibilities: newRecord.responsibilities.map((r) => r.trim()).filter(Boolean),
    achievements: newRecord.achievements.map((a) => a.trim()).filter(Boolean),
  };

  return [record, ...items];
}

export function updateSkillsInGroup(
  groups: SkillGroup[],
  groupId: string,
  nextItems: string[]
): SkillGroup[] {
  const cleaned = Array.from(new Set(nextItems.map((s) => s.trim()).filter(Boolean)));
  return groups.map((group) =>
    group.id === groupId
      ? {
          ...group,
          items: cleaned,
        }
      : group
  );
}
