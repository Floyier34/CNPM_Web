// ─── TemporaryTicket Controller ───────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import TemporaryTicketModel from '../models/TemporaryTicket.model';
import { AppError } from '../../midware/error.middleware';

export const getTickets = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const tickets = await TemporaryTicketModel.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: tickets.length, data: tickets });
  } catch (err) { next(err); }
};

export const getTicketById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ticket = await TemporaryTicketModel.findById(req.params.id).lean();
    if (!ticket) throw new AppError(404, 'Ticket not found');
    res.json({ success: true, data: ticket });
  } catch (err) { next(err); }
};

export const createTicket = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ticket = await TemporaryTicketModel.create(req.body);
    res.status(201).json({ success: true, data: ticket });
  } catch (err) { next(err); }
};

export const updateTicket = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ticket = await TemporaryTicketModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!ticket) throw new AppError(404, 'Ticket not found');
    res.json({ success: true, data: ticket });
  } catch (err) { next(err); }
};

export const deleteTicket = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ticket = await TemporaryTicketModel.findByIdAndDelete(req.params.id);
    if (!ticket) throw new AppError(404, 'Ticket not found');
    res.json({ success: true, message: 'Ticket deleted' });
  } catch (err) { next(err); }
};
