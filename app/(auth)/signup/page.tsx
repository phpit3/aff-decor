import { SignupForm } from "@/components/auth/SignupForm";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export default function SignupPage() {
  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-5 sm:p-7 md:p-9">
      {/* Logo */}
      <div className="flex justify-center mb-5 sm:mb-7">
        <Link href="/">
          <Logo size="md" />
        </Link>
      </div>

      {/* Header */}
      <div className="text-center mb-5 sm:mb-7">
        <h1 className="text-xl sm:text-2xl font-bold text-brand-dark mb-1">
          Create your account
        </h1>
        <p className="text-sm sm:text-base text-slate-500 flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-brand-accent" />
          Start sharing your space today
        </p>
      </div>

      {/* Form */}
      <SignupForm />

      {/* Sign in link */}
      <p className="text-center mt-5 sm:mt-7 text-sm sm:text-base text-slate-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-brand-primary hover:text-brand-dark transition-colors duration-200
            underline decoration-brand-primary/30 hover:decoration-brand-primary underline-offset-2"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
