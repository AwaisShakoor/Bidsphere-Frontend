import {
  PLATFORM_FEE_EXAMPLE_AMOUNT,
  PLATFORM_FEE_EXAMPLE_PAYOUT,
  PLATFORM_FEE_EXAMPLE_SALE,
  PLATFORM_FEE_PERCENT,
} from "@/lib/constants/platformFee";
import { formatMoney } from "@/lib/format";

const FEE_STEPS = [
  {
    label: "Buyer pays",
    amount: PLATFORM_FEE_EXAMPLE_SALE,
    hint: "The winning bid",
  },
  {
    label: "Platform fee",
    amount: PLATFORM_FEE_EXAMPLE_AMOUNT,
    hint: `${PLATFORM_FEE_PERCENT}% of the sale`,
  },
  {
    label: "You receive",
    amount: PLATFORM_FEE_EXAMPLE_PAYOUT,
    hint: "After delivery is confirmed",
  },
] as const;

export function SellerPlatformFeeCard() {
  return (
    <article
      aria-labelledby="seller-platform-fee-heading"
      className="rounded-2xl bg-card px-4 py-4 shadow-md shadow-primary/5 ring-1 ring-border sm:px-5"
    >
      <header className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="seller-platform-fee-heading"
          className="text-base font-semibold tracking-tight text-foreground"
        >
          How the {PLATFORM_FEE_PERCENT}% fee works
        </h2>
        <p className="text-sm text-muted-foreground">
          Example for a {formatMoney(PLATFORM_FEE_EXAMPLE_SALE)} winning bid
        </p>
      </header>

      <dl className="mt-3 grid gap-2 sm:grid-cols-3">
        {FEE_STEPS.map((step, index) => {
          const isFee = index === 1;
          const isPayout = index === 2;
          return (
            <div
              key={step.label}
              className={
                isPayout
                  ? "rounded-xl bg-primary px-3 py-2.5 text-primary-foreground"
                  : "rounded-xl bg-muted/50 px-3 py-2.5"
              }
            >
              <dt
                className={
                  isPayout
                    ? "text-xs font-medium text-primary-foreground/90"
                    : isFee
                      ? "text-xs font-medium text-primary"
                      : "text-xs font-medium text-muted-foreground"
                }
              >
                {step.label}
              </dt>
              <dd
                className={
                  isPayout
                    ? "mt-0.5 text-xl font-semibold tabular-nums tracking-tight"
                    : isFee
                      ? "mt-0.5 text-xl font-semibold tabular-nums tracking-tight text-primary"
                      : "mt-0.5 text-xl font-semibold tabular-nums tracking-tight text-foreground"
                }
              >
                {isFee ? "−" : ""}
                {formatMoney(step.amount)}
              </dd>
              <dd
                className={
                  isPayout
                    ? "mt-0.5 text-xs text-primary-foreground/85"
                    : "mt-0.5 text-xs text-muted-foreground"
                }
              >
                {step.hint}
              </dd>
            </div>
          );
        })}
      </dl>
    </article>
  );
}
