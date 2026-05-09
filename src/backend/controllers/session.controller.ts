// ─── ParkingSession Controller ────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import ParkingSessionModel from '../models/ParkingSession.model';
import { AppError } from '../../midware/error.middleware';

export const getSessions = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const sessions = await ParkingSessionModel.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: sessions.length, data: sessions });
  } catch (err) { next(err); }
};

export const getSessionById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const session = await ParkingSessionModel.findById(req.params.id).lean();
    if (!session) throw new AppError(404, 'Session not found');
    res.json({ success: true, data: session });
  } catch (err) { next(err); }
};

export const createSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const session = await ParkingSessionModel.create(req.body);
    res.status(201).json({ success: true, data: session });
  } catch (err) { next(err); }
};

export const updateSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const session = await ParkingSessionModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!session) throw new AppError(404, 'Session not found');
    res.json({ success: true, data: session });
  } catch (err) { next(err); }
};

export const deleteSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const session = await ParkingSessionModel.findByIdAndDelete(req.params.id);
    if (!session) throw new AppError(404, 'Session not found');
    res.json({ success: true, message: 'Session deleted' });
  } catch (err) { next(err); }
};
