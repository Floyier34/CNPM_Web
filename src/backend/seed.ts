// ─── Database Seed Script ────────────────────────────────────────────────────
// Populates MongoDB with mock data + creates a default admin account.
// Run: npm run seed
// ───────────────────────────────────────────────────────────────────────────────

import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { connectDB } from './config/database';

// Models
import AdminModel from './models/Admin.model';
import UserModel from './models/User.model';
import ParkingSlotModel from './models/ParkingSlot.model';
import PricingPolicyModel from './models/PricingPolicy.model';
import BillingRecordModel from './models/BillingRecord.model';
import DeviceModel from './models/Device.model';
import AuditLogModel from './models/AuditLog.model';
import TemporaryTicketModel from './models/TemporaryTicket.model';
import ZoneModel from './models/Zone.model';

// ── Seed Data (copied from frontend mock — DRY violation here is intentional
//    since this is a one-time script, not runtime code) ──────────────────────

const ZONE_NAMES = [
  'Zone A (Gate 1 - Ly Thuong Kiet)',
  'Zone B (Gate 2 - To Hien Thanh)',
  'Zone C (Gate 3 - To Hien Thanh)',
];

const ZONE_IDS = ['zone-a', 'zone-b', 'zone-c'];

const USERS = [
  { name: 'Nguyen Van An', studentId: '2110001', cardId: 'CARD-001', role: 'Student', faculty: 'Computer Science & Engineering', vehicleType: 'Motorbike', plateNumber: '59A-123.45', status: 'Active', email: 'an.nguyen@hcmut.edu.vn' },
  { name: 'Tran Thi Bich', studentId: '2110002', cardId: 'CARD-002', role: 'Student', faculty: 'Electronics & Telecommunications', vehicleType: 'Bicycle', plateNumber: '59B-678.90', status: 'Active', email: 'bich.tran@hcmut.edu.vn' },
  { name: 'Le Hoang Cuong', studentId: '2110003', cardId: 'CARD-003', role: 'Student', faculty: 'Mechanical Engineering', vehicleType: 'Motorbike', plateNumber: '59C-111.22', status: 'Suspended', email: 'cuong.le@hcmut.edu.vn' },
  { name: 'Pham Minh Dung', studentId: '2110004', cardId: 'CARD-004', role: 'Student', faculty: 'Civil Engineering', vehicleType: 'Motorbike', plateNumber: '59D-333.44', status: 'Active', email: 'dung.pham@hcmut.edu.vn' },
  { name: 'Hoang Thu Ha', studentId: '2110005', cardId: 'CARD-005', role: 'Student', faculty: 'Industrial Management', vehicleType: 'Car', plateNumber: '59E-555.66', status: 'Active', email: 'ha.hoang@hcmut.edu.vn' },
  { name: 'GS. Vo Trung Phong', studentId: 'STAFF-001', cardId: 'CARD-006', role: 'Staff', faculty: 'Computer Science & Engineering', vehicleType: 'Car', plateNumber: '51H-999.00', status: 'Active', email: 'phong.vo@hcmut.edu.vn' },
  { name: 'ThS. Nguyen Lan Anh', studentId: 'STAFF-002', cardId: 'CARD-007', role: 'Staff', faculty: 'Electronics & Telecommunications', vehicleType: 'Motorbike', plateNumber: '51G-777.88', status: 'Active', email: 'lananh.nguyen@hcmut.edu.vn' },
  { name: 'TS. Dang Quoc Hung', studentId: 'STAFF-003', cardId: 'CARD-008', role: 'Staff', faculty: 'Mechanical Engineering', vehicleType: 'Car', plateNumber: '51F-111.22', status: 'Active', email: 'hung.dang@hcmut.edu.vn' },
  { name: 'Bui Thi Kim Yen', studentId: '2110009', cardId: 'CARD-009', role: 'Student', faculty: 'Chemical Engineering & Food Technology', vehicleType: 'Bicycle', plateNumber: '59F-222.33', status: 'Active', email: 'yen.bui@hcmut.edu.vn' },
  { name: 'Do Minh Tuan', studentId: '2110010', cardId: 'CARD-010', role: 'Student', faculty: 'Computer Science & Engineering', vehicleType: 'Motorbike', plateNumber: '59G-444.55', status: 'Active', email: 'tuan.do@hcmut.edu.vn' },
];

const SLOTS = Array.from({ length: 200 }).map((_, i) => {
  let zone = ZONE_NAMES[0];
  if (i >= 80 && i < 140) zone = ZONE_NAMES[1];
  if (i >= 140) zone = ZONE_NAMES[2];
  const r = Math.random();
  const status = r > 0.65 ? 'Occupied' : r > 0.55 ? 'Maintenance' : 'Available';
  return { slotNumber: `S-${String(i + 1).padStart(3, '0')}`, status, zone, coordinate: { x: (i % 10) * 100, y: Math.floor(i / 10) * 100 } };
});

const POLICIES = [
  { userType: 'Student', vehicleType: 'Motorbike', rateType: 'PerTurn', price: 2000, exemption: false, freeEntryMinutes: 10, zoneRestriction: null },
  { userType: 'Student', vehicleType: 'Bicycle', rateType: 'PerTurn', price: 1000, exemption: false, freeEntryMinutes: 10, zoneRestriction: null },
  { userType: 'Student', vehicleType: 'Car', rateType: 'PerHour', price: 5000, exemption: false, freeEntryMinutes: 10, zoneRestriction: 'Zone B (Gate 2 - To Hien Thanh)' },
  { userType: 'Staff', vehicleType: 'Motorbike', rateType: 'PerTurn', price: 0, exemption: true, freeEntryMinutes: 0, zoneRestriction: null },
  { userType: 'Staff', vehicleType: 'Car', rateType: 'PerTurn', price: 0, exemption: true, freeEntryMinutes: 0, zoneRestriction: null },
  { userType: 'Guest', vehicleType: 'Motorbike', rateType: 'PerTurn', price: 5000, exemption: false, freeEntryMinutes: 0, zoneRestriction: null },
];

const BILLING = [
  { userId: 'U001', userName: 'Nguyen Van An', studentId: '2110001', period: '2026-04', totalSessions: 22, amount: 44000, status: 'Paid', bkpayRef: 'BKP-00123', generatedAt: '2026-04-30 23:00', paidAt: '2026-05-01 08:00' },
  { userId: 'U002', userName: 'Tran Thi Bich', studentId: '2110002', period: '2026-04', totalSessions: 18, amount: 18000, status: 'Paid', bkpayRef: 'BKP-00124', generatedAt: '2026-04-30 23:00', paidAt: '2026-05-01 09:30' },
  { userId: 'U003', userName: 'Le Hoang Cuong', studentId: '2110003', period: '2026-04', totalSessions: 10, amount: 20000, status: 'Debt', bkpayRef: null, generatedAt: '2026-04-30 23:00', paidAt: null },
  { userId: 'U004', userName: 'Pham Minh Dung', studentId: '2110004', period: '2026-04', totalSessions: 20, amount: 40000, status: 'Pending', bkpayRef: null, generatedAt: '2026-04-30 23:00', paidAt: null },
  { userId: 'U009', userName: 'Bui Thi Kim Yen', studentId: '2110009', period: '2026-04', totalSessions: 15, amount: 15000, status: 'Retry', bkpayRef: null, generatedAt: '2026-04-30 23:00', paidAt: null },
  { userId: 'U010', userName: 'Do Minh Tuan', studentId: '2110010', period: '2026-04', totalSessions: 25, amount: 50000, status: 'Paid', bkpayRef: 'BKP-00125', generatedAt: '2026-04-30 23:00', paidAt: '2026-05-02 10:00' },
];

const DEVICES = [
  { type: 'Gateway', zoneId: 'zone-a', zoneName: ZONE_NAMES[0], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
  { type: 'Sensor', zoneId: 'zone-a', zoneName: ZONE_NAMES[0], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
  { type: 'Barrier', zoneId: 'zone-a', zoneName: ZONE_NAMES[0], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
  { type: 'LED', zoneId: 'zone-a', zoneName: ZONE_NAMES[0], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
  { type: 'Gateway', zoneId: 'zone-b', zoneName: ZONE_NAMES[1], status: 'Offline', lastHeartbeat: '2026-05-09 07:20' },
  { type: 'Sensor', zoneId: 'zone-b', zoneName: ZONE_NAMES[1], status: 'Fault', lastHeartbeat: '2026-05-09 07:15' },
  { type: 'Barrier', zoneId: 'zone-b', zoneName: ZONE_NAMES[1], status: 'Online', lastHeartbeat: '2026-05-09 11:57' },
  { type: 'LED', zoneId: 'zone-b', zoneName: ZONE_NAMES[1], status: 'Online', lastHeartbeat: '2026-05-09 11:57' },
  { type: 'Gateway', zoneId: 'zone-c', zoneName: ZONE_NAMES[2], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
  { type: 'Sensor', zoneId: 'zone-c', zoneName: ZONE_NAMES[2], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
  { type: 'Barrier', zoneId: 'zone-c', zoneName: ZONE_NAMES[2], status: 'Maintenance', lastHeartbeat: '2026-05-09 09:00' },
  { type: 'LED', zoneId: 'zone-c', zoneName: ZONE_NAMES[2], status: 'Online', lastHeartbeat: '2026-05-09 11:58' },
];

const LOGS = [
  { timestamp: '2026-05-09 06:00', category: 'ENTRY_GRANTED', actor: 'Nguyen Van An', message: 'Gate 1, slot S-5 assigned. Vehicle: 59A-123.45' },
  { timestamp: '2026-05-09 06:45', category: 'ENTRY_GRANTED', actor: 'GS. Vo Trung Phong', message: 'Gate 2, slot S-95 assigned. Free entry (Staff).' },
  { timestamp: '2026-05-09 07:00', category: 'ENTRY_DENIED', actor: 'Le Hoang Cuong', message: 'Gate 1 entry denied. Reason: Account suspended.' },
  { timestamp: '2026-05-09 07:15', category: 'DEVICE_FAULT', actor: 'System', message: 'Sensor DEV-B-SNS error at Zone B.' },
  { timestamp: '2026-05-09 07:20', category: 'DEVICE_FAULT', actor: 'System', message: 'Gateway DEV-B-GW lost connection at Zone B.' },
  { timestamp: '2026-05-09 07:25', category: 'ENTRY_GRANTED', actor: 'Tran Thi Bich', message: 'Gate 1, slot S-22 assigned. Bicycle.' },
  { timestamp: '2026-05-09 08:00', category: 'TEMP_TICKET_CREATED', actor: 'Operator', message: 'Temp ticket TKT-00001 issued to visitor. Plate: 59X-999.00' },
  { timestamp: '2026-05-09 08:30', category: 'ZONE_STATUS_CHANGED', actor: 'System', message: 'Zone A changed to "Nearly Full" (8 slots left).' },
  { timestamp: '2026-05-09 09:00', category: 'POLICY_UPDATED', actor: 'Admin', message: 'Updated student motorbike fee: 2000 → 2500 VNĐ/turn.' },
  { timestamp: '2026-05-09 09:30', category: 'EXIT_COMPLETED', actor: 'Nguyen Van An', message: 'Exit gate 1. Time: 3.5h. Fee: 2000 VNĐ.' },
  { timestamp: '2026-05-09 10:00', category: 'SYNC_COMPLETED', actor: 'System', message: 'Sync DATACORE: +2 new, ~1 update, 0 revoked.' },
  { timestamp: '2026-05-09 10:30', category: 'BILLING_GENERATED', actor: 'System', message: 'Generated 6 billing records for April 2026.' },
  { timestamp: '2026-05-09 11:00', category: 'PAYMENT_PENDING', actor: 'BKPay', message: 'Payment request B005 pending. BKPay has not responded.' },
  { timestamp: '2026-05-09 11:30', category: 'BARRIER_OVERRIDE', actor: 'Admin', message: 'Manually opened gate 3 due to sensor failure.' },
];

const TICKETS = [
  { ticketRef: 'TKT-00001', visitorName: 'Visitor', vehicleType: 'Motorbike', plateNumber: '59X-999.00', gateId: 'Gate 1', issuedAt: '2026-05-09 08:00', expiresAt: '2026-05-09 20:00', status: 'Active' },
];

// ── Seed Function ────────────────────────────────────────────────────────────
async function seed() {
  await connectDB();

  console.log('🗑️  Clearing existing data...');
  await Promise.all([
    AdminModel.deleteMany({}),
    UserModel.deleteMany({}),
    ParkingSlotModel.deleteMany({}),
    PricingPolicyModel.deleteMany({}),
    BillingRecordModel.deleteMany({}),
    DeviceModel.deleteMany({}),
    AuditLogModel.deleteMany({}),
    TemporaryTicketModel.deleteMany({}),
    ZoneModel.deleteMany({}),
  ]);

  // Create admin account
  console.log('👤 Creating admin account...');
  await AdminModel.create({
    email: 'admin@hcmut.edu.vn',
    password: 'admin123',
    name: 'Admin User',
    role: 'Admin',
  });

  // Seed all collections
  console.log('📦 Seeding users...');
  await UserModel.insertMany(USERS);

  console.log('📦 Seeding parking slots (200)...');
  await ParkingSlotModel.insertMany(SLOTS);

  console.log('📦 Seeding policies...');
  await PricingPolicyModel.insertMany(POLICIES);

  console.log('📦 Seeding billing records...');
  await BillingRecordModel.insertMany(BILLING);

  console.log('📦 Seeding devices...');
  await DeviceModel.insertMany(DEVICES);

  console.log('📦 Seeding audit logs...');
  await AuditLogModel.insertMany(LOGS);

  console.log('📦 Seeding tickets...');
  await TemporaryTicketModel.insertMany(TICKETS);

  // Compute and seed zones
  console.log('📦 Computing and seeding zones...');
  const zones = ZONE_NAMES.map((name, i) => {
    const zSlots = SLOTS.filter(s => s.zone === name);
    const available = zSlots.filter(s => s.status === 'Available').length;
    const occupied = zSlots.filter(s => s.status === 'Occupied').length;
    const maintenance = zSlots.filter(s => s.status === 'Maintenance').length;
    const total = zSlots.length;
    const availability = available === 0 ? 'Full' : available / total < 0.15 ? 'Nearly Full' : 'Available';
    return {
      name,
      totalSlots: total,
      availableSlots: available,
      occupiedSlots: occupied,
      maintenanceSlots: maintenance,
      availability,
      signageText: `${ZONE_IDS[i].toUpperCase()}: ${available} Empty`,
      gatewayConnected: true,
    };
  });
  await ZoneModel.insertMany(zones);

  console.log('\n✅ Database seeded successfully!');
  console.log('   Admin login: admin@hcmut.edu.vn / admin123\n');

  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
