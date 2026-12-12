import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type RoomRecord = Record<string, unknown>;

const rooms = new Map<string, RoomRecord>();
const sseSubscribers = new Map<string, Set<Response>>();

function applyPatch(target: RoomRecord, patch: Record<string, unknown>): RoomRecord {
  const clone = JSON.parse(JSON.stringify(target)) as RoomRecord;
  for (const [key, val] of Object.entries(patch)) {
    if (key.includes('.')) {
      const parts = key.split('.');
      let curr: Record<string, unknown> = clone;
      for (let i = 0; i < parts.length - 1; i++) {
        const segment = parts[i];
        if (!curr[segment] || typeof curr[segment] !== 'object') {
          curr[segment] = {};
        }
        curr = curr[segment] as Record<string, unknown>;
      }
      const last = parts[parts.length - 1];
      if (val === undefined || val === null) {
        if (val === undefined) {
          delete curr[last];
        } else {
          curr[last] = val;
        }
      } else {
        curr[last] = val;
      }
    } else {
      clone[key] = val;
    }
  }
  clone.updatedAt = Date.now();
  return clone;
}

function broadcastRoom(code: string, room: RoomRecord): void {
  const subs = sseSubscribers.get(code);
  if (!subs || subs.size === 0) return;
  const payload = `data: ${JSON.stringify(room)}\n\n`;
  for (const res of subs) {
    try {
      res.write(payload);
    } catch {
      subs.delete(res);
    }
  }
}

// Prune stale rooms older than 12 hours every 30 minutes
setInterval(() => {
  const cutoff = Date.now() - 12 * 60 * 60 * 1000;
  for (const [code, room] of rooms.entries()) {
    const updatedAt = typeof room.updatedAt === 'number' ? room.updatedAt : 0;
    if (updatedAt > 0 && updatedAt < cutoff) {
      rooms.delete(code);
      sseSubscribers.delete(code);
    }
  }
}, 30 * 60 * 1000).unref();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/rooms/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }
    res.json(room);
  });

  app.put('/api/rooms/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    if (code.length < 4) {
      res.status(400).json({ error: 'Invalid room code' });
      return;
    }
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as RoomRecord;
    const saved: RoomRecord = { ...body, code, updatedAt: Date.now() };
    rooms.set(code, saved);
    broadcastRoom(code, saved);
    res.json(saved);
  });

  app.patch('/api/rooms/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    const existing = rooms.get(code);
    if (!existing) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }
    const patch = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const updated = applyPatch(existing, patch);
    rooms.set(code, updated);
    broadcastRoom(code, updated);
    res.json(updated);
  });

  app.get('/api/rooms/:code/stream', (req: Request, res: Response) => {
    const code = String(req.params.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    let subs = sseSubscribers.get(code);
    if (!subs) {
      subs = new Set();
      sseSubscribers.set(code, subs);
    }
    subs.add(res);

    const current = rooms.get(code);
    if (current) {
      res.write(`data: ${JSON.stringify(current)}\n\n`);
    }

    const heartbeat = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(heartbeat);
      }
    }, 20000);

    req.on('close', () => {
      clearInterval(heartbeat);
      subs?.delete(res);
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found');
      }
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Nooki server listening on port ${port}`);
  });
}

startServer();
