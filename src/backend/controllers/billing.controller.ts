// ─── BillingRecord Controller ─────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import BillingRecordModel from '../models/BillingRecord.model';
import { AppError } from '../../midware/error.middleware';

export const getBillingRecords = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const records = await BillingRecordModel.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: records.length, data: records });
  } catch (err) { next(err); }
};

export const getBillingById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const record = await BillingRecordModel.findById(req.params.id).lean();
    if (!record) throw new AppError(404, 'Billing record not found');
    res.json({ success: true, data: record });
  } catch (err) { next(err); }
};

export const createBilling = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const record = await BillingRecordModel.create(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (err) { next(err); }
};

export const updateBilling = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const record = await BillingRecordModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!record) throw new AppError(404, 'Billing record not found');
    res.json({ success: true, data: record });
  } catch (err) { next(err); }
};

export const deleteBilling = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const record = await BillingRecordModel.findByIdAndDelete(req.params.id);
    if (!record) throw new AppError(404, 'Billing record not found');
    res.json({ success: true, message: 'Billing record deleted' });
  } catch (err) { next(err); }
};
