// ─── Server Entry Point ──────────────────────────────────────────────────────
// Bootstraps the Express application with all middleware, routes, and DB.
// Run: npm run dev:backend  (uses tsx watch for hot-reload)
// ───────────────────────────────────────────────────────────────────────────────

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import { connectDB } from './config/database';
import apiRouter from './routes/index';
import { errorHandler } from '../midware/error.middleware';
import { requestLogger } from '../midware/logger.middleware';

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Security & Parsing ──────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.APP_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Logging ─────────────────────────────────────────────────────────────────
app.use(morgan('dev'));
app.use(requestLogger);

// ── API Routes ──────────────────────────────────────────────────────────────
app.use('/api', apiRouter);

// ── Health Check ────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// ── Global Error Handler (must be registered LAST) ──────────────────────────
app.use(errorHandler);

// ── Start Server ────────────────────────────────────────────────────────────
const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API base:   http://localhost:${PORT}/api`);
    console.log(`💊 Health:     http://localhost:${PORT}/health`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}\n`);
  });

  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ Port ${PORT} is already in use.`);
      console.error(`   Kill the process: npx kill-port ${PORT}\n`);
    } else {
      console.error('❌ Server error:', err);
    }
    process.exit(1);
  });
};

startServer();
