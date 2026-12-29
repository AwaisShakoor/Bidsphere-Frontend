import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/bidsphere-brand.png"
      alt="BidSphere"
      width={950}
      height={240}
      className={cn("h-10 w-auto", className)}
      loading="eager"
    />
  );
}
