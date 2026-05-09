import { Router } from 'express';
import { getPolicies, getPolicyById, createPolicy, updatePolicy, deletePolicy } from '../controllers/policy.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getPolicies);
router.get('/:id',   authenticate, getPolicyById);
router.post('/',     authenticate, createPolicy);
router.put('/:id',   authenticate, updatePolicy);
router.delete('/:id', authenticate, deletePolicy);

export default router;
