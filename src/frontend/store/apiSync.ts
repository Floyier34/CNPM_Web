// ─── API Sync Layer ──────────────────────────────────────────────────────────
// Syncs reducer state changes to MongoDB after each dispatch.
// Pattern: Optimistic UI — reducer updates instantly, then we persist to DB.
// ───────────────────────────────────────────────────────────────────────────────

import { api } from '../lib/api';
import type { AppState, Action } from './appStore';

/** Compare prev & curr state and push changes to the API. */
export async function syncToAPI(action: Action, prev: AppState, curr: AppState): Promise<void> {
  try {
    switch (action.type) {

      // ── Entry / Exit ────────────────────────────────────────────────────
      case 'TAP_ENTRY': {
        const newSession = curr.sessions.find(s => !prev.sessions.some(p => p.id === s.id));
        if (newSession) await api.createSession(newSession);
        await syncChangedSlots(prev, curr);
        await syncChangedZones(prev, curr);
        await syncNewLogs(prev, curr);
        break;
      }

      case 'TAP_EXIT': {
        // Find the session that changed from Active → Completed
        for (const s of curr.sessions) {
          const p = prev.sessions.find(ps => ps.id === s.id);
          if (p && p.status === 'Active' && s.status === 'Completed') {
            await api.updateSession(s.id, s);
            break;
          }
        }
        await syncChangedSlots(prev, curr);
        await syncChangedZones(prev, curr);
        await syncNewLogs(prev, curr);
        break;
      }

      // ── Tickets ─────────────────────────────────────────────────────────
      case 'ISSUE_TICKET': {
        const newTicket = curr.tickets.find(t => !prev.tickets.some(p => p.id === t.id));
        if (newTicket) await api.createTicket(newTicket);
        const newSession = curr.sessions.find(s => !prev.sessions.some(p => p.id === s.id));
        if (newSession) await api.createSession(newSession);
        await syncChangedSlots(prev, curr);
        await syncChangedZones(prev, curr);
        await syncNewLogs(prev, curr);
        break;
      }

      case 'USE_TICKET': {
        if ('ticketId' in action) {
          const ticket = curr.tickets.find(t => t.id === action.ticketId);
          if (ticket) await api.updateTicket(ticket.id, { status: ticket.status });
        }
        break;
      }

      // ── Policies ────────────────────────────────────────────────────────
      case 'UPDATE_POLICY': {
        if ('policy' in action) {
          await api.updatePolicy(action.policy.id, action.policy);
        }
        await syncNewLogs(prev, curr);
        break;
      }

      case 'ADD_POLICY': {
        if ('policy' in action) {
          await api.createPolicy(action.policy);
        }
        await syncNewLogs(prev, curr);
        break;
      }

      // ── Billing ─────────────────────────────────────────────────────────
      case 'RUN_BILLING': {
        // Find all new billing records
        const newRecords = curr.billingRecords.filter(
          r => !prev.billingRecords.some(p => p.id === r.id)
        );
        for (const record of newRecords) {
          await api.createBilling(record);
        }
        await syncNewLogs(prev, curr);
        break;
      }

      case 'BKPAY_SIMULATE': {
        if ('recordId' in action) {
          const record = curr.billingRecords.find(r => r.id === action.recordId);
          if (record) await api.updateBilling(record.id, record);
        }
        await syncNewLogs(prev, curr);
        break;
      }

      // ── Sync (DATACORE) ─────────────────────────────────────────────────
      case 'RUN_SYNC': {
        // Sync added/updated users
        for (const user of curr.users) {
          const prevUser = prev.users.find(u => u.id === user.id);
          if (!prevUser) {
            await api.createUser(user);
          } else if (prevUser.status !== user.status || prevUser.faculty !== user.faculty) {
            await api.updateUser(user.id, user);
          }
        }
        await syncNewLogs(prev, curr);
        break;
      }

      // ── Monitoring ──────────────────────────────────────────────────────
      case 'TOGGLE_SLOT': {
        await syncChangedSlots(prev, curr);
        await syncChangedZones(prev, curr);
        break;
      }

      case 'TOGGLE_GATEWAY': {
        await syncChangedZones(prev, curr);
        await syncNewLogs(prev, curr);
        break;
      }

      case 'TRIGGER_DEVICE_FAULT': {
        if ('deviceId' in action) {
          const dev = curr.devices.find(d => d.id === action.deviceId);
          if (dev) await api.updateDevice(dev.id, { status: dev.status });
        }
        await syncNewLogs(prev, curr);
        break;
      }

      case 'RESTORE_DEVICE': {
        if ('deviceId' in action) {
          const dev = curr.devices.find(d => d.id === action.deviceId);
          if (dev) await api.updateDevice(dev.id, { status: dev.status, lastHeartbeat: dev.lastHeartbeat });
        }
        break;
      }

      // ── Logs ────────────────────────────────────────────────────────────
      case 'ADD_LOG': {
        await syncNewLogs(prev, curr);
        break;
      }

      // SIM_TICK, RESET, LOAD_FROM_API — not synced
      default:
        break;
    }
  } catch (err) {
    console.warn('⚠️ API sync failed for', action.type, err);
  }
}

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Sync slots that changed status */
async function syncChangedSlots(prev: AppState, curr: AppState) {
  for (let i = 0; i < curr.slots.length; i++) {
    if (curr.slots[i].status !== prev.slots[i]?.status) {
      await api.updateSlot(curr.slots[i].id, { status: curr.slots[i].status });
    }
  }
}

/** Sync zones that changed */
async function syncChangedZones(prev: AppState, curr: AppState) {
  for (const zone of curr.zones) {
    const pz = prev.zones.find(z => z.id === zone.id);
    if (!pz) continue;
    if (
      pz.availableSlots !== zone.availableSlots ||
      pz.occupiedSlots !== zone.occupiedSlots ||
      pz.availability !== zone.availability ||
      pz.gatewayConnected !== zone.gatewayConnected
    ) {
      await api.updateZone(zone.id, zone);
    }
  }
}

/** Sync newly created logs */
async function syncNewLogs(prev: AppState, curr: AppState) {
  const newLogs = curr.logs.filter(l => !prev.logs.some(p => p.id === l.id));
  for (const log of newLogs) {
    await api.createLog(log);
  }
}
