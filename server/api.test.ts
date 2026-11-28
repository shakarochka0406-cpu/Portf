import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import type { IncomingMessage, ServerResponse } from 'node:http';
import healthHandler from '../api/health.js';
import portfolioHandler from '../api/portfolio.js';
import contactHandler from '../api/contact.js';

function createMockRequest(
  method: string,
  body?: unknown
): IncomingMessage & { body?: unknown } {
  const stream = Readable.from(body !== undefined ? [JSON.stringify(body)] : []);
  const req = stream as unknown as IncomingMessage & { body?: unknown };
  req.method = method;
  if (body !== undefined) {
    req.body = body;
  }
  return req;
}

function createMockResponse(): {
  res: ServerResponse;
  getStatus: () => number;
  getJson: () => Record<string, unknown>;
} {
  let status = 200;
  let rawBody = '';
  const headers: Record<string, string> = {};

  const res = {
    set statusCode(code: number) {
      status = code;
    },
    get statusCode() {
      return status;
    },
    setHeader(key: string, val: string) {
      headers[key.toLowerCase()] = val;
    },
    end(chunk?: string | Buffer) {
      if (chunk) {
        rawBody += chunk.toString();
      }
    },
  } as unknown as ServerResponse;

  return {
    res,
    getStatus: () => status,
    getJson: () => JSON.parse(rawBody || '{}') as Record<string, unknown>,
  };
}

test('GET /api/health returns ok status', () => {
  const req = createMockRequest('GET');
  const mock = createMockResponse();
  healthHandler(req, mock.res);
  assert.equal(mock.getStatus(), 200);
  assert.equal(mock.getJson().status, 'ok');
});

test('GET /api/portfolio returns default Russian portfolio state', async () => {
  const req = createMockRequest('GET');
  const mock = createMockResponse();
  await portfolioHandler(req, mock.res);
  assert.equal(mock.getStatus(), 200);
  const data = mock.getJson();
  assert.ok(Array.isArray(data.projects));
  assert.ok(Array.isArray(data.experience));
  assert.ok(Array.isArray(data.skills));
});

test('POST /api/contact validates fields and rejects invalid input', async () => {
  const req = createMockRequest('POST', {
    name: 'A',
    email: 'bad-email',
    subject: 'Hi',
    message: 'short',
  });
  const mock = createMockResponse();
  await contactHandler(req, mock.res);
  assert.equal(mock.getStatus(), 400);
  assert.equal(mock.getJson().ok, false);
});
