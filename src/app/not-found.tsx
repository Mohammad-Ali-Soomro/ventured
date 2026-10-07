import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { EmptyState } from "@/components/ui/EmptyState";
import { PillButton } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/command.webp"
        heightVariant="slim"
        eyebrow="404 // ROUTE NOT FOUND"
        titleNodes={
          <>
            Destination mark <span className="italic">unregistered</span>.
          </>
        }
        subtitle="The requested view or brand entity is not present in the current Ventured registry."
      />

      <div className="-mt-12 relative z-10 px-2 sm:px-4">
        <EmptyState
          title="Mark Not Found"
          description="The operational route or trademark dossier you requested does not exist or has been archived."
          action={
            <PillButton
              href="/"
              variant="solid"
              size="md"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Return to Command Center
            </PillButton>
          }
        />
      </div>
    </div>
  );
}
