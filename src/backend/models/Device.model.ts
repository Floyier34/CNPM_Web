import mongoose, { Schema, Document } from 'mongoose';
import type { DeviceState as IDevice } from '../../shared/types';

export interface DeviceDocument extends Omit<IDevice, 'id'>, Document {}

const DeviceSchema = new Schema<DeviceDocument>(
  {
    type:          { type: String, enum: ['Sensor', 'Gateway', 'Barrier', 'LED', 'Camera'], required: true },
    zoneId:        { type: String, required: true },
    zoneName:      { type: String, required: true },
    status:        { type: String, enum: ['Online', 'Offline', 'Fault', 'Maintenance'], default: 'Online' },
    lastHeartbeat: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<DeviceDocument>('Device', DeviceSchema);
