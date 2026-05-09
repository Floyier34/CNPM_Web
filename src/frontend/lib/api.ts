// ─── API Client ──────────────────────────────────────────────────────────────
// Centralized fetch utility for all frontend → backend API calls.
// Handles JWT token storage, automatic header injection, and _id→id mapping.
// ───────────────────────────────────────────────────────────────────────────────

const API_BASE = '/api';

// ── Token Management ─────────────────────────────────────────────────────────
let authToken: string | null = localStorage.getItem('auth_token');

export const setToken = (token: string) => {
  authToken = token;
  localStorage.setItem('auth_token', token);
};

export const clearToken = () => {
  authToken = null;
  localStorage.removeItem('auth_token');
};

export const getToken = () => authToken;

// ── _id → id Transform ──────────────────────────────────────────────────────
// MongoDB returns _id, but our frontend types expect id.
function normalizeIds(obj: any): any {
  if (Array.isArray(obj)) return obj.map(normalizeIds);
  if (obj && typeof obj === 'object') {
    const out: any = {};
    for (const [key, value] of Object.entries(obj)) {
      if (key === '_id') out['id'] = value;
      else if (key === '__v') continue;
      else out[key] = normalizeIds(value);
    }
    return out;
  }
  return obj;
}

// ── Core Fetch ───────────────────────────────────────────────────────────────
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const raw = await res.json();

  if (!res.ok) {
    throw new Error(raw.error || `API error: ${res.status}`);
  }

  return normalizeIds(raw);
}

// ── Typed API Methods ────────────────────────────────────────────────────────
export const api = {
  // Auth (no token needed)
  login: (email: string, password: string) =>
    request<{ success: boolean; data: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, password: string, name: string) =>
    request<{ success: boolean; data: any; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),

  // Users
  getUsers: () => request<{ success: boolean; data: any[] }>('/users'),
  createUser: (body: any) => request<{ success: boolean; data: any }>('/users', { method: 'POST', body: JSON.stringify(body) }),
  updateUser: (id: string, body: any) => request<{ success: boolean; data: any }>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteUser: (id: string) => request<{ success: boolean }>(`/users/${id}`, { method: 'DELETE' }),

  // Parking Slots
  getSlots: () => request<{ success: boolean; data: any[] }>('/parking'),
  updateSlot: (id: string, body: any) => request<{ success: boolean; data: any }>(`/parking/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  // Sessions
  getSessions: () => request<{ success: boolean; data: any[] }>('/sessions'),
  createSession: (body: any) => request<{ success: boolean; data: any }>('/sessions', { method: 'POST', body: JSON.stringify(body) }),
  updateSession: (id: string, body: any) => request<{ success: boolean; data: any }>(`/sessions/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  // Policies
  getPolicies: () => request<{ success: boolean; data: any[] }>('/policies'),
  createPolicy: (body: any) => request<{ success: boolean; data: any }>('/policies', { method: 'POST', body: JSON.stringify(body) }),
  updatePolicy: (id: string, body: any) => request<{ success: boolean; data: any }>(`/policies/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  // Billing
  getBilling: () => request<{ success: boolean; data: any[] }>('/billing'),
  createBilling: (body: any) => request<{ success: boolean; data: any }>('/billing', { method: 'POST', body: JSON.stringify(body) }),
  updateBilling: (id: string, body: any) => request<{ success: boolean; data: any }>(`/billing/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  // Devices
  getDevices: () => request<{ success: boolean; data: any[] }>('/devices'),
  updateDevice: (id: string, body: any) => request<{ success: boolean; data: any }>(`/devices/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  // Audit Logs
  getLogs: () => request<{ success: boolean; data: any[] }>('/audit'),
  createLog: (body: any) => request<{ success: boolean; data: any }>('/audit', { method: 'POST', body: JSON.stringify(body) }),

  // Tickets
  getTickets: () => request<{ success: boolean; data: any[] }>('/tickets'),
  createTicket: (body: any) => request<{ success: boolean; data: any }>('/tickets', { method: 'POST', body: JSON.stringify(body) }),
  updateTicket: (id: string, body: any) => request<{ success: boolean; data: any }>(`/tickets/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  // Zones
  getZones: () => request<{ success: boolean; data: any[] }>('/zones'),
  updateZone: (id: string, body: any) => request<{ success: boolean; data: any }>(`/zones/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
};
