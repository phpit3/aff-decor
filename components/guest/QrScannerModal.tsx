"use client";

/**
 * QR Scanner Modal - Scan QR for device sync
 * Uses html5-qrcode for camera access
 * Fallback to file upload when camera unavailable
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { X, Camera, Upload, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";
import { syncGuestFromQr } from "@/lib/mock-guest-api";
import { useGuest } from "@/lib/guest-context";
import { PinVerifyPopup } from "./PinVerifyPopup";

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type State = "permission" | "scanning" | "processing" | "pin_verify" | "success" | "error";

export function QrScannerModal({ isOpen, onClose, onSuccess }: QrScannerModalProps) {
  const { updateGuestId } = useGuest();
  const [state, setState] = useState<State>("permission");
  const [error, setError] = useState("");
  const [scannedGuestId, setScannedGuestId] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Cleanup scanner on unmount or close
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, []);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setState("permission");
      setError("");
      setScannedGuestId(null);
    } else {
      // Stop scanner when modal closes
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    }
  }, [isOpen]);

  // Start camera scanning
  const startScanning = useCallback(async () => {
    if (!containerRef.current) return;

    try {
      setState("scanning");
      setError("");

      scannerRef.current = new Html5Qrcode("qr-reader");

      await scannerRef.current.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        async (decodedText) => {
          // Stop scanning immediately
          await scannerRef.current?.stop();

          setState("processing");
          const result = await syncGuestFromQr(decodedText);

          if (result.success && result.guestId) {
            setScannedGuestId(result.guestId);
            setState("pin_verify");
          } else {
            setError(result.error || "Không thể đọc mã QR");
            setState("error");
          }
        },
        () => {
          // Ignore scan errors (no QR found)
        }
      );
    } catch (err) {
      console.error("Camera error:", err);
      setError("Không thể truy cập camera. Vui lòng cấp quyền hoặc sử dụng tải ảnh.");
      setState("error");
    }
  }, []);

  // Handle file upload
  const handleFileUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
        setState("processing");
        setError("");

        const scanner = new Html5Qrcode("qr-reader-file");
        const result = await scanner.scanFile(file, true);

        const syncResult = await syncGuestFromQr(result);

        if (syncResult.success && syncResult.guestId) {
          setScannedGuestId(syncResult.guestId);
          setState("pin_verify");
        } else {
          setError(syncResult.error || "Không thể đọc mã QR");
          setState("error");
        }
      } catch {
        setError("Không thể đọc mã QR từ ảnh");
        setState("error");
      }
    },
    []
  );

  // Handle PIN verify success
  const handlePinSuccess = useCallback(
    (_pin: string) => {
      if (!scannedGuestId) return;

      // Update guest context with new ID
      updateGuestId(scannedGuestId, true);
      setState("success");

      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1500);
    },
    [scannedGuestId, updateGuestId, onSuccess, onClose]
  );

  const handleClose = useCallback(() => {
    if (state === "processing") return;

    if (scannerRef.current) {
      scannerRef.current.stop().catch(() => {});
    }

    setState("permission");
    setError("");
    setScannedGuestId(null);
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
          disabled={state === "processing"}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50 z-10"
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
                  : state === "error"
                  ? "bg-red-100 text-red-600"
                  : "bg-brand-light/30 text-brand-primary"
              }`}
            >
              {state === "success" ? (
                <CheckCircle2 className="w-8 h-8" />
              ) : state === "error" ? (
                <AlertCircle className="w-8 h-8" />
              ) : (
                <Camera className="w-8 h-8" />
              )}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-2">
            {state === "success"
              ? "Đồng bộ thành công!"
              : state === "error"
              ? "Không thể quét"
              : state === "pin_verify"
              ? "Xác minh tài khoản"
              : "Quét mã QR"}
          </h2>

          {/* Subtitle */}
          <p className="text-sm text-slate-500 text-center mb-6">
            {state === "success"
              ? "Tài khoản đã được chuyển sang thiết bị này"
              : state === "error"
              ? error
              : state === "pin_verify"
              ? "Nhập mã PIN để hoàn tất đồng bộ"
              : "Quét mã QR từ thiết bị cũ"}
          </p>

          {/* Camera view */}
          {state === "scanning" && (
            <div className="mb-4">
              <div
                id="qr-reader"
                ref={containerRef}
                className="w-full aspect-square rounded-xl overflow-hidden bg-black"
              />
            </div>
          )}

          {/* Hidden div for file scanning */}
          <div id="qr-reader-file" className="hidden" />

          {/* Permission request */}
          {state === "permission" && (
            <div className="space-y-3">
              <button
                onClick={startScanning}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl gradient-primary text-white font-medium hover:opacity-90 transition-opacity"
              >
                <Camera className="w-5 h-5" />
                <span>Mở camera</span>
              </button>

              <label className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-brand-dark cursor-pointer hover:bg-slate-50 transition-colors">
                <Upload className="w-5 h-5" />
                <span>Tải ảnh QR</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {/* Processing */}
          {state === "processing" && (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
              <p className="text-sm text-slate-500">Đang xử lý...</p>
            </div>
          )}

          {/* Error state */}
          {state === "error" && (
            <div className="space-y-3">
              <button
                onClick={() => setState("permission")}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl gradient-primary text-white font-medium hover:opacity-90 transition-opacity"
              >
                Thử lại
              </button>
            </div>
          )}

          {/* Success state */}
          {state === "success" && (
            <div className="flex items-center justify-center gap-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Hoàn tất!</span>
            </div>
          )}
        </div>
      </div>

      {/* PIN Verify Popup */}
      {state === "pin_verify" && scannedGuestId && (
        <PinVerifyPopup
          isOpen={true}
          onClose={() => {
            setState("permission");
            setScannedGuestId(null);
          }}
          onSuccess={handlePinSuccess}
          title="Xác minh tài khoản"
          subtitle="Nhập mã PIN của tài khoản được quét"
        />
      )}
    </div>
  );
}
