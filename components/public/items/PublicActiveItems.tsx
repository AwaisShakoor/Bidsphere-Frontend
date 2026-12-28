"use client";

import { useState } from "react";
import { Clock, Gavel } from "lucide-react";
import { FilterEmptyState } from "@/components/marketplace/FilterEmptyState";
import { MarketplaceCard } from "@/components/marketplace/MarketplaceCard";
import { MarketplaceFilterBar } from "@/components/marketplace/MarketplaceFilterBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { PublicActiveItemsSkeleton } from "./PublicActiveItemsSkeleton";
import { WatchingBadge } from "@/components/public/WatchingBadge";
import { getItemConditionBadgeClass } from "@/enums/itemCondition";
import {
  formatDate,
  formatMoney,
  formatSnakeCase,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCategories } from "@/services/hooks/CategoryServicesHook";
import { usePublicItems } from "@/services/hooks/ItemServicesHook";
import { useAuctionStatusSocket } from "@/services/hooks/useAuctionStatusSocket";
import type { PublicItem } from "@/services/types/ItemsServicesTypes";

function ItemCard({ item }: { item: PublicItem }) {
  const thumbnail = item.images[0] ?? null;
  const price = item.currentBid ?? item.startingPrice;
  const bidLabel = item.currentBid ? "Current bid" : "Starting bid";

  return (
    <MarketplaceCard
      href={`/items/${item.id}`}
      title={item.title || "Untitled"}
      imageUrl={thumbnail?.url}
      badge={formatSnakeCase(item.auction.status)}
      chip={
        <span
          className={cn(
            "w-fit rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
            getItemConditionBadgeClass(item.itemCondition),
          )}
        >
          {formatSnakeCase(item.itemCondition)}
        </span>
      }
      aside={<WatchingBadge count={item.watching ?? 0} variant="overlay" />}
      footer={
        <>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-bold tracking-tight text-primary">
              {formatMoney(price)}
            </p>
            <p className="truncate text-[10px] font-medium text-muted-foreground">
              {bidLabel}
            </p>
          </div>
          {item.winner ? (
            <p className="truncate text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              Winner: {item.winner.firstName} {item.winner.lastName}
            </p>
          ) : null}
          <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <Clock className="size-3 shrink-0 text-primary" aria-hidden />
            Ends {formatDate(item.auction.endTime)}
          </p>
        </>
      }
    />
  );
}

export function PublicActiveItems() {
  const {
    data: items = [],
    isPending,
    isError,
    refetch,
    isFetching,
  } = usePublicItems();
  useAuctionStatusSocket(items.map((item) => item.auction.id));
  const { data: categoriesData } = useCategories();
  const categories = categoriesData?.data ?? [];
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (categoryId && item.category.id !== categoryId) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  if (isPending) return <PublicActiveItemsSkeleton />;
  if (isError)
    return (
      <ErrorState
        title="Couldn't load live items"
        description="The listings didn't load. Check your connection, then try again."
        onRetry={() => {
          void refetch();
        }}
        retrying={isFetching}
      />
    );

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<Gavel className="size-5" aria-hidden />}
        title="No live items"
        description="Live listings will show up here when auctions go live."
      />
    );
  }

  return (
    <div className="space-y-4">
      <MarketplaceFilterBar
        search={search}
        onSearchChange={setSearch}
        categoryId={categoryId}
        onCategoryChange={setCategoryId}
        categories={categories}
        searchInputId="public-item-search"
      />

      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{filtered.length}</span>{" "}
        live {filtered.length === 1 ? "item" : "items"}
        {categoryId
          ? ` in ${categories.find((category) => category.id === categoryId)?.name ?? "category"}`
          : ""}
      </p>

      {filtered.length === 0 ? (
        <FilterEmptyState
          onClear={() => {
            setSearch("");
            setCategoryId("");
          }}
        />
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
