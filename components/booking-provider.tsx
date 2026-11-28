"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CalendlyModal } from "@/components/calendly-modal";

/*
  One booking calendar for the whole site, mounted once in the root layout.

  Every "Book a strategy call" (the top navigation, the phone menu, each
  page's own buttons) calls open() from useBooking(). Hosting the modal here,
  rather than inside each button, means a booking is only ever heard once,
  and the phone menu can close itself without unmounting the calendar.
*/

type Booking = { open: () => void };

const BookingContext = createContext<Booking | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <BookingContext.Provider value={value}>
      {children}
      <CalendlyModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </BookingContext.Provider>
  );
}

export function useBooking(): Booking {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
