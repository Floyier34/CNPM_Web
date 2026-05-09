// ─── Zone Controller ─────────────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import ZoneModel from '../models/Zone.model';
import { AppError } from '../../midware/error.middleware';

export const getZones = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const zones = await ZoneModel.find().lean();
    res.json({ success: true, count: zones.length, data: zones });
  } catch (err) { next(err); }
};

export const getZoneById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const zone = await ZoneModel.findById(req.params.id).lean();
    if (!zone) throw new AppError(404, 'Zone not found');
    res.json({ success: true, data: zone });
  } catch (err) { next(err); }
};

export const createZone = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const zone = await ZoneModel.create(req.body);
    res.status(201).json({ success: true, data: zone });
  } catch (err) { next(err); }
};

export const updateZone = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const zone = await ZoneModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!zone) throw new AppError(404, 'Zone not found');
    res.json({ success: true, data: zone });
  } catch (err) { next(err); }
};

export const deleteZone = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const zone = await ZoneModel.findByIdAndDelete(req.params.id);
    if (!zone) throw new AppError(404, 'Zone not found');
    res.json({ success: true, message: 'Zone deleted' });
  } catch (err) { next(err); }
};
