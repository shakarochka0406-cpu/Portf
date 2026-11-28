import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addExperienceRecord,
  createSubmissionFingerprint,
  filterProjects,
  getAdjacentProjects,
  updateProjectInList,
  updateSkillsInGroup,
  validateContactForm,
} from './portfolioLogic';
import { initialExperience, initialProjects, initialSkills } from '../data/portfolioData';

test('validateContactForm rejects empty or malformed fields', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input', () => {
  const result = validateContactForm({
    name: 'Timur',
    email: 'timur@example.com',
    subject: 'Product Collaboration',
    message: 'Привет! Хотел бы обсудить совместную работу над CRM продуктом.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('createSubmissionFingerprint normalizes whitespace and casing for duplicate protection', () => {
  const fp1 = createSubmissionFingerprint({
    name: 'A',
    email: ' Test@Example.com ',
    subject: 'Hello World ',
    message: ' Testing message content ',
  });
  const fp2 = createSubmissionFingerprint({
    name: 'B',
    email: 'test@example.com',
    subject: 'hello world',
    message: 'testing message content',
  });
  assert.equal(fp1, fp2);
});

test('filterProjects filters by category and returns all on ALL', () => {
  assert.equal(filterProjects(initialProjects, 'ALL').length, 4);
  const crmOnly = filterProjects(initialProjects, 'PRODUCT & CRM');
  assert.equal(crmOnly.length, 1);
  assert.equal(crmOnly[0].slug, 'feedback-quality-crm');
});

test('getAdjacentProjects returns circular previous and next items', () => {
  const firstAdj = getAdjacentProjects(initialProjects, 'feedback-quality-crm');
  assert.equal(firstAdj.previous?.slug, 'osint-platform');
  assert.equal(firstAdj.next?.slug, 'personal-lms');

  const lastAdj = getAdjacentProjects(initialProjects, 'osint-platform');
  assert.equal(lastAdj.previous?.slug, 'socialflow');
  assert.equal(lastAdj.next?.slug, 'feedback-quality-crm');
});

test('updateProjectInList updates summary and status immutably', () => {
  const updated = updateProjectInList(initialProjects, 'proj-01', {
    summary: 'Обновлённое описание CRM',
    status: 'Active Prototype',
  });
  assert.equal(updated[0].summary, 'Обновлённое описание CRM');
  assert.equal(updated[0].status, 'Active Prototype');
  assert.equal(updated[0].isConcept, false);
  assert.equal(initialProjects[0].status, 'In Development');
});

test('addExperienceRecord prepends trimmed record', () => {
  const updated = addExperienceRecord(initialExperience, {
    role: ' Product Analyst ',
    organization: ' Studio X ',
    period: '2026',
    tasks: ['Analyze funnels', ''],
    responsibilities: ['Own metrics'],
    achievements: ['Reduced churn'],
    kind: 'experience',
  });
  assert.equal(updated.length, initialExperience.length + 1);
  assert.equal(updated[0].role, 'Product Analyst');
  assert.deepEqual(updated[0].tasks, ['Analyze funnels']);
});

test('updateSkillsInGroup deduplicates and updates skills', () => {
  const updated = updateSkillsInGroup(initialSkills, 'sk-1', [
    'Roadmapping',
    'Roadmapping',
    '  OKRs ',
  ]);
  const target = updated.find((g) => g.id === 'sk-1');
  assert.deepEqual(target?.items, ['Roadmapping', 'OKRs']);
});
