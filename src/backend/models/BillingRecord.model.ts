import mongoose, { Schema, Document } from 'mongoose';
import type { BillingRecord as IBilling } from '../../shared/types';

export interface BillingRecordDocument extends Omit<IBilling, 'id'>, Document {}

const BillingRecordSchema = new Schema<BillingRecordDocument>(
  {
    userId:        { type: String, required: true },
    userName:      { type: String, required: true },
    studentId:     { type: String, required: true },
    period:        { type: String, required: true },
    totalSessions: { type: Number, required: true },
    amount:        { type: Number, required: true },
    status:        { type: String, enum: ['Paid', 'Pending', 'Debt', 'Retry'], default: 'Pending' },
    bkpayRef:      { type: String, default: null },
    generatedAt:   { type: String, required: true },
    paidAt:        { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model<BillingRecordDocument>('BillingRecord', BillingRecordSchema);
