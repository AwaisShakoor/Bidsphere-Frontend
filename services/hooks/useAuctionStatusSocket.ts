"use client";

import { useEffect } from "react";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import {
  getSocket,
  type AuctionStatusPayload,
} from "@/services/socket/socketClient";

export function useAuctionStatusSocket(auctionIds: string[]) {
  const idsKey = [...new Set(auctionIds.filter(Boolean))].sort().join(",");

  useEffect(() => {
    const ids = idsKey ? idsKey.split(",") : [];
    if (ids.length === 0) return;

    const socket = getSocket();

    const onAuctionStatus = (payload: AuctionStatusPayload) => {
      queryClient.invalidateQueries({ queryKey: [CacheKeys.PUBLIC_ITEMS] });
      queryClient.invalidateQueries({ queryKey: [CacheKeys.PUBLIC_ITEM] });
      queryClient.invalidateQueries({ queryKey: [CacheKeys.AUCTIONS] });
      queryClient.invalidateQueries({
        queryKey: [CacheKeys.AUCTION, payload.auctionId],
      });
    };

    for (const auctionId of ids) {
      socket.emit("join", { auctionId });
    }
    socket.on("auction:status", onAuctionStatus);

    return () => {
      socket.off("auction:status", onAuctionStatus);
      for (const auctionId of ids) {
        socket.emit("leave", { auctionId });
      }
    };
  }, [idsKey]);
}
