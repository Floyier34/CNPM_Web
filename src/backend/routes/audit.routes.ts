import { Router } from 'express';
import { getLogs, getLogById, createLog, deleteLog } from '../controllers/audit.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getLogs);
router.get('/:id',   authenticate, getLogById);
router.post('/',     authenticate, createLog);
router.delete('/:id', authenticate, deleteLog);
// No PUT — audit logs are immutable by design

export default router;
