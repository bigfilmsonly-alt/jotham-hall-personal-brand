"use client";

import { useBooking } from "@/components/booking-provider";
import { BTN_COMPACT, BTN_PRIMARY, CTA_LABEL } from "@/lib/brand";

/*
  The site's one action, "Book a strategy call", in gold. It opens the single
  booking calendar hosted by BookingProvider in the root layout.
  `size="compact"` is the top navigation's version.
*/
export function BookCallButton({
  className = "",
  size = "primary",
}: {
  className?: string;
  size?: "primary" | "compact";
}) {
  const { open } = useBooking();
  return (
    <button type="button" onClick={open} className={`${size === "compact" ? BTN_COMPACT : BTN_PRIMARY} ${className}`}>
      {CTA_LABEL}
    </button>
  );
}
