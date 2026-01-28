"use client";

/**
 * Guest Dashboard - Shows earnings and actions
 * Displays mock balance, withdraw button (PIN-protected), device sync button
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  QrCode,
  ArrowDownCircle,
  Shield,
  Loader2,
  ScanLine,
  User,
} from "lucide-react";
import { useGuest } from "@/lib/guest-context";
import { getGuestEarnings } from "@/lib/mock-guest-api";
import { PinSetupPopup } from "./PinSetupPopup";
import { PinVerifyPopup } from "./PinVerifyPopup";
import { QrCodeModal } from "./QrCodeModal";
import { QrScannerModal } from "./QrScannerModal";
import { Toolbar } from "@/components/Toolbar";
import toast from "react-hot-toast";

interface GuestDashboardProps {
  /** Compact mode for embedding in other pages */
  compact?: boolean;
}

export function GuestDashboard({ compact = false }: GuestDashboardProps) {
  const { guestId, isProtected, loading } = useGuest();
  const [earnings, setEarnings] = useState<{
    balance: number;
    formatted: string;
  } | null>(null);
  const [earningsLoading, setEarningsLoading] = useState(true);

  // Popup states
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [showPinVerify, setShowPinVerify] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [pendingAction, setPendingAction] = useState<
    "withdraw" | "sync" | null
  >(null);

  // Load earnings on mount
  useEffect(() => {
    if (!guestId) return;

    const loadEarnings = async () => {
      try {
        const data = await getGuestEarnings(guestId);
        setEarnings(data);
      } catch (error) {
        console.error("Failed to load earnings:", error);
      } finally {
        setEarningsLoading(false);
      }
    };

    loadEarnings();
  }, [guestId]);

  // Handle withdraw button click
  const handleWithdraw = () => {
    if (!isProtected) {
      setShowPinSetup(true);
      setPendingAction("withdraw");
      return;
    }
    setShowPinVerify(true);
    setPendingAction("withdraw");
  };

  // Handle device sync button click (generate QR)
  const handleSync = () => {
    if (!isProtected) {
      setShowPinSetup(true);
      setPendingAction("sync");
      return;
    }
    setShowQrCode(true);
  };

  // Handle scan QR button click (receive sync from another device)
  const handleScanQr = () => {
    setShowQrScanner(true);
  };

  // Handle sync success from QR scanner
  const handleSyncSuccess = () => {
    toast.success("Đồng bộ thành công!");
    setShowQrScanner(false);
    // Reload earnings after sync
    if (guestId) {
      getGuestEarnings(guestId).then(setEarnings);
    }
  };

  // Handle PIN setup success
  const handlePinSetupSuccess = () => {
    if (pendingAction === "withdraw") {
      setShowPinVerify(true);
    } else if (pendingAction === "sync") {
      setShowQrCode(true);
    }
    setPendingAction(null);
  };

  // Handle PIN verify success
  const handlePinVerifySuccess = () => {
    if (pendingAction === "withdraw") {
      // TODO: Open withdraw form/process
      alert("Tính năng rút tiền đang phát triển!");
    }
    setPendingAction(null);
  };

  if (loading || !guestId) {
    return (
      <div className="min-h-screen relative bg-white flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-brand-primary" />
      </div>
    );
  }

  return (
    <div className={compact ? "" : "min-h-screen relative bg-white"}>
      {/* Decorative Grid Pattern & Gradient Orbs */}
      {!compact && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
        </div>
      )}

      {/* Toolbar Header */}
      {!compact && <Toolbar />}

      {/* Main Content */}
      <div className="relative z-10 max-w-lg mx-auto px-4 sm:px-6 py-8 pb-24">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-light/20 rounded-full border border-brand-primary/30 backdrop-blur-sm mb-4">
            <User className="w-4 h-4 text-brand-primary" />
            <span className="text-brand-primary font-medium text-xs sm:text-sm">
              Tài khoản
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-dark">
            Quản lý <span className="gradient-text-primary">Tài khoản</span>
          </h1>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl p-5 sm:p-6 text-white mb-4 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5" />
              <span className="text-sm opacity-90">Số dư tạm tính</span>
            </div>
            {isProtected && (
              <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
                <Shield className="w-3 h-3" />
                <span>Đã bảo vệ</span>
              </div>
            )}
          </div>

          <div className="text-3xl sm:text-4xl font-bold mb-1">
            {earningsLoading ? (
              <div className="h-10 w-32 bg-white/20 rounded animate-pulse" />
            ) : (
              earnings?.formatted || "0đ"
            )}
          </div>

          <p className="text-xs opacity-75">ID: {guestId}</p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3"
        >
          {/* Withdraw Button */}
          <button
            onClick={handleWithdraw}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-slate-200 hover:border-brand-primary hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <ArrowDownCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm font-medium text-brand-dark">
              Rút tiền
            </span>
          </button>

          {/* Generate QR Button */}
          <button
            onClick={handleSync}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-slate-200 hover:border-brand-primary hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-brand-light/30 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-brand-primary" />
            </div>
            <span className="text-sm font-medium text-brand-dark">Mã QR</span>
          </button>

          {/* Scan QR Button */}
          <button
            onClick={handleScanQr}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-slate-200 hover:border-purple-400 hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              <ScanLine className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-brand-dark">Quét QR</span>
          </button>
        </motion.div>

        {/* Protection prompt if not protected */}
        {!isProtected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl"
          >
            <p className="text-xs text-amber-800">
              ⚠️ Tài khoản chưa được bảo vệ. Thiết lập mã PIN để bảo vệ số dư
              của bạn.
            </p>
          </motion.div>
        )}
      </div>

      {/* PIN Setup Popup */}
      <PinSetupPopup
        isOpen={showPinSetup}
        onClose={() => {
          setShowPinSetup(false);
          setPendingAction(null);
        }}
        onSuccess={handlePinSetupSuccess}
      />

      {/* PIN Verify Popup */}
      <PinVerifyPopup
        isOpen={showPinVerify}
        onClose={() => {
          setShowPinVerify(false);
          setPendingAction(null);
        }}
        onSuccess={handlePinVerifySuccess}
        title="Xác minh rút tiền"
        subtitle="Nhập mã PIN để tiếp tục rút tiền"
      />

      {/* QR Code Modal */}
      <QrCodeModal isOpen={showQrCode} onClose={() => setShowQrCode(false)} />

      {/* QR Scanner Modal */}
      <QrScannerModal
        isOpen={showQrScanner}
        onClose={() => setShowQrScanner(false)}
        onSuccess={handleSyncSuccess}
      />
    </div>
  );
}
