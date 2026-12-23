"use client";

import Link from "next/link";
import {
  getPayoutHistoryLabel,
  getPayoutHistoryStatusClass,
} from "@/lib/constants/payoutHistoryStatus";
import { formatDate, formatMoney, titleInitial } from "@/lib/format";
import { getPayoutsByTab, PAYOUT_TABS, type PayoutTab } from "@/lib/myPayouts";
import { cn } from "@/lib/utils";
import type { SellerPayout } from "@/services/types/PayoutServicesTypes";

const RECENT_LIMIT = 4;

function getRecentPayouts(payouts: SellerPayout[]) {
  return [...payouts]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, RECENT_LIMIT);
}

export function SellerPayoutsGuide({
  payouts,
  activeTab,
  onSelectTab,
}: {
  payouts: SellerPayout[];
  activeTab: PayoutTab;
  onSelectTab: (tab: PayoutTab) => void;
}) {
  const recent = getRecentPayouts(payouts);

  return (
    <section
      aria-labelledby="payout-summary-heading"
      className="grid gap-2 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.4fr)]"
    >
      <aside className="rounded-2xl border border-primary/20 bg-primary/6 px-4 py-3.5 sm:px-5">
        <h2
          id="payout-summary-heading"
          className="text-sm font-semibold text-foreground"
        >
          Sales summary
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Counts match the history filters below.
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-1.5">
          {PAYOUT_TABS.map((tab) => {
            const count = getPayoutsByTab(payouts, tab.value).length;
            const selected = activeTab === tab.value;
            return (
              <li key={tab.value}>
                <button
                  type="button"
                  onClick={() => onSelectTab(tab.value)}
                  className={cn(
                    "flex w-full cursor-pointer flex-col rounded-xl border px-3 py-2 text-left transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:bg-card/80",
                  )}
                >
                  <span
                    className={cn(
                      "text-xs font-medium",
                      selected
                        ? "text-primary-foreground/90"
                        : "text-muted-foreground",
                    )}
                  >
                    {tab.label}
                  </span>
                  <span className="mt-0.5 text-lg font-semibold tabular-nums">
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <article className="rounded-2xl border border-border bg-card px-4 py-3.5 sm:px-5">
        <h2 className="text-sm font-semibold text-foreground">Recent sales</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Latest payouts after the 5% fee.
        </p>
        <ul className="mt-2 divide-y divide-border/70">
          {recent.map((payout) => {
            const title = payout.item?.title || "Untitled item";
            const statusLabel = getPayoutHistoryLabel(payout);
            const paid = statusLabel === "Paid";
            return (
              <li key={payout.id}>
                <Link
                  href={`/items/${payout.item.id}`}
                  className="flex items-center gap-3 rounded-xl px-1 py-2.5 outline-none transition-colors hover:bg-primary/4 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    className={cn(
                      "inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold",
                      paid
                        ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                        : "bg-amber-500/15 text-amber-800 dark:text-amber-300",
                    )}
                  >
                    {titleInitial(title)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {title}
                      </p>
                      <span
                        className={cn(
                          "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                          getPayoutHistoryStatusClass(payout),
                        )}
                      >
                        {statusLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {payout.auction?.title || "Auction"} ·{" "}
                      {formatDate(payout.createdAt)}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold tabular-nums text-foreground">
                      {formatMoney(payout.sellerPayout)}
                    </p>
                    <p className="text-[11px] text-muted-foreground">You get</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </article>
    </section>
  );
}
