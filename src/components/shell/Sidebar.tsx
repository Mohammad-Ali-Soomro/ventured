"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Handshake,
  Scale,
  Radar,
  Receipt,
  CheckSquare,
  Sparkles,
  Sliders,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/server/actions/auth";

export const NAV_ITEMS = [
  { label: "Command Center", path: "/command-center", icon: LayoutDashboard },
  { label: "Portfolio", path: "/portfolio", icon: Briefcase },
  { label: "Deals & Partners", path: "/deals", icon: Handshake },
  { label: "IP & Rights", path: "/ip-rights", icon: Scale },
  { label: "Market Radar", path: "/market-radar", icon: Radar },
  { label: "Finance & Royalties", path: "/finance", icon: Receipt },
  { label: "Work & Approvals", path: "/work", icon: CheckSquare },
  { label: "Ventured Super Intelligence", path: "/agents", icon: Sparkles },
  { label: "Operations", path: "/operations", icon: Sliders },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isActive = (path: string) => {
    if (path === "/command-center") {
      return pathname === "/" || pathname.startsWith("/command-center");
    }
    if (path === "/market-radar") {
      return pathname.startsWith("/market-radar") || pathname.startsWith("/market");
    }
    if (path === "/ip-rights") {
      return pathname.startsWith("/ip-rights") || pathname.startsWith("/rights");
    }
    if (path === "/agents") {
      return pathname.startsWith("/agents") || pathname.startsWith("/vsi");
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      {/* Desktop Floating Glass Sidebar (272px, 16px inset from viewport, radius 28px) */}
      <aside className="fixed left-4 top-4 bottom-4 z-40 hidden w-[272px] flex-col justify-between rounded-[28px] border border-white/75 bg-white/[0.78] p-5 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[28px] lg:flex">
        {/* Top: Ventured Wordmark */}
        <div>
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-champagne shadow-sm">
              <span className="font-display text-2xl font-normal leading-none italic">V</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-[22px] font-normal tracking-tight text-ink">
                Ventured
              </span>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                Brand IP Operating System
              </span>
            </div>
          </div>

          <div className="my-4 h-px w-full bg-black/[0.06]" />

          {/* Navigation Items (Exact 9 in specified order) */}
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={cn(
                    "group relative flex items-center justify-between rounded-full px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-150 select-none",
                    active
                      ? "bg-white/[0.88] text-ink shadow-[inset_0_0_0_1px_rgba(11,18,32,0.04),0_4px_12px_rgba(11,18,32,0.06)]"
                      : "text-ink-2 hover:bg-white/40 hover:text-ink"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 stroke-[1.75] transition-colors",
                        active ? "text-ink" : "text-ink-3 group-hover:text-ink-2"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {active && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne shadow-[0_0_8px_rgba(176,141,87,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom: About This Build link & User Chip */}
        <div className="border-t border-black/[0.06] pt-3 space-y-2">
          <Link
            href="/about-this-build"
            className={cn(
              "flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px] font-mono transition-colors",
              pathname === "/about-this-build"
                ? "bg-champagne/15 text-champagne font-semibold"
                : "text-ink-3 hover:bg-black/5 hover:text-ink"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            <span className="truncate">About This Build (Owner)</span>
          </Link>

          <div className="flex items-center justify-between rounded-2xl bg-white/50 p-2.5 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.04)] backdrop-blur-md">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-white font-serif text-sm">
                M
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-ink leading-tight">
                  Moses
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-medium text-ink-3">CEO // Owner</span>
                </div>
              </div>
            </div>

            <button
              title="Sign out"
              onClick={async () => {
                await signOutAction();
              }}
              className="rounded-full p-1.5 text-ink-3 hover:bg-black/5 hover:text-ink transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Floating Trigger Pill (below 1024px) */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-12 items-center gap-2 rounded-full border border-white/80 bg-white/[0.88] px-5 text-sm font-medium text-ink shadow-[0_12px_32px_rgba(11,18,32,0.25)] backdrop-blur-xl"
        >
          <Menu className="h-4 w-4" />
          <span>Menu & Navigation</span>
        </button>
      </div>

      {/* Mobile Bottom Sheet Menu (below 1024px) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0A1428]/60 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          />

          {/* Bottom Sheet Panel */}
          <div className="relative z-10 max-h-[85vh] overflow-y-auto rounded-t-[32px] border-t border-white/70 bg-white/[0.92] p-6 shadow-[0_-20px_50px_rgba(11,18,32,0.3)] backdrop-blur-[28px] animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-champagne">
                  <span className="font-display text-xl italic leading-none">V</span>
                </div>
                <span className="font-display text-xl text-ink">Ventured</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-2 text-ink-3 hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-full px-4 py-3 text-[14px] font-medium transition-colors",
                      active
                        ? "bg-white text-ink shadow-sm font-semibold"
                        : "text-ink-2 hover:bg-white/60"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-ink-2" />
                      <span>{item.label}</span>
                    </div>
                    {active && <span className="h-2 w-2 rounded-full bg-champagne" />}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile About This Build Link */}
            <div className="pt-1 pb-3">
              <Link
                href="/about-this-build"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-mono transition-colors",
                  pathname === "/about-this-build"
                    ? "bg-champagne/15 text-champagne font-semibold"
                    : "text-ink-3 hover:bg-black/5 hover:text-ink"
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                <span>About This Build (Owner Dossier)</span>
              </Link>
            </div>

            {/* Mobile User Chip */}
            <div className="border-t border-black/[0.06] pt-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white font-serif text-sm">
                  M
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">Moses</p>
                  <p className="text-xs text-ink-3">CEO // Owner</p>
                </div>
              </div>
              <button
                onClick={async () => {
                  await signOutAction();
                }}
                className="flex items-center gap-1.5 text-xs font-medium text-ink-3 hover:text-ink cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
