import Link from "next/link";
import { ArrowLeft, Building2, User, ExternalLink } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { getPartners } from "@/server/queries/deals";

export const metadata = {
  title: "Partner Directory | Ventured",
  description: "Verified manufacturing licensees, distributors, and retail partners.",
};

export default async function PartnersDirectoryPage() {
  const partners = await getPartners();

  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/deals.webp"
        heightVariant="slim"
        eyebrow="COMMERCIAL COUNTERPARTIES"
        titleNodes={
          <>
            Manufacturing licensees & retail <span className="italic">counterparties</span>.
          </>
        }
        subtitle="Vetted global brand operators, distributors, and department store buyers. Strict Rule 8 compliance: No automated outreach."
        actions={
          <Link href="/deals">
            <PillButton
              variant="onPhoto"
              size="md"
              leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
            >
              Back to Pipeline
            </PillButton>
          </Link>
        }
      />

      <div className="-mt-12 relative z-10 px-2 sm:px-4 space-y-6">
        <GlassPanel
          variant="strong"
          eyebrow="DIRECTORY REGISTRY // VERIFIED LICENSEES"
          title={
            <>
              Active licensing partners and <span className="italic">manufacturers</span>
            </>
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col justify-between rounded-[22px] border border-black/[0.06] bg-white/[0.80] p-5 shadow-sm hover:shadow-md hover:bg-white transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand/80 text-ink">
                        <Building2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-[17px] font-normal leading-tight text-ink">
                          {partner.name}
                        </h3>
                        <p className="font-mono text-[11px] text-ink-3 truncate max-w-[200px]">
                          {partner.type}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full bg-sand/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-2">
                      {partner.opportunities.length} Deals
                    </span>
                  </div>

                  {/* Notes */}
                  {partner.notes && (
                    <p className="text-[12.5px] leading-relaxed text-ink-2 line-clamp-3">
                      {partner.notes}
                    </p>
                  )}

                  {/* Key Contacts Preview */}
                  <div className="space-y-1.5 pt-2 border-t border-black/[0.05]">
                    <span className="font-mono text-[10px] uppercase text-ink-3">
                      Key Contacts ({partner.contacts.length})
                    </span>
                    {partner.contacts.slice(0, 2).map((contact) => (
                      <div key={contact.id} className="flex items-center justify-between text-[11.5px]">
                        <div className="flex items-center gap-1.5 text-ink font-medium">
                          <User className="h-3 w-3 text-ink-3" />
                          <span className="truncate max-w-[130px]">{contact.name}</span>
                        </div>
                        <span className="font-mono text-[10.5px] text-ink-3 truncate max-w-[140px]">
                          {contact.email}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-5 pt-3 border-t border-black/[0.05] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-ink-3">
                    Active: {partner.lastInteractionAt}
                  </span>
                  <Link href={`/deals/partners/${partner.id}`}>
                    <button className="flex items-center gap-1 rounded-full border border-black/10 bg-sand/40 px-3 py-1 text-[11.5px] font-medium text-ink hover:bg-ink hover:text-white transition-all cursor-pointer">
                      <span>View Record</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
