import { salon } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-ivory py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8 md:pb-4 md:pr-36">
        <p className="font-display text-2xl tracking-[0.18em] text-ink">DIVINE PARIS</p>
        <p>Luxury salon & academy · Satara</p>
        <div className="flex gap-5">
          <a href={salon.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={salon.phoneHref}>{salon.phone}</a>
        </div>
      </div>
    </footer>
  );
}
