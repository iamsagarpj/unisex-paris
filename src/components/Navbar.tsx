"use client";

import BookButton from "@/components/BookButton";
import { navLinks } from "@/lib/content";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full max-w-full transition ${
        scrolled || open
          ? "bg-cream/92 shadow-[0_10px_40px_rgba(18,14,11,0.08)] backdrop-blur-xl"
          : "bg-cream/70 backdrop-blur-md md:bg-transparent md:backdrop-blur-none"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8 md:py-4">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/images/brand/logo.jpg"
            alt="Divine Paris Salon"
            width={48}
            height={48}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-gold/40 sm:h-11 sm:w-11"
          />
          <div className="leading-tight">
            <p className="font-display text-lg tracking-[0.16em] text-ink sm:text-xl sm:tracking-[0.2em]">DIVINE PARIS</p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">Salon & Academy</p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.24em] text-muted transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <BookButton className="rounded-full bg-ink px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-ivory transition hover:bg-gold-deep">
            Book Now
          </BookButton>
        </nav>

        <button
          className="rounded-full border border-gold/30 bg-cream/80 p-2 text-ink lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="mx-5 mb-4 rounded-3xl border border-gold/20 bg-cream p-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.22em] text-ink"
              >
                {link.label}
              </a>
            ))}
            <BookButton className="rounded-full bg-ink px-5 py-3 text-center text-xs uppercase tracking-[0.22em] text-ivory">
              Book on WhatsApp
            </BookButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
