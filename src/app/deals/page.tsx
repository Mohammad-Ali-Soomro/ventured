import * as React from "react";
import { getOpportunities } from "@/server/queries/deals";
import { DealsBanner } from "@/components/domain/deals/DealsBanner";
import { DealsClientView } from "@/components/domain/deals/DealsClientView";

export const metadata = {
  title: "Deals & Partners | Ventured",
  description: "Active commercial licensing pipelines and licensee negotiations.",
};

export default async function DealsPage() {
  const opportunities = await getOpportunities();

  return (
    <div className="space-y-6">
      {/* 1. PageBanner (slim 220px) */}
      <DealsBanner />

      {/* 2. Content Panels overlapping banner bottom by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 px-2 sm:px-4">
        <DealsClientView initialOpportunities={opportunities} />
      </div>
    </div>
  );
}
