import mongoose, { Schema, Document } from 'mongoose';
import type { ParkingSlot as IParkingSlot } from '../../shared/types';

export interface ParkingSlotDocument extends Omit<IParkingSlot, 'id'>, Document {}

const ParkingSlotSchema = new Schema<ParkingSlotDocument>(
  {
    slotNumber: { type: String, required: true },
    status:     { type: String, enum: ['Available', 'Occupied', 'Maintenance'], default: 'Available' },
    zone:       { type: String, required: true },
    coordinate: {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model<ParkingSlotDocument>('ParkingSlot', ParkingSlotSchema);
