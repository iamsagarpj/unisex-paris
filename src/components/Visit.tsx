"use client";

import BookButton from "@/components/BookButton";
import { faqs, reviews, salon } from "@/lib/content";
import Image from "next/image";
import { useState } from "react";

export default function Visit() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="section-pad bg-ivory">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">Client love</p>
          <h2 className="mt-3 font-display text-4xl leading-none md:text-5xl">Trusted in Satara.</h2>
          <div className="chip-row mt-8 md:mt-10 md:grid md:grid-cols-3 md:overflow-visible">
            {reviews.map((review) => (
              <blockquote
                key={review.name}
                className="w-[82vw] shrink-0 rounded-[28px] border border-gold/15 bg-cream p-5 sm:p-6 md:w-auto"
              >
                <p className="text-gold-deep">★★★★★</p>
                <p className="mt-4 text-sm leading-7 text-ink/85">“{review.quote}”</p>
                <footer className="mt-5 text-xs uppercase tracking-[0.22em] text-muted">
                  {review.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="section-pad bg-cream">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 md:gap-8 md:px-8">
          <div className="relative min-h-[260px] overflow-hidden rounded-[28px] sm:min-h-[420px] md:rounded-[36px]">
            <Image
              src="/images/salon/storefront-night.jpg"
              alt="Divine Paris Unisex Salon storefront"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="rounded-[28px] border border-gold/15 bg-ivory p-5 sm:rounded-[36px] sm:p-8 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">Visit the salon</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-5xl">Shaniwar Peth, Satara</h2>
            <p className="mt-5 text-sm leading-7 text-muted">{salon.address}</p>
            <div className="mt-6 space-y-2 text-sm text-ink">
              <p>{salon.hours}</p>
              <p>{salon.phone}</p>
              <p>Instagram @divineparissalon</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton className="rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory">
                WhatsApp booking
              </BookButton>
              <a
                href={salon.maps}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/15 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-4xl px-4 md:mt-16 md:px-8">
          <h3 className="font-display text-4xl">Questions, answered.</h3>
          <div className="mt-6 space-y-3">
            {faqs.map((faq, index) => (
              <button
                key={faq.q}
                onClick={() => setOpenFaq(index)}
                className="w-full rounded-2xl border border-gold/15 bg-ivory px-5 py-4 text-left"
              >
                <p className="font-medium">{faq.q}</p>
                {openFaq === index ? (
                  <p className="mt-2 text-sm leading-7 text-muted">{faq.a}</p>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
