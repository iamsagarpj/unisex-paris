export const salon = {
  name: "Divine Paris",
  fullName: "Divine Paris Unisex Salon & Academy",
  tagline: "Hair, skin, makeup, and bridal artistry in Satara",
  phone: "+91 89838 56296",
  phoneHref: "tel:+918983856296",
  whatsapp: "https://wa.me/918983856296",
  instagram: "https://www.instagram.com/divineparissalon/",
  maps: "https://www.google.com/maps/place/Divine+Paris+Unisex+Salon/@17.6856904,73.9931452,17z",
  address:
    "628, Shop No. 3, Albshir Complex, 501 Pati, Maruti Mandir Road, near Hotel Laxmi, Shaniwar Peth, Satara, Maharashtra 415002",
  hours: "Daily 10:00 AM – 9:00 PM",
  rating: "4.9",
  reviews: "337+",
  photos: "1,099",
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#salon", label: "Salon" },
  { href: "#bridal", label: "Bridal" },
  { href: "#academy", label: "Academy" },
  { href: "#visit", label: "Visit" },
];

export const offerings = [
  {
    title: "Hair Couture",
    copy: "Cuts, colour, balayage, and styling planned around your hair and the occasion.",
    image: "/images/work/highlights-waves.jpg",
    href: "#services",
  },
  {
    title: "Smooth & Repair",
    copy: "Keratin, nanoplastia, botox, and smoothing rituals for polished, manageable hair.",
    image: "/images/work/keratin-straight.jpg",
    href: "#services",
  },
  {
    title: "Bridal Makeup",
    copy: "Maharashtrian bridal looks, engagement glam, and long-wear makeup for the photographs.",
    image: "/images/work/bridal-nath.jpg",
    href: "#bridal",
  },
  {
    title: "Skin & Glow",
    copy: "Facials, hydra facials, de-tan, and glow treatments prepared around your calendar.",
    image: "/images/salon/interior.jpg",
    href: "#services",
  },
  {
    title: "Nails & Beauty",
    copy: "Manicure, pedicure, nail care, waxing, and finishing beauty services.",
    image: "/images/work/soft-glam-curls.jpg",
    href: "#services",
  },
  {
    title: "Hair Academy",
    copy: "A 3-month Hair Dressing Diploma with live model practice in the salon.",
    image: "/images/work/colour-session.jpg",
    href: "#academy",
  },
];

export const salonWork = [
  {
    src: "/images/work/bridal-nath.jpg",
    title: "Maharashtrian Bridal",
    category: "Bridal",
    copy: "Traditional nath, jewellery-ready makeup, and a composed bridal finish from the salon floor.",
  },
  {
    src: "/images/work/bridal-maroon.jpg",
    title: "Paithani Bridal",
    category: "Bridal",
    copy: "A full bridal sitting with makeup, hair, and draping planned for the wedding photographs.",
  },
  {
    src: "/images/work/highlights-waves.jpg",
    title: "Lived-in Highlights",
    category: "Colour",
    copy: "Soft dimension and waves finished for everyday wear and occasion styling.",
  },
  {
    src: "/images/work/chocolate-curls.jpg",
    title: "Chocolate Curls",
    category: "Colour",
    copy: "Rich chocolate colour with a glossy curl finish from Divine Paris, Satara.",
  },
  {
    src: "/images/work/wine-curls.jpg",
    title: "Wine Colour & Curls",
    category: "Colour",
    copy: "A deep wine tone with defined curls, posted from the salon’s own client work.",
  },
  {
    src: "/images/work/copper-ombre.jpg",
    title: "Copper Ombre",
    category: "Colour",
    copy: "Warm copper melt with movement through the lengths.",
  },
  {
    src: "/images/work/keratin-straight.jpg",
    title: "Keratin Smooth Finish",
    category: "Treatment",
    copy: "A sleek, humidity-resistant finish after a professional smoothing ritual.",
  },
  {
    src: "/images/work/honey-waves.jpg",
    title: "Honey Waves",
    category: "Hair",
    copy: "Honey-toned waves with shine and bounce after colour and styling.",
  },
  {
    src: "/images/work/caramel-waves.jpg",
    title: "Caramel Waves",
    category: "Hair",
    copy: "Caramel dimension and a polished wave set from the salon.",
  },
  {
    src: "/images/work/espresso-curls.jpg",
    title: "Espresso Curls",
    category: "Hair",
    copy: "Deep espresso colour with a defined curl finish.",
  },
  {
    src: "/images/work/mocha-waves.jpg",
    title: "Mocha Waves",
    category: "Hair",
    copy: "Mocha ribbons through the lengths with a soft salon wave.",
  },
  {
    src: "/images/work/burgundy-bob.jpg",
    title: "Burgundy Bob",
    category: "Colour",
    copy: "A rich burgundy colour on a shorter cut, finished in the salon.",
  },
  {
    src: "/images/work/chocolate-soft-waves.jpg",
    title: "Soft Chocolate Waves",
    category: "Hair",
    copy: "Glossy chocolate lengths with a relaxed wave, from the salon Instagram.",
  },
  {
    src: "/images/work/soft-glam-curls.jpg",
    title: "Occasion Styling",
    category: "Hair",
    copy: "Soft glam curls for festive days, portraits, and celebrations.",
  },
  {
    src: "/images/work/ribbon-curls.jpg",
    title: "Ribbon Curls",
    category: "Hair",
    copy: "Defined ribbon curls with a clean salon finish.",
  },
  {
    src: "/images/work/colour-session.jpg",
    title: "In-Salon Colour Work",
    category: "Salon",
    copy: "A live colour sitting inside Divine Paris, with the stylist finishing the look.",
  },
];

export const workFilters = ["All", "Bridal", "Colour", "Hair", "Treatment", "Salon"] as const;

export const serviceGroups = [
  {
    title: "Hair Couture",
    image: "/images/work/highlights-waves.jpg",
    items: [
      "Haircut & Styling",
      "Hair Spa",
      "Global Colour",
      "Highlights & Balayage",
      "Colour Correction",
      "Men's Cut & Beard",
    ],
  },
  {
    title: "Smooth & Repair",
    image: "/images/work/keratin-straight.jpg",
    items: [
      "Nanoplastia",
      "Hair Botox",
      "Keratin Treatment",
      "Protein Treatment",
      "Smoothening",
      "Rebonding",
    ],
  },
  {
    title: "Bridal Makeup",
    image: "/images/work/bridal-nath.jpg",
    items: [
      "Bridal Makeup",
      "Engagement Makeup",
      "Maharashtrian Look",
      "Bridal Hair",
      "Party Makeup",
      "Groom Makeup",
    ],
  },
  {
    title: "Skin, Nails & Beauty",
    image: "/images/salon/interior.jpg",
    items: [
      "Signature Facial",
      "Hydra Facial",
      "De-Tan Facial",
      "Manicure & Pedicure",
      "Waxing & Threading",
      "Cleanup & Glow",
    ],
  },
];

export const treatments = [
  {
    name: "Consultation First",
    copy: "Every colour, bridal, and smoothing plan starts with a sitting to match hair, skin, and the occasion.",
  },
  {
    name: "Couture Colour",
    copy: "Lived-in highlights, global colour, and full transformations finished for real salon clients.",
  },
  {
    name: "Keratin & Nanoplastia",
    copy: "Smoothing rituals for polished, humidity-resistant hair with lasting control and shine.",
  },
  {
    name: "Unisex Grooming",
    copy: "Cuts, beard styling, facials, and beauty services for women and men in one Satara salon.",
  },
];

export const academyModules = [
  "Hair & Scalp Science",
  "Professional Cutting",
  "Blow Dry & Styling",
  "Colour Theory",
  "Highlights & Global Colour",
  "Keratin, Nanoplastia & Botox",
  "Smoothening & Rebonding",
  "Client Consultation",
  "Salon Hygiene Standards",
  "Live Model Practice",
];

export const reviews = [
  {
    name: "Pallavi Pawar",
    quote:
      "Amazing service and very professional staff, especially Pratiksha mam — so kind and perfect for the service.",
  },
  {
    name: "Amol Doshi",
    quote:
      "As the name suggests, it was a Divine experience. A must visit if you want luxurious relaxation.",
  },
  {
    name: "Ashwini Chavan",
    quote:
      "Great haircut and amazing service. The stylist understood exactly what I wanted, and the result was perfect.",
  },
  {
    name: "Dipali Shinde",
    quote:
      "I did a facial here. Highly skilled team, great atmosphere, and I was very pleased with the results.",
  },
  {
    name: "Akshay Malusare",
    quote: "Kunal does the best haircuts.",
  },
  {
    name: "Shikhar S.",
    quote:
      "Very professional experience. Loved the service. Ambience and feel of the salon is excellent.",
  },
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Call or WhatsApp +91 89838 56296. Bridal, colour, and smoothing services are best reserved in advance so the look and timing can be planned properly.",
  },
  {
    q: "Do you offer consultations?",
    a: "Yes. Complimentary consultations are available for bridal artistry, advanced colour, and smoothing treatments so the plan matches the occasion, skin, and hair.",
  },
  {
    q: "Is the salon unisex?",
    a: "Yes. Divine Paris is a unisex salon for hair, skin, makeup, nails, and grooming.",
  },
  {
    q: "What is the Hair Dressing Diploma?",
    a: "A 3-month theory and practical programme at Divine Paris Hair & Skin Academy in Satara, with live model training and a certificate on completion.",
  },
];
