import express from 'express';
import path from 'node:path';
import {
  handleContactSubmission,
  isValidPortfolioPayload,
  readPortfolioState,
  writePortfolioState,
} from './server/store.js';

const PORT = Number(process.env.PORT || 3000);

export function createApp(): express.Express {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/portfolio', (_req, res) => {
    const state = readPortfolioState();
    res.json(state);
  });

  app.put('/api/portfolio', (req, res) => {
    if (!isValidPortfolioPayload(req.body)) {
      res.status(400).json({ error: 'Invalid portfolio payload structure.' });
      return;
    }

    const nextState = {
      projects: req.body.projects,
      experience: req.body.experience,
      skills: req.body.skills,
    };
    writePortfolioState(nextState);
    res.json({ ok: true, state: nextState });
  });

  app.post('/api/contact', async (req, res) => {
    const result = await handleContactSubmission(req.body);
    res.status(result.status).json(result.body);
  });

  return app;
}

const app = createApp();

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SHAKAR Portfolio server listening on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL && !process.env.VITEST && !process.env.NODE_TEST_CONTEXT) {
  startServer().catch((err) => {
    console.error('Server startup failed:', err);
    process.exit(1);
  });
}

export default app;
