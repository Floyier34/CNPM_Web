// ─── Global Error Handler Middleware ──────────────────────────────────────────
// Catches all errors thrown or passed via next(err) in controllers.
// Must be registered LAST in the Express middleware chain.
// ───────────────────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from 'express';

/**
 * Custom application error with an HTTP status code.
 * Throw this from controllers to send structured error responses.
 *
 * @example throw new AppError(404, 'User not found');
 */
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Express error-handling middleware (4-parameter signature).
 * Sends JSON error response and logs to console.
 */
export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message    = err instanceof AppError ? err.message : 'Internal Server Error';

  console.error(`[ERROR] ${statusCode} — ${err.message}`);

  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
