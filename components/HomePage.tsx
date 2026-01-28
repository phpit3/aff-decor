import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Home,
  TrendingUp,
  User,
  Link2,
  Play,
  Pause,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import { Card } from "./ui/card";
import { Logo } from "./ui/logo";

// Tutorial steps data
const tutorialSteps = [
  {
    id: 1,
    step: 1,
    icon: Home,
    title: "Curate Your Space",
    description: "Upload photos of your beautiful spaces and products",
    gradient: "from-teal-500 to-cyan-500",
    ringColor: "ring-teal-200",
    bgGlow: "bg-teal-500/10",
    demo: "Take photos → Upload images → Tag products",
  },
  {
    id: 2,
    step: 2,
    icon: Link2,
    title: "Add Affiliate Links",
    description: "Connect products to your favorite affiliate programs",
    gradient: "from-amber-500 to-orange-500",
    ringColor: "ring-amber-200",
    bgGlow: "bg-amber-500/10",
    demo: "Choose products → Add links → Share",
  },
  {
    id: 3,
    step: 3,
    icon: TrendingUp,
    title: "Earn While You Share",
    description: "Turn your design passion into a revenue stream",
    gradient: "from-purple-500 to-pink-500",
    ringColor: "ring-purple-200",
    bgGlow: "bg-purple-500/10",
    demo: "People click → They purchase → You earn commission",
  },
];

// Compact Embedded Tutorial Component
function EmbeddedTutorial() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % tutorialSteps.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const step = tutorialSteps[currentStep];
  const Icon = step.icon;

  return (
    <Card className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-xl shadow-xl p-5 rounded-2xl overflow-hidden border border-white/50">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-md`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-gray-900 font-bold text-base">How It Works</h3>
            <p className="text-gray-500 text-[11px]">Interactive guide</p>
          </div>
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-lg bg-gray-100/80 hover:bg-gray-200 transition-all"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-gray-700" />
          ) : (
            <Play className="w-4 h-4 text-gray-700" />
          )}
        </button>
      </div>

      {/* Main animated content */}
      <div className="relative h-56 mb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.97 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <motion.div
                animate={{
                  scale: [1, 1.06, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className="relative"
              >
                <div
                  className={`absolute inset-0 ${step.bgGlow} rounded-full blur-2xl animate-pulse`}
                ></div>
                <div
                  className={`relative rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-xl ring-3 ${step.ringColor}`}
                  style={{ width: "4.5rem", height: "4.5rem" }}
                >
                  <Icon className="w-9 h-9 text-white" />
                </div>
              </motion.div>

              <div className="text-center space-y-2.5 px-3">
                <div className="flex items-center justify-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-lg bg-gradient-to-br ${step.gradient} flex items-center justify-center text-sm font-black text-white shadow-sm`}
                  >
                    {step.step}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">
                    {step.title}
                  </h4>
                </div>
                <p className="text-gray-600 text-sm max-w-xs mx-auto leading-relaxed">
                  {step.description}
                </p>

                {/* Demo text */}
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className={`mt-2 px-4 py-2 ${step.bgGlow} border ${step.ringColor} rounded-xl inline-block`}
                >
                  <p className="text-xs font-semibold text-gray-700">
                    {step.demo}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step indicators */}
      <div className="flex items-center justify-center gap-2">
        {tutorialSteps.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrentStep(idx)}
            className={`transition-all duration-300 ${
              idx === currentStep
                ? `w-7 h-2 bg-gradient-to-r ${s.gradient} rounded-full shadow-sm`
                : "w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </Card>
  );
}

export function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/40 relative overflow-hidden">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Gradient Orbs - Enhanced */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/40 via-cyan-200/30 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.35, 0.25],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-48 -left-32 w-[600px] h-[600px] bg-gradient-to-tr from-brand-light/30 via-teal-100/30 to-transparent rounded-full blur-3xl"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/50 via-transparent to-transparent rounded-full" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-[15%] w-4 h-4 rounded-full bg-teal-400/30 blur-sm"
        />
        <motion.div
          animate={{ y: [15, -15, 15] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-48 right-[20%] w-6 h-6 rounded-full bg-cyan-300/25 blur-sm"
        />
        <motion.div
          animate={{ y: [-10, 25, -10] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/3 left-[10%] w-5 h-5 rounded-full bg-teal-300/20 blur-sm"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl border-b border-gray-100/50 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Logo size="md" />

            {/* Desktop Navigation - Account Icon */}
            <Link
              href="/account"
              className="flex w-9 h-9 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 items-center justify-center text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
              aria-label="Tai khoan"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-slate-100 pt-4 space-y-1">
              <Link
                href="/account"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20 rounded-xl transition-all"
              >
                <User className="w-5 h-5" />
                <span className="font-medium">Tai khoan</span>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content - Split Layout */}
      <div className="relative z-10 min-h-screen pt-20 sm:pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          {/* Split Layout Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-start">
            {/* LEFT SIDE - Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:sticky lg:top-28 space-y-6 sm:space-y-8"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 shadow-sm"
              >
                <Lightbulb className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-semibold text-teal-700">
                  Decor meets monetization
                </span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.05] tracking-tight"
              >
                <span className="text-slate-900 block">Transform Your</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-teal-600 block animate-gradient-shift bg-[length:200%_auto]">
                  Space Into Gold
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-xl font-medium leading-relaxed"
              >
                Discover endless decor inspiration and monetize your style with
                affiliate links
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <Link href="/hotspot">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex w-full sm:w-auto justify-center items-center h-14 sm:h-16 px-8 sm:px-10 text-base sm:text-lg font-bold rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/25 hover:shadow-xl hover:shadow-teal-500/30 transition-all"
                  >
                    Sharing Now
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>

                <Link href="/feeds">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="h-14 sm:h-16 w-full sm:w-auto px-8 sm:px-10 text-base sm:text-lg font-bold rounded-2xl border-2 border-slate-200 hover:border-purple-300 bg-white/60 backdrop-blur-sm hover:bg-purple-50/80 transition-all shadow-sm hover:shadow-md"
                  >
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Shop Space
                    </span>
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats or trust badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-500"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>1,000+ creators joined</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-teal-500" />
                  <span>100% free to start</span>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE - Tutorial in Video Player Frame */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="lg:sticky lg:top-28 flex items-center justify-center"
            >
              {/* Modern Video Player Frame */}
              <div className="relative w-full max-w-md">
                {/* Glow Effect Behind */}
                <div className="absolute -inset-3 bg-gradient-to-r from-teal-500/15 via-cyan-500/15 to-teal-500/15 rounded-2xl blur-xl opacity-50" />

                {/* Video Container */}
                <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-xl shadow-slate-900/40 ring-1 ring-white/10">
                  {/* Video Content */}
                  <div className="relative">
                    <EmbeddedTutorial />
                  </div>

                  {/* Video Player Bottom Bar */}
                  <div className="bg-gradient-to-t from-slate-900 to-transparent px-4 py-3">
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-slate-700/50 rounded-full mb-3 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear", repeat: Infinity }}
                      />
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between">
                      {/* Left Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-red-500/20 rounded-full">
                          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          <span className="text-[10px] text-red-400 font-semibold uppercase tracking-wider">Live</span>
                        </div>
                      </div>

                      {/* Right Controls */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 font-medium px-1.5 py-0.5 bg-slate-700/50 rounded">HD</span>
                        <span className="text-[10px] text-slate-500">GocDecor</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent pointer-events-none" />
    </div>
  );
}
