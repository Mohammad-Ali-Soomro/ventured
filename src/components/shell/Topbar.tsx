"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Search, Bell, ChevronRight } from "lucide-react";
import { NAV_ITEMS } from "./Sidebar";
import { CommandPalette } from "./CommandPalette";

export function Topbar() {
  const pathname = usePathname();
  const [cmdOpen, setCmdOpen] = React.useState(false);

  // Compute breadcrumb label
  const currentNav = NAV_ITEMS.find((item) =>
    item.path === "/command-center"
      ? pathname === "/" || pathname.startsWith("/command-center")
      : pathname.startsWith(item.path)
  );

  const sectionName = currentNav
    ? currentNav.label
    : pathname.includes("styleguide")
    ? "Design Styleguide"
    : "Overview";

  return (
    <>
      <header className="relative z-20 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-white/70 bg-white/[0.74] px-5 py-3 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_16px_40px_-20px_rgba(11,18,32,0.25)] backdrop-blur-[24px]">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] text-ink-3">
          <span className="font-semibold tracking-wide text-ink">Ventured</span>
          <ChevronRight className="h-3.5 w-3.5 opacity-50 stroke-[2]" />
          <span className="font-medium text-ink-2">{sectionName}</span>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Agent status pill: live dot and 'Nolan online' */}
          <div
            className="flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-600/[0.08] px-3 py-1.5 text-[12px] font-medium text-emerald-900 shadow-sm"
            title="Nolan AI Operations Agent is actively monitoring registries and deals"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="tracking-tight">Nolan online</span>
          </div>

          {/* Quick Search triggering Command Palette */}
          <button
            onClick={() => setCmdOpen(true)}
            className="flex h-9 items-center gap-2 rounded-full border border-black/[0.08] bg-white/60 px-3 text-xs text-ink-3 shadow-inner hover:border-black/15 hover:bg-white/80 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <Search className="h-3.5 w-3.5 text-ink-3" />
            <span className="hidden sm:inline text-ink-3/80">Search or jump to...</span>
            <span className="sm:hidden text-ink-3/80">Search</span>
            <kbd className="hidden sm:inline-flex rounded border border-black/10 bg-white/80 px-1.5 py-0.5 font-mono text-[10px] text-ink-3 shadow-xs">
              ⌘K
            </kbd>
          </button>

          {/* Notifications Button */}
          <button
            onClick={() => alert("All 4 pending rights notifications require decision.")}
            title="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/60 text-ink-2 hover:bg-white hover:text-ink transition-colors shadow-xs"
          >
            <Bell className="h-4 w-4 stroke-[1.75]" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-champagne" />
          </button>
        </div>
      </header>

      {/* Global Command Palette */}
      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </>
  );
}
