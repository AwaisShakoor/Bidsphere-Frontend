"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImageLightbox } from "@/components/item/ImageLightbox";
import { PublicItemBidHistory } from "./PublicItemBidHistory";
import { PublicItemDetailSkeleton } from "./PublicItemDetailSkeleton";
import { PublicItemGallery } from "./PublicItemGallery";
import { PublicItemInfo } from "./PublicItemInfo";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";
import { UserRole } from "@/enums/userRole";
import { getAuthRedirectPath } from "@/lib/auth/routes";
import { useMe } from "@/services/hooks/AuthServicesHook";
import { usePublicItem } from "@/services/hooks/ItemServicesHook";
import { useAuctionStatusSocket } from "@/services/hooks/useAuctionStatusSocket";
import { useItemBidSocket } from "@/services/hooks/useItemBidSocket";

export function PublicItemDetail({ itemId }: { itemId: string }) {
  const watching = useItemBidSocket(itemId);
  const { data: meData, isPending: isMePending } = useMe();
  const {
    data: item,
    isPending,
    isError,
    refetch,
    isFetching,
  } = usePublicItem(itemId);
  useAuctionStatusSocket(item?.auction?.id ? [item.auction.id] : []);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const user = meData?.user;
  const backHref = user ? getAuthRedirectPath(user.role) : "/";
  const canBid = Boolean(user) && user?.role === UserRole.BUYER;

  return (
    <main className="relative flex-1 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-linear-to-b from-primary/12 via-accent/40 to-transparent"
      />

      <div className="app-container relative flex flex-col gap-6 py-8 sm:gap-8 sm:py-10">
        <Button
          type="button"
          variant="ghost"
          asChild
          className="w-fit text-muted-foreground hover:text-foreground"
        >
          <Link href={backHref}>
            <ArrowLeft data-icon="inline-start" />
            {user ? "Back to dashboard" : "Back to items"}
          </Link>
        </Button>

        {isPending ? (
          <PublicItemDetailSkeleton />
        ) : isError ? (
          <ErrorState
            title="Couldn't load this item"
            description="The item details didn't load. Check your connection, then try again."
            onRetry={() => {
              void refetch();
            }}
            retrying={isFetching}
          />
        ) : !item ? null : (
          <>
            <section className="overflow-hidden rounded-2xl bg-card shadow-md shadow-primary/10 ring-1 ring-primary/20">
              <div className="grid lg:grid-cols-2">
                <PublicItemGallery item={item} onPreview={setPreviewUrl} />
                <PublicItemInfo
                  item={item}
                  itemId={itemId}
                  watching={watching}
                  userId={user?.id ?? null}
                  isLoggedIn={Boolean(user)}
                  canBid={canBid}
                  isAuthPending={isMePending}
                />
              </div>
            </section>

            <PublicItemBidHistory itemId={itemId} />
          </>
        )}
      </div>

      <ImageLightbox
        src={previewUrl}
        alt={item?.title}
        onClose={() => setPreviewUrl(null)}
      />
    </main>
  );
}
