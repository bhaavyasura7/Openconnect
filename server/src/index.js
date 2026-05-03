import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import { createRedisClients, closeRedisClients, subscribe } from './config/redis.js';
import authRoutes from './routes/authRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import callRoutes from './routes/callRoutes.js';
import { registerSocketHandlers } from './sockets/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

// ── Validation ──────────────────────────────────────────────────────────────
if (!process.env.MONGODB_URI) {
  console.error('Missing MONGODB_URI');
  process.exit(1);
}
if (!process.env.JWT_SECRET) {
  console.error('Missing JWT_SECRET');
  process.exit(1);
}

// ── App & HTTP server ────────────────────────────────────────────────────────
const app = express();
const server = http.createServer(app);

const corsOrigin = process.env.CLIENT_URL || 'http://localhost:5173';

// ── Socket.IO ────────────────────────────────────────────────────────────────
const io = new Server(server, {
  cors: { origin: corsOrigin, credentials: true },
});

// ── Redis (optional) ─────────────────────────────────────────────────────────
const redis = createRedisClients();
if (redis?.adapter) {
  io.adapter(redis.adapter);
  console.log('[Server] Socket.IO using Redis pub/sub adapter');

  // Subscribe to the presence channel.
  // Any server instance or external worker can now react to
  // real-time presence events published by the socket handler.
  subscribe('presence', ({ userId, online, lastSeen }) => {
    // Example: future push-notification worker would listen here.
    // For now we just log — the socket side already handles the emit.
    console.log(`[Presence] user ${userId} is now ${online ? 'online' : 'offline'} (${lastSeen})`);
  });
}

// ── Register socket handlers ─────────────────────────────────────────────────
app.set('io', io);
registerSocketHandlers(io);

// ── Express middleware ───────────────────────────────────────────────────────
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(express.json({ limit: '2mb' }));

const uploadsPath = path.join(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsPath));

// ── Routes ───────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/calls', callRoutes);

// ── Global error handler ─────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res
      .status(400)
      .json({ error: 'File is too large. Maximum size is 5 MB for avatars and 15 MB for attachments.' });
  }
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

// ── Database ─────────────────────────────────────────────────────────────────
await connectDB(process.env.MONGODB_URI);

// ── Start ────────────────────────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`[Server] Listening on http://localhost:${PORT}`);
});

// ── Graceful shutdown ────────────────────────────────────────────────────────
async function shutdown(signal) {
  console.log(`\n[Server] Received ${signal}, shutting down gracefully…`);
  server.close(async () => {
    await closeRedisClients();
    console.log('[Server] HTTP server closed. Goodbye.');
    process.exit(0);
  });

  // Force-exit after 10 s if shutdown hangs
  setTimeout(() => {
    console.error('[Server] Forced exit after timeout');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT',  () => shutdown('SIGINT'));
