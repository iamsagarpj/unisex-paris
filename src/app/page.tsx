import BookButton from "@/components/BookButton";
import BookingProvider from "@/components/BookingProvider";
import BridalAcademy from "@/components/BridalAcademy";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LookStrip from "@/components/LookStrip";
import MobileBar from "@/components/MobileBar";
import Navbar from "@/components/Navbar";
import Offerings from "@/components/Offerings";
import SalonSpace from "@/components/SalonSpace";
import Services from "@/components/Services";
import Visit from "@/components/Visit";
import WorkGallery from "@/components/WorkGallery";

const marquee = [
  "Unisex Salon",
  "Hair Colour",
  "Keratin",
  "Nanoplastia",
  "Bridal Makeup",
  "Facials",
  "Nails",
  "Academy",
];

export default function Home() {
  return (
    <BookingProvider>
      <Navbar />
      <Hero />
      <div className="clip-x md:hidden">
        <LookStrip />
      </div>
      <div className="clip-x overflow-hidden border-y border-gold/15 bg-ivory py-3 sm:py-4">
        <div className="marquee gap-8 text-[10px] uppercase tracking-[0.32em] text-gold-deep sm:gap-10 sm:text-[11px] sm:tracking-[0.38em]">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={`${item}-${index}`} className="px-4 sm:px-6">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="clip-x hidden md:block">
        <LookStrip />
      </div>
      <Offerings />
      <SalonSpace />
      <WorkGallery />
      <Services />
      <BridalAcademy />
      <Visit />
      <Footer />
      <MobileBar />
      <BookButton
        ariaLabel="WhatsApp booking"
        className="fixed bottom-5 right-5 z-50 hidden rounded-full bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory shadow-lg md:inline-flex"
      >
        WhatsApp
      </BookButton>
    </BookingProvider>
  );
}
