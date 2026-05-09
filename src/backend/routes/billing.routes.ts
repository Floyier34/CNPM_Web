import { Router } from 'express';
import { getBillingRecords, getBillingById, createBilling, updateBilling, deleteBilling } from '../controllers/billing.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getBillingRecords);
router.get('/:id',   authenticate, getBillingById);
router.post('/',     authenticate, createBilling);
router.put('/:id',   authenticate, updateBilling);
router.delete('/:id', authenticate, deleteBilling);

export default router;
