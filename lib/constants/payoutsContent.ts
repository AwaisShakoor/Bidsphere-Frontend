import {
  CheckCircle2,
  CreditCard,
  Gavel,
  LoaderCircle,
  PackageCheck,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import type { PayoutConnectionStatus } from "@/lib/constants/payoutStatus";

export const PAYOUT_STATUS_ICON = {
  not_connected: Wallet,
  pending: LoaderCircle,
  connected: CheckCircle2,
} as const satisfies Record<
  PayoutConnectionStatus,
  typeof Wallet | typeof LoaderCircle | typeof CheckCircle2
>;

export const PAYOUT_STEPS = [
  {
    title: "Set up payouts",
    body: "Link your bank account in a few guided steps.",
    Icon: CreditCard,
  },
  {
    title: "Sell on BidSphere",
    body: "Run auctions and close sales as you do today.",
    Icon: Gavel,
  },
  {
    title: "Get paid",
    body: "After delivery is confirmed, your payout is released minus the 5% fee.",
    Icon: Wallet,
  },
] as const;

export const PAYOUT_TRUST = [
  {
    title: "Paid to your bank",
    body: "Money goes to the Stripe payout account you connect on this page.",
    Icon: ShieldCheck,
  },
  {
    title: "Released after delivery",
    body: "Ship the item first. The payout stays held until the buyer confirms delivery.",
    Icon: PackageCheck,
  },
  {
    title: "Withdraw when ready",
    body: "Once the balance is available, withdraw it to your bank from this page.",
    Icon: Wallet,
  },
] as const;
