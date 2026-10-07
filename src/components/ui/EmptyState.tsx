import * as React from "react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[24px] border border-white/60 bg-white/[0.60] px-8 py-16 text-center backdrop-blur-[20px] shadow-[inset_0_0_0_1px_rgba(11,18,32,0.04)]",
        className
      )}
      {...props}
    >
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink/[0.04] text-ink-2">
          {icon}
        </div>
      )}
      <h3 className="font-display text-[26px] font-normal leading-snug tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2 max-w-md font-sans text-[14px] leading-relaxed text-ink-3">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
