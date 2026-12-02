import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLDivElement>;

/** RecordPlate: the single plate style (Surface, 1px rule, 12px radius, corner ticks). */
export function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={cn("plate", className)} {...props}>
      {children}
    </div>
  );
}

export function RecordList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ol className={cn("register register--compact", className)}>
      {items.map((item, i) => (
        <li key={i} className="register__row">
          <span className="index">{String(i + 1).padStart(2, "0")}</span>
          <div className="register__body">
            <p>{item}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
