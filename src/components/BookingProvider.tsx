"use client";

import { bookingServices, bookingTimes, buildWhatsAppUrl } from "@/lib/whatsapp";
import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

type OpenOptions = {
  service?: string;
};

type BookingContextValue = {
  openBooking: (options?: OpenOptions) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<string>(bookingServices[0]);
  const [error, setError] = useState("");

  const openBooking = (options?: OpenOptions) => {
    setService(options?.service ?? bookingServices[0]);
    setError("");
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const previousHtml = html.style.overflow;
    const previousBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = previousHtml;
      body.style.overflow = previousBody;
    };
  }, [open]);

  const value = useMemo(() => ({ openBooking }), []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").replace(/\s+/g, "");
    const selectedService = String(form.get("service") ?? "").trim();
    const date = String(form.get("date") ?? "").trim();
    const time = String(form.get("time") ?? "").trim();
    const note = String(form.get("note") ?? "").trim();

    if (name.length < 2) {
      setError("Please enter your name.");
      return;
    }

    if (!/^(?:\+91)?[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const url = buildWhatsAppUrl({
      name,
      phone: phone.startsWith("+91") ? phone : `+91 ${phone}`,
      service: selectedService,
      date: date
        ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "",
      time,
      note,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
      {open ? (
        <div className="fixed inset-0 z-[70] flex w-full max-w-full items-end justify-center overflow-x-hidden bg-ink/55 p-0 backdrop-blur-sm md:items-center md:p-6">
          <button
            type="button"
            aria-label="Close booking form"
            className="absolute inset-0"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 max-h-[92svh] w-full max-w-full overflow-x-hidden overflow-y-auto rounded-t-[28px] border border-gold/20 bg-cream p-5 shadow-2xl md:max-w-lg md:rounded-[28px] md:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">WhatsApp booking</p>
                <h2 className="mt-1 font-display text-3xl text-ink">Share your details</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  We will open WhatsApp with a Divine Paris appointment card that includes your name,
                  mobile, service, and preferred time.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="rounded-full border border-gold/30 p-2 text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <form className="space-y-3" onSubmit={onSubmit}>
              <label className="block text-xs uppercase tracking-[0.18em] text-muted">
                Full name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="mt-1 w-full min-w-0 rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-gold"
                  placeholder="Your name"
                />
              </label>
              <label className="block text-xs uppercase tracking-[0.18em] text-muted">
                Mobile number
                <input
                  name="phone"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  className="mt-1 w-full min-w-0 rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-gold"
                  placeholder="10-digit mobile number"
                />
              </label>
              <label className="block text-xs uppercase tracking-[0.18em] text-muted">
                Service
                <select
                  name="service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className="mt-1 w-full min-w-0 rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-gold"
                >
                  {bookingServices.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-xs uppercase tracking-[0.18em] text-muted">
                  Preferred date
                  <input
                    name="date"
                    type="date"
                    className="mt-1 w-full min-w-0 rounded-2xl border border-gold/20 bg-ivory px-3 py-3 text-base text-ink outline-none focus:border-gold"
                  />
                </label>
                <label className="block text-xs uppercase tracking-[0.18em] text-muted">
                  Preferred time
                  <select
                    name="time"
                    defaultValue={bookingTimes[2]}
                    className="mt-1 w-full min-w-0 rounded-2xl border border-gold/20 bg-ivory px-3 py-3 text-base text-ink outline-none focus:border-gold"
                  >
                    {bookingTimes.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="block text-xs uppercase tracking-[0.18em] text-muted">
                Note
                <textarea
                  name="note"
                  rows={3}
                  className="mt-1 w-full min-w-0 resize-none rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-gold"
                  placeholder="Occasion, hair length, or any preference"
                />
              </label>
              {error ? <p className="text-sm text-rose">{error}</p> : null}
              <button
                type="submit"
                className="w-full rounded-full bg-ink px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory"
              >
                Send details on WhatsApp
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </BookingContext.Provider>
  );
}
