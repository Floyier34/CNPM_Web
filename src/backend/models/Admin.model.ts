// ─── Admin Model ─────────────────────────────────────────────────────────────
// Separate from User model — this represents system admins who can log in.
// User model represents parking users (students, staff, guests).
// ───────────────────────────────────────────────────────────────────────────────

import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface AdminDocument extends Document {
  email: string;
  password: string;
  name: string;
  role: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const AdminSchema = new Schema<AdminDocument>(
  {
    email:    { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    name:     { type: String, required: true, trim: true },
    role:     { type: String, default: 'Admin' },
  },
  { timestamps: true }
);

// Hash password before saving
AdminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
AdminSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<AdminDocument>('Admin', AdminSchema);
