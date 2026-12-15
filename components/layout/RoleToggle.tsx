"use client";

import { useRouter } from "next/navigation";
import { Gavel, ShoppingBag } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { UserRole } from "@/enums/userRole";
import { cn } from "@/lib/utils";
import { useUpdateMyRole } from "@/services/hooks/AuthServicesHook";

type RoleToggleProps = {
  role: UserRole;
  className?: string;
};

const OPTIONS = [
  {
    value: UserRole.BUYER,
    label: "Buyer",
    hint: "Browse listings and place bids",
    Icon: ShoppingBag,
  },
  {
    value: UserRole.SELLER,
    label: "Seller",
    hint: "Create auctions and manage sales",
    Icon: Gavel,
  },
] as const;

export function RoleToggle({ role, className }: RoleToggleProps) {
  const router = useRouter();
  const { mutate: updateRole, isPending } = useUpdateMyRole();

  return (
    <div
      className={cn(
        "relative grid h-9 w-40 grid-cols-2 rounded-full bg-muted/70 p-1 ring-1 ring-border/70",
        isPending && "pointer-events-none opacity-70",
        className,
      )}
      role="group"
      aria-label="Switch between buyer and seller"
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1 bottom-1 rounded-full bg-primary shadow-sm shadow-primary/25 transition-all duration-300 ease-out",
          role === UserRole.SELLER ? "right-1 left-1/2" : "left-1 right-1/2",
        )}
      />

      {OPTIONS.map(({ value, label, hint, Icon }) => {
        const active = role === value;

        return (
          <Tooltip key={value}>
            <TooltipTrigger asChild>
              <button
                type="button"
                disabled={isPending}
                aria-pressed={active}
                aria-label={
                  active ? `Using ${label} mode` : `Switch to ${label}`
                }
                onClick={() => {
                  if (active) return;
                  updateRole(
                    { role: value },
                    {
                      onSuccess: () => {
                        router.push("/dashboard");
                        router.refresh();
                      },
                    },
                  );
                }}
                className={cn(
                  "relative z-10 cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors",
                  active
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                {label}
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {active ? `You're in ${label.toLowerCase()} mode` : hint}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
