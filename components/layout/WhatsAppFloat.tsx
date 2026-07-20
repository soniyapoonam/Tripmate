import { MessageCircle } from "lucide-react";

import { CONTACT_INFO } from "@/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={CONTACT_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-large transition-ui hover:scale-105 hover:shadow-glow md:right-8 md:bottom-8"
    >
      <MessageCircle className="size-7" aria-hidden />
    </a>
  );
}
