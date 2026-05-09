// ─── ParkingSlot Controller ───────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import ParkingSlotModel from '../models/ParkingSlot.model';
import { AppError } from '../../midware/error.middleware';

export const getSlots = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const slots = await ParkingSlotModel.find().lean();
    res.json({ success: true, count: slots.length, data: slots });
  } catch (err) { next(err); }
};

export const getSlotById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slot = await ParkingSlotModel.findById(req.params.id).lean();
    if (!slot) throw new AppError(404, 'Parking slot not found');
    res.json({ success: true, data: slot });
  } catch (err) { next(err); }
};

export const createSlot = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slot = await ParkingSlotModel.create(req.body);
    res.status(201).json({ success: true, data: slot });
  } catch (err) { next(err); }
};

export const updateSlot = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slot = await ParkingSlotModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!slot) throw new AppError(404, 'Parking slot not found');
    res.json({ success: true, data: slot });
  } catch (err) { next(err); }
};

export const deleteSlot = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slot = await ParkingSlotModel.findByIdAndDelete(req.params.id);
    if (!slot) throw new AppError(404, 'Parking slot not found');
    res.json({ success: true, message: 'Parking slot deleted' });
  } catch (err) { next(err); }
};
