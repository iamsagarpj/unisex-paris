"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const cleanup = () => {
      observer.disconnect();
      window.removeEventListener("scroll", showIfNear);
      window.removeEventListener("resize", showIfNear);
    };

    const showIfNear = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
        setVisible(true);
        cleanup();
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          cleanup();
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" },
    );

    if (showIfNear()) return;

    observer.observe(node);
    window.addEventListener("scroll", showIfNear, { passive: true });
    window.addEventListener("resize", showIfNear);
    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
