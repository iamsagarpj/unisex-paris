"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export default function ImageRail({
  children,
  autoPlay = true,
}: {
  children: ReactNode;
  autoPlay?: boolean;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const items = Children.toArray(children);

  const updateMetrics = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgress(max <= 0 ? 0 : rail.scrollLeft / max);

    const cards = [...rail.querySelectorAll<HTMLElement>("[data-rail-card]")];
    if (!cards.length) return;
    const center = rail.scrollLeft + rail.clientWidth / 2;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const next = Math.abs(cardCenter - center);
      if (next < distance) {
        distance = next;
        closest = index;
      }
    });
    setActive(closest);
  };

  const scrollByCard = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-rail-card]");
    const amount = (card?.offsetWidth ?? 280) + 14;
    rail.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateMetrics();
    rail.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics);
    return () => {
      rail.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
    };
  }, [items.length]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    const timer = window.setInterval(() => {
      const rail = railRef.current;
      if (!rail) return;
      const max = rail.scrollWidth - rail.clientWidth;
      if (max <= 0) return;
      if (rail.scrollLeft >= max - 8) {
        rail.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollByCard(1);
      }
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, items.length]);

  return (
    <div
      className="min-w-0 max-w-full overflow-x-clip"
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => window.setTimeout(() => setPaused(false), 2800)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
          Swipe the looks
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous images"
            onClick={() => scrollByCard(-1)}
            className="rounded-full border border-gold/30 bg-cream p-2 text-ink"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next images"
            onClick={() => scrollByCard(1)}
            className="rounded-full border border-gold/30 bg-cream p-2 text-ink"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="rail-progress mb-3" aria-hidden="true">
        <span style={{ width: `${Math.max(12, progress * 100)}%` }} />
      </div>

      <div ref={railRef} className="rail">
        {items.map((child, index) => (
          <div
            key={index}
            data-rail-card
            className={`rail-card ${index === active ? "is-active" : "is-idle"}`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
