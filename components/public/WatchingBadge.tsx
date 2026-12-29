import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

type WatchingBadgeProps = {
  count: number;
  variant?: "overlay" | "inline";
};

export function WatchingBadge({
  count,
  variant = "inline",
}: WatchingBadgeProps) {
  const watching = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const overlay = variant === "overlay";
  const live = watching > 0;

  return (
    <span
      key={watching}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold tabular-nums shadow-sm animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none",
        overlay &&
          "bg-black/55 px-2 py-1 text-[10px] text-white shadow-black/20 backdrop-blur-md",
        !overlay && "px-2.5 py-1 text-xs",
        !overlay && live && "bg-primary text-primary-foreground shadow-primary/20",
        !overlay &&
          !live &&
          "bg-muted text-muted-foreground ring-1 ring-border",
      )}
    >
      <Eye
        className={cn("shrink-0", overlay && "size-3", !overlay && "size-3.5")}
        aria-hidden
      />
      <span>{watching}</span>
      <span className={cn(overlay && "font-medium text-white/90")}>
        watching
      </span>
    </span>
  );
}
