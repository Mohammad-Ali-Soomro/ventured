"use client";

import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { Play, UploadCloud } from "lucide-react";

export function MarketRadarBanner() {
  const [isRunning, setIsRunning] = React.useState(false);

  const handleRunIngestion = () => {
    setIsRunning(true);
    window.dispatchEvent(new CustomEvent("ventured:run-ingestion"));
    setTimeout(() => {
      setIsRunning(false);
    }, 1500);
  };

  const handleOpenImport = () => {
    window.dispatchEvent(new CustomEvent("ventured:open-import-csv"));
  };

  return (
    <PageBanner
      imageSrc="/images/radar.webp"
      heightVariant="slim"
      eyebrow="MARKET RADAR"
      titleNodes={
        <>
          Find the brands the world still <span className="italic">remembers</span>.
        </>
      }
      subtitle="Automated trademark cancellations, bankruptcy dockets, and patent intakes scored for commercial licensing."
      actions={
        <>
          <PillButton
            variant="onPhoto"
            size="md"
            disabled={isRunning}
            onClick={handleRunIngestion}
            leftIcon={<Play className={`h-3.5 w-3.5 ${isRunning ? "animate-spin" : ""}`} />}
          >
            {isRunning ? "Ingesting..." : "Run ingestion"}
          </PillButton>
          <PillButton
            variant="glass"
            size="md"
            onClick={handleOpenImport}
            leftIcon={<UploadCloud className="h-3.5 w-3.5" />}
          >
            Import CSV
          </PillButton>
        </>
      }
    />
  );
}
