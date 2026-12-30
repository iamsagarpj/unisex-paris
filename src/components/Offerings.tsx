import { offerings } from "@/lib/content";
import Image from "next/image";
import ImageRail from "./ImageRail";
import Reveal from "./Reveal";

export default function Offerings() {
  return (
    <section id="services" className="section-pad bg-cream">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">Salon offerings</p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-4xl leading-none md:text-6xl">What the salon is known for.</h2>
            <p className="max-w-md text-sm leading-7 text-muted">
              Hair, smoothing treatments, bridal makeup, skin, nails, and academy training — shown
              through the salon’s own work.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 md:hidden">
          <ImageRail>
            {offerings.map((item) => (
              <OfferCard key={item.title} item={item} />
            ))}
          </ImageRail>
        </div>

        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <OfferCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfferCard({ item }: { item: (typeof offerings)[number] }) {
  return (
    <a href={item.href} className="offer-card group block overflow-hidden rounded-[28px] bg-ink">
      <div className="relative h-[300px] sm:h-auto sm:aspect-[4/5]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 78vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Divine Paris</p>
          <h3 className="mt-2 font-display text-3xl">{item.title}</h3>
          <p className="mt-2 hidden text-sm leading-7 text-ivory/80 sm:block">{item.copy}</p>
        </div>
      </div>
    </a>
  );
}
