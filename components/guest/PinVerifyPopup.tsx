"use client";

/**
 * PIN Verify Popup - Modal for verifying PIN before sensitive actions
 * Used for: withdraw, device sync confirmation
 */

import { useState, useCallback } from "react";
import { X, Lock, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { PinInput } from "./PinInput";
import { verifyGuestPin } from "@/lib/mock-guest-api";
import { useGuest } from "@/lib/guest-context";

interface PinVerifyPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (pin: string) => void;
  title?: string;
  subtitle?: string;
}

type State = "idle" | "verifying" | "success" | "error" | "locked";

export function PinVerifyPopup({
  isOpen,
  onClose,
  onSuccess,
  title = "Xác minh mã PIN",
  subtitle = "Nhập mã PIN để tiếp tục",
}: PinVerifyPopupProps) {
  const { guestId } = useGuest();
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [lockoutRemaining, setLockoutRemaining] = useState(0);
  const [clearTrigger, setClearTrigger] = useState(0);

  const handleComplete = useCallback(
    async (pin: string) => {
      if (!guestId || state === "verifying" || state === "locked") return;

      setState("verifying");
      setError("");

      try {
        const result = await verifyGuestPin(guestId, pin);

        if (result.success) {
          setState("success");
          setTimeout(() => {
            onSuccess(pin);
            onClose();
            setState("idle");
          }, 500);
        } else {
          if (result.lockoutRemaining) {
            setState("locked");
            setLockoutRemaining(result.lockoutRemaining);
            setError(result.error || "Tài khoản bị khóa");

            // Countdown timer
            const interval = setInterval(() => {
              setLockoutRemaining((prev) => {
                if (prev <= 1) {
                  clearInterval(interval);
                  setState("idle");
                  setError("");
                  return 0;
                }
                return prev - 1;
              });
            }, 1000);
          } else {
            setState("error");
            setError(result.error || "Mã PIN không đúng");
            setClearTrigger((prev) => prev + 1);
            setTimeout(() => setState("idle"), 500);
          }
        }
      } catch (err) {
        setState("error");
        setError(err instanceof Error ? err.message : "Xác minh thất bại");
        setClearTrigger((prev) => prev + 1);
        setTimeout(() => setState("idle"), 500);
      }
    },
    [guestId, state, onSuccess, onClose]
  );

  const handleClose = useCallback(() => {
    if (state === "verifying") return;
    setState("idle");
    setError("");
    setLockoutRemaining(0);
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
          disabled={state === "verifying"}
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
                  : state === "locked"
                  ? "bg-red-100 text-red-600"
                  : "bg-brand-light/30 text-brand-primary"
              }`}
            >
              {state === "success" ? (
                <CheckCircle2 className="w-8 h-8" />
              ) : state === "locked" ? (
                <AlertCircle className="w-8 h-8" />
              ) : (
                <Lock className="w-8 h-8" />
              )}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-2">
            {state === "success"
              ? "Xác minh thành công!"
              : state === "locked"
              ? "Tài khoản bị khóa"
              : title}
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-500 text-center mb-6">
            {state === "success"
              ? "Đang tiếp tục..."
              : state === "locked"
              ? `Thử lại sau ${lockoutRemaining} giây`
              : subtitle}
          </p>

          {/* PIN Input */}
          {state !== "success" && state !== "locked" && (
            <div className="mb-4">
              <PinInput
                onComplete={handleComplete}
                disabled={state === "verifying"}
                error={state === "error"}
                clearTrigger={clearTrigger}
              />
            </div>
          )}

          {/* Lockout countdown */}
          {state === "locked" && (
            <div className="flex flex-col items-center gap-2 mb-4">
              <div className="text-4xl font-bold text-red-600">
                {Math.floor(lockoutRemaining / 60)}:
                {(lockoutRemaining % 60).toString().padStart(2, "0")}
              </div>
              <p className="text-xs text-slate-500">
                Sai mã PIN quá nhiều lần. Vui lòng đợi.
              </p>
            </div>
          )}

          {/* Error message */}
          {error && state !== "locked" && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 border border-red-100 mb-4">
              <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
              <p className="text-red-600 text-xs sm:text-sm">{error}</p>
            </div>
          )}

          {/* Loading indicator */}
          {state === "verifying" && (
            <div className="flex items-center justify-center gap-2 text-brand-primary mb-4">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Đang xác minh...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
