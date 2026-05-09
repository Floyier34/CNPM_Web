// ─── PricingPolicy Controller ─────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import PricingPolicyModel from '../models/PricingPolicy.model';
import { AppError } from '../../midware/error.middleware';

export const getPolicies = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const policies = await PricingPolicyModel.find().lean();
    res.json({ success: true, count: policies.length, data: policies });
  } catch (err) { next(err); }
};

export const getPolicyById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const policy = await PricingPolicyModel.findById(req.params.id).lean();
    if (!policy) throw new AppError(404, 'Policy not found');
    res.json({ success: true, data: policy });
  } catch (err) { next(err); }
};

export const createPolicy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const policy = await PricingPolicyModel.create(req.body);
    res.status(201).json({ success: true, data: policy });
  } catch (err) { next(err); }
};

export const updatePolicy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const policy = await PricingPolicyModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!policy) throw new AppError(404, 'Policy not found');
    res.json({ success: true, data: policy });
  } catch (err) { next(err); }
};

export const deletePolicy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const policy = await PricingPolicyModel.findByIdAndDelete(req.params.id);
    if (!policy) throw new AppError(404, 'Policy not found');
    res.json({ success: true, message: 'Policy deleted' });
  } catch (err) { next(err); }
};
