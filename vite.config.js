import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 8192) {
      const error = new Error('Request body too large');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

function askApiPlugin() {
  return {
    name: 'ask-ayan-groq-api',
    configureServer(server) {
      server.middlewares.use('/api/ask', async (request, response) => {
        try {
          if (request.method === 'POST') request.body = await readJsonBody(request);
          const { default: handler } = await import('./api/ask.mjs');
          await handler(request, {
            setHeader: response.setHeader.bind(response),
            status(code) {
              response.statusCode = code;
              return this;
            },
            json(payload) {
              if (!response.headersSent) response.setHeader('Content-Type', 'application/json; charset=utf-8');
              response.end(JSON.stringify(payload));
              return this;
            },
          });
        } catch (error) {
          server.config.logger.error(`[ask] dev handler failed: ${error?.message || 'unknown error'}`);
          if (response.headersSent) return;
          response.statusCode = error?.statusCode || 500;
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.end(JSON.stringify({ error: error?.statusCode === 413 ? 'payload_too_large' : 'internal' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  if (mode === 'development') {
    const localEnv = loadEnv(mode, process.cwd(), '');
    for (const [name, value] of Object.entries(localEnv)) {
      if (!process.env[name]) process.env[name] = value;
    }
  }

  return { plugins: [react(), askApiPlugin()] };
});
