"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Package, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/Loader";
import {
  PAYMENT_RESULT_EYEBROW,
  PAYMENT_RESULT_ICON_CLASS,
  PAYMENT_RESULT_PANEL_CLASS,
  type PaymentResultTone,
} from "@/lib/constants/paymentResult";
import { cn } from "@/lib/utils";
import { useConfirmItemPayment } from "@/services/hooks/PaymentServicesHook";
import { usePublicItem } from "@/services/hooks/ItemServicesHook";

type PaymentResultProps = {
  variant: "success" | "cancel";
};

const RESULT_ICON = {
  success: CheckCircle2,
  failed: XCircle,
  cancel: XCircle,
} as const;

export function PaymentResult({ variant }: PaymentResultProps) {
  const searchParams = useSearchParams();
  const itemId = searchParams.get("itemId");
  const sessionId = searchParams.get("session_id");
  const confirm = useConfirmItemPayment();
  const { data: item } = usePublicItem(itemId);
  const startedKey = useRef<string | null>(null);

  useEffect(() => {
    if (variant !== "success" || !itemId || !sessionId) return;

    const key = `${itemId}:${sessionId}`;
    if (startedKey.current === key) return;

    startedKey.current = key;
    confirm.mutate({ itemId, sessionId });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-shot confirm per redirect
  }, [variant, itemId, sessionId]);

  if (variant === "cancel") {
    return (
      <ResultCard
        tone="cancel"
        title="Payment canceled"
        body="No charge was made. You can continue checkout when you’re ready."
        itemTitle={item?.title}
        itemId={itemId}
      >
        {itemId ? (
          <Button type="button" className="h-10 w-full gap-1.5" asChild>
            <Link href={`/checkout/${itemId}`}>
              Continue checkout
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        ) : null}
        <Button type="button" variant="outline" className="h-10 w-full" asChild>
          <Link href={itemId ? `/items/${itemId}` : "/my-bids"}>
            {itemId ? "Back to item" : "My bids"}
          </Link>
        </Button>
      </ResultCard>
    );
  }

  if (!itemId || !sessionId) {
    return (
      <ResultCard
        tone="failed"
        title="Couldn’t confirm payment"
        body="Missing payment confirmation details. Open My payments to verify status."
        itemTitle={item?.title}
        itemId={itemId}
      >
        <Button type="button" className="h-10 w-full" asChild>
          <Link href="/my-payments">My payments</Link>
        </Button>
      </ResultCard>
    );
  }

  if (confirm.isPending || confirm.isIdle) {
    return <Loader label="Confirming payment…" variant="orbit" />;
  }

  if (confirm.isError) {
    return (
      <ResultCard
        tone="failed"
        title="Couldn’t confirm payment"
        body={
          confirm.error?.message ||
          "We couldn’t verify this payment yet. Retry or check My payments."
        }
        itemTitle={item?.title}
        itemId={itemId}
      >
        <Button
          type="button"
          className="h-10 w-full"
          disabled={confirm.isPending}
          onClick={() => confirm.mutate({ itemId, sessionId })}
        >
          Retry confirmation
        </Button>
        <Button type="button" variant="outline" className="h-10 w-full" asChild>
          <Link href="/my-payments">My payments</Link>
        </Button>
      </ResultCard>
    );
  }

  if (!confirm.isSuccess) {
    return <Loader label="Confirming payment…" variant="orbit" />;
  }

  return (
    <ResultCard
      tone="success"
      title="Payment successful"
      body="Your payment went through. Track it in My payments anytime."
      itemTitle={item?.title}
      itemId={itemId}
    >
      <Button type="button" className="h-10 w-full gap-1.5" asChild>
        <Link href="/my-payments">
          My payments
          <ArrowRight className="size-3.5" />
        </Link>
      </Button>
      <Button type="button" variant="outline" className="h-10 w-full" asChild>
        <Link href={`/items/${itemId}`}>View item</Link>
      </Button>
    </ResultCard>
  );
}

function ResultCard({
  tone,
  title,
  body,
  itemTitle,
  itemId,
  children,
}: {
  tone: PaymentResultTone;
  title: string;
  body: string;
  itemTitle?: string;
  itemId: string | null;
  children: ReactNode;
}) {
  const Icon = RESULT_ICON[tone];

  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-10 sm:py-14">
      <div className="overflow-hidden rounded-2xl bg-card shadow-md shadow-primary/5 ring-1 ring-border">
        <div
          className={cn(
            "bg-linear-to-b via-card to-card px-6 pt-8 pb-6 sm:px-8",
            PAYMENT_RESULT_PANEL_CLASS[tone],
          )}
        >
          <div className="flex flex-col items-center text-center">
            <span
              className={cn(
                "inline-flex size-12 items-center justify-center rounded-full ring-1",
                PAYMENT_RESULT_ICON_CLASS[tone],
              )}
            >
              <Icon className="size-6" aria-hidden />
            </span>

            <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {PAYMENT_RESULT_EYEBROW[tone]}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p
              className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground"
              role={tone === "failed" ? "alert" : undefined}
            >
              {body}
            </p>
          </div>

          {itemId && itemTitle ? (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-border/80 bg-background/60 px-3.5 py-3 text-left">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Package className="size-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  Item
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                  {itemTitle}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-border/70 px-6 py-5 sm:px-8">
          {children}
        </div>
      </div>
    </div>
  );
}
