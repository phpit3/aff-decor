import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Link2, TrendingUp, Play, Pause } from "lucide-react";
import { Card } from "./ui/card";

const steps = [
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
    demo: "Choose products → Add affiliate links → Share with audience",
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

export default function Tutorial() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const step = steps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 px-4 pt-8 pb-32">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Main Tutorial Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-white border border-gray-100 shadow-xl shadow-gray-900/5 p-6 rounded-3xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 font-black text-lg">
                    Step-by-Step Guide
                  </h3>
                  <p className="text-gray-500 text-xs">Interactive tutorial</p>
                </div>
              </div>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-gray-700" />
                ) : (
                  <Play className="w-4 h-4 text-gray-700" />
                )}
              </button>
            </div>

            {/* Main animated content */}
            <div className="relative h-80 mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  {/* Large step icon with animation */}
                  <div className="flex flex-col items-center justify-center h-full space-y-6">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                      className="relative"
                    >
                      <div
                        className={`absolute inset-0 ${step.bgGlow} rounded-full blur-3xl animate-pulse`}
                      ></div>
                      <div
                        className={`relative w-32 h-32 rounded-3xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-2xl ring-4 ${step.ringColor}`}
                      >
                        <Icon className="w-16 h-16 text-white" />
                      </div>
                    </motion.div>

                    <div className="text-center space-y-3 px-4">
                      <div className="flex items-center justify-center gap-2 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-base font-black text-white shadow-lg ring-2 ${step.ringColor}`}
                        >
                          {step.step}
                        </div>
                        <h4 className="text-2xl font-black text-gray-900">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-gray-600 text-base max-w-md mx-auto leading-relaxed">
                        {step.description}
                      </p>

                      {/* Demo text with typing effect */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`mt-4 px-5 py-3 ${step.bgGlow} border-2 ${step.ringColor} rounded-2xl`}
                      >
                        <p className="text-sm font-semibold text-gray-700">
                          {step.demo}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0">
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    key={currentStep}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3.5, ease: "linear" }}
                    className={`h-full bg-gradient-to-r ${step.gradient}`}
                  />
                </div>
              </div>
            </div>

            {/* Step indicators */}
            <div className="flex items-center justify-center gap-2 mb-6">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentStep(idx)}
                  className={`transition-all duration-300 ${
                    idx === currentStep
                      ? `w-10 h-2.5 bg-gradient-to-r ${s.gradient} rounded-full shadow-lg`
                      : "w-2.5 h-2.5 bg-gray-300 rounded-full hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Step list below */}
            <div className="pt-6 border-t border-gray-100 space-y-3">
              {steps.map((s, idx) => {
                const StepIcon = s.icon;
                const isActive = idx === currentStep;

                return (
                  <button
                    key={s.id}
                    onClick={() => setCurrentStep(idx)}
                    className={`w-full p-4 rounded-2xl transition-all duration-300 text-left ${
                      isActive
                        ? `${s.bgGlow} border-2 ${s.ringColor} scale-105 shadow-lg`
                        : "bg-gray-50 border border-gray-100 hover:bg-gray-100 hover:scale-102"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-lg ring-2 ${s.ringColor}`}
                      >
                        <StepIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-xs font-black px-2 py-0.5 rounded-full ${
                              isActive
                                ? `bg-gradient-to-r ${s.gradient} text-white`
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            Step {s.step}
                          </span>
                          <h5
                            className={`text-sm font-bold ${
                              isActive ? "text-gray-900" : "text-gray-700"
                            }`}
                          >
                            {s.title}
                          </h5>
                        </div>
                        <p
                          className={`text-xs ${
                            isActive ? "text-gray-600" : "text-gray-500"
                          }`}
                        >
                          {s.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
