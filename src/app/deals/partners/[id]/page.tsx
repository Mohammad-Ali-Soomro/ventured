import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  Mail,
} from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { RightsStateChip } from "@/components/ui/StatusChip";
import { getPartnerById } from "@/server/queries/deals";

interface PartnerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PartnerDetailPage({ params }: PartnerDetailPageProps) {
  const { id } = await params;
  const partner = await getPartnerById(id);

  if (!partner) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/deals.webp"
        heightVariant="slim"
        eyebrow="PARTNER DOSSIER"
        titleNodes={
          <>
            {partner.name} <span className="italic">record</span>.
          </>
        }
        subtitle={`${partner.type} • Commercial relationship and linked licensing conversations.`}
        actions={
          <div className="flex items-center gap-2">
            <Link href="/deals/partners">
              <PillButton
                variant="onPhoto"
                size="md"
                leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
              >
                Back to Directory
              </PillButton>
            </Link>
          </div>
        }
      />

      <div className="-mt-12 relative z-10 px-2 sm:px-4 space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column: Partner Profile & Contacts */}
          <div className="space-y-6 lg:col-span-1">
            <GlassPanel
              variant="strong"
              eyebrow="OPERATIONAL PROFILE"
              title={<>Counterparty <span className="italic">details</span></>}
            >
              <div className="space-y-4">
                <div>
                  <span className="font-mono text-[10.5px] uppercase text-ink-3">Partner Name</span>
                  <p className="font-display text-lg text-ink">{partner.name}</p>
                </div>

                <div>
                  <span className="font-mono text-[10.5px] uppercase text-ink-3">Partner Type</span>
                  <p className="font-mono text-[13px] font-medium text-ink-2">{partner.type}</p>
                </div>

                <div>
                  <span className="font-mono text-[10.5px] uppercase text-ink-3">Strategic Thesis</span>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
                    {partner.notes || "No strategic notes recorded."}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/[0.06] text-[11px] font-mono text-ink-3">
                  <p>Last Interaction: {partner.lastInteractionAt}</p>
                </div>
              </div>
            </GlassPanel>

            {/* Contacts Panel */}
            <GlassPanel
              variant="strong"
              eyebrow="KEY CONTACTS"
              title={<>Corporate <span className="italic">representatives</span></>}
            >
              <div className="space-y-3">
                {partner.contacts.length > 0 ? (
                  partner.contacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="rounded-2xl border border-black/[0.06] bg-sand/30 p-3.5 space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white font-semibold text-[11px]">
                          {contact.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-[13px] font-medium text-ink">{contact.name}</p>
                          <p className="text-[11px] text-ink-3">{contact.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 pt-1 text-[11.5px] font-mono text-ink-2">
                        <Mail className="h-3 w-3 text-ink-3" />
                        <span className="truncate">{contact.email}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-ink-3 italic">No contacts added.</p>
                )}

                {/* Compliance Note: NO Outreach Button */}
                <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3 text-[11px] text-ink-3 italic">
                  Rule 2 & 8: Unsolicited automated outreach is prohibited. Communications require recorded executive approval.
                </div>
              </div>
            </GlassPanel>
          </div>

          {/* Right Column: Linked Opportunities */}
          <div className="space-y-6 lg:col-span-2">
            <GlassPanel
              variant="strong"
              eyebrow="COMMERCIAL PORTFOLIO"
              title={
                <>
                  Linked licensing <span className="italic">opportunities</span> ({partner.opportunities.length})
                </>
              }
            >
              <div className="space-y-3">
                {partner.opportunities.length > 0 ? (
                  partner.opportunities.map((opp) => (
                    <div
                      key={opp.id}
                      className="flex flex-col gap-3 rounded-2xl border border-black/[0.06] bg-white/[0.80] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-sand/60">
                          <Image
                            src={opp.brandHeroImageUrl}
                            alt={opp.brandName}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-[16px] text-ink">
                              {opp.brandName}
                            </span>
                            <span className="rounded-full bg-sand px-2 py-0.5 font-mono text-[10px] text-ink-2">
                              {opp.type}
                            </span>
                          </div>
                          <p className="text-[12px] text-ink-3">
                            {opp.category} • <span className="font-mono">{opp.territory}</span>
                          </p>
                          <div className="flex items-center gap-2 pt-0.5">
                            <RightsStateChip state={opp.rightsState} />
                            <span className="font-mono text-[11px] font-semibold text-ink">
                              Stage: {opp.stage}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-2 border-t sm:border-t-0 pt-2 sm:pt-0 border-black/[0.04]">
                        <div className="text-right">
                          <p className="font-mono text-[11px] text-ink-3">Probability</p>
                          <p className="font-mono text-[13px] font-semibold text-ink">
                            {opp.probabilityBand}
                          </p>
                        </div>
                        <Link href="/deals">
                          <button className="rounded-full border border-black/10 bg-sand/40 px-3 py-1 text-[11px] font-medium text-ink hover:bg-ink hover:text-white transition-all cursor-pointer">
                            View in Pipeline
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center text-ink-3 font-mono text-sm">
                    No active commercial opportunities linked to this partner.
                  </div>
                )}
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
