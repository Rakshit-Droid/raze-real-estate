import { Reveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  align?: "left" | "split";
  meta?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  body,
  align = "split",
  meta,
  className,
}: SectionHeaderProps) {
  if (align === "left") {
    return (
      <div className={cn("max-w-4xl", className)}>
        <Reveal>
          <p className="num-marker text-stone mb-5">
            {index} · {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display-lg text-[clamp(2.4rem,6vw,5rem)] tracking-[-0.038em] leading-[0.94]">
            {title}
          </h2>
        </Reveal>
        {body && (
          <Reveal delay={0.1}>
            <div className="mt-6 max-w-2xl text-[15px] md:text-base text-ink/70 leading-relaxed">
              {body}
            </div>
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end", className)}>
      <div className="md:col-span-7">
        <Reveal>
          <p className="num-marker text-stone mb-5">
            {index} · {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display-lg text-[clamp(2.4rem,6vw,5rem)] tracking-[-0.038em] leading-[0.94]">
            {title}
          </h2>
        </Reveal>
      </div>
      <div className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15 flex flex-col gap-3">
        {body && (
          <Reveal delay={0.1}>
            <p className="text-[15px] md:text-base text-ink/70 leading-relaxed max-w-md">{body}</p>
          </Reveal>
        )}
        {meta && (
          <Reveal delay={0.15}>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
              {meta}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
