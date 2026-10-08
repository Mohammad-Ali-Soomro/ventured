"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  CheckSquare,
  ListTodo,
  CalendarCheck,
  AlertTriangle,
  Search,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { OwnerDecisionCards } from "./OwnerDecisionCards";
import { WorkItemsTable } from "./WorkItemsTable";
import { CreateWorkItemModal } from "./CreateWorkItemModal";
import type { WorkItem, WorkItemKind } from "@/types/work";
import { cn } from "@/lib/utils";

interface WorkClientViewProps {
  initialWorkItems: WorkItem[];
  initialPendingApprovals: WorkItem[];
}

export function WorkClientView({
  initialWorkItems,
  initialPendingApprovals,
}: WorkClientViewProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<WorkItemKind>("approval");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = React.useState(false);

  // Counts
  const approvalsCount = initialWorkItems.filter((w) => w.kind === "approval" && w.status === "pending").length;
  const tasksCount = initialWorkItems.filter((w) => w.kind === "task" && w.status !== "completed").length;
  const obligationsCount = initialWorkItems.filter((w) => w.kind === "obligation" && w.status !== "completed").length;
  const escalationsCount = initialWorkItems.filter((w) => w.kind === "escalation" && w.status !== "completed").length;

  const handleDecisionComplete = () => {
    router.refresh();
  };

  const filteredItems = React.useMemo(() => {
    if (!searchQuery.trim()) return initialWorkItems;
    const q = searchQuery.toLowerCase().trim();
    return initialWorkItems.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.entityLabel.toLowerCase().includes(q) ||
        w.nextAction.toLowerCase().includes(q) ||
        w.ownerName.toLowerCase().includes(q)
    );
  }, [initialWorkItems, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Tab Bar & Search */}
      <GlassPanel variant="strong" className="py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Pill Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-black/[0.06] bg-sand/60 p-1">
            {[
              { id: "approval", label: "Approvals", count: approvalsCount, icon: CheckSquare },
              { id: "task", label: "Tasks", count: tasksCount, icon: ListTodo },
              { id: "obligation", label: "Obligations", count: obligationsCount, icon: CalendarCheck },
              { id: "escalation", label: "Escalations", count: escalationsCount, icon: AlertTriangle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as WorkItemKind)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer select-none",
                    isActive
                      ? "bg-ink text-white shadow-sm"
                      : "text-ink-3 hover:text-ink hover:bg-black/[0.03]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.2 font-mono text-[10px]",
                      isActive ? "bg-white/20 text-white" : "bg-black/[0.06] text-ink-3"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
            <input
              type="text"
              placeholder="Search items, entities, owners..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-[14px] border border-black/10 bg-white/70 pl-8 pr-3 text-[12px] text-ink placeholder:text-ink-3 outline-none focus:border-champagne transition-colors"
            />
          </div>
        </div>
      </GlassPanel>

      {/* When Approvals tab is active: Render the 3 oldest pending decision cards at the top */}
      {activeTab === "approval" && (
        <OwnerDecisionCards
          pendingApprovals={initialPendingApprovals}
          onDecisionComplete={handleDecisionComplete}
        />
      )}

      {/* Main Table for Current Tab */}
      <GlassPanel
        variant="strong"
        eyebrow={`REGISTRY // ${activeTab.toUpperCase()} RECORDS`}
        title={
          <>
            Active {activeTab} <span className="italic">commitments</span> & human oversight
          </>
        }
      >
        <WorkItemsTable
          items={filteredItems}
          kind={activeTab}
        />
      </GlassPanel>

      {/* Create Modal */}
      <CreateWorkItemModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={() => router.refresh()}
      />
    </div>
  );
}
