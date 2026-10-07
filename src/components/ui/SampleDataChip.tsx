import * as React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SampleDataChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  showIcon?: boolean;
}

export function SampleDataChip({
  showIcon = true,
  className,
  ...props
}: SampleDataChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-champagne/40 bg-champagne/[0.08] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-champagne select-none",
        className
      )}
      title="This record is demonstration seed data"
      {...props}
    >
      {showIcon && <Sparkles className="h-2.5 w-2.5 shrink-0 stroke-[2]" />}
      <span>Sample data</span>
    </span>
  );
}
