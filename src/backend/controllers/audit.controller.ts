// ─── AuditLog Controller ─────────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import AuditLogModel from '../models/AuditLog.model';
import { AppError } from '../../midware/error.middleware';

export const getLogs = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = await AuditLogModel.find().sort({ createdAt: -1 }).limit(200).lean();
    res.json({ success: true, count: logs.length, data: logs });
  } catch (err) { next(err); }
};

export const getLogById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const log = await AuditLogModel.findById(req.params.id).lean();
    if (!log) throw new AppError(404, 'Audit log not found');
    res.json({ success: true, data: log });
  } catch (err) { next(err); }
};

export const createLog = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const log = await AuditLogModel.create(req.body);
    res.status(201).json({ success: true, data: log });
  } catch (err) { next(err); }
};

export const deleteLog = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const log = await AuditLogModel.findByIdAndDelete(req.params.id);
    if (!log) throw new AppError(404, 'Audit log not found');
    res.json({ success: true, message: 'Audit log deleted' });
  } catch (err) { next(err); }
};
