import mongoose, { Schema, Document } from 'mongoose';
import type { TemporaryTicket as ITicket } from '../../shared/types';

export interface TemporaryTicketDocument extends Omit<ITicket, 'id'>, Document {}

const TemporaryTicketSchema = new Schema<TemporaryTicketDocument>(
  {
    ticketRef:   { type: String, required: true, unique: true },
    visitorName: { type: String, required: true },
    vehicleType: { type: String, enum: ['Bicycle', 'Motorbike', 'Car'], required: true },
    plateNumber: { type: String, required: true },
    gateId:      { type: String, required: true },
    issuedAt:    { type: String, required: true },
    expiresAt:   { type: String, required: true },
    status:      { type: String, enum: ['Active', 'Used', 'Expired'], default: 'Active' },
  },
  { timestamps: true }
);

export default mongoose.model<TemporaryTicketDocument>('TemporaryTicket', TemporaryTicketSchema);
