import mongoose, { Schema, Document } from 'mongoose';
import type { AuditLog as IAuditLog } from '../../shared/types';

export interface AuditLogDocument extends Omit<IAuditLog, 'id'>, Document {}

const AuditLogSchema = new Schema<AuditLogDocument>(
  {
    timestamp: { type: String, required: true },
    category:  {
      type: String,
      enum: [
        'ENTRY_GRANTED', 'ENTRY_DENIED', 'EXIT_COMPLETED',
        'TEMP_TICKET_CREATED', 'POLICY_UPDATED',
        'SYNC_COMPLETED', 'SYNC_FAILED',
        'BILLING_GENERATED', 'PAYMENT_PENDING', 'PAYMENT_RETRY',
        'DEVICE_FAULT', 'ZONE_STATUS_CHANGED', 'BARRIER_OVERRIDE',
      ],
      required: true,
    },
    actor:   { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<AuditLogDocument>('AuditLog', AuditLogSchema);
