/**
 * Central content configuration for Reading Sphere Abhyasika.
 *
 * Update the details here (address, phone numbers, hours, facilities and
 * gallery images) and the whole website stays in sync.
 */

const addressLines = [
  "Geeta Alankar Building",
  "Devkupa Mauli",
  "Near HP Petrol Pump",
  "Dehu Phata, Alandi-Pune Road",
  "Alandi, Maharashtra, India",
];

const addressQuery = `Reading Sphere Abhyasika, ${addressLines.join(", ")}`;

export const site = {
  name: "Reading Sphere Abhyasika",
  shortName: "Reading Sphere",
  tagline: "Focus • Learn • Succeed",
  marathiTagline:
    "शांत, स्वच्छ आणि अभ्यासासाठी अनुकूल वातावरणात तुमच्या उज्ज्वल भविष्याची तयारी करा.",
  description:
    "A peaceful, modern self-study library in Alandi, Pune with individual study desks, high-speed Wi-Fi, CCTV security and daily opening hours from 6 AM to 11 PM.",
  address: {
    lines: addressLines,
    // Replace VITE_MAP_QUERY in .env to point the map at a more precise
    // location once you have a verified Google Maps listing.
    query: import.meta.env.VITE_MAP_QUERY?.trim() || addressQuery,
  },
  hours: {
    open: "6:00 AM",
    close: "11:00 PM",
    days: "7 Days a Week",
    label: "6:00 AM – 11:00 PM",
    note: "Open every day of the week, including Sundays.",
  },
  phones: [
    { display: "7066205595", tel: "+917066205595", whatsapp: "917066205595" },
    { display: "7219228185", tel: "+917219228185", whatsapp: "917219228185" },
  ],
  whatsappMessage:
    "Hello Reading Sphere Abhyasika, I would like to know more about admission and seat availability.",
};

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  site.address.query,
)}&output=embed`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  site.address.query,
)}`;

export function whatsappUrl(message = site.whatsappMessage) {
  return `https://wa.me/${site.phones[0].whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export const heroHighlights = [
  "Individual study desks",
  "High-speed Wi-Fi",
  "CCTV secured",
  "Open 6 AM – 11 PM",
];

export const aboutHighlights = [
  {
    icon: "VolumeX",
    title: "Peaceful study environment",
    text: "A quiet, clean space with minimal distractions so you can stay in flow.",
  },
  {
    icon: "Armchair",
    title: "Dedicated individual spaces",
    text: "Your own desk, light and charging point — ready whenever you arrive.",
  },
  {
    icon: "Sparkles",
    title: "Comfortable facilities",
    text: "Air-cooled seating, filtered water and everyday conveniences taken care of.",
  },
  {
    icon: "ShieldCheck",
    title: "Safe & student-friendly",
    text: "CCTV-monitored premises and a welcoming atmosphere for every student.",
  },
];

export const facilities = [
  {
    icon: "VolumeX",
    title: "Peaceful Environment",
    text: "Quiet and clean surroundings with minimal outside noise, ideal for focused study.",
  },
  {
    icon: "Wifi",
    title: "High-Speed Wi-Fi",
    text: "Reliable internet connectivity for online learning and educational resources.",
  },
  {
    icon: "Cctv",
    title: "CCTV Security",
    text: "CCTV surveillance for a safer and more secure study environment.",
  },
  {
    icon: "LampDesk",
    title: "Individual Desk Lighting",
    text: "Every student gets a separate desk light with an individual ON/OFF switch.",
  },
  {
    icon: "PlugZap",
    title: "Charging Point",
    text: "A dedicated electrical socket at each study desk for phones and laptops.",
  },
  {
    icon: "AirVent",
    title: "AC / Fan Facilities",
    text: "Comfortable seating with fans and air-conditioning facilities.",
  },
  {
    icon: "Droplets",
    title: "Clean Drinking Water",
    text: "Filtered and purified drinking water available throughout the day.",
  },
  {
    icon: "Bath",
    title: "Separate Washrooms",
    text: "Separate toilet and bathroom facilities for boys and girls.",
  },
  {
    icon: "Lightbulb",
    title: "Good Lighting",
    text: "Proper, well-planned lighting across the entire study area.",
  },
  {
    icon: "Newspaper",
    title: "Daily Newspaper",
    text: "Access to daily newspapers to keep up with current affairs.",
  },
  {
    icon: "CircleParking",
    title: "Parking Facility",
    text: "Convenient parking space for students visiting the library.",
  },
];

export const gallery = [
  {
    src: "/images/gallery-interior.jpg",
    alt: "Wide view of the Reading Sphere study hall with rows of individual desks",
    caption: "Library interior",
    span: "wide",
  },
  {
    src: "/images/gallery-desks.jpg",
    alt: "Individual study desks with privacy partitions at Reading Sphere",
    caption: "Individual study desks",
    span: "tall",
  },
  {
    src: "/images/gallery-lighting.jpg",
    alt: "Warm desk lighting over open books in the study area",
    caption: "Lighting & seating",
    span: "normal",
  },
  {
    src: "/images/gallery-reading.jpg",
    alt: "A student reading and taking notes in a quiet study environment",
    caption: "Reading & study environment",
    span: "wide",
  },
  {
    src: "/images/gallery-lounge.jpg",
    alt: "Comfortable lounge seating inside the library",
    caption: "Comfortable break area",
    span: "normal",
  },
  {
    src: "/images/gallery-shelves.jpg",
    alt: "Books and study resources arranged along the library shelves",
    caption: "Overall library atmosphere",
    span: "normal",
  },
];

export const admissionSteps = [
  {
    title: "Send an enquiry",
    text: "Share your name and mobile number — or simply call or WhatsApp us.",
  },
  {
    title: "Visit the library",
    text: "See the study hall, choose a comfortable seat and ask us anything.",
  },
  {
    title: "Start studying",
    text: "Complete your admission, settle in and make the space your own.",
  },
];
