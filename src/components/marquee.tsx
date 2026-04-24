import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  reverse?: boolean;
  separator?: React.ReactNode;
  pace?: "slow" | "normal" | "fast";
}

export function Marquee({
  items,
  className,
  reverse = false,
  separator,
  pace = "normal",
}: MarqueeProps) {
  const sep = separator ?? <Diamond />;
  const doubled = [...items, ...items];

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className={cn(
          "flex whitespace-nowrap will-change-transform",
          reverse ? "marquee-track-reverse" : "marquee-track"
        )}
        style={{
          animationDuration:
            pace === "slow" ? "70s" : pace === "fast" ? "22s" : "42s",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 md:gap-10 px-3 md:px-5"
          >
            <span>{item}</span>
            {sep}
          </span>
        ))}
      </div>
    </div>
  );
}

function Diamond() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" className="text-vermillion shrink-0">
      <rect x="4" y="0" width="5.66" height="5.66" transform="rotate(45 4 4)" fill="currentColor" />
    </svg>
  );
}
