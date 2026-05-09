import mongoose, { Schema, Document } from 'mongoose';
import type { PricingPolicy as IPolicy } from '../../shared/types';

export interface PricingPolicyDocument extends Omit<IPolicy, 'id'>, Document {}

const PricingPolicySchema = new Schema<PricingPolicyDocument>(
  {
    userType:         { type: String, enum: ['Student', 'Staff', 'Guest'], required: true },
    vehicleType:      { type: String, enum: ['Bicycle', 'Motorbike', 'Car'], required: true },
    rateType:         { type: String, enum: ['PerTurn', 'PerHour'], required: true },
    price:            { type: Number, required: true, min: 0 },
    exemption:        { type: Boolean, default: false },
    freeEntryMinutes: { type: Number, default: 0 },
    zoneRestriction:  { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model<PricingPolicyDocument>('PricingPolicy', PricingPolicySchema);
