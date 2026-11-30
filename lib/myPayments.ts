import { PaymentStatus } from "@/enums/paymentStatus";
import { isWithinDateRange, type DateRangePreset } from "@/lib/dateRange";
import type { Payment } from "@/services/types/PaymentServicesTypes";

export type PaymentTab = "unpaid" | "paid";

export const PAYMENT_TABS: {
  value: PaymentTab;
  label: string;
  empty: string;
}[] = [
  { value: "paid", label: "Paid", empty: "No paid payments yet." },
  { value: "unpaid", label: "Unpaid", empty: "No unpaid payments right now." },
];

function paymentDate(payment: Payment) {
  return payment.paidAt ?? payment.createdAt;
}

export function getPaymentsByTab(
  payments: Payment[],
  tab: PaymentTab,
  dateRange: DateRangePreset = "all",
) {
  return payments.filter((payment) => {
    const status = payment.status.toUpperCase();
    const matchesTab =
      tab === "unpaid"
        ? status === PaymentStatus.PENDING
        : status === PaymentStatus.COMPLETED ||
          status === PaymentStatus.REFUNDED;

    return matchesTab && isWithinDateRange(paymentDate(payment), dateRange);
  });
}

export function getPaymentTabEmptyMessage(tab: PaymentTab) {
  return PAYMENT_TABS.find((tabItem) => tabItem.value === tab)?.empty ?? "";
}
