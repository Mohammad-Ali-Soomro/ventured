"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, User } from "lucide-react";
import type { DepartmentScorecard } from "@/types/operations";

interface DepartmentsScorecardProps {
  departments: DepartmentScorecard[];
}

export function DepartmentsScorecard({ departments }: DepartmentsScorecardProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            ORGANIZATIONAL STRUCTURE
          </span>
          <h3 className="font-display text-[24px] font-normal tracking-tight text-ink">
            Institutional Scorecard // 13 Departments
          </h3>
        </div>

        <span className="text-[12.5px] text-ink-3">
          {departments.filter((d) => d.status === "active").length} Configured •{" "}
          {departments.filter((d) => d.status === "not_configured").length} Not Configured
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => {
          const isConfigured = dept.status === "active";

          return (
            <div
              key={dept.id}
              className={`group flex flex-col justify-between rounded-[22px] border p-5 shadow-sm transition-all duration-150 ${
                isConfigured
                  ? "border-black/[0.08] bg-white/[0.88] hover:-translate-y-0.5 hover:shadow-md"
                  : "border-black/[0.05] bg-sand/20 opacity-80"
              }`}
            >
              <div>
                {/* Header: Dept number and status */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-ink-3">
                    DEPT {String(dept.number).padStart(2, "0")}
                  </span>

                  {isConfigured ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 border border-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Active</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.04] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase text-ink-3 border border-black/[0.06]">
                      <span>Not configured</span>
                    </span>
                  )}
                </div>

                {/* Dept Name */}
                <h4 className="mt-2 font-display text-[19px] font-normal tracking-tight text-ink">
                  {dept.name}
                </h4>

                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-3 line-clamp-2">
                  {dept.description}
                </p>
              </div>

              {/* Metrics & Owner */}
              <div className="mt-4 pt-3 border-t border-black/[0.05] space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-ink-3">{dept.keyMetricLabel}</span>
                  <span className="font-mono font-semibold text-ink">
                    {dept.keyMetricValue}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[12px]">
                  <div className="flex items-center gap-1.5 text-ink-2">
                    <User className="h-3 w-3 text-ink-3" />
                    <span>{dept.leadName}</span>
                  </div>

                  {isConfigured ? (
                    <Link
                      href={dept.targetLink}
                      className="inline-flex items-center gap-0.5 text-[11.5px] font-medium text-champagne hover:underline"
                    >
                      <span>Filtered View</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ) : (
                    <span className="text-[11px] text-ink-3/70 italic">
                      Pending setup
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
