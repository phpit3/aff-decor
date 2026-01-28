"use client";

/**
 * QR Code Modal - Display QR for device sync
 * QR contains guest ID only (no PIN for security)
 * Expires after 5 minutes
 */

import { useState, useEffect, useCallback } from "react";
import { X, QrCode, RefreshCw, Clock } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useGuest } from "@/lib/guest-context";

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QR_TTL_SECONDS = 5 * 60; // 5 minutes

export function QrCodeModal({ isOpen, onClose }: QrCodeModalProps) {
  const { guestId } = useGuest();
  const [timestamp, setTimestamp] = useState(Date.now());
  const [remainingSeconds, setRemainingSeconds] = useState(QR_TTL_SECONDS);

  // Reset timer when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimestamp(Date.now());
      setRemainingSeconds(QR_TTL_SECONDS);
    }
  }, [isOpen]);

  // Countdown timer
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - timestamp) / 1000);
      const remaining = Math.max(0, QR_TTL_SECONDS - elapsed);
      setRemainingSeconds(remaining);

      if (remaining === 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, timestamp]);

  // Refresh QR code
  const handleRefresh = useCallback(() => {
    setTimestamp(Date.now());
    setRemainingSeconds(QR_TTL_SECONDS);
  }, []);

  // Generate QR data
  const qrData = JSON.stringify({
    type: "gocdecor_sync",
    id: guestId,
    ts: timestamp,
  });

  // Format remaining time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const isExpired = remainingSeconds === 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl animate-scale-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-brand-light/30 flex items-center justify-center">
              <QrCode className="w-8 h-8 text-brand-primary" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-2">
            Đồng bộ thiết bị
          </h2>

          {/* Subtitle */}
          <p className="text-sm text-slate-500 text-center mb-6">
            Quét mã này từ thiết bị mới để chuyển tài khoản
          </p>

          {/* QR Code */}
          <div className="flex justify-center mb-4">
            <div className="relative p-4 bg-white rounded-xl border-2 border-slate-100 shadow-sm">
              {isExpired ? (
                <div className="w-[200px] h-[200px] flex flex-col items-center justify-center text-slate-400">
                  <Clock className="w-12 h-12 mb-2" />
                  <p className="text-sm font-medium">Mã đã hết hạn</p>
                </div>
              ) : (
                <QRCodeCanvas
                  value={qrData}
                  size={200}
                  level="H"
                  includeMargin={false}
                  bgColor="#ffffff"
                  fgColor="#082A32"
                />
              )}
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className={`w-4 h-4 ${isExpired ? "text-red-500" : "text-slate-400"}`} />
            <span className={`text-sm font-medium ${isExpired ? "text-red-500" : "text-slate-600"}`}>
              {isExpired ? "Hết hạn" : `Còn ${formatTime(remainingSeconds)}`}
            </span>
          </div>

          {/* Guest ID */}
          <div className="text-center mb-4">
            <p className="text-xs text-slate-400">ID của bạn</p>
            <p className="text-sm font-mono font-medium text-brand-dark">
              {guestId}
            </p>
          </div>

          {/* Refresh button */}
          <button
            onClick={handleRefresh}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-brand-dark hover:bg-slate-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Tạo mã mới</span>
          </button>

          {/* Security note */}
          <p className="text-xs text-slate-400 text-center mt-4">
            Mã PIN sẽ được yêu cầu trên thiết bị mới sau khi quét
          </p>
        </div>
      </div>
    </div>
  );
}
