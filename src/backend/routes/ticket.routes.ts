import { Router } from 'express';
import { getTickets, getTicketById, createTicket, updateTicket, deleteTicket } from '../controllers/ticket.controller';
import { authenticate } from '../../midware/auth.middleware';

const router = Router();

router.get('/',      authenticate, getTickets);
router.get('/:id',   authenticate, getTicketById);
router.post('/',     authenticate, createTicket);
router.put('/:id',   authenticate, updateTicket);
router.delete('/:id', authenticate, deleteTicket);

export default router;
