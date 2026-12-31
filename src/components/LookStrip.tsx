import { salonWork } from "@/lib/content";
import Image from "next/image";

export default function LookStrip() {
  const looks = [...salonWork, ...salonWork];

  return (
    <section className="clip-x overflow-hidden border-y border-gold/15 bg-ink py-3 md:py-4">
      <div className="image-strip">
        {looks.map((look, index) => (
          <figure
            key={`${look.src}-${index}`}
            className="relative h-36 w-28 shrink-0 overflow-hidden rounded-2xl md:h-36 md:w-28"
          >
            <Image
              src={look.src}
              alt={look.title}
              fill
              sizes="112px"
              className="object-cover"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
