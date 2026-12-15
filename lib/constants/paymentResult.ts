export type PaymentResultTone = "success" | "failed" | "cancel";

export const PAYMENT_RESULT_PANEL_CLASS: Record<PaymentResultTone, string> = {
  success: "from-emerald-500/12",
  failed: "from-destructive/10",
  cancel: "from-muted/80",
};

export const PAYMENT_RESULT_ICON_CLASS: Record<PaymentResultTone, string> = {
  success:
    "bg-emerald-500/15 text-emerald-700 ring-emerald-500/25 dark:text-emerald-300",
  failed: "bg-destructive/10 text-destructive ring-destructive/20",
  cancel: "bg-muted text-muted-foreground ring-border",
};

export const PAYMENT_RESULT_EYEBROW: Record<PaymentResultTone, string> = {
  success: "Payment",
  failed: "Payment",
  cancel: "Checkout",
};
