"use client";

import BookButton from "@/components/BookButton";
import { salon } from "@/lib/content";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const mobileLooks = [
  {
    src: "/images/work/bridal-maroon.jpg",
    alt: "Paithani bridal look by Divine Paris",
    label: "Bridal",
  },
  {
    src: "/images/work/highlights-waves.jpg",
    alt: "Hair colour and waves by Divine Paris",
    label: "Colour",
  },
  {
    src: "/images/work/keratin-straight.jpg",
    alt: "Keratin finish by Divine Paris",
    label: "Keratin",
  },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div id="top">
      <section className="relative isolate overflow-hidden bg-ink md:hidden">
        <div className="relative h-[calc(100svh-76px)] min-h-[540px]">
          <Image
            src="/images/work/bridal-nath.jpg"
            alt="Maharashtrian bridal makeup by Divine Paris Salon"
            fill
            preload
            sizes="100vw"
            className="hero-photo object-cover object-[center_12%]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent px-5 pb-6 pt-28 text-ivory">
            <p className="hero-fade text-[10px] uppercase tracking-[0.32em] text-gold">
              Unisex Salon & Academy · Satara
            </p>
            <p className="hero-fade mt-1 font-script text-4xl text-gold">Divine Paris</p>
            <h1 className="hero-fade mt-1 font-display text-[2.35rem] leading-[0.92]">
              The salon for
              <span className="mt-1 block italic text-gold">hair, bridal,</span>
              and glow.
            </h1>
            <div className="hero-fade mt-5 grid grid-cols-2 gap-3">
              <BookButton className="rounded-full bg-gold px-4 py-3 text-center text-[11px] uppercase tracking-[0.18em] text-ink">
                Book now
              </BookButton>
              <a
                href="#work"
                className="rounded-full border border-ivory/30 px-4 py-3 text-center text-[11px] uppercase tracking-[0.18em] text-ivory"
              >
                See our work
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-ink px-3 py-3">
          {mobileLooks.map((look) => (
            <a key={look.src} href="#work" className="relative h-28 overflow-hidden rounded-2xl">
              <Image src={look.src} alt={look.alt} fill sizes="33vw" className="object-cover object-[center_18%]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-2 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory">
                {look.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="relative isolate hidden overflow-hidden bg-ivory md:block">
        <div className="pointer-events-none absolute inset-y-0 right-0 z-0 w-1/2 opacity-70">
          {mounted ? <HeroScene /> : null}
        </div>

        <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-[1.02fr_0.98fr] items-center gap-12 px-8 pb-16 pt-28">
          <div>
            <p className="hero-fade mb-5 text-[11px] uppercase tracking-[0.42em] text-gold-deep">
              Unisex Salon & Academy · Satara
            </p>
            <p className="hero-fade font-script text-5xl text-rose">Divine Paris</p>
            <h1 className="hero-fade mt-1 font-display text-6xl leading-[0.92] text-ink lg:text-[5.4rem]">
              The salon for
              <span className="mt-1 block italic text-gold-deep">hair, bridal,</span>
              and glow.
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-lg leading-8 text-muted">
              Couture hair, keratin and nanoplastia, facials, nails, and Maharashtrian bridal makeup
              in Shaniwar Peth — with a professional academy on the same floor.
            </p>
            <div className="hero-fade mt-8 flex flex-wrap gap-4">
              <BookButton className="rounded-full bg-ink px-7 py-3 text-center text-[11px] uppercase tracking-[0.2em] text-ivory">
                Book now
              </BookButton>
              <a
                href="#work"
                className="rounded-full border border-ink/15 px-7 py-3 text-center text-[11px] uppercase tracking-[0.2em] text-ink"
              >
                See our work
              </a>
            </div>
            <div className="hero-fade mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-gold/20 pt-6 text-sm text-muted">
              <div>
                <p className="font-display text-3xl text-ink">{salon.rating}</p>
                <p>Google rating</p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">{salon.reviews}</p>
                <p>Client reviews</p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">Hair · Skin</p>
                <p>Makeup · Nails</p>
              </div>
            </div>
          </div>

          <div className="relative h-[600px]">
            <div className="float-slow absolute -left-3 top-20 h-48 w-36 overflow-hidden rounded-[28px] shadow-2xl">
              <Image
                src="/images/salon/interior.jpg"
                alt="Divine Paris salon interior"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            <div className="hero-photo absolute inset-x-10 top-0 h-[520px] overflow-hidden rounded-[40px] shadow-[0_30px_70px_rgba(26,18,14,0.22)]">
              <Image
                src="/images/work/bridal-nath.jpg"
                alt="Maharashtrian bridal makeup by Divine Paris Salon"
                fill
                sizes="460px"
                className="object-cover object-[center_12%]"
              />
            </div>
            <div className="float-slow absolute -right-1 bottom-10 h-44 w-36 overflow-hidden rounded-[24px] shadow-2xl">
              <Image
                src="/images/work/highlights-waves.jpg"
                alt="Hair colour and waves by Divine Paris"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            <div className="glass absolute bottom-14 left-0 rounded-2xl px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-deep">Salon work</p>
              <p className="font-display text-xl text-ink">Bridal, colour, and care</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
