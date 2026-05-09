import mongoose, { Schema, Document } from 'mongoose';
import type { ParkingSession as ISession } from '../../shared/types';

export interface ParkingSessionDocument extends Omit<ISession, 'id'>, Document {}

const ParkingSessionSchema = new Schema<ParkingSessionDocument>(
  {
    userId:          { type: String, required: true },
    userName:        { type: String, required: true },
    cardId:          { type: String, required: true },
    slotId:          { type: String, default: null },
    zoneName:        { type: String, required: true },
    gateId:          { type: String, required: true },
    entryTime:       { type: String, required: true },
    exitTime:        { type: String, default: null },
    durationMinutes: { type: Number, default: null },
    fee:             { type: Number, default: null },
    status:          { type: String, enum: ['Active', 'Completed', 'Denied'], default: 'Active' },
    isTemporary:     { type: Boolean, default: false },
    ticketId:        { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model<ParkingSessionDocument>('ParkingSession', ParkingSessionSchema);
