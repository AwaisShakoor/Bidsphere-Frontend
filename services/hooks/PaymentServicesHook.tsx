"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { queryClient } from "@/components/providers/queryProvider/queryClient";
import { CacheKeys } from "@/enums/cacheKeys";
import { getErrorMessage } from "@/services/Api/getErrorMessage";
import {
  confirmItemPayment,
  deliverItem,
  getItemPayment,
  getMyPayments,
  requestItemRefund,
  shipItem,
} from "@/services/Api/PaymentServicesApi";
import type {
  Payment,
  RefundRequestBody,
  ShipItemRequest,
} from "@/services/types/PaymentServicesTypes";

export function useItemPayment(itemId: string | null, enabled = true) {
  return useQuery<Payment | null>({
    queryKey: [CacheKeys.ITEM_PAYMENT, itemId],
    queryFn: () => getItemPayment(itemId!),
    enabled: Boolean(itemId) && enabled,
  });
}

export function useMyPayments(enabled = true) {
  return useQuery<Payment[]>({
    queryKey: [CacheKeys.MY_PAYMENTS],
    queryFn: getMyPayments,
    enabled,
  });
}

function invalidatePaymentQueries(itemId?: string | null) {
  queryClient.invalidateQueries({ queryKey: [CacheKeys.MY_PAYMENTS] });
  queryClient.invalidateQueries({ queryKey: [CacheKeys.MY_BIDS] });
  queryClient.invalidateQueries({ queryKey: [CacheKeys.MY_PAYOUTS] });
  queryClient.invalidateQueries({ queryKey: [CacheKeys.ADMIN_PAYMENTS] });
  if (itemId) {
    queryClient.invalidateQueries({
      queryKey: [CacheKeys.ITEM_PAYMENT, itemId],
    });
    queryClient.invalidateQueries({
      queryKey: [CacheKeys.PUBLIC_ITEM, itemId],
    });
  }
}

export function useConfirmItemPayment() {
  return useMutation({
    mutationFn: async ({
      itemId,
      sessionId,
    }: {
      itemId: string;
      sessionId: string;
    }) => {
      try {
        return await confirmItemPayment(itemId, sessionId);
      } catch (error) {
        throw new Error(getErrorMessage(error) || "Couldn’t confirm payment");
      }
    },
    onSuccess: (payment) => {
      toast.success("Payment successful", { id: "payment-success" });
      invalidatePaymentQueries(payment.itemId);
    },
    onError: (error: Error, variables) => {
      toast.error(error.message, { id: "payment-confirm-error" });
      invalidatePaymentQueries(variables.itemId);
    },
  });
}

export function useShipItem() {
  return useMutation({
    mutationFn: ({
      itemId,
      trackingNote,
    }: ShipItemRequest & { itemId: string }) =>
      shipItem(itemId, { trackingNote }),
    onSuccess: (payment) => {
      toast.success("Item marked as shipped");
      invalidatePaymentQueries(payment.itemId);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useDeliverItem() {
  return useMutation({
    mutationFn: (itemId: string) => deliverItem(itemId),
    onSuccess: (payment) => {
      toast.success("Delivery confirmed — seller payout released");
      invalidatePaymentQueries(payment.itemId);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useRequestItemRefund() {
  return useMutation({
    mutationFn: ({ itemId, reason }: RefundRequestBody & { itemId: string }) =>
      requestItemRefund(itemId, { reason }),
    onSuccess: (payment) => {
      toast.success("Refund requested — an admin will review it");
      invalidatePaymentQueries(payment.itemId);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
