/**
 * Guest storage utilities for localStorage persistence
 * Stores guest ID and protection status
 */

const STORAGE_KEY = 'gocdecor-guest';

/** Guest data shape stored in localStorage */
export type GuestData = {
  guest_id: string;
  is_protected: boolean;
  pin_hash?: string; // Simple hash for mock validation
  failed_attempts: number;
  lockout_until: number | null;
  created_at: number;
};

/**
 * Generate random guest ID: DECOR_ + 8 alphanumeric chars
 * Uses crypto.getRandomValues for secure randomness
 */
export function generateGuestId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const randomValues = new Uint8Array(8);
  crypto.getRandomValues(randomValues);

  let id = 'DECOR_';
  for (let i = 0; i < 8; i++) {
    id += chars[randomValues[i] % chars.length];
  }
  return id;
}

/**
 * Simple hash function for PIN (mock - real app should use bcrypt on server)
 */
export function hashPin(pin: string): string {
  let hash = 0;
  for (let i = 0; i < pin.length; i++) {
    const char = pin.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

/**
 * Get guest data from localStorage
 * @returns GuestData or null if not exists
 */
export function getGuestData(): GuestData | null {
  if (typeof window === 'undefined') return null;

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as GuestData;
  } catch (error) {
    console.error('Failed to load guest data:', error);
    return null;
  }
}

/**
 * Save guest data to localStorage
 */
export function setGuestData(data: GuestData): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save guest data:', error);
  }
}

/**
 * Clear all guest data from localStorage
 */
export function clearGuestData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Initialize guest data if not exists
 * @returns The existing or newly created guest data
 */
export function initializeGuest(): GuestData {
  const existing = getGuestData();
  if (existing) return existing;

  const newGuest: GuestData = {
    guest_id: generateGuestId(),
    is_protected: false,
    failed_attempts: 0,
    lockout_until: null,
    created_at: Date.now(),
  };

  setGuestData(newGuest);
  return newGuest;
}
