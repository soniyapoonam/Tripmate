import { ROUTES } from "@/constants/routes";

export interface NavLinkItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavLinkItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Fleet", href: ROUTES.fleet },
  { label: "Destinations", href: ROUTES.destinations },
  { label: "Tours", href: ROUTES.tours },
  { label: "Blog", href: ROUTES.blog },
  { label: "Contact", href: ROUTES.contact },
];

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  { label: "Our Fleet", href: ROUTES.fleet },
  { label: "Tour Packages", href: ROUTES.tours },
  { label: "FAQs", href: ROUTES.faq },
  { label: "Blog", href: ROUTES.blog },
  { label: "Contact", href: ROUTES.contact },
];

export const FOOTER_SERVICE_LINKS: NavLinkItem[] = [
  { label: "One Way Taxi", href: `${ROUTES.services}/one-way-taxi` },
  { label: "Round Trip", href: `${ROUTES.services}/round-trip` },
  { label: "Airport Transfer", href: `${ROUTES.services}/airport-transfer` },
  { label: "Corporate Taxi", href: `${ROUTES.services}/corporate-taxi` },
  { label: "Outstation Taxi", href: `${ROUTES.services}/outstation-taxi` },
  { label: "Local Taxi", href: `${ROUTES.services}/local-taxi` },
];

export const FOOTER_DESTINATION_LINKS: NavLinkItem[] = [
  { label: "Shimla", href: `${ROUTES.destinations}/shimla` },
  { label: "Manali", href: `${ROUTES.destinations}/manali` },
  { label: "Jaipur", href: `${ROUTES.destinations}/jaipur` },
  { label: "Agra", href: `${ROUTES.destinations}/agra` },
  { label: "Rishikesh", href: `${ROUTES.destinations}/rishikesh` },
  { label: "Chandigarh", href: `${ROUTES.destinations}/chandigarh` },
];

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/TripMate+Travels+%7C+One+Way+Taxi+Mohali,+Chandigarh+%7C+OutStation+Tour+Taxi/@30.6971953,76.5349485,12z/data=!4m7!3m6!1s0x390feffe6aaedca9:0x7cbf536aa2909715!8m2!3d30.6971953!4d76.6873838!15sChB0cmlwbWF0ZSB0cmF2ZWxzkgEMdGF4aV9zZXJ2aWNl4AEA!16s%2Fg%2F11vzqlxtqm?entry=tts&g_ep=EgoyMDI0MDYxOS4xKgBIAVAD";

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/tripmatetravels.in",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/tripmate.travels/",
  },
  {
    label: "Google",
    href: GOOGLE_MAPS_URL,
  },
] as const;

export const CONTACT_INFO = {
  phone: "+91-78369-78469",
  phoneHref: "tel:+917836978469",
  whatsapp: "+91-78369-78469",
  whatsappHref: "https://wa.me/917836978469",
  email: "info@tripmatetravels.in",
  emailHref: "mailto:info@tripmatetravels.in",
  tagline: "Top-Notch Taxi Service in North India",
  address: "KB Tower F-465, 2nd Floor, Phase 8B, Industrial Area, Mohali, India",
  addressLines: [
    "KB Tower F-465, 2nd Floor, Phase 8B,",
    "Industrial Area, Mohali,",
    "India",
  ],
  mapsHref: GOOGLE_MAPS_URL,
  mapsEmbedHref:
    "https://www.google.com/maps?q=30.6971953,76.6873838&z=14&output=embed",
} as const;
