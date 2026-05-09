// ─── Device Controller ───────────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import DeviceModel from '../models/Device.model';
import { AppError } from '../../midware/error.middleware';

export const getDevices = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const devices = await DeviceModel.find().lean();
    res.json({ success: true, count: devices.length, data: devices });
  } catch (err) { next(err); }
};

export const getDeviceById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const device = await DeviceModel.findById(req.params.id).lean();
    if (!device) throw new AppError(404, 'Device not found');
    res.json({ success: true, data: device });
  } catch (err) { next(err); }
};

export const createDevice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const device = await DeviceModel.create(req.body);
    res.status(201).json({ success: true, data: device });
  } catch (err) { next(err); }
};

export const updateDevice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const device = await DeviceModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!device) throw new AppError(404, 'Device not found');
    res.json({ success: true, data: device });
  } catch (err) { next(err); }
};

export const deleteDevice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const device = await DeviceModel.findByIdAndDelete(req.params.id);
    if (!device) throw new AppError(404, 'Device not found');
    res.json({ success: true, message: 'Device deleted' });
  } catch (err) { next(err); }
};
