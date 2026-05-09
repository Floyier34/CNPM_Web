import { Router } from 'express';
import { getSlots, getSlotById, createSlot, updateSlot, deleteSlot } from '../controllers/parking.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getSlots);
router.get('/:id',   authenticate, getSlotById);
router.post('/',     authenticate, createSlot);
router.put('/:id',   authenticate, updateSlot);
router.delete('/:id', authenticate, deleteSlot);

export default router;
