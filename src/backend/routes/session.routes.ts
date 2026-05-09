import { Router } from 'express';
import { getSessions, getSessionById, createSession, updateSession, deleteSession } from '../controllers/session.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getSessions);
router.get('/:id',   authenticate, getSessionById);
router.post('/',     authenticate, createSession);
router.put('/:id',   authenticate, updateSession);
router.delete('/:id', authenticate, deleteSession);

export default router;
