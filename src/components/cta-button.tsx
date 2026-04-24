import Link from "next/link";
import { cn } from "@/lib/utils";

interface CtaProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  size?: "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

export function Cta({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: CtaProps) {
  const base =
    "raze-btn group inline-flex items-center justify-between gap-2 rounded-full transition-colors duration-300";
  const sizes = {
    md: "py-2 pl-4 pr-1.5 text-[13px]",
    lg: "py-3 pl-6 pr-2 text-[15px]",
  };
  const variants = {
    primary: "bg-ink text-paper hover:bg-vermillion",
    outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
    ghost: "text-ink hover:text-vermillion",
  };

  const dotSize = size === "lg" ? "w-9 h-9" : "w-7 h-7";

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(base, sizes[size], variants[variant], className)}
    >
      <span className="tracking-tight">{children}</span>
      <span
        className={cn(
          "grid place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5",
          dotSize,
          variant === "primary"
            ? "bg-paper/15 text-paper"
            : variant === "outline"
            ? "bg-ink/0 text-ink group-hover:bg-paper/15 group-hover:text-paper border border-current"
            : "text-current"
        )}
      >
        <ArrowUpRight />
      </span>
    </Link>
  );
}

function ArrowUpRight() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
      <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
    </svg>
  );
}
