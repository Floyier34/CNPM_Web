import { Router } from 'express';
import { getDevices, getDeviceById, createDevice, updateDevice, deleteDevice } from '../controllers/device.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getDevices);
router.get('/:id',   authenticate, getDeviceById);
router.post('/',     authenticate, createDevice);
router.put('/:id',   authenticate, updateDevice);
router.delete('/:id', authenticate, deleteDevice);

export default router;
