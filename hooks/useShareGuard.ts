/**
 * Hook for guarding share actions with PIN protection
 * Shows PIN setup popup if guest is not protected
 */

import { useState, useCallback } from "react";
import { useGuest } from "@/lib/guest-context";
import { checkGuestProtection } from "@/lib/mock-guest-api";

interface UseShareGuardReturn {
  /** Check protection and execute action or show popup */
  guardShare: (onSuccess: () => void) => Promise<void>;
  /** Whether PIN setup popup should be shown */
  showPinSetup: boolean;
  /** Close PIN setup popup */
  closePinSetup: () => void;
  /** Callback after PIN setup success */
  onPinSetupSuccess: () => void;
  /** Whether check is in progress */
  loading: boolean;
}

export function useShareGuard(): UseShareGuardReturn {
  const { guestId, refreshGuest } = useGuest();
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const guardShare = useCallback(
    async (onSuccess: () => void) => {
      if (!guestId) return;

      setLoading(true);

      try {
        // Check protection status (in case it was updated elsewhere)
        const protected_ = await checkGuestProtection(guestId);

        if (protected_) {
          // Already protected, proceed with action
          refreshGuest();
          onSuccess();
        } else {
          // Not protected, show PIN setup
          setPendingAction(() => onSuccess);
          setShowPinSetup(true);
        }
      } finally {
        setLoading(false);
      }
    },
    [guestId, refreshGuest]
  );

  const closePinSetup = useCallback(() => {
    setShowPinSetup(false);
    setPendingAction(null);
  }, []);

  const onPinSetupSuccess = useCallback(() => {
    setShowPinSetup(false);
    refreshGuest();

    // Execute pending action
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  }, [pendingAction, refreshGuest]);

  return {
    guardShare,
    showPinSetup,
    closePinSetup,
    onPinSetupSuccess,
    loading,
  };
}
