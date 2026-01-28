"use client";

/**
 * PIN Setup Popup - Modal for first-time PIN creation
 * Shown when guest tries to share content without PIN protection
 */

import { useState, useCallback } from "react";
import { X, Shield, Loader2, CheckCircle2 } from "lucide-react";
import { PinInput } from "./PinInput";
import { saveGuestPin } from "@/lib/mock-guest-api";
import { useGuest } from "@/lib/guest-context";

interface PinSetupPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type State = "idle" | "submitting" | "success" | "error";

export function PinSetupPopup({ isOpen, onClose, onSuccess }: PinSetupPopupProps) {
  const { guestId, setProtected } = useGuest();
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [clearTrigger, setClearTrigger] = useState(0);

  const handleComplete = useCallback(
    async (pin: string) => {
      if (!guestId || state === "submitting") return;

      setState("submitting");
      setError("");

      try {
        await saveGuestPin(guestId, pin);
        setProtected();
        setState("success");

        // Auto close after success
        setTimeout(() => {
          onClose();
          onSuccess?.();
        }, 1500);
      } catch (err) {
        setState("error");
        setError(err instanceof Error ? err.message : "Không thể lưu mã PIN");
        setClearTrigger((prev) => prev + 1);

        // Reset to idle after shake animation
        setTimeout(() => setState("idle"), 500);
      }
    },
    [guestId, state, setProtected, onClose, onSuccess]
  );

  const handleClose = useCallback(() => {
    if (state === "submitting") return;
    setState("idle");
    setError("");
    setClearTrigger((prev) => prev + 1);
    onClose();
  }, [state, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl animate-scale-in">
        {/* Close button */}
        <button
          onClick={handleClose}
          disabled={state === "submitting"}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                state === "success"
                  ? "bg-green-100 text-green-600"
                  : "bg-brand-light/30 text-brand-primary"
              }`}
            >
              {state === "success" ? (
                <CheckCircle2 className="w-8 h-8" />
              ) : (
                <Shield className="w-8 h-8" />
              )}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-2">
            {state === "success" ? "Đã bảo vệ!" : "Bảo vệ tài khoản của bạn"}
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-500 text-center mb-6">
            {state === "success"
              ? "Tài khoản của bạn đã được bảo vệ bằng mã PIN"
              : "Nhập mã PIN 6 số để bảo mật góc Decor"}
          </p>

          {/* PIN Input */}
          {state !== "success" && (
            <div className="mb-4">
              <PinInput
                onComplete={handleComplete}
                disabled={state === "submitting"}
                error={state === "error"}
                clearTrigger={clearTrigger}
              />
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 border border-red-100 mb-4">
              <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
              <p className="text-red-600 text-xs sm:text-sm">{error}</p>
            </div>
          )}

          {/* Loading indicator */}
          {state === "submitting" && (
            <div className="flex items-center justify-center gap-2 text-brand-primary mb-4">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Đang lưu...</span>
            </div>
          )}

          {/* Success message */}
          {state === "success" && (
            <div className="flex items-center justify-center gap-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Thành công!</span>
            </div>
          )}

          {/* Hint */}
          {state === "idle" && (
            <p className="text-xs text-slate-400 text-center mt-4">
              Mã PIN giúp bảo vệ số dư và thông tin của bạn
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
