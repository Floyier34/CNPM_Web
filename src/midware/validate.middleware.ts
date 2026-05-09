// ─── Request Validation Middleware ────────────────────────────────────────────
// Generic, reusable body-validation factory.
// Define a schema object once, reuse across routes (DRY).
//
// Usage:
//   const schema = { name: { required: true, type: 'string' } };
//   router.post('/', validateBody(schema), controller);
// ───────────────────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from 'express';

/** Field-level validation rules. */
type ValidationRule = {
  required?: boolean;
  type?: 'string' | 'number' | 'boolean';
};

/** Schema: map of field names to their validation rules. */
export type ValidationSchema = Record<string, ValidationRule>;

/**
 * Factory that returns an Express middleware validating `req.body`
 * against the provided schema.
 *
 * @param schema - An object describing required fields and their expected types.
 */
export const validateBody = (schema: ValidationSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: string[] = [];

    for (const [field, rules] of Object.entries(schema)) {
      const value = req.body[field];

      if (rules.required && (value === undefined || value === null || value === '')) {
        errors.push(`'${field}' is required.`);
        continue; // skip type check if missing
      }

      if (value !== undefined && rules.type && typeof value !== rules.type) {
        errors.push(`'${field}' must be of type ${rules.type}.`);
      }
    }

    if (errors.length > 0) {
      res.status(400).json({ success: false, errors });
      return;
    }

    next();
  };
};
