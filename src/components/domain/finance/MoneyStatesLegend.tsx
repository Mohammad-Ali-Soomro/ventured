"use client";

import { MONEY_STATES_CATALOG } from "@/types/finance";

export function MoneyStatesLegend() {
  return (
    <div className="space-y-4">
      <div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
          FINANCIAL DISCIPLINE TAXONOMY // RULE 5
        </span>
        <h3 className="font-display text-[24px] font-normal tracking-tight text-ink">
          The Eight Non-Negotiable Money States
        </h3>
        <p className="mt-1 text-[13px] text-ink-2 max-w-2xl">
          Ventured strictly separates pipeline targets and internal estimates from contracted
          minimum guarantees and audited cash collections.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MONEY_STATES_CATALOG.map((item) => (
          <div
            key={item.state}
            className="flex flex-col justify-between rounded-[22px] border border-black/[0.08] bg-white/[0.90] p-5 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              {/* Header Chip */}
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] border ${item.colorClass} ${item.bgColorClass} ${item.borderClass}`}
                >
                  {item.label}
                </span>

                <span className="font-mono text-[10.5px] uppercase text-ink-3">
                  STATE
                </span>
              </div>

              {/* Subtitle */}
              <h4 className="mt-3 font-display text-[17px] font-normal text-ink">
                {item.shortDescription}
              </h4>

              {/* Detailed Definition */}
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-2">
                {item.detailedDefinition}
              </p>
            </div>

            {/* Accounting Rule Context */}
            <div className="mt-4 pt-3 border-t border-black/[0.05]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3 block">
                Accounting Guardrail
              </span>
              <span className="text-[11.5px] font-medium text-ink-2 block mt-0.5">
                {item.ruleContext}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
