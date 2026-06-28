import { cn } from "@/lib/utils";

/**
 * Section header. Instead of a repeated uppercase text "eyebrow" above every
 * section (a templated tell), each section is marked with the same small
 * battlement glyph drawn from the logo crown — a quiet, on-brand rhythm.
 */
export function SectionTitle({
  id,
  title,
  lead,
  invert = false,
  className,
}: {
  id?: string;
  title: string;
  lead?: string;
  invert?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <BattlementMark invert={invert} />
      <h2
        id={id}
        className={cn(
          "mt-4 text-3xl font-bold tracking-tight sm:text-4xl",
          invert ? "text-paper" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            invert ? "text-stone-300" : "text-navy-500",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

function BattlementMark({ invert }: { invert?: boolean }) {
  return (
    <svg
      width="52"
      height="14"
      viewBox="0 0 52 14"
      fill="none"
      aria-hidden="true"
      className={invert ? "text-gold-400" : "text-gold-500"}
    >
      <path
        d="M0 14V6h6V0h8v6h6V0h8v6h6V0h8v6h6v8z"
        fill="currentColor"
      />
    </svg>
  );
}
