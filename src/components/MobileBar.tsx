import BookButton from "@/components/BookButton";
import { salon } from "@/lib/content";
import { MessageCircle, Phone } from "lucide-react";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 w-full max-w-full border-t border-gold/20 bg-cream/95 px-3 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={salon.phoneHref}
          className="flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-ivory px-3 py-3 text-[11px] uppercase tracking-[0.16em] text-ink"
        >
          <Phone size={14} />
          Call
        </a>
        <BookButton className="flex items-center justify-center gap-2 rounded-full bg-ink px-3 py-3 text-[11px] uppercase tracking-[0.16em] text-ivory">
          <MessageCircle size={14} />
          WhatsApp
        </BookButton>
        <a
          href="#visit"
          className="flex items-center justify-center rounded-full bg-gold px-3 py-3 text-[11px] uppercase tracking-[0.16em] text-ink"
        >
          Visit
        </a>
      </div>
    </div>
  );
}
