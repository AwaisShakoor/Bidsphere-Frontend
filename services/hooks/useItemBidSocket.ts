"use client";

import { useEffect } from "react";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import {
  getSocket,
  type BidUpdatedPayload,
} from "@/services/socket/socketClient";
import type { PublicItem } from "@/services/types/ItemsServicesTypes";

export function useItemBidSocket(itemId: string | null) {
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

    socket.emit("join", { itemId });
    socket.on("bid:updated", onBidUpdated);

    return () => {
      socket.off("bid:updated", onBidUpdated);
      socket.emit("leave", { itemId });
    };
  }, [itemId]);
}
