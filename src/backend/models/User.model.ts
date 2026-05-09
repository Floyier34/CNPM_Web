// ─── User Model ──────────────────────────────────────────────────────────────
// Maps to the `User` interface in shared/types.ts
// ───────────────────────────────────────────────────────────────────────────────

import mongoose, { Schema, Document } from 'mongoose';
import type { User as IUser } from '../../shared/types';

export interface UserDocument extends Omit<IUser, 'id'>, Document {}

const UserSchema = new Schema<UserDocument>(
  {
    name:        { type: String, required: true, trim: true },
    studentId:   { type: String, required: true, unique: true },
    cardId:      { type: String, required: true, unique: true },
    role:        { type: String, enum: ['Student', 'Staff', 'Guest'], required: true },
    faculty:     { type: String, required: true },
    vehicleType: { type: String, enum: ['Bicycle', 'Motorbike', 'Car'], required: true },
    plateNumber: { type: String, required: true },
    status:      { type: String, enum: ['Active', 'Suspended', 'Revoked'], default: 'Active' },
    email:       { type: String, required: true, trim: true, lowercase: true },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

export default mongoose.model<UserDocument>('User', UserSchema);
