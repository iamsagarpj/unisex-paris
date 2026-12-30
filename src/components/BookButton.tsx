"use client";

import { useBooking } from "@/components/BookingProvider";
import type { ReactNode } from "react";

export default function BookButton({
  children,
  className,
  service,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  service?: string;
  ariaLabel?: string;
}) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={className}
      onClick={() => openBooking(service ? { service } : undefined)}
    >
      {children}
    </button>
  );
}
