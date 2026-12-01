import { identifiers } from "@/lib/identifiers";
import { cn } from "@/lib/cn";

export function IdentifierStrip({ className, compact = false }: { className?: string; compact?: boolean }) {
  const rows = [
    { label: compact ? "SAM" : "SAM status", value: identifiers.samStatus, dot: true },
    { label: "UEI", value: identifiers.uei },
    { label: "CAGE", value: identifiers.cage },
    { label: "NAICS", value: identifiers.naics },
  ];
  return (
    <dl className={cn("id-strip", className)}>
      {rows.map((row) => (
        <div key={row.label} className="id-strip__cell">
          <dt>{row.label}</dt>
          <dd>
            {row.dot ? <span className="status-dot" aria-hidden="true" /> : null}
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
