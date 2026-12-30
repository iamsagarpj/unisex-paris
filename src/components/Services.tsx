import { serviceGroups, treatments } from "@/lib/content";
import Image from "next/image";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="menu" className="section-pad bg-ivory">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">The menu</p>
          <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Hair, skin, beauty, bridal.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
            A complete unisex salon menu for weddings, everyday grooming, and advanced hair and skin
            rituals in Satara.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
          {serviceGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <article className="offer-card overflow-hidden rounded-[32px] border border-gold/15 bg-cream">
                <div className="relative h-52 sm:h-64">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-[center_18%] transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <h3 className="absolute bottom-5 left-6 font-display text-3xl text-ivory">{group.title}</h3>
                </div>
                <ul className="grid grid-cols-2 gap-2 p-4 text-sm text-muted sm:p-6">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-gold/10 py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-16 md:grid-cols-4">
          {treatments.map((treatment, index) => (
            <Reveal key={treatment.name} delay={index * 70}>
              <article className="h-full rounded-[28px] border border-gold/15 bg-cream p-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">Signature</p>
                <h3 className="mt-3 font-display text-3xl">{treatment.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{treatment.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
