"use client";

/**
 * Auth pages layout - Clean white with floating feature icons
 */

import {
  Camera,
  Tag,
  DollarSign,
  Share2,
  Sparkles,
  Heart,
  Compass,
  Image,
} from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-3 sm:px-4 py-6 sm:py-12 relative overflow-hidden bg-white">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Gradient Orbs - matching homepage style */}
      <div className="absolute top-0 right-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-gradient-to-br from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-gradient-to-tr from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Floating feature icons */}
      <div className="block absolute inset-0 overflow-hidden pointer-events-none">
        {/* Camera - photography/capture */}
        <div
          className="absolute animate-float"
          style={{
            top: "12%",
            left: "8%",
            animationDuration: "6s",
            animationDelay: "1s",
          }}
        >
          <div
            className="w-12 h-12 rounded-2xl bg-brand-accent/20 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-brand-primary/10 hover:scale-110
            animate-pulse-soft"
            style={{ animationDelay: "0.5s" }}
          >
            <Camera className="w-6 h-6 text-brand-primary/70" />
          </div>
        </div>

        {/* Tag - product tagging */}
        <div
          className="absolute animate-float"
          style={{
            top: "20%",
            right: "10%",
            animationDuration: "6s",
            animationDelay: "1s",
          }}
        >
          <div
            className="w-10 h-10 rounded-xl bg-teal-100/60 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-teal-500/10 rotate-12 animate-pulse-soft"
            style={{ animationDelay: "0.5s" }}
          >
            <Tag className="w-5 h-5 text-brand-primary/60" />
          </div>
        </div>

        {/* Dollar - earning/affiliate */}
        <div
          className="absolute animate-float"
          style={{
            bottom: "25%",
            left: "6%",
            animationDuration: "5.5s",
            animationDelay: "0.5s",
          }}
        >
          <div
            className="w-11 h-11 rounded-2xl bg-green-100/50 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-green-500/10 -rotate-6 animate-pulse-soft"
            style={{ animationDelay: "1s" }}
          >
            <DollarSign className="w-5 h-5 text-green-600/60" />
          </div>
        </div>

        {/* Share */}
        <div
          className="absolute animate-float"
          style={{
            bottom: "35%",
            right: "8%",
            animationDuration: "7s",
            animationDelay: "2s",
          }}
        >
          <div
            className="w-10 h-10 rounded-xl bg-brand-light/50 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-brand-primary/10 rotate-6 animate-pulse-soft"
            style={{ animationDelay: "1.5s" }}
          >
            <Share2 className="w-5 h-5 text-brand-primary/60" />
          </div>
        </div>

        {/* Sparkles - decor inspiration */}
        <div
          className="absolute animate-float"
          style={{
            top: "45%",
            left: "4%",
            animationDuration: "4.5s",
            animationDelay: "0.3s",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl bg-amber-100/50 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-amber-500/10 -rotate-12 animate-pulse-soft"
            style={{ animationDelay: "2s" }}
          >
            <Sparkles className="w-4 h-4 text-amber-500/60" />
          </div>
        </div>

        {/* Heart - favorites/likes */}
        <div
          className="absolute animate-float"
          style={{
            top: "55%",
            right: "6%",
            animationDuration: "5.2s",
            animationDelay: "1.5s",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl bg-rose-100/50 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-rose-500/10 rotate-3 animate-pulse-soft"
            style={{ animationDelay: "0.8s" }}
          >
            <Heart className="w-4 h-4 text-rose-400/60" />
          </div>
        </div>

        {/* Compass - discovery */}
        <div
          className="absolute animate-float"
          style={{
            bottom: "15%",
            right: "15%",
            animationDuration: "6.5s",
            animationDelay: "0.8s",
          }}
        >
          <div
            className="w-10 h-10 rounded-xl bg-cyan-100/50 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-cyan-500/10 -rotate-6 animate-pulse-soft"
            style={{ animationDelay: "1.2s" }}
          >
            <Compass className="w-5 h-5 text-cyan-600/60" />
          </div>
        </div>

        {/* Image - photo gallery */}
        <div
          className="absolute animate-float"
          style={{
            bottom: "12%",
            left: "12%",
            animationDuration: "5.8s",
            animationDelay: "1.2s",
          }}
        >
          <div
            className="w-10 h-10 rounded-xl bg-violet-100/50 flex items-center justify-center backdrop-blur-sm
            shadow-lg shadow-violet-500/10 rotate-12 animate-pulse-soft"
            style={{ animationDelay: "0.3s" }}
          >
            <Image className="w-5 h-5 text-violet-500/60" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full max-w-md relative z-10">
        {children}
      </div>
    </div>
  );
}
