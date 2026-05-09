// ─── Auth Controller ─────────────────────────────────────────────────────────
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import AdminModel from '../models/Admin.model';
import { AppError } from '../../midware/error.middleware';

const signToken = (userId: string, role: string): string => {
  const secret = process.env.JWT_SECRET || 'fallback-dev-secret';
  return jwt.sign({ userId, role }, secret, { expiresIn: '7d' });
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;

    const existing = await AdminModel.findOne({ email });
    if (existing) throw new AppError(409, 'Email already registered');

    const admin = await AdminModel.create({ email, password, name });
    const token = signToken(admin._id as string, admin.role);

    res.status(201).json({
      success: true,
      data: { id: admin._id, email: admin.email, name: admin.name, role: admin.role },
      token,
    });
  } catch (err) { next(err); }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw new AppError(400, 'Email and password are required');

    const admin = await AdminModel.findOne({ email });
    if (!admin) throw new AppError(401, 'Invalid email or password');

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) throw new AppError(401, 'Invalid email or password');

    const token = signToken(admin._id as string, admin.role);

    res.json({
      success: true,
      data: { id: admin._id, email: admin.email, name: admin.name, role: admin.role },
      token,
    });
  } catch (err) { next(err); }
};

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');
    const admin = await AdminModel.findById(req.user.userId).select('-password').lean();
    if (!admin) throw new AppError(404, 'Admin not found');
    res.json({ success: true, data: admin });
  } catch (err) { next(err); }
};
