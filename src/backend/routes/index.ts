// ─── API Route Aggregator ────────────────────────────────────────────────────
// Single entry point that mounts all resource routers under /api.
// ───────────────────────────────────────────────────────────────────────────────

import { Router } from 'express';
import authRoutes    from './auth.routes';
import userRoutes    from './user.routes';
import parkingRoutes from './parking.routes';
import sessionRoutes from './session.routes';
import policyRoutes  from './policy.routes';
import billingRoutes from './billing.routes';
import deviceRoutes  from './device.routes';
import auditRoutes   from './audit.routes';
import ticketRoutes  from './ticket.routes';
import zoneRoutes    from './zone.routes';

const router = Router();

router.use('/auth',     authRoutes);
router.use('/users',    userRoutes);
router.use('/parking',  parkingRoutes);
router.use('/sessions', sessionRoutes);
router.use('/policies', policyRoutes);
router.use('/billing',  billingRoutes);
router.use('/devices',  deviceRoutes);
router.use('/audit',    auditRoutes);
router.use('/tickets',  ticketRoutes);
router.use('/zones',    zoneRoutes);

export default router;
