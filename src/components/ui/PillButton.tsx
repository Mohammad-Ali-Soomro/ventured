import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "onPhoto" | "solid" | "glass";
  size?: "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  href?: string;
}

export const PillButton = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  (
    {
      className,
      variant = "solid",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      href,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 select-none cursor-pointer outline-none whitespace-nowrap focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed";

    const variantStyles = {
      onPhoto:
        "bg-white text-ink shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-[#FBFAF7] hover:shadow-[0_6px_20px_rgba(0,0,0,0.16)] active:scale-[0.98]",
      solid:
        "bg-ink text-white shadow-sm hover:bg-ink-2 active:scale-[0.98]",
      glass:
        "bg-white/70 backdrop-blur-md border border-white/80 text-ink shadow-sm hover:bg-white active:scale-[0.98]",
    };

    const sizeStyles = {
      md: "h-9 px-4 text-[13px] sm:h-10 sm:px-5 sm:text-[14px]",
      lg: "h-11 px-5 text-[14px] sm:h-12 sm:px-7 sm:text-[15px]",
    };

    const content = (
      <>
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
        )}
        <span className={cn(isLoading && "opacity-90")}>{children}</span>
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
        )}
      </>
    );

    if (href && !disabled && !isLoading) {
      return (
        <Link
          href={href}
          className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {content}
      </button>
    );
  }
);

PillButton.displayName = "PillButton";
