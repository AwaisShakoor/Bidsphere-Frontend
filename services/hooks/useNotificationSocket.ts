"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import {
  getSocket,
  type NotificationNewPayload,
} from "@/services/socket/socketClient";

const seenNotificationIds = new Set<string>();

export function useNotificationSocket(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const socket = getSocket();

    const onNotificationNew = (payload: NotificationNewPayload) => {
      if (payload.id) {
        if (seenNotificationIds.has(payload.id)) return;
        seenNotificationIds.add(payload.id);
      }

      if (!/ending soon/i.test(payload.title)) {
        toast.success(payload.title, {
          id: payload.id || payload.title,
        });
      }

      queryClient.invalidateQueries({
        queryKey: [CacheKeys.MY_NOTIFICATIONS],
      });

      if (payload.type?.toUpperCase() === "AUCTION_WON") {
        queryClient.invalidateQueries({
          queryKey: [CacheKeys.MY_PAYMENTS],
        });
        queryClient.invalidateQueries({ queryKey: [CacheKeys.MY_BIDS] });
        if (payload.itemId) {
          queryClient.invalidateQueries({
            queryKey: [CacheKeys.ITEM_PAYMENT, payload.itemId],
          });
          queryClient.invalidateQueries({
            queryKey: [CacheKeys.PUBLIC_ITEM, payload.itemId],
          });
        }
      }
    };

    socket.on("notification:new", onNotificationNew);

    return () => {
      socket.off("notification:new", onNotificationNew);
    };
  }, [enabled]);
}
