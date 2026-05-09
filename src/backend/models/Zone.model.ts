import mongoose, { Schema, Document } from 'mongoose';
import type { ZoneState as IZone } from '../../shared/types';

export interface ZoneDocument extends Omit<IZone, 'id'>, Document {}

const ZoneSchema = new Schema<ZoneDocument>(
  {
    name:             { type: String, required: true, unique: true },
    totalSlots:       { type: Number, required: true },
    availableSlots:   { type: Number, required: true },
    occupiedSlots:    { type: Number, required: true },
    maintenanceSlots: { type: Number, default: 0 },
    availability:     { type: String, enum: ['Available', 'Nearly Full', 'Full', 'Uncertain'], default: 'Available' },
    signageText:      { type: String, default: '' },
    gatewayConnected: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<ZoneDocument>('Zone', ZoneSchema);
