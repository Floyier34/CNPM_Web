// ─── User Routes ─────────────────────────────────────────────────────────────
import { Router } from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/user.controller';
import { authenticate } from '../../midware/auth.middleware';
import { validateBody } from '../../midware/validate.middleware';

const router = Router();

const userValidation = {
  name:      { required: true, type: 'string' as const },
  studentId: { required: true, type: 'string' as const },
  cardId:    { required: true, type: 'string' as const },
  role:      { required: true, type: 'string' as const },
  email:     { required: true, type: 'string' as const },
};

router.get('/',      authenticate, getUsers);
router.get('/:id',   authenticate, getUserById);
router.post('/',     authenticate, validateBody(userValidation), createUser);
router.put('/:id',   authenticate, updateUser);
router.delete('/:id', authenticate, deleteUser);

export default router;
