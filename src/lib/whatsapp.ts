import { salon } from "@/lib/content";

export const bookingServices = [
  "Haircut & Styling",
  "Hair Colour / Highlights",
  "Keratin / Nanoplastia / Smoothing",
  "Bridal Makeup",
  "Engagement / Party Makeup",
  "Facial / Skin",
  "Nails & Beauty",
  "Men's Grooming",
  "Hair Dressing Diploma",
  "Other / Consultation",
] as const;

export const bookingTimes = ["Morning", "Afternoon", "Evening"] as const;

const bookingTimeLabels: Record<(typeof bookingTimes)[number], string> = {
  Morning: "Morning (10 AM – 1 PM)",
  Afternoon: "Afternoon (1 PM – 5 PM)",
  Evening: "Evening (5 PM – 9 PM)",
};

export type BookingDetails = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  note: string;
};

export function buildWhatsAppMessage(details: BookingDetails) {
  const lines = [
    `Hello ${salon.fullName},`,
    "",
    "I would like to book an appointment.",
    "",
    "Customer details",
    `Name: ${details.name}`,
    `Mobile: ${details.phone}`,
    `Service: ${details.service}`,
    `Preferred date: ${details.date || "Flexible"}`,
    `Preferred time: ${
      details.time && details.time in bookingTimeLabels
        ? bookingTimeLabels[details.time as keyof typeof bookingTimeLabels]
        : details.time || "Flexible"
    }`,
  ];

  if (details.note.trim()) {
    lines.push(`Note: ${details.note.trim()}`);
  }

  lines.push("", "Please confirm the available slot. Thank you.");
  return lines.join("\n");
}

export function buildWhatsAppUrl(details: BookingDetails) {
  return `${salon.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(details))}`;
}
