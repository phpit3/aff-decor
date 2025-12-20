"use client";

import {
  Camera,
  Tag,
  DollarSign,
  Compass,
  Sparkles,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useInView } from "@/hooks/useInView";
import { HeaderAuth } from "@/components/auth/HeaderAuth";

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
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 gradient-primary rounded-lg flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl text-brand-dark font-bold">
                Space<span className="text-brand-primary">Sharn</span>
              </span>
            </div>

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

      {/* Hero Section with Entrance Animations */}
      <section className="relative pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24 md:pb-32 px-4 sm:px-6 overflow-hidden">
        {/* Background blobs - hidden on mobile for performance */}
        <div className="hidden sm:block absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-light/30 to-brand-accent/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 animate-pulse-soft"></div>
        <div className="hidden sm:block absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-brand-accent/20 to-brand-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 animate-float-slow"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-6 sm:space-y-8">
            {/* Badge - delay 0ms */}
            <div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-light/20 rounded-full border border-brand-primary/30 backdrop-blur-sm opacity-0 animate-slide-in-up"
              style={{ animationDelay: "0ms" }}
            >
              <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
              <span className="text-brand-primary font-medium text-xs sm:text-sm">
                Turn your interior style into income
              </span>
            </div>

            {/* Heading - delay 100ms */}
            <div
              className="space-y-2 sm:space-y-4 opacity-0 animate-slide-in-up"
              style={{ animationDelay: "100ms" }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-brand-dark leading-tight">
                Transform Your
                <br />
                <span className="gradient-text-primary">Space Into Gold</span>
              </h1>
            </div>

            {/* Subheading - delay 200ms */}
            <p
              className="text-base sm:text-lg md:text-2xl text-brand-secondary max-w-2xl mx-auto leading-relaxed font-light opacity-0 animate-slide-in-up px-2"
              style={{ animationDelay: "200ms" }}
            >
              Discover endless decor inspiration and monetize your style with
              affiliate links
            </p>

            {/* Buttons - delay 300ms */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4 opacity-0 animate-slide-in-up"
              style={{ animationDelay: "300ms" }}
            >
              <button
                className="group gradient-primary hover:shadow-teal-lg text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 w-full sm:w-auto justify-center"
                onClick={() => router.push("/hotspot")}
              >
                Start Sharing Now
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
              <button
                className="border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 active:scale-95 w-full sm:w-auto"
                onClick={() => router.push("/feeds")}
              >
                See How It Works
              </button>
            </div>

            {/* Stats - staggered delay starting at 400ms */}
            <div className="pt-6 sm:pt-8 flex items-center justify-center gap-6 sm:gap-8">
              {[
                { value: "10k+", label: "Creators" },
                { value: "$2M+", label: "Earned" },
                { value: "50k+", label: "Products" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center opacity-0 animate-count-up"
                  style={{ animationDelay: `${400 + i * 100}ms` }}
                >
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-brand-secondary">
                    {stat.label}
                  </div>
                  {i < 2 && (
                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-brand-light/30"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three Steps Section with Scroll Animation */}
      <section
        ref={stepsRef}
        className="relative py-32 px-6 bg-gradient-to-b from-white via-brand-light/5 to-white overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-20 transition-all duration-700 ${
              stepsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-6xl font-black text-brand-dark mb-6">
              Three Steps to <span className="gradient-text-primary">Earn</span>
            </h2>
            <p className="text-xl text-brand-secondary">
              Simple, intuitive, powerful
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Camera,
                title: "Capture",
                subtitle: "Your Space",
                description:
                  "Snap beautiful photos of your room, apartment, or any space you've designed. Show off your unique style and creativity",
                features: [
                  "High-quality photos",
                  "Multiple angles",
                  "Instant upload",
                ],
              },
              {
                icon: Tag,
                title: "Tag &",
                subtitle: "Monetize",
                description:
                  "Link your furniture, decor, and accessories to affiliate products - so others can effortlessly shop your style while you start earning instantly",
                features: ["Easy tagging", "Smart suggestions", "Track clicks"],
              },
              {
                icon: DollarSign,
                title: "Earn",
                subtitle: "Commissions",
                description:
                  "Earn money every time someone purchases through your links. Turn your design passion into a revenue stream",
                features: ["Real payouts", "Weekly earnings", "No limits"],
              },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`group relative transition-all duration-700 ${
                    stepsVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${150 + idx * 150}ms` }}
                >
                  <div
                    className={`relative h-full bg-white rounded-3xl p-10 border-2 transition-all duration-500 overflow-hidden ${
                      hoveredCard === idx
                        ? "border-brand-primary shadow-teal-lg -translate-y-4"
                        : "border-brand-light/30 shadow-lg"
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-light/20 to-brand-accent/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>

                    <div className="relative z-10">
                      <div
                        className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
                          hoveredCard === idx
                            ? "gradient-primary shadow-teal scale-110"
                            : "bg-gradient-to-br from-brand-light/40 to-brand-accent/30"
                        }`}
                      >
                        <Icon
                          className={`w-10 h-10 transition-all duration-500 ${
                            hoveredCard === idx
                              ? "text-white rotate-6"
                              : "text-brand-primary"
                          }`}
                        />
                      </div>

                      <div className="space-y-3 mb-6">
                        <h3 className="text-3xl font-black text-brand-dark">
                          {step.title}
                          <br />
                          <span className="text-brand-primary">
                            {step.subtitle}
                          </span>
                        </h3>
                      </div>

                      <p className="text-brand-secondary mb-8 leading-relaxed">
                        {step.description}
                      </p>

                      <div className="space-y-3">
                        {step.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <CheckCircle2
                              className={`w-5 h-5 flex-shrink-0 transition-colors duration-500 ${
                                hoveredCard === idx
                                  ? "text-brand-primary"
                                  : "text-brand-light"
                              }`}
                            />
                            <span className="text-brand-secondary font-medium">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Discovery Section with Scroll Animation */}
      <section
        ref={discoveryRef}
        id="discovery"
        className="relative py-32 px-6 overflow-hidden"
      >
        <div className="absolute left-0 top-1/2 w-96 h-96 bg-gradient-to-br from-brand-accent/20 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div
              className={`transition-all duration-700 ${
                discoveryVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center shadow-teal">
                  <Compass className="w-6 h-6 text-white" />
                </div>
                <span className="text-brand-primary font-bold">DISCOVERY</span>
              </div>
              <h2 className="text-5xl font-black text-brand-dark mb-8 leading-tight">
                Explore Endless
                <br />
                <span className="gradient-text-primary">
                  Design Inspiration
                </span>
              </h2>
              <p className="text-xl text-brand-secondary mb-8 leading-relaxed">
                Browse carefully curated collections of premium decor and unique
                setup ideas, hand-picked by our community. Endless inspiration
                for every corner, every budget, and every lifestyle, helping you
                create a space that reflects who you truly are.
              </p>
              <div className="space-y-4">
                {[
                  "Browse 50k+ styled spaces",
                  "Save and organize favorites",
                  "Shop entire looks instantly",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                    <span className="text-brand-secondary font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className={`relative h-96 rounded-3xl bg-gradient-to-br from-brand-light/20 to-brand-accent/10 border-2 border-brand-light/30 overflow-hidden flex items-center justify-center group cursor-pointer transition-all duration-700 ${
                discoveryVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-accent/10 group-hover:from-brand-primary/20 group-hover:to-brand-accent/20 transition-all duration-500"></div>
              <div className="text-center relative z-10">
                <Camera className="w-24 h-24 text-brand-primary/40 mx-auto mb-4 group-hover:text-brand-primary/60 group-hover:scale-110 transition-all duration-500" />
                <p className="text-brand-secondary font-medium">
                  Inspiring spaces coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creation Section */}
      <section
        ref={creationRef}
        id="creation"
        className="relative py-32 px-6 bg-gradient-to-r from-brand-light/10 via-white to-brand-accent/10 overflow-hidden"
      >
        <div className="absolute right-0 top-1/2 w-96 h-96 bg-gradient-to-bl from-brand-primary/15 to-transparent rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div
              className={`relative h-96 rounded-3xl bg-gradient-to-br from-brand-light/20 to-brand-accent/10 border-2 border-brand-light/30 overflow-hidden flex items-center justify-center group cursor-pointer order-2 transition-all duration-700 ${
                creationVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-accent/10 group-hover:from-brand-primary/20 group-hover:to-brand-accent/20 transition-all duration-500"></div>
              <div className="text-center relative z-10">
                <Sparkles className="w-24 h-24 text-brand-primary/40 mx-auto mb-4 group-hover:text-brand-primary/60 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500" />
                <p className="text-brand-secondary font-medium">
                  Your portfolio showcase
                </p>
              </div>
            </div>
            <div
              className={`order-1 transition-all duration-700 ${
                creationVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center shadow-teal">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-brand-primary font-bold">CREATION</span>
              </div>
              <h2 className="text-5xl font-black text-brand-dark mb-8 leading-tight">
                Turn Your Home Into
                <br />
                <span className="gradient-text-primary">Your Portfolio</span>
              </h2>
              <p className="text-xl text-brand-secondary mb-8 leading-relaxed">
                Showcase your unique decor setups and functional choices to a
                community that appreciates beautiful spaces. Grow your following
                and establish yourself as a leading taste-maker in space design.
              </p>
              <div className="space-y-4">
                {[
                  "Smart tagging tools",
                  "Beautiful templates",
                  "Community engagement",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                    <span className="text-brand-secondary font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Earning Section */}
      <section
        ref={earningRef}
        id="earning"
        className="relative py-32 px-6 overflow-hidden"
      >
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-gradient-to-tr from-brand-accent/20 to-transparent rounded-full blur-3xl -translate-x-1/3 translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div
              className={`transition-all duration-700 ${
                earningVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center shadow-teal">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-brand-primary font-bold">EARNING</span>
              </div>
              <h2 className="text-5xl font-black text-brand-dark mb-8 leading-tight">
                Monetize Your
                <br />
                <span className="gradient-text-primary">Design Influence</span>
              </h2>
              <p className="text-xl text-brand-secondary mb-8 leading-relaxed">
                Monetize Your Unique Style Turn your passion for decor and
                lifestyle into real income. Connect with top brands, including
                top tech and furniture suppliers, through our affiliate
                partnerships and earn commissions on every purchase your
                followers make.
              </p>
              <div className="space-y-4">
                {[
                  "Weekly payouts",
                  "Real-time analytics",
                  "Unlimited earnings",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                    <span className="text-brand-secondary font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className={`relative h-96 rounded-3xl bg-gradient-to-br from-brand-light/20 to-brand-accent/10 border-2 border-brand-light/30 overflow-hidden flex items-center justify-center group cursor-pointer transition-all duration-700 ${
                earningVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-accent/10 group-hover:from-brand-primary/20 group-hover:to-brand-accent/20 transition-all duration-500"></div>
              <div className="text-center relative z-10">
                <DollarSign className="w-24 h-24 text-brand-primary/40 mx-auto mb-4 group-hover:text-brand-primary/60 group-hover:scale-110 transition-all duration-500" />
                <p className="text-brand-secondary font-medium">
                  Earnings dashboard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Redesigned with floating elements */}
      <section ref={ctaRef} className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div
            className={`relative rounded-[2rem] overflow-hidden transition-all duration-700 ${
              ctaVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 gradient-cta animate-gradient-shift bg-[length:200%_200%]" />

            {/* Decorative floating elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float" />
            <div
              className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-float"
              style={{ animationDelay: "1.5s" }}
            />
            <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse-soft" />

            {/* Content */}
            <div className="relative z-10 p-12 md:p-20">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="text-white text-center md:text-left">
                  {/* Small badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      Join 10,000+ Creators
                    </span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                    Ready to Share
                    <br />& Earn?
                  </h2>

                  <p className="text-lg text-white/90 mb-8 max-w-md">
                    Join thousands of creators already earning from their
                    beautiful spaces. Start your journey today.
                  </p>

                  {/* CTA Button with glow */}
                  <button
                    className="group bg-white text-brand-primary hover:bg-white/95 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-white/25 inline-flex items-center gap-3"
                    onClick={() => router.push("/hotspot")}
                  >
                    Share Your Setup
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Visual Element - Right side */}
                <div className="hidden md:flex items-center justify-center">
                  <div className="relative">
                    {/* Decorative icon arrangement */}
                    <div className="w-48 h-48 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center animate-pulse-soft">
                      <Camera className="w-24 h-24 text-white/80" />
                    </div>
                    {/* Orbiting icons */}
                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm animate-float">
                      <Tag className="w-8 h-8 text-white" />
                    </div>
                    <div
                      className="absolute -bottom-4 -left-4 w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm animate-float"
                      style={{ animationDelay: "1s" }}
                    >
                      <DollarSign className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Footer */}
      <footer className="bg-brand-dark text-white py-8 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Main row - flex between logo and links */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">SpaceShare</span>
            </div>

            {/* Links - horizontal on all sizes */}
            <nav className="flex items-center gap-6 text-sm">
              <a
                href="#"
                className="text-brand-light/70 hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#"
                className="text-brand-light/70 hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#"
                className="text-brand-light/70 hover:text-white transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-brand-light/70 hover:text-white transition-colors"
              >
                Terms
              </a>
            </nav>
          </div>

          {/* Copyright - subtle, centered */}
          <div className="text-center text-brand-light/50 text-sm">
            © 2025 SpaceShare. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
