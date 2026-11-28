import fs from 'node:fs';
import path from 'node:path';
import { initialPortfolioState } from '../src/data/portfolioData.js';
import {
  createSubmissionFingerprint,
  validateContactForm,
} from '../src/utils/portfolioLogic.js';
import type { ContactFormInput, PortfolioState } from '../src/types/portfolio.js';

export interface StoredMessage extends ContactFormInput {
  id: string;
  fingerprint: string;
  submittedAt: string;
}

const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'shakar-portfolio-data')
  : path.resolve(process.cwd(), 'data');

const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio-state.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readPortfolioState(): PortfolioState {
  try {
    if (fs.existsSync(PORTFOLIO_FILE)) {
      const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PortfolioState>;
      return {
        projects:
          Array.isArray(parsed.projects) && parsed.projects.length > 0
            ? parsed.projects
            : initialPortfolioState.projects,
        experience:
          Array.isArray(parsed.experience) && parsed.experience.length > 0
            ? parsed.experience
            : initialPortfolioState.experience,
        skills:
          Array.isArray(parsed.skills) && parsed.skills.length > 0
            ? parsed.skills
            : initialPortfolioState.skills,
      };
    }
  } catch (err) {
    console.error('Failed to read portfolio state, falling back to defaults:', err);
  }
  return initialPortfolioState;
}

export function writePortfolioState(state: PortfolioState): boolean {
  try {
    ensureDataDir();
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(state, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('Could not persist portfolio state to disk:', err);
    return false;
  }
}

export function isValidPortfolioPayload(body: unknown): body is PortfolioState {
  if (!body || typeof body !== 'object') return false;
  const candidate = body as Partial<PortfolioState>;
  return (
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.experience) &&
    Array.isArray(candidate.skills)
  );
}

export function readMessages(): StoredMessage[] {
  try {
    if (fs.existsSync(MESSAGES_FILE)) {
      const raw = fs.readFileSync(MESSAGES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (err) {
    console.error('Failed to read contact messages:', err);
  }
  return [];
}

export function writeMessages(messages: StoredMessage[]): boolean {
  try {
    ensureDataDir();
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('Could not persist contact message to disk:', err);
    return false;
  }
}

export interface ContactSubmissionResult {
  status: number;
  body: Record<string, unknown>;
}

export async function handleContactSubmission(
  rawBody: unknown
): Promise<ContactSubmissionResult> {
  const input = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;

  const payload: ContactFormInput = {
    name: String(input.name ?? ''),
    email: String(input.email ?? ''),
    subject: String(input.subject ?? ''),
    message: String(input.message ?? ''),
  };

  const validation = validateContactForm(payload);
  if (!validation.valid) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Пожалуйста, проверьте корректность заполнения полей.',
        fieldErrors: validation.errors,
      },
    };
  }

  const fingerprint = createSubmissionFingerprint(payload);
  const messages = readMessages();
  const tenMinutesAgo = Date.now() - 10 * 60 * 1000;
  const duplicate = messages.find(
    (msg) =>
      msg.fingerprint === fingerprint &&
      new Date(msg.submittedAt).getTime() > tenMinutesAgo
  );

  if (duplicate) {
    return {
      status: 409,
      body: {
        ok: false,
        error:
          'Это сообщение уже было отправлено недавно. Защита от повторной отправки активна.',
      },
    };
  }

  const record: StoredMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    fingerprint,
    submittedAt: new Date().toISOString(),
  };

  messages.push(record);
  writeMessages(messages);

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
    } catch (webhookErr) {
      console.warn('Webhook delivery warning (message saved locally):', webhookErr);
    }
  }

  return {
    status: 201,
    body: {
      ok: true,
      id: record.id,
      submittedAt: record.submittedAt,
      message: 'Сообщение успешно доставлено. Спасибо за обращение!',
    },
  };
}
