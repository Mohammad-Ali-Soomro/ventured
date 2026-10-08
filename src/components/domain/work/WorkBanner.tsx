"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, History } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";

interface WorkBannerProps {
  onNewWorkItem?: () => void;
}

export function WorkBanner({ onNewWorkItem }: WorkBannerProps) {
  return (
    <PageBanner
      imageSrc="/images/work.webp"
      heightVariant="slim"
      eyebrow="WORK & APPROVALS"
      titleNodes={
        <>
          Nothing material lives only in <span className="italic">email</span>.
        </>
      }
      subtitle="Rule 2: Evidence before automation. Agents never file, spend, send, sign, or mutate rights without human approval."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <PillButton
            variant="onPhoto"
            size="md"
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            onClick={onNewWorkItem}
          >
            New Work Item
          </PillButton>
          <Link href="/operations">
            <PillButton
              variant="glass"
              size="md"
              leftIcon={<History className="h-3.5 w-3.5" />}
            >
              Audit Log
            </PillButton>
          </Link>
        </div>
      }
    />
  );
}
