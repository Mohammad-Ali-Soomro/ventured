"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Search,
  LayoutDashboard,
  Briefcase,
  Handshake,
  Scale,
  Radar,
  Receipt,
  CheckSquare,
  Sparkles,
  Sliders,
  Palette,
  X,
} from "lucide-react";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape" && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  if (!open) return null;

  const navigateTo = (path: string) => {
    onOpenChange(false);
    router.push(path);
  };

  const navItems = [
    { label: "Command Center", path: "/command-center", icon: LayoutDashboard, category: "Navigation" },
    { label: "Portfolio", path: "/portfolio", icon: Briefcase, category: "Navigation" },
    { label: "Deals & Partners", path: "/deals", icon: Handshake, category: "Navigation" },
    { label: "IP & Rights", path: "/rights", icon: Scale, category: "Navigation" },
    { label: "Market Radar", path: "/market-radar", icon: Radar, category: "Navigation" },
    { label: "Finance & Royalties", path: "/finance", icon: Receipt, category: "Navigation" },
    { label: "Work & Approvals", path: "/work", icon: CheckSquare, category: "Navigation" },
    { label: "Ventured Super Intelligence", path: "/vsi", icon: Sparkles, category: "Navigation" },
    { label: "Operations", path: "/operations", icon: Sliders, category: "Navigation" },
    { label: "Design System Styleguide", path: "/dev/styleguide", icon: Palette, category: "Development" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 md:pt-32">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A1428]/60 backdrop-blur-md transition-opacity"
        onClick={() => onOpenChange(false)}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-xl px-4 animate-in fade-in-0 zoom-in-95 duration-150">
        <Command
          className="overflow-hidden rounded-[24px] border border-white/70 bg-white/[0.88] shadow-[0_24px_60px_-15px_rgba(11,18,32,0.4)] backdrop-blur-[28px]"
          loop
        >
          <div className="flex items-center border-b border-black/[0.06] px-4">
            <Search className="h-4 w-4 shrink-0 text-ink-3" />
            <Command.Input
              placeholder="Search views, marcas, actions or press Esc..."
              className="h-14 w-full bg-transparent px-3 text-[14px] text-ink placeholder:text-ink-3/70 outline-none"
              autoFocus
            />
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-full p-1 text-ink-3 hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-[13px] text-ink-3">
              No matching destinations found.
            </Command.Empty>

            <Command.Group heading="Navigation" className="px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.path}
                    value={item.label}
                    onSelect={() => navigateTo(item.path)}
                    className="flex cursor-pointer select-none items-center justify-between rounded-xl px-3 py-2.5 text-[14px] text-ink transition-colors hover:bg-black/[0.05] aria-selected:bg-white aria-selected:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-ink-2" />
                      <span>{item.label}</span>
                    </div>
                    <span className="font-mono text-[11px] text-ink-3/70">{item.path}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-black/[0.06] bg-sand/30 px-4 py-2.5 text-[11px] text-ink-3 font-mono">
            <span>Ventured OS Command Palette</span>
            <div className="flex items-center gap-2">
              <span>↑↓ to navigate</span>
              <span>↵ to open</span>
              <span>esc to close</span>
            </div>
          </div>
        </Command>
      </div>
    </div>
  );
}
