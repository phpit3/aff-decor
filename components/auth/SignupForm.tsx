"use client";

/**
 * Signup form component - Modern, focused design
 * Features: Icons, password visibility toggle, password strength, loading states
 */

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { User, AtSign, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

export function SignupForm() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  // Password strength indicator
  const passwordStrength = useMemo(() => {
    if (password.length === 0) return { level: 0, text: "", color: "" };
    if (password.length < 8) return { level: 1, text: "Too short", color: "bg-red-500" };

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { level: 2, text: "Weak", color: "bg-orange-500" };
    if (score === 3) return { level: 3, text: "Good", color: "bg-yellow-500" };
    return { level: 4, text: "Strong", color: "bg-green-500" };
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signup(email, password, name, username);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      {/* Name Input */}
      <div className="relative">
        <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <User className="w-4 sm:w-5 h-4 sm:h-5" />
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          required
          autoComplete="name"
          className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border border-slate-200 bg-slate-50/50
            focus:bg-white focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/10
            outline-none transition-all duration-200 text-brand-dark placeholder:text-slate-400"
        />
      </div>

      {/* Username Input */}
      <div className="relative">
        <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <AtSign className="w-4 sm:w-5 h-4 sm:h-5" />
        </div>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
          placeholder="Username"
          required
          autoComplete="username"
          className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border border-slate-200 bg-slate-50/50
            focus:bg-white focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/10
            outline-none transition-all duration-200 text-brand-dark placeholder:text-slate-400"
        />
      </div>

      {/* Email Input */}
      <div className="relative">
        <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <Mail className="w-4 sm:w-5 h-4 sm:h-5" />
        </div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          required
          autoComplete="email"
          className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border border-slate-200 bg-slate-50/50
            focus:bg-white focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/10
            outline-none transition-all duration-200 text-brand-dark placeholder:text-slate-400"
        />
      </div>

      {/* Password Input */}
      <div className="space-y-1.5 sm:space-y-2">
        <div className="relative">
          <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Lock className="w-4 sm:w-5 h-4 sm:h-5" />
          </div>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create password"
            required
            minLength={8}
            autoComplete="new-password"
            className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border border-slate-200 bg-slate-50/50
              focus:bg-white focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/10
              outline-none transition-all duration-200 text-brand-dark placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="w-4 sm:w-5 h-4 sm:h-5" /> : <Eye className="w-4 sm:w-5 h-4 sm:h-5" />}
          </button>
        </div>

        {/* Password Strength Indicator */}
        {password.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 sm:h-1.5 bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-full transition-all duration-300 ${
                    i <= passwordStrength.level ? passwordStrength.color : "bg-slate-100"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] sm:text-xs text-slate-500 min-w-[50px] sm:min-w-[60px]">{passwordStrength.text}</span>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-red-50 border border-red-100">
          <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
          <p className="text-red-600 text-xs sm:text-sm">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 sm:py-3 rounded-xl gradient-primary text-white text-sm sm:text-base font-semibold
          disabled:opacity-70 transition-all duration-200
          hover:shadow-lg hover:shadow-brand-primary/30 hover:-translate-y-0.5
          active:translate-y-0 active:shadow-md
          flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 sm:w-5 h-4 sm:h-5 animate-spin" />
            <span>Creating account...</span>
          </>
        ) : (
          <span>Create Account</span>
        )}
      </button>

      {/* Terms notice */}
      <p className="text-[10px] sm:text-xs text-slate-400 text-center">
        By signing up, you agree to our Terms of Service and Privacy Policy
      </p>
    </form>
  );
}
