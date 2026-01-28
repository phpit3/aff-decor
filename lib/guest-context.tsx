"use client";

/**
 * Guest context provider for managing anonymous guest state
 * Auto-generates device-bound guest ID on first visit
 * Handles PIN protection status and verification
 */

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import {
  getGuestData,
  setGuestData,
  initializeGuest,
  clearGuestData,
  type GuestData,
} from "./guest-storage";

/** Guest context shape */
type GuestContextType = {
  guestId: string | null;
  isProtected: boolean;
  loading: boolean;
  /** Set account as protected after PIN setup */
  setProtected: () => void;
  /** Update guest ID (for QR sync) */
  updateGuestId: (id: string, isProtected?: boolean) => void;
  /** Clear guest data and generate new ID */
  resetGuest: () => void;
  /** Reload guest data from storage */
  refreshGuest: () => void;
};

const GuestContext = createContext<GuestContextType | null>(null);

/**
 * Guest provider component - wrap app with this
 * Auto-initializes guest ID on first mount
 */
export function GuestProvider({ children }: { children: ReactNode }) {
  const [guestData, setGuestDataState] = useState<GuestData | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize guest on mount (client-side only)
  useEffect(() => {
    const data = initializeGuest();
    setGuestDataState(data);
    setLoading(false);
  }, []);

  // Set account as protected
  const setProtected = useCallback(() => {
    if (!guestData) return;

    const updated = { ...guestData, is_protected: true };
    setGuestData(updated);
    setGuestDataState(updated);
  }, [guestData]);

  // Update guest ID (for QR sync)
  const updateGuestId = useCallback((id: string, isProtected = true) => {
    const updated: GuestData = {
      guest_id: id,
      is_protected: isProtected,
      failed_attempts: 0,
      lockout_until: null,
      created_at: Date.now(),
    };
    setGuestData(updated);
    setGuestDataState(updated);
  }, []);

  // Reset guest data
  const resetGuest = useCallback(() => {
    clearGuestData();
    const newData = initializeGuest();
    setGuestDataState(newData);
  }, []);

  // Refresh guest data from storage
  const refreshGuest = useCallback(() => {
    const data = getGuestData();
    if (data) setGuestDataState(data);
  }, []);

  return (
    <GuestContext.Provider
      value={{
        guestId: guestData?.guest_id ?? null,
        isProtected: guestData?.is_protected ?? false,
        loading,
        setProtected,
        updateGuestId,
        resetGuest,
        refreshGuest,
      }}
    >
      {children}
    </GuestContext.Provider>
  );
}

/**
 * Hook to access guest context
 * @throws Error if used outside GuestProvider
 */
export function useGuest() {
  const ctx = useContext(GuestContext);
  if (!ctx) throw new Error("useGuest must be used within GuestProvider");
  return ctx;
}
