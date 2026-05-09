// ─── Request Logger Middleware ────────────────────────────────────────────────
// Lightweight custom logger that prints timestamp, method, and URL.
// Complements morgan — useful for custom log formatting or persistence.
// ───────────────────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from 'express';

/**
 * Logs each incoming request with an ISO timestamp.
 */
export const requestLogger = (req: Request, _res: Response, next: NextFunction): void => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};
