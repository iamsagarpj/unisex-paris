import BookButton from "@/components/BookButton";
import { navLinks, salon } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-12 md:pr-36">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="whitespace-nowrap font-display text-2xl tracking-[0.16em] md:text-3xl">DIVINE PARIS</p>
            <p className="mt-2 text-sm text-ivory/65">Unisex salon & academy · Satara</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-ivory/55">{salon.hours}</p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-ivory/70">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-gold">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-sm text-ivory/75">
            <a href={salon.phoneHref} className="transition hover:text-gold">
              {salon.phone}
            </a>
            <a href={salon.instagram} target="_blank" rel="noreferrer" className="transition hover:text-gold">
              Instagram
            </a>
            <a href={salon.maps} target="_blank" rel="noreferrer" className="transition hover:text-gold">
              Open in Maps
            </a>
            <BookButton className="mt-1 w-fit text-left text-sm text-gold transition hover:text-ivory">
              WhatsApp booking
            </BookButton>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-gold/15 pt-5 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Divine Paris Unisex Salon & Academy</p>
          <p>Website by Valtars</p>
        </div>
      </div>
    </footer>
  );
}
