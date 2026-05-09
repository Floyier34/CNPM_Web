// ─── Authentication Middleware ─────────────────────────────────────────────────
// Provides JWT-based authentication and role-based access control.
// Usage:
//   router.get('/protected', authenticate, handler);
//   router.post('/admin-only', authenticate, authorize('Admin'), handler);
// ───────────────────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

/** Decoded JWT payload structure. */
export interface AuthPayload {
  userId: string;
  role: string;
}

// Extend Express Request to carry authenticated user data
declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

/**
 * Verifies the Bearer token in the Authorization header.
 * On success, attaches `req.user` with the decoded payload.
 */
export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'Access denied. No token provided.' });
    return;
  }

  const token = header.split(' ')[1];
  const secret = process.env.JWT_SECRET || 'fallback-dev-secret';

  try {
    const decoded = jwt.verify(token, secret) as AuthPayload;
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ success: false, error: 'Invalid or expired token.' });
  }
};

/**
 * Factory that creates a role-checking middleware.
 * Must be used AFTER `authenticate`.
 *
 * @param allowedRoles - One or more roles that are permitted access.
 */
export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Authentication required.' });
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ success: false, error: 'Insufficient permissions.' });
      return;
    }
    next();
  };
};
