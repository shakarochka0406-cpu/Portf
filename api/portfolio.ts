import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  isValidPortfolioPayload,
  readPortfolioState,
  writePortfolioState,
} from '../server/store.js';

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

async function readJsonBody(req: VercelLikeRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(
  req: VercelLikeRequest,
  res: ServerResponse
): Promise<void> {
  if (req.method === 'GET') {
    const state = readPortfolioState();
    sendJson(res, 200, state);
    return;
  }

  if (req.method === 'PUT') {
    const body = await readJsonBody(req);
    if (!isValidPortfolioPayload(body)) {
      sendJson(res, 400, { error: 'Invalid portfolio payload structure.' });
      return;
    }

    const nextState = {
      projects: body.projects,
      experience: body.experience,
      skills: body.skills,
    };
    writePortfolioState(nextState);
    sendJson(res, 200, { ok: true, state: nextState });
    return;
  }

  sendJson(res, 405, { error: 'Method Not Allowed' });
}
