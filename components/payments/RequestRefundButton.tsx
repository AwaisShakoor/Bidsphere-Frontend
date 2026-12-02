"use client";

import { useState } from "react";
import { Undo2 } from "lucide-react";
import { RequestRefundDialog } from "./RequestRefundDialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type RequestRefundButtonProps = {
  itemId: string;
  itemTitle: string;
  className?: string;
};

export function RequestRefundButton({
  itemId,
  itemTitle,
  className,
}: RequestRefundButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        size="sm"
        className={cn(
          "h-8 gap-1.5 border-0 bg-rose-600 px-3.5 font-medium text-white shadow-sm shadow-rose-600/25",
          "hover:bg-rose-700 hover:text-white",
          "focus-visible:border-rose-600 focus-visible:ring-rose-600/30",
          "dark:bg-rose-600 dark:hover:bg-rose-500",
          className,
        )}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen(true);
        }}
      >
        <Undo2 className="size-3.5" aria-hidden />
        Request refund
      </Button>
      <RequestRefundDialog
        open={open}
        itemId={itemId}
        itemTitle={itemTitle}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
