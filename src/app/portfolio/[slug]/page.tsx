import * as React from "react";
import { notFound } from "next/navigation";
import { getBrandDetail } from "@/server/queries/portfolio";
import { BrandDetailBanner } from "@/components/domain/portfolio/BrandDetailBanner";
import { BrandOverviewSection } from "@/components/domain/portfolio/BrandOverviewSection";
import { BrandRightsTable } from "@/components/domain/portfolio/BrandRightsTable";
import { BrandIpMattersList } from "@/components/domain/portfolio/BrandIpMattersList";
import { BrandActivityTimeline } from "@/components/domain/portfolio/BrandActivityTimeline";
import { BrandSidebarPanel } from "@/components/domain/portfolio/BrandSidebarPanel";

interface BrandDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BrandDetailPage({ params }: BrandDetailPageProps) {
  const { slug } = await params;
  const brand = await getBrandDetail(slug);

  if (!brand) {
    notFound();
  }

  return (
    <div className="space-y-6 pb-16">
      {/* 1. Cinematic Brand Hero Banner */}
      <BrandDetailBanner brand={brand} />

      {/* 2. Content Layout Overlapping Banner by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 px-1 sm:px-2 md:px-3">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column (2 Cols Desktop): Thesis, Evidence, Rights, IP Matters, Audit Trail */}
          <div className="space-y-6 lg:col-span-2">
            <BrandOverviewSection brand={brand} />
            <BrandRightsTable
              brandId={brand.id}
              brandName={brand.name}
              brandSlug={brand.slug}
              rights={brand.rights}
              userRole="owner"
            />
            <BrandIpMattersList matters={brand.ipMatters} />
            <BrandActivityTimeline timeline={brand.activityTimeline} />
          </div>

          {/* Right Column (1 Col Desktop): Sticky Governance & Opportunity Panel */}
          <div className="lg:col-span-1">
            <BrandSidebarPanel brand={brand} />
          </div>
        </div>
      </div>
    </div>
  );
}
