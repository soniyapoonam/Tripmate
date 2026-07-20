import type { StatItem } from "@/content/types";

export const stats: StatItem[] = [
  { id: "s1", value: 12000, suffix: "+", label: "Happy Travelers" },
  { id: "s2", value: 8500, suffix: "+", label: "Completed Trips" },
  { id: "s3", value: 40, suffix: "+", label: "Cities Covered" },
  { id: "s4", value: 24, suffix: "/7", label: "Support Availability" },
];

export const whyChoose = [
  {
    id: "w1",
    title: "24×7 Support",
    description: "Real humans on call and WhatsApp when plans change at the last minute.",
    icon: "Headset",
  },
  {
    id: "w2",
    title: "Verified Drivers",
    description: "Professional chauffeurs trained for city, airport, and highway etiquette.",
    icon: "BadgeCheck",
  },
  {
    id: "w3",
    title: "Transparent Pricing",
    description: "Clear estimates before you confirm—no awkward fare debates later.",
    icon: "Receipt",
  },
  {
    id: "w4",
    title: "GPS Enabled Travel",
    description: "Live route awareness and smarter ETAs for time-sensitive journeys.",
    icon: "Navigation",
  },
  {
    id: "w5",
    title: "Clean Premium Fleet",
    description: "From Maruti Dzire and Ertiga to Toyota Innova Crysta, Sedan, and SUV—maintained for comfort.",
    icon: "Car",
  },
  {
    id: "w6",
    title: "Safe Journey Focus",
    description: "Night-travel readiness, responsible pacing, and passenger-first decisions.",
    icon: "ShieldCheck",
  },
] as const;

export const trendingRoutes = [
  {
    id: "r1",
    pickup: "Chandigarh",
    destination: "Delhi",
    distance: "250 km",
    fareFrom: "₹3,499",
    slug: "chandigarh-to-delhi",
  },
  {
    id: "r2",
    pickup: "Delhi",
    destination: "Chandigarh",
    distance: "250 km",
    fareFrom: "₹3,499",
    slug: "delhi-to-chandigarh",
  },
  {
    id: "r3",
    pickup: "Chandigarh",
    destination: "Shimla",
    distance: "115 km",
    fareFrom: "₹2,499",
    slug: "chandigarh-to-shimla",
  },
  {
    id: "r4",
    pickup: "Chandigarh",
    destination: "Amritsar",
    distance: "230 km",
    fareFrom: "₹3,299",
    slug: "chandigarh-to-amritsar",
  },
  {
    id: "r5",
    pickup: "Chandigarh",
    destination: "Ludhiana",
    distance: "100 km",
    fareFrom: "₹1,999",
    slug: "chandigarh-to-ludhiana",
  },
  {
    id: "r6",
    pickup: "Chandigarh",
    destination: "Dharamshala",
    distance: "250 km",
    fareFrom: "₹4,499",
    slug: "chandigarh-to-dharamshala",
  },
  {
    id: "r7",
    pickup: "Chandigarh",
    destination: "Manali",
    distance: "310 km",
    fareFrom: "₹5,999",
    slug: "chandigarh-to-manali",
  },
] as const;
