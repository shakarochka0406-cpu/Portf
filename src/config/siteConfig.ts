import type { ProjectCategory, ProjectStatus } from '../types/portfolio';

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ALL: 'ВСЕ',
  'PRODUCT & CRM': 'ПРОДУКТЫ И CRM',
  'SYSTEMS & LMS': 'СИСТЕМЫ И LMS',
  'SAAS & AUTOMATION': 'SAAS И АВТОМАТИЗАЦИЯ',
  'RESEARCH & OSINT': 'ИССЛЕДОВАНИЯ И OSINT',
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  'In Development': 'В разработке',
  'Active Prototype': 'Активный прототип',
  'Concept & Architecture': 'Концепт и архитектура',
  'Research Concept': 'Исследовательский концепт',
  'Paused / Archive': 'Пауза / Архив',
};

export const siteConfig = {
  brand: 'SHAKAR',
  fullTitle: 'SHAKAR — Цифровой билдер и персональное портфолио',
  tagline: 'ПРЕВРАЩАЮ ИДЕИ В РЕАЛЬНЫЕ ПРОДУКТЫ.',
  portfolioLabel: 'ПЕРСОНАЛЬНОЕ ПОРТФОЛИО / 2026.',
  availability: {
    label: 'ОТКРЫТ К ПРОЕКТАМ — 2026.',
    isAvailable: true,
  },
  navLinks: [
    { label: 'ГЛАВНАЯ', href: '#home' },
    { label: 'ОБО МНЕ', href: '#about' },
    { label: 'ПРОЕКТЫ', href: '#projects' },
    { label: 'ОПЫТ', href: '#experience' },
    { label: 'КОНТАКТЫ', href: '#contact' },
  ] as const,
  builderProfile: [
    { key: 'СТАТУС', value: 'В РАБОТЕ' },
    { key: 'ПРОФИЛЬ', value: 'МУЛЬТИДИСЦИПЛИНАРНЫЙ' },
    { key: 'ФОКУС', value: 'ПРОДУКТЫ + СИСТЕМЫ' },
    { key: 'ЛОКАЦИЯ', value: 'УЗБЕКИСТАН' },
  ] as const,
  builderProfileFooter: 'РАЗВИВАЮ ИЗБРАННЫЕ ЦИФРОВЫЕ ПРОДУКТЫ И СИСТЕМЫ',
  portraitImage: '/src/assets/images/shakar_portrait_1795472262707.jpg',
  socials: [
    {
      name: 'Telegram',
      handle: '@shakar_builder',
      href: 'https://t.me/shakar_builder',
    },
    {
      name: 'Email',
      handle: 'shakarochka0406@gmail.com',
      href: 'mailto:shakarochka0406@gmail.com',
    },
    {
      name: 'GitHub',
      handle: 'github.com/shakar-dev',
      href: 'https://github.com/shakar-dev',
    },
    {
      name: 'LinkedIn',
      handle: 'linkedin.com/in/shakar-builder',
      href: 'https://linkedin.com/in/shakar-builder',
    },
  ] as const,
  copyright: '© 2026 SHAKAR. ВСЕ ПРАВА ЗАЩИЩЕНЫ.',
} as const;
