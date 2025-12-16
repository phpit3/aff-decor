import {
  Camera,
  Tag,
  DollarSign,
  Compass,
  Sparkles,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function HomePage() {
  const navigate = useNavigate();

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center shadow-lg">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-teal-700 to-teal-600 bg-clip-text text-transparent">
                SpaceShare
              </span>
            </div>
            <div className="flex items-center gap-8">
              <a
                href="#discovery"
                className="flex items-center gap-2 text-[#19697D] hover:text-[#177F9A] transition-all duration-300 group relative"
              >
                <Compass className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                <span className="font-medium">Discovery</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#177F9A] group-hover:w-full transition-all duration-300"></div>
              </a>
              <a
                href="#creation"
                className="flex items-center gap-2 text-[#19697D] hover:text-[#177F9A] transition-all duration-300 group relative"
              >
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-500" />
                <span className="font-medium">Creation</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#177F9A] group-hover:w-full transition-all duration-300"></div>
              </a>
              <a
                href="#earning"
                className="flex items-center gap-2 text-[#19697D] hover:text-[#177F9A] transition-all duration-300 group relative"
              >
                <TrendingUp className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-500" />
                <span className="font-medium">Earning</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#177F9A] group-hover:w-full transition-all duration-300"></div>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-40 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#B0EAF9]/30 to-[#4AC5E0]/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#4AC5E0]/20 to-[#177F9A]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#B0EAF9]/20 rounded-full border border-[#177F9A]/30 backdrop-blur-sm">
              <div className="w-2 h-2 bg-[#177F9A] rounded-full animate-pulse"></div>
              <span className="text-[#177F9A] font-medium text-sm">
                Turn your interior style into income
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-7xl lg:text-8xl font-black text-[#082A32] leading-tight">
                Transform Your
                <br />
                <span className="bg-gradient-to-r from-[#177F9A] via-[#4AC5E0] to-[#19697D] bg-clip-text text-transparent">
                  Space Into Gold
                </span>
              </h1>
            </div>

            <p className="text-2xl text-[#19697D] max-w-2xl mx-auto leading-relaxed font-light">
              Discover endless decor inspiration and monetize your style with
              affiliate links
            </p>

            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                className="group bg-gradient-to-r from-[#177F9A] to-[#4AC5E0] hover:shadow-2xl text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
                onClick={() => navigate("/hotspot")}
              >
                Start Sharing Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="border-2 border-[#177F9A] text-[#177F9A] hover:bg-[#177F9A]/5 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300">
                See How It Works
              </button>
            </div>

            <div className="pt-8 flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#177F9A]">10k+</div>
                <div className="text-sm text-[#19697D]">Creators</div>
              </div>
              <div className="w-px h-12 bg-[#B0EAF9]/30"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#177F9A]">$2M+</div>
                <div className="text-sm text-[#19697D]">Earned</div>
              </div>
              <div className="w-px h-12 bg-[#B0EAF9]/30"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#177F9A]">50k+</div>
                <div className="text-sm text-[#19697D]">Products</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 bg-gradient-to-b from-white via-[#B0EAF9]/5 to-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-black text-[#082A32] mb-6">
              Three Steps to{" "}
              <span className="bg-gradient-to-r from-[#177F9A] to-[#4AC5E0] bg-clip-text text-transparent">
                Earn
              </span>
            </h2>
            <p className="text-xl text-[#19697D]">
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
                  "Link your furniture, decor, and accessories to affiliate products - so others can effortlessly shop your style while you start earning instantly", // "Link every product in your space to affiliate networks and start earning immediately",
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
                  className="group relative"
                >
                  <div
                    className={`relative h-full bg-white rounded-3xl p-10 border-2 transition-all duration-500 overflow-hidden ${
                      hoveredCard === idx
                        ? "border-[#177F9A] shadow-2xl -translate-y-4"
                        : "border-[#B0EAF9]/30 shadow-lg"
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#B0EAF9]/20 to-[#4AC5E0]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>

                    <div className="relative z-10">
                      <div
                        className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
                          hoveredCard === idx
                            ? "bg-gradient-to-br from-[#177F9A] to-[#4AC5E0] shadow-lg scale-110"
                            : "bg-gradient-to-br from-[#B0EAF9]/40 to-[#4AC5E0]/30"
                        }`}
                      >
                        <Icon
                          className={`w-10 h-10 transition-colors duration-500 ${
                            hoveredCard === idx
                              ? "text-white"
                              : "text-[#177F9A]"
                          }`}
                        />
                      </div>

                      <div className="space-y-3 mb-6">
                        <h3 className="text-3xl font-black text-[#082A32]">
                          {step.title}
                          <br />
                          <span className="text-[#177F9A]">
                            {step.subtitle}
                          </span>
                        </h3>
                      </div>

                      <p className="text-[#19697D] mb-8 leading-relaxed">
                        {step.description}
                      </p>

                      <div className="space-y-3">
                        {step.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <CheckCircle2
                              className={`w-5 h-5 flex-shrink-0 transition-colors duration-500 ${
                                hoveredCard === idx
                                  ? "text-[#177F9A]"
                                  : "text-[#B0EAF9]"
                              }`}
                            />
                            <span className="text-[#19697D] font-medium">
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

      <section id="discovery" className="relative py-32 px-6 overflow-hidden">
        <div className="absolute left-0 top-1/2 w-96 h-96 bg-gradient-to-br from-[#4AC5E0]/20 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#177F9A] to-[#4AC5E0] rounded-full flex items-center justify-center">
                  <Compass className="w-6 h-6 text-white" />
                </div>
                <span className="text-[#177F9A] font-bold">DISCOVERY</span>
              </div>
              <h2 className="text-5xl font-black text-[#082A32] mb-8 leading-tight">
                Explore Endless
                <br />
                <span className="bg-gradient-to-r from-[#177F9A] to-[#4AC5E0] bg-clip-text text-transparent">
                  Design Inspiration
                </span>
              </h2>
              <p className="text-xl text-[#19697D] mb-8 leading-relaxed">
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
                    <div className="w-2 h-2 bg-[#177F9A] rounded-full"></div>
                    <span className="text-[#19697D] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-96 rounded-3xl bg-gradient-to-br from-[#B0EAF9]/20 to-[#4AC5E0]/10 border-2 border-[#B0EAF9]/30 overflow-hidden flex items-center justify-center group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-[#177F9A]/10 via-transparent to-[#4AC5E0]/10 group-hover:from-[#177F9A]/20 group-hover:to-[#4AC5E0]/20 transition-all duration-500"></div>
              <div className="text-center relative z-10">
                <Camera className="w-24 h-24 text-[#177F9A]/40 mx-auto mb-4 group-hover:text-[#177F9A]/60 transition-colors duration-500" />
                <p className="text-[#19697D] font-medium">
                  Inspiring spaces coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="creation"
        className="relative py-32 px-6 bg-gradient-to-r from-[#B0EAF9]/10 via-white to-[#4AC5E0]/10 overflow-hidden"
      >
        <div className="absolute right-0 top-1/2 w-96 h-96 bg-gradient-to-bl from-[#177F9A]/15 to-transparent rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96 rounded-3xl bg-gradient-to-br from-[#B0EAF9]/20 to-[#4AC5E0]/10 border-2 border-[#B0EAF9]/30 overflow-hidden flex items-center justify-center group cursor-pointer order-2">
              <div className="absolute inset-0 bg-gradient-to-br from-[#177F9A]/10 via-transparent to-[#4AC5E0]/10 group-hover:from-[#177F9A]/20 group-hover:to-[#4AC5E0]/20 transition-all duration-500"></div>
              <div className="text-center relative z-10">
                <Sparkles className="w-24 h-24 text-[#177F9A]/40 mx-auto mb-4 group-hover:text-[#177F9A]/60 transition-colors duration-500" />
                <p className="text-[#19697D] font-medium">
                  Your portfolio showcase
                </p>
              </div>
            </div>
            <div className="order-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#177F9A] to-[#4AC5E0] rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-[#177F9A] font-bold">CREATION</span>
              </div>
              <h2 className="text-5xl font-black text-[#082A32] mb-8 leading-tight">
                Turn Your Home Into
                <br />
                <span className="bg-gradient-to-r from-[#177F9A] to-[#4AC5E0] bg-clip-text text-transparent">
                  Your Portfolio
                </span>
              </h2>
              <p className="text-xl text-[#19697D] mb-8 leading-relaxed">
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
                    <div className="w-2 h-2 bg-[#177F9A] rounded-full"></div>
                    <span className="text-[#19697D] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="earning" className="relative py-32 px-6 overflow-hidden">
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-gradient-to-tr from-[#4AC5E0]/20 to-transparent rounded-full blur-3xl -translate-x-1/3 translate-y-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#177F9A] to-[#4AC5E0] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-[#177F9A] font-bold">EARNING</span>
              </div>
              <h2 className="text-5xl font-black text-[#082A32] mb-8 leading-tight">
                Monetize Your
                <br />
                <span className="bg-gradient-to-r from-[#177F9A] to-[#4AC5E0] bg-clip-text text-transparent">
                  Design Influence
                </span>
              </h2>
              <p className="text-xl text-[#19697D] mb-8 leading-relaxed">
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
                    <div className="w-2 h-2 bg-[#177F9A] rounded-full"></div>
                    <span className="text-[#19697D] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-96 rounded-3xl bg-gradient-to-br from-[#B0EAF9]/20 to-[#4AC5E0]/10 border-2 border-[#B0EAF9]/30 overflow-hidden flex items-center justify-center group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-[#177F9A]/10 via-transparent to-[#4AC5E0]/10 group-hover:from-[#177F9A]/20 group-hover:to-[#4AC5E0]/20 transition-all duration-500"></div>
              <div className="text-center relative z-10">
                <DollarSign className="w-24 h-24 text-[#177F9A]/40 mx-auto mb-4 group-hover:text-[#177F9A]/60 transition-colors duration-500" />
                <p className="text-[#19697D] font-medium">Earnings dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-4xl bg-gradient-to-br from-[#177F9A] via-[#4AC5E0] to-[#19697D] p-20 overflow-hidden text-center text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

            <div className="relative z-10">
              <h2 className="text-5xl font-black mb-6">
                Ready to Share & Earn?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join thousands of creators who are already earning from their
                beautiful spaces. Start your journey today.
              </p>
              <button className="bg-white text-[#177F9A] hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-2 shadow-lg">
                Create Your First Space
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#082A32] text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center shadow-lg">
                  <Camera className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg">SpaceShare</span>
              </div>
              <p className="text-[#B0EAF9]/70">
                Your space. Your style. Your earnings.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Product</h4>
              <ul className="space-y-2 text-[#B0EAF9]/70">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    How It Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-[#B0EAF9]/70">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Legal</h4>
              <ul className="space-y-2 text-[#B0EAF9]/70">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#B0EAF9] transition-colors"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#B0EAF9]/20 pt-8 text-center text-[#B0EAF9]/70">
            <p>© 2025 SpaceShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
