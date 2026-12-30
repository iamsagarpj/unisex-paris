"use client";

import { salonWork, workFilters } from "@/lib/content";
import Image from "next/image";
import { useMemo, useState } from "react";
import ImageRail from "./ImageRail";
import Reveal from "./Reveal";

export default function WorkGallery() {
  const [filter, setFilter] = useState<(typeof workFilters)[number]>("All");
  const items = useMemo(
    () => (filter === "All" ? salonWork : salonWork.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="work" className="section-pad bg-cream">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">Our work</p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-4xl leading-none md:text-6xl">Real clients. Real salon results.</h2>
            <p className="max-w-md text-sm leading-7 text-muted">
              Bridal sittings, colour transformations, keratin finishes, and styling from Divine
              Paris. Swipe through the salon’s own work.
            </p>
          </div>
        </Reveal>

        <div className="chip-row mt-6">
          {workFilters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition ${
                filter === item ? "bg-ink text-ivory" : "border border-gold/25 text-muted hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <ImageRail key={filter}>
            {items.map((look) => (
              <WorkCard key={look.src} look={look} />
            ))}
          </ImageRail>
        </div>
      </div>
    </section>
  );
}

function WorkCard({ look }: { look: (typeof salonWork)[number] }) {
  return (
    <figure className="look-card group relative overflow-hidden rounded-[28px] bg-ink">
      <div className="relative h-[292px] sm:h-auto sm:aspect-[3/4]">
        <Image
          src={look.src}
          alt={look.title}
          fill
          sizes="(max-width: 768px) 78vw, 300px"
          className="object-cover object-[center_18%] transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-5">
          <p className="text-[10px] uppercase tracking-[0.24em] text-gold">{look.category}</p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl">{look.title}</h3>
          <p className="mt-2 hidden text-sm leading-6 text-ivory/80 sm:block">{look.copy}</p>
        </figcaption>
      </div>
    </figure>
  );
}
