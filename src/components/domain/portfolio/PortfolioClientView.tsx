"use client";

import * as React from "react";
import { PortfolioViewSwitcher, type PortfolioViewMode } from "./PortfolioViewSwitcher";
import { PortfolioGridView } from "./PortfolioGridView";
import { PortfolioMatrixView } from "./PortfolioMatrixView";
import { PortfolioExceptionsView } from "./PortfolioExceptionsView";
import type {
  PortfolioBrandItem,
  BrandMatrixRow,
  RightsExceptionItem,
} from "@/types/portfolio";

export interface PortfolioClientViewProps {
  brands: PortfolioBrandItem[];
  matrix: BrandMatrixRow[];
  exceptions: RightsExceptionItem[];
  userRole?: "owner" | "executive" | "operator";
}

export function PortfolioClientView({
  brands,
  matrix,
  exceptions,
  userRole = "owner",
}: PortfolioClientViewProps) {
  const [view, setView] = React.useState<PortfolioViewMode>("grid");

  return (
    <div className="space-y-6">
      {/* View Switcher Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PortfolioViewSwitcher
          currentView={view}
          onViewChange={setView}
          exceptionsCount={exceptions.length}
        />

        <div className="flex items-center gap-2 text-[12px] font-mono text-ink-3 px-1">
          <span>{brands.length} Active Brand Assets</span>
          <span>•</span>
          <span>{exceptions.length} Gated Exceptions</span>
        </div>
      </div>

      {/* Render Active View */}
      {view === "grid" && <PortfolioGridView brands={brands} />}
      {view === "matrix" && <PortfolioMatrixView matrix={matrix} userRole={userRole} />}
      {view === "exceptions" && <PortfolioExceptionsView exceptions={exceptions} />}
    </div>
  );
}
