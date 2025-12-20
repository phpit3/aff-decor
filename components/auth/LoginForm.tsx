"use client";

/**
 * Login form component - Modern, focused design
 * Features: Icons, password visibility toggle, loading states
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { User, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

export function LoginForm() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(identifier, password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      {/* Username or Email Input */}
      <div className="relative">
        <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <User className="w-4 sm:w-5 h-4 sm:h-5" />
        </div>
        <input
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Username or email"
          required
          autoComplete="username"
          className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border border-slate-200 bg-slate-50/50
            focus:bg-white focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/10
            outline-none transition-all duration-200 text-brand-dark placeholder:text-slate-400"
        />
      </div>

      {/* Password Input */}
      <div className="relative">
        <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <Lock className="w-4 sm:w-5 h-4 sm:h-5" />
        </div>
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          autoComplete="current-password"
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
            <span>Signing in...</span>
          </>
        ) : (
          <span>Sign In</span>
        )}
      </button>
    </form>
  );
}
