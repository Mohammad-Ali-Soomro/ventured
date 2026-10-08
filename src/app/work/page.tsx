import * as React from "react";
import { getWorkItems, getPendingOwnerApprovals } from "@/server/queries/work";
import { WorkBanner } from "@/components/domain/work/WorkBanner";
import { WorkClientView } from "@/components/domain/work/WorkClientView";

export const metadata = {
  title: "Work & Approvals | Ventured",
  description: "Recorded executive approvals, human-in-the-loop governance, and operational tasks.",
};

export default async function WorkPage() {
  const [workItems, pendingApprovals] = await Promise.all([
    getWorkItems(),
    getPendingOwnerApprovals(),
  ]);

  return (
    <div className="space-y-6">
      {/* 1. PageBanner (slim 220px) */}
      <WorkBanner />

      {/* 2. Content Panels overlapping banner bottom by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 px-2 sm:px-4">
        <WorkClientView
          initialWorkItems={workItems}
          initialPendingApprovals={pendingApprovals}
        />
      </div>
    </div>
  );
}
