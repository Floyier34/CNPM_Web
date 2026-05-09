// ─── Auth Routes ─────────────────────────────────────────────────────────────
// register and login are PUBLIC (no authenticate middleware).
// profile is PROTECTED.
// ───────────────────────────────────────────────────────────────────────────────

import { Router } from 'express';
import { register, login, getProfile } from '../controllers/auth.controller';
import { authenticate } from '../../midware/auth.middleware';
import { validateBody } from '../../midware/validate.middleware';

const router = Router();

const registerValidation = {
  email:    { required: true, type: 'string' as const },
  password: { required: true, type: 'string' as const },
  name:     { required: true, type: 'string' as const },
};

const loginValidation = {
  email:    { required: true, type: 'string' as const },
  password: { required: true, type: 'string' as const },
};

router.post('/register', validateBody(registerValidation), register);
router.post('/login',    validateBody(loginValidation), login);
router.get('/profile',   authenticate, getProfile);

export default router;
