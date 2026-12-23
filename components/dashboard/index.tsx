"use client";

import { PublicActiveItems } from "@/components/public";
import { SellerActiveAuctions } from "./SellerActiveAuctions";
import { SellerPayoutsBanner } from "@/components/payouts";
import { UserRole } from "@/enums/userRole";
import { useMe } from "@/services/hooks/AuthServicesHook";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 21) return "Good evening";
  return "Goodnight";
}

export function Dashboard() {
  const { data: meData, isPending } = useMe();
  const user = meData?.user;
  const isSeller = user?.role === UserRole.SELLER;
  const fullName = user ? `${user.firstName} ${user.lastName}`.trim() : "";

  return (
    <main className="relative flex-1 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-primary/8 blur-3xl"
      />

      <div className="app-container relative flex flex-col gap-8 py-8 sm:py-10">
        <header className="relative overflow-hidden rounded-2xl bg-primary/6 ring-1 ring-primary/10">
          <span
            aria-hidden
            className="absolute inset-y-0 left-0 w-1 bg-primary"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full bg-primary/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 right-16 size-36 rounded-full bg-primary/8 blur-2xl"
          />

          <div className="relative flex items-start gap-4 px-5 py-6 pl-6 sm:items-center sm:gap-5 sm:px-7 sm:py-7 sm:pl-8">
            {isPending ? (
              <div className="size-14 shrink-0 animate-pulse rounded-2xl bg-muted" />
            ) : user ? (
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-md shadow-primary/25">
                {user.firstName.charAt(0).toUpperCase()}
              </span>
            ) : null}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {getGreeting()}
                </p>
                {!isPending && user ? (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-primary uppercase">
                    {user.role.toLowerCase()}
                  </span>
                ) : null}
              </div>

              {isPending ? (
                <div className="mt-2 space-y-2">
                  <div className="h-8 w-64 max-w-full animate-pulse rounded bg-muted" />
                  <div className="h-4 w-72 max-w-full animate-pulse rounded bg-muted" />
                </div>
              ) : (
                <>
                  <h1 className="mt-1 truncate text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {fullName}
                  </h1>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {isSeller
                      ? "Your live auctions appear below. Use Manage auctions anytime to create or edit listings."
                      : "Browse listings below to bid. Open My bids anytime to track your activity."}
                  </p>
                </>
              )}
            </div>
          </div>
        </header>

        {!isPending && isSeller ? (
          <>
            <SellerPayoutsBanner />
            <SellerActiveAuctions />
          </>
        ) : null}
        {!isPending && !isSeller ? <PublicActiveItems /> : null}
      </div>
    </main>
  );
}
