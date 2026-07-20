import { APP_NAME, CONTACT_INFO, SOCIAL_LINKS } from "@/constants";
import { BRAND_ASSETS } from "@/constants/brand-assets";
import { env } from "@/lib/env";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: APP_NAME,
    url: env.appUrl,
    logo: `${env.appUrl}${BRAND_ASSETS.logoDark}`,
    image: `${env.appUrl}${BRAND_ASSETS.ogImage}`,
    description: CONTACT_INFO.tagline,
    telephone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    areaServed: "North India",
    hasMap: CONTACT_INFO.mapsHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: "KB Tower F-465, 2nd Floor, Phase 8B, Industrial Area",
      addressLocality: "Mohali",
      addressCountry: "IN",
    },
    sameAs: SOCIAL_LINKS.map((item) => item.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.phone,
        email: CONTACT_INFO.email,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
