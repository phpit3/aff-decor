import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Home, TrendingUp } from "lucide-react";
import Link from "next/link";
import {
  Camera,
  Tag,
  DollarSign,
  Compass,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useInView } from "@/hooks/useInView";
import { HeaderAuth } from "./auth/HeaderAuth";
import { Logo } from "./ui/logo";

export function HomePage() {
  const router = useRouter();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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

  // Scroll-triggered animation refs
  const { ref: stepsRef, isInView: stepsVisible } = useInView<HTMLElement>();
  const { ref: discoveryRef, isInView: discoveryVisible } =
    useInView<HTMLElement>();
  const { ref: creationRef, isInView: creationVisible } =
    useInView<HTMLElement>();
  const { ref: earningRef, isInView: earningVisible } =
    useInView<HTMLElement>();
  const { ref: ctaRef, isInView: ctaVisible } = useInView<HTMLElement>();

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Logo size="md" />

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#discovery"
                className="flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-all duration-300 group relative"
              >
                <Compass className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                <span className="font-medium">Discovery</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary group-hover:w-full transition-all duration-300"></div>
              </a>
              <a
                href="#creation"
                className="flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-all duration-300 group relative"
              >
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-500" />
                <span className="font-medium">Creation</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary group-hover:w-full transition-all duration-300"></div>
              </a>
              <a
                href="#earning"
                className="flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-all duration-300 group relative"
              >
                <TrendingUp className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-500" />
                <span className="font-medium">Earning</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary group-hover:w-full transition-all duration-300"></div>
              </a>
              {/* Auth buttons/menu */}
              <div className="ml-4 pl-4 border-l border-slate-200">
                <HeaderAuth />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors touch-manipulation"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-600" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600" />
              )}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-slate-100 pt-4 space-y-1">
              <a
                href="#discovery"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20 rounded-xl transition-all"
              >
                <Compass className="w-5 h-5" />
                <span className="font-medium">Discovery</span>
              </a>
              <a
                href="#creation"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20 rounded-xl transition-all"
              >
                <Sparkles className="w-5 h-5" />
                <span className="font-medium">Creation</span>
              </a>
              <a
                href="#earning"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20 rounded-xl transition-all"
              >
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Earning</span>
              </a>
              {/* Auth buttons/menu for mobile */}
              <div className="pt-3 mt-3 border-t border-slate-100">
                <HeaderAuth />
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="z-10 max-w-6xl mx-auto lg:px-8 relative pt-24 sm:pt-32 md:pt-48 pb-16 sm:pb-24 md:pb-48 px-4 sm:px-6 overflow-hidden">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-[0.95] tracking-tight"
          >
            <span className="text-slate-900 block">Transform Your</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 block">
              Space Into Gold
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl sm:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 font-medium"
          >
            Discover endless decor inspiration and monetize your style with
            affiliate links
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/hotspot">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <button className="flex justify-center items-center group h-16 px-10 text-lg font-bold rounded-full bg-teal-500 hover:bg-teal-700 text-white shadow-lg shadow-teal-600/20 hover:shadow-xl hover:shadow-teal-600/30 transition-all">
                  Start Sharing Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </Link>

            <Link href="/feeds">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <button className="h-16 px-10 text-lg font-bold rounded-full border-2 border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Shop This Space
                  </span>
                </button>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {[
            {
              icon: Home,
              title: "Curate Your Space",
              description:
                "Upload photos of your beautiful spaces and products",
              gradient: "from-teal-500 to-cyan-500",
            },
            {
              icon: Sparkles,
              title: "Add Affiliate Links",
              description:
                "Connect products to your favorite affiliate programs",
              gradient: "from-amber-500 to-orange-500",
            },
            {
              icon: TrendingUp,
              title: "Earn While You Share",
              description: "Turn your design passion into a revenue stream",
              gradient: "from-purple-500 to-pink-500",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
