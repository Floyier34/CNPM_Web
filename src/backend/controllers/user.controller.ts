// ─── User Controller ─────────────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import UserModel from '../models/User.model';
import { AppError } from '../../midware/error.middleware';

export const getUsers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await UserModel.find().lean();
    res.json({ success: true, count: users.length, data: users });
  } catch (err) { next(err); }
};

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.findById(req.params.id).lean();
    if (!user) throw new AppError(404, 'User not found');
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (err) { next(err); }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).lean();
    if (!user) throw new AppError(404, 'User not found');
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.findByIdAndDelete(req.params.id);
    if (!user) throw new AppError(404, 'User not found');
    res.json({ success: true, message: 'User deleted' });
  } catch (err) { next(err); }
};
