import BookButton from "@/components/BookButton";
import { academyModules } from "@/lib/content";
import Image from "next/image";
import Reveal from "./Reveal";

export default function BridalAcademy() {
  return (
    <>
      <section id="bridal" className="section-pad bg-ink text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 md:grid-cols-2 md:gap-12 md:px-8">
          <div className="grid grid-cols-2 gap-4">
            <Reveal className="col-span-2">
              <div className="relative h-[320px] overflow-hidden rounded-[28px] sm:h-[420px] md:h-[520px] md:rounded-[32px]">
                <Image
                  src="/images/work/bridal-nath.jpg"
                  alt="Maharashtrian bridal makeup at Divine Paris"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-[center_15%]"
                />
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="relative h-48 overflow-hidden rounded-[24px]">
                <Image
                  src="/images/work/bridal-maroon.jpg"
                  alt="Paithani bridal look by Divine Paris"
                  fill
                  sizes="25vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="relative h-48 overflow-hidden rounded-[24px]">
                <Image
                  src="/images/work/soft-glam-curls.jpg"
                  alt="Occasion hair styling at Divine Paris"
                  fill
                  sizes="25vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.38em] text-gold">Bridal & occasion</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Bridal artistry from the salon floor.</h2>
            <p className="mt-5 text-base leading-8 text-ivory/75">
              Maharashtrian bridal makeup, engagement glam, bridal hair, and groom grooming —
              planned in consultation so the look stays luminous in person and on camera.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {["Bridal Hair", "Bridal Makeup", "Party Glam", "Groom Styling"].map((item) => (
                <div key={item} className="rounded-2xl border border-gold/25 px-3 py-4 font-display text-xl sm:px-4 sm:py-5 sm:text-2xl">
                  {item}
                </div>
              ))}
            </div>
            <BookButton
              service="Bridal Makeup"
              className="mt-8 inline-flex rounded-full bg-gold px-7 py-3 text-[11px] uppercase tracking-[0.24em] text-ink"
            >
              Book a bridal consultation
            </BookButton>
          </Reveal>
        </div>
      </section>

      <section id="academy" className="section-pad bg-cream">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[40px] border border-gold/20 bg-ivory">
              <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-[260px] sm:min-h-[360px]">
                  <Image
                    src="/images/work/colour-session.jpg"
                    alt="Live salon training and colour work at Divine Paris"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-12">
                  <p className="text-[11px] uppercase tracking-[0.38em] text-gold-deep">Hair & Skin Academy</p>
                  <h2 className="mt-3 font-display text-4xl leading-none md:text-5xl">Professional Hair Dressing Diploma</h2>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    A 3-month, career-focused programme with theory, practical salon work, and live
                    model training in Satara. Learn cutting, colour, keratin, nanoplastia, and client care.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {academyModules.map((module) => (
                      <span
                        key={module}
                        className="rounded-full border border-gold/25 px-3 py-1 text-xs text-muted"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                  <BookButton
                    service="Hair Dressing Diploma"
                    className="mt-8 inline-flex rounded-full border border-ink/15 px-7 py-3 text-[11px] uppercase tracking-[0.24em] text-ink"
                  >
                    Enquire about admission
                  </BookButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
