"use client";

import * as React from "react";
import { LayoutGrid, TableProperties, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export type PortfolioViewMode = "grid" | "matrix" | "exceptions";

export interface PortfolioViewSwitcherProps {
  currentView: PortfolioViewMode;
  onViewChange: (view: PortfolioViewMode) => void;
  exceptionsCount: number;
}

export function PortfolioViewSwitcher({
  currentView,
  onViewChange,
  exceptionsCount,
}: PortfolioViewSwitcherProps) {
  const views: { id: PortfolioViewMode; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: "grid",
      label: "Grid",
      icon: <LayoutGrid className="h-3.5 w-3.5" />,
    },
    {
      id: "matrix",
      label: "Category and territory matrix",
      icon: <TableProperties className="h-3.5 w-3.5" />,
    },
    {
      id: "exceptions",
      label: "Rights exceptions",
      icon: <AlertTriangle className="h-3.5 w-3.5 text-[#C2410C]" />,
      badge: exceptionsCount,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/70 bg-white/[0.74] p-1.5 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_12px_32px_-12px_rgba(11,18,32,0.2)] backdrop-blur-xl">
      {views.map((v) => {
        const active = currentView === v.id;
        return (
          <button
            key={v.id}
            onClick={() => onViewChange(v.id)}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-150 select-none cursor-pointer",
              active
                ? "bg-ink text-white shadow-sm"
                : "text-ink-2 hover:bg-white/60 hover:text-ink"
            )}
          >
            {v.icon}
            <span>{v.label}</span>
            {typeof v.badge === "number" && v.badge > 0 && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.2 font-mono text-[10px] font-semibold",
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[#C2410C]/15 text-[#C2410C]"
                )}
              >
                {v.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
