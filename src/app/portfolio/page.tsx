import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import {
  getPortfolioBrands,
  getPortfolioMatrix,
  getRightsExceptions,
} from "@/server/queries/portfolio";
import { PortfolioClientView } from "@/components/domain/portfolio/PortfolioClientView";

export default async function PortfolioPage() {
  const [brands, matrix, exceptions] = await Promise.all([
    getPortfolioBrands(),
    getPortfolioMatrix(),
    getRightsExceptions(),
  ]);

  return (
    <div className="space-y-6 pb-12">
      {/* Slim Page Banner (220px) with Ken Burns slow scale & Navy Fade */}
      <PageBanner
        imageSrc="/images/portfolio.webp"
        heightVariant="slim"
        eyebrow="PORTFOLIO // BRAND ASSETS"
        titleNodes={
          <>
            Every brand, with its <span className="italic">evidence</span>.
          </>
        }
        subtitle="Corporate trademark archive and multi-territory category rights matrix. All records backed by primary statutory registries."
      />

      {/* Content Section Overlapping Banner Bottom by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 space-y-6 px-1 sm:px-2 md:px-3">
        <PortfolioClientView
          brands={brands}
          matrix={matrix}
          exceptions={exceptions}
          userRole="owner"
        />
      </div>
    </div>
  );
}
