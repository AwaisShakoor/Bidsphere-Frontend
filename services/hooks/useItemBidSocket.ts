"use client";

import { useEffect, useState } from "react";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import {
  getSocket,
  type BidUpdatedPayload,
  type ItemWatchingPayload,
} from "@/services/socket/socketClient";
import type { PublicItem } from "@/services/types/ItemsServicesTypes";

export function useItemBidSocket(itemId: string | null) {
  const [watching, setWatching] = useState(0);

  useEffect(() => {
    if (!itemId) return;

    const socket = getSocket();

    const onBidUpdated = (payload: BidUpdatedPayload) => {
      if (payload.itemId !== itemId) return;

      queryClient.setQueryData<PublicItem>(
        [CacheKeys.PUBLIC_ITEM, itemId],
        (old: PublicItem | undefined) =>
          old ? { ...old, currentBid: String(payload.currentBid) } : undefined,
      );

      queryClient.invalidateQueries({
        queryKey: [CacheKeys.ITEM_BIDS, itemId],
      });
    };

    const onItemWatching = (payload: ItemWatchingPayload) => {
      if (payload.itemId !== itemId) return;
      setWatching(payload.watching);
    };

    socket.on("bid:updated", onBidUpdated);
    socket.on("item:watching", onItemWatching);
    socket.emit("join", { itemId });

    return () => {
      socket.off("bid:updated", onBidUpdated);
      socket.off("item:watching", onItemWatching);
      socket.emit("leave", { itemId });
    };
  }, [itemId]);

  return watching;
}
