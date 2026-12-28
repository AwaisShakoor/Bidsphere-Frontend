"use client";

import { useEffect } from "react";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import {
  getSocket,
  type AuctionStatusPayload,
  type ItemWatchingPayload,
} from "@/services/socket/socketClient";
import type { PublicItem } from "@/services/types/ItemsServicesTypes";

const lastAuctionStatus = new Map<string, string>();

export function useAuctionStatusSocket(auctionIds: string[] = []) {
  const idsKey = [...new Set(auctionIds.filter(Boolean))].sort().join(",");

  useEffect(() => {
    const ids = idsKey ? idsKey.split(",") : [];
    const socket = getSocket();

    const onAuctionStatus = (payload: AuctionStatusPayload) => {
      if (lastAuctionStatus.get(payload.auctionId) === payload.status) return;
      lastAuctionStatus.set(payload.auctionId, payload.status);

      queryClient.invalidateQueries({ queryKey: [CacheKeys.PUBLIC_ITEMS] });
      queryClient.invalidateQueries({ queryKey: [CacheKeys.PUBLIC_ITEM] });
      queryClient.invalidateQueries({ queryKey: [CacheKeys.AUCTIONS] });
      queryClient.invalidateQueries({
        queryKey: [CacheKeys.AUCTION, payload.auctionId],
      });
    };

    const onItemWatching = (payload: ItemWatchingPayload) => {
      queryClient.setQueryData<PublicItem[]>(
        [CacheKeys.PUBLIC_ITEMS],
        (old: PublicItem[] | undefined) =>
          old?.map((item) =>
            item.id === payload.itemId
              ? { ...item, watching: payload.watching }
              : item,
          ),
      );
    };

    for (const auctionId of ids) {
      socket.emit("join", { auctionId });
    }
    socket.on("auction:status", onAuctionStatus);
    socket.on("item:watching", onItemWatching);

    return () => {
      socket.off("auction:status", onAuctionStatus);
      socket.off("item:watching", onItemWatching);
      for (const auctionId of ids) {
        socket.emit("leave", { auctionId });
      }
    };
  }, [idsKey]);
}
