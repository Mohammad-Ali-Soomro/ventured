"use client";

import * as React from "react";
import Image from "next/image";
import { useActionState } from "react";
import { Lock, Mail, ArrowRight, ShieldAlert, Sparkles, Loader2 } from "lucide-react";
import { signInAction, type SignInResult } from "@/server/actions/auth";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState<SignInResult, FormData>(
    signInAction,
    {}
  );

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const fillCredentials = (userEmail: string) => {
    setEmail(userEmail);
    setPassword("ventured2026");
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center p-4 selection:bg-champagne/30 selection:text-ink">
      {/* 1. Full-Viewport Photo with 20% Paper Veil */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <Image
          src="/images/login.webp"
          alt="Ventured background architectural canvas"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.88] contrast-[1.08]"
        />
        {/* 20% paper veil */}
        <div className="absolute inset-0 bg-[#FBFAF7]/20 backdrop-blur-[2px]" />
        {/* Ambient navy vignette */}
        <div className="absolute inset-0 bg-[#0A1428]/40" />
      </div>

      <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center">
        {/* White Ventured Wordmark Above Card */}
        <div className="mb-6 flex flex-col items-center gap-2 select-none">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.90] text-ink shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-md">
            <span className="font-display text-3xl font-normal italic leading-none text-ink">
              V
            </span>
          </div>
          <span className="font-display text-[32px] font-normal tracking-tight text-white drop-shadow-md">
            Ventured
          </span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            Brand IP Operating System
          </span>
        </div>

        {/* Centered Glass-Strong Card (88% opacity, 28px blur, radius 24px) */}
        <div className="w-full rounded-[24px] border border-white/70 bg-white/[0.88] p-8 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.4)] backdrop-blur-[28px] sm:p-10">
          <div className="mb-6 text-center">
            {/* Serif Headline with Italic Accent */}
            <h1 className="font-display text-[28px] sm:text-[32px] font-normal leading-tight text-ink">
              Where great brands become <span className="italic">iconic</span>.
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-3">
              Sign in to manage trademark acquisitions, rights diligence, and commercial licenses.
            </p>
          </div>

          {/* Inline Error Message */}
          {state?.error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-[14px] border border-[#C2410C]/30 bg-[#C2410C]/[0.08] p-3 text-[13px] text-[#C2410C] animate-in fade-in-50">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3"
              >
                Corporate Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@ventured.com"
                  className="h-11 w-full rounded-[14px] border border-black/10 bg-white/70 pl-10 pr-4 text-[14px] text-ink placeholder:text-ink-3/60 shadow-inner outline-none transition-all focus:border-champagne focus:bg-white focus:ring-2 focus:ring-champagne/40"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-[14px] border border-black/10 bg-white/70 pl-10 pr-4 text-[14px] text-ink placeholder:text-ink-3/60 shadow-inner outline-none transition-all focus:border-champagne focus:bg-white focus:ring-2 focus:ring-champagne/40"
                />
              </div>
            </div>

            {/* One Ink Pill Button "Sign in" */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="relative inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15px] font-medium text-white shadow-md transition-all duration-150 hover:bg-ink-2 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                    <span>Verifying session...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Fill Demo Credentials */}
          <div className="mt-6 border-t border-black/[0.06] pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                Quick-select persona:
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-champagne">
                <Sparkles className="h-2.5 w-2.5" />
                Sample credentials
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => fillCredentials("moses@example.com")}
                className="rounded-full border border-black/10 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-white transition-colors cursor-pointer"
              >
                Moses (Owner)
              </button>
              <button
                type="button"
                onClick={() => fillCredentials("sarah@example.com")}
                className="rounded-full border border-black/10 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-white transition-colors cursor-pointer"
              >
                Sarah (Executive)
              </button>
              <button
                type="button"
                onClick={() => fillCredentials("alex@example.com")}
                className="rounded-full border border-black/10 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-white transition-colors cursor-pointer"
              >
                Alex (Operator)
              </button>
            </div>
          </div>
        </div>

        {/* Tiny Footer Line */}
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
          Internal access only
        </p>
      </div>
    </div>
  );
}
