"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import {
  getSocket,
  type NotificationNewPayload,
} from "@/services/socket/socketClient";

export function useNotificationSocket(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const socket = getSocket();

    const onNotificationNew = (payload: NotificationNewPayload) => {
      toast(payload.title);
      queryClient.invalidateQueries({
        queryKey: [CacheKeys.MY_NOTIFICATIONS],
      });
    };

    socket.on("notification:new", onNotificationNew);

    return () => {
      socket.off("notification:new", onNotificationNew);
    };
  }, [enabled]);
}
