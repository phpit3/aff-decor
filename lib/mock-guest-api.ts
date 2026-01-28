/**
 * Mock API for guest authentication
 * Simulates backend calls, stores data in localStorage
 * Replace with real API calls when backend is ready
 */

import {
  getGuestData,
  setGuestData,
  hashPin,
  type GuestData,
} from './guest-storage';

const LOCKOUT_DURATION = 5 * 60 * 1000; // 5 minutes
const MAX_ATTEMPTS = 3;

/** Simulate network delay */
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Check if guest account is protected with PIN
 */
export async function checkGuestProtection(guestId: string): Promise<boolean> {
  await delay(200);
  const data = getGuestData();
  if (!data || data.guest_id !== guestId) return false;
  return data.is_protected;
}

/**
 * Save PIN for guest account
 * In real app: hash PIN server-side with bcrypt
 */
export async function saveGuestPin(guestId: string, pin: string): Promise<void> {
  await delay(300);
  const data = getGuestData();
  if (!data || data.guest_id !== guestId) {
    throw new Error('Guest không tồn tại');
  }

  const updatedData: GuestData = {
    ...data,
    is_protected: true,
    pin_hash: hashPin(pin),
    failed_attempts: 0,
    lockout_until: null,
  };

  setGuestData(updatedData);
}

/**
 * Verify PIN for guest account
 * Implements lockout after 3 failed attempts
 */
export async function verifyGuestPin(
  guestId: string,
  pin: string
): Promise<{ success: boolean; error?: string; lockoutRemaining?: number }> {
  await delay(300);
  const data = getGuestData();

  if (!data || data.guest_id !== guestId) {
    return { success: false, error: 'Guest không tồn tại' };
  }

  if (!data.is_protected || !data.pin_hash) {
    return { success: false, error: 'Tài khoản chưa được bảo vệ' };
  }

  // Check lockout
  if (data.lockout_until && Date.now() < data.lockout_until) {
    const remaining = Math.ceil((data.lockout_until - Date.now()) / 1000);
    return {
      success: false,
      error: `Tài khoản bị khóa. Thử lại sau ${remaining} giây`,
      lockoutRemaining: remaining,
    };
  }

  // Verify PIN
  const inputHash = hashPin(pin);
  if (inputHash === data.pin_hash) {
    // Reset failed attempts on success
    setGuestData({ ...data, failed_attempts: 0, lockout_until: null });
    return { success: true };
  }

  // Wrong PIN - increment failed attempts
  const newAttempts = data.failed_attempts + 1;
  const isLocked = newAttempts >= MAX_ATTEMPTS;

  setGuestData({
    ...data,
    failed_attempts: isLocked ? 0 : newAttempts,
    lockout_until: isLocked ? Date.now() + LOCKOUT_DURATION : null,
  });

  if (isLocked) {
    return {
      success: false,
      error: 'Sai mã PIN quá nhiều lần. Vui lòng thử lại sau 5 phút',
      lockoutRemaining: LOCKOUT_DURATION / 1000,
    };
  }

  return {
    success: false,
    error: `Mã PIN không đúng. Còn ${MAX_ATTEMPTS - newAttempts} lần thử`,
  };
}

/**
 * Get mock earnings data for dashboard
 */
export async function getGuestEarnings(guestId: string): Promise<{
  balance: number;
  currency: string;
  formatted: string;
}> {
  await delay(200);
  const data = getGuestData();
  if (!data || data.guest_id !== guestId) {
    throw new Error('Guest không tồn tại');
  }

  // Mock static balance as per validation: 150.000đ
  return {
    balance: 150000,
    currency: 'VND',
    formatted: '150.000đ',
  };
}

/**
 * Sync guest ID from QR code (transfer account to new device)
 * Requires PIN verification after sync
 */
export async function syncGuestFromQr(
  qrData: string
): Promise<{ success: boolean; guestId?: string; error?: string }> {
  await delay(300);

  try {
    const parsed = JSON.parse(qrData);

    // Validate QR format
    if (parsed.type !== 'gocdecor_sync' || !parsed.id) {
      return { success: false, error: 'Mã QR không hợp lệ' };
    }

    // Check QR expiration (5 minutes TTL)
    const QR_TTL = 5 * 60 * 1000;
    if (parsed.ts && Date.now() - parsed.ts > QR_TTL) {
      return { success: false, error: 'Mã QR đã hết hạn. Vui lòng tạo mã mới' };
    }

    // Check self-scan
    const currentData = getGuestData();
    if (currentData && currentData.guest_id === parsed.id) {
      return { success: false, error: 'Đây là mã QR của bạn. Hãy quét từ thiết bị khác' };
    }

    return { success: true, guestId: parsed.id };
  } catch {
    return { success: false, error: 'Không thể đọc mã QR' };
  }
}

/**
 * Complete guest sync after PIN verification
 */
export async function completeGuestSync(
  newGuestId: string,
  pin: string
): Promise<{ success: boolean; error?: string }> {
  await delay(300);

  // In real app, this would call backend to verify PIN for the newGuestId
  // For mock, we just update the local storage with the new ID
  // PIN verification is done client-side since we have the hash locally

  // Note: In production, this flow would be:
  // 1. Scan QR -> get guest_id
  // 2. Enter PIN -> send to server
  // 3. Server verifies PIN hash for that guest_id
  // 4. Server returns session token
  // 5. Client stores token, loads guest data

  // For mock: PIN is already verified before calling this function
  // We just need to update localStorage with new guest ID

  setGuestData({
    guest_id: newGuestId,
    is_protected: true,
    pin_hash: hashPin(pin), // Re-hash since we don't have the original hash
    failed_attempts: 0,
    lockout_until: null,
    created_at: Date.now(),
  });

  return { success: true };
}
