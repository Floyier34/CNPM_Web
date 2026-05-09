import { Router } from 'express';
import { getZones, getZoneById, createZone, updateZone, deleteZone } from '../controllers/zone.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getZones);
router.get('/:id',   authenticate, getZoneById);
router.post('/',     authenticate, createZone);
router.put('/:id',   authenticate, updateZone);
router.delete('/:id', authenticate, deleteZone);

export default router;
