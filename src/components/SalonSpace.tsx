import { salon } from "@/lib/content";
import Image from "next/image";
import Reveal from "./Reveal";

export default function SalonSpace() {
  return (
    <section id="salon" className="section-pad bg-ivory">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">The salon</p>
          <div className="mt-3 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <h2 className="font-display text-4xl leading-none md:text-6xl">A Satara salon with a Paris finish.</h2>
            <p className="text-sm leading-7 text-muted">
              Divine Paris Unisex Salon sits on Maruti Mandir Road in Shaniwar Peth. The floor is
              built for hair, skin, makeup, and nails — with academy training happening in the same
              professional space.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-[1.3fr_0.7fr] md:gap-5">
          <Reveal>
            <div className="relative h-[280px] overflow-hidden rounded-[28px] sm:h-[420px] md:h-[540px] md:rounded-[32px]">
              <Image
                src="/images/salon/interior.jpg"
                alt="Divine Paris salon interior with styling chairs"
                fill
                sizes="(max-width: 768px) 100vw, 65vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="grid gap-5">
            <Reveal delay={80}>
              <div className="relative h-[200px] overflow-hidden rounded-[28px] md:h-[258px]">
                <Image
                  src="/images/salon/storefront-day.jpg"
                  alt="Divine Paris Unisex Salon storefront in Satara"
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="relative h-[200px] overflow-hidden rounded-[28px] md:h-[258px]">
                <Image
                  src="/images/salon/storefront-night.jpg"
                  alt="Divine Paris salon storefront at night"
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-8 grid gap-4 rounded-[28px] border border-gold/15 bg-cream p-5 sm:grid-cols-3 sm:p-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">Hours</p>
              <p className="mt-2 font-display text-2xl">{salon.hours}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">Google</p>
              <p className="mt-2 font-display text-2xl">{salon.rating} · {salon.reviews} reviews</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">Follow the work</p>
              <a href={salon.instagram} target="_blank" rel="noreferrer" className="mt-2 block font-display text-2xl">
                @divineparissalon
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
