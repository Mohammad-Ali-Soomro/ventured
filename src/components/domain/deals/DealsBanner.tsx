"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Users } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";

interface DealsBannerProps {
  onAddOpportunity?: () => void;
}

export function DealsBanner({ onAddOpportunity }: DealsBannerProps) {
  return (
    <PageBanner
      imageSrc="/images/deals.webp"
      heightVariant="slim"
      eyebrow="DEALS & PARTNERS"
      titleNodes={
        <>
          Every conversation, with its <span className="italic">next step</span>.
        </>
      }
      subtitle="Active commercial licensing pipelines, term sheet negotiations, and partner directory."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <PillButton
            variant="onPhoto"
            size="md"
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            onClick={onAddOpportunity}
          >
            Add Opportunity
          </PillButton>
          <Link href="/deals/partners">
            <PillButton
              variant="glass"
              size="md"
              leftIcon={<Users className="h-3.5 w-3.5" />}
            >
              Partner Directory
            </PillButton>
          </Link>
        </div>
      }
    />
  );
}
