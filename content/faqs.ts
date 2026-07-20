import type { FaqItem } from "@/content/types";

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    category: "Booking",
    question: "How do I book a taxi with TripMate Travels?",
    answer:
      "Share your trip type, pickup point, destination, date, and preferred vehicle. You can start from our booking page or contact us on phone/WhatsApp for immediate assistance. We confirm availability and fare before you travel.",
  },
  {
    id: "faq-2",
    category: "Pricing",
    question: "Are tolls, parking, and state taxes included in the fare?",
    answer:
      "Base fare typically covers the vehicle and chauffeur for the selected package. Tolls, parking, and certain state taxes may be additional depending on the route. We clarify inclusions before confirmation so there are no surprises.",
  },
  {
    id: "faq-3",
    category: "Vehicles",
    question: "Which vehicle should I choose for a family hill trip?",
    answer:
      "For most families, a Toyota Innova Crysta, Maruti Ertiga, or spacious SUV is ideal for hill and outstation routes because of comfort and luggage capacity. For lighter city or airport travel, a Maruti Dzire or Sedan is usually the better fit.",
  },
  {
    id: "faq-4",
    category: "Safety",
    question: "Are TripMate drivers verified?",
    answer:
      "Yes. We work with professional chauffeurs who are route-experienced and expected to follow safe driving practices, especially on night and mountain journeys.",
  },
  {
    id: "faq-5",
    category: "Airport",
    question: "Do you monitor flight delays for airport pickups?",
    answer:
      "For airport transfers, we plan a buffer around your landing window. Share your flight details while booking so the chauffeur can adjust for common delay patterns.",
  },
  {
    id: "faq-6",
    category: "Payment",
    question: "What payment options are available?",
    answer:
      "You can pay through secure online payment options at confirmation, or as guided by our support team for corporate and custom packages. GST invoices can be arranged for eligible bookings.",
  },
  {
    id: "faq-7",
    category: "Booking",
    question: "Can I modify or cancel my booking?",
    answer:
      "Modifications depend on vehicle availability and how close you are to the trip start time. Contact support as early as possible—we will share the applicable options clearly.",
  },
  {
    id: "faq-8",
    category: "Tours",
    question: "Do tour packages include hotel stays?",
    answer:
      "Our core strength is chauffeur-driven transport and itinerary pacing. Hotel stays can be coordinated as part of a custom package on request, or you may book hotels separately while we handle the road logistics.",
  },
];

export const faqCategories = ["All", "Booking", "Pricing", "Vehicles", "Safety", "Airport", "Payment", "Tours"];
