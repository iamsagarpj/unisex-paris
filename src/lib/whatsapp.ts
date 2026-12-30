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

const cardRule = "──────────────";

function cardField(label: string, value: string) {
  return [`*${label}*`, value];
}

export function buildWhatsAppMessage(details: BookingDetails) {
  const timeLabel =
    details.time && details.time in bookingTimeLabels
      ? bookingTimeLabels[details.time as keyof typeof bookingTimeLabels]
      : details.time || "Flexible";

  const lines = [
    `*${salon.name.toUpperCase()}*`,
    "_Unisex Salon & Academy · Satara_",
    "",
    cardRule,
    "*Appointment card*",
    cardRule,
    "",
    ...cardField("Name", details.name),
    "",
    ...cardField("Mobile", details.phone),
    "",
    ...cardField("Service", details.service),
    "",
    ...cardField("Preferred date", details.date || "Flexible"),
    "",
    ...cardField("Preferred time", timeLabel),
  ];

  if (details.note.trim()) {
    lines.push("", ...cardField("Note", details.note.trim()));
  }

  lines.push(
    "",
    cardRule,
    "Please confirm the available slot.",
    "Thank you.",
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(details: BookingDetails) {
  return `${salon.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(details))}`;
}
