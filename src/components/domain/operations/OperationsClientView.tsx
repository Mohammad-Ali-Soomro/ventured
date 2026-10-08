"use client";

import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { ShieldCheck, Database, Layers, Activity, AlertTriangle } from "lucide-react";
import type {
  Connector,
  AuditLogEntry,
  DataQualityIssue,
  DepartmentScorecard,
} from "@/types/operations";
import { ConnectorsTable } from "./ConnectorsTable";
import { AuditLogTable } from "./AuditLogTable";
import { DataQualityView } from "./DataQualityView";
import { DepartmentsScorecard } from "./DepartmentsScorecard";

interface OperationsClientViewProps {
  connectors: Connector[];
  auditLogs: AuditLogEntry[];
  qualityIssues: DataQualityIssue[];
  departments: DepartmentScorecard[];
}

type OperationsTab = "connectors" | "audit" | "quality" | "departments";

export function OperationsClientView({
  connectors,
  auditLogs,
  qualityIssues,
  departments,
}: OperationsClientViewProps) {
  const [activeTab, setActiveTab] = React.useState<OperationsTab>("connectors");

  const totalQualityCount = qualityIssues.reduce(
    (sum, i) => sum + i.affectedCount,
    0
  );

  return (
    <div className="space-y-8">
      {/* Slim Page Banner */}
      <PageBanner
        imageSrc="/images/operations.webp"
        heightVariant="slim"
        eyebrow="OPERATIONAL OBSERVABILITY & GOVERNANCE"
        titleNodes={
          <>
            Observable pipelines, audit logs, and <span className="italic">institutional</span> health.
          </>
        }
        subtitle="System observability, connector latency tracking, immutable audit trails, and automatic data quality verification."
        actions={
          <PillButton
            variant="onPhoto"
            size="lg"
            leftIcon={<Activity className="h-4 w-4" />}
            onClick={() => setActiveTab("connectors")}
          >
            System Status
          </PillButton>
        }
      />

      {/* Main Overlapping Container */}
      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        {/* 4-Tab Pill Segmented Control */}
        <div className="flex items-center gap-1.5 overflow-x-auto rounded-full border border-white/80 bg-white/[0.84] p-1.5 shadow-glass backdrop-blur-xl w-fit">
          <button
            onClick={() => setActiveTab("connectors")}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all select-none ${
              activeTab === "connectors"
                ? "bg-ink text-white shadow-sm"
                : "text-ink-2 hover:bg-black/5 hover:text-ink"
            }`}
          >
            <Database className="h-4 w-4" />
            <span>Connectors</span>
            <span
              className={`rounded-full px-2 py-0.2 font-mono text-[11px] ${
                activeTab === "connectors"
                  ? "bg-white/20 text-white"
                  : "bg-black/[0.06] text-ink-3"
              }`}
            >
              {connectors.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("audit")}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all select-none ${
              activeTab === "audit"
                ? "bg-ink text-white shadow-sm"
                : "text-ink-2 hover:bg-black/5 hover:text-ink"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Audit Log</span>
            <span
              className={`rounded-full px-2 py-0.2 font-mono text-[11px] ${
                activeTab === "audit"
                  ? "bg-white/20 text-white"
                  : "bg-black/[0.06] text-ink-3"
              }`}
            >
              {auditLogs.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("quality")}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all select-none ${
              activeTab === "quality"
                ? "bg-ink text-white shadow-sm"
                : "text-ink-2 hover:bg-black/5 hover:text-ink"
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>Data Quality</span>
            {totalQualityCount > 0 && (
              <span
                className={`rounded-full px-2 py-0.2 font-mono text-[11px] ${
                  activeTab === "quality"
                    ? "bg-red-400 text-white"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {totalQualityCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("departments")}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all select-none ${
              activeTab === "departments"
                ? "bg-ink text-white shadow-sm"
                : "text-ink-2 hover:bg-black/5 hover:text-ink"
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Departments</span>
            <span
              className={`rounded-full px-2 py-0.2 font-mono text-[11px] ${
                activeTab === "departments"
                  ? "bg-white/20 text-white"
                  : "bg-black/[0.06] text-ink-3"
              }`}
            >
              13
            </span>
          </button>
        </div>

        {/* Tab Content Display */}
        {activeTab === "connectors" && <ConnectorsTable connectors={connectors} />}
        {activeTab === "audit" && <AuditLogTable entries={auditLogs} />}
        {activeTab === "quality" && <DataQualityView issues={qualityIssues} />}
        {activeTab === "departments" && (
          <DepartmentsScorecard departments={departments} />
        )}
      </div>
    </div>
  );
}
