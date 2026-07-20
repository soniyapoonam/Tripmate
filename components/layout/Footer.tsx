import Link from "next/link";
import {
  BadgeCheck,
  CreditCard,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import {
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
} from "@/components/shared/SocialIcons";
import { Container } from "@/components/ui/Container";
import { BookNowLink } from "@/features/booking/BookNowLink";
import {
  APP_NAME,
  CONTACT_INFO,
  FOOTER_SERVICE_LINKS,
  SOCIAL_LINKS,
} from "@/constants";
import { ROUTES } from "@/constants/routes";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold tracking-[0.14em] text-white uppercase">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-center text-sm text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-primary"
            >
              <span className="mr-0 h-px w-0 bg-primary transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ label }: { label: string }) {
  if (label === "Facebook") return <FacebookIcon className="size-4" />;
  if (label === "Instagram") return <InstagramIcon className="size-4" />;
  return <GoogleIcon className="size-4" />;
}

const trustBadges = [
  { label: "Verified Drivers", icon: BadgeCheck },
  { label: "Secure Payments", icon: ShieldCheck },
  { label: "24/7 Support", icon: Headphones },
];

const paymentLabels = ["UPI", "Cards", "NetBanking", "Wallets"];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(238,86,11,.22), transparent 35%), radial-gradient(circle at 90% 80%, rgba(238,86,11,.12), transparent 40%)",
        }}
        aria-hidden
      />

      <Container className="relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo inverted className="mb-5" />
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/70">
              {CONTACT_INFO.tagline}. Premium chauffeur-driven travel across North India with
              transparent pricing, clean vehicles, and support that stays with you.
            </p>
            <div className="mb-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex size-11 items-center justify-center rounded-[14px] border border-white/12 bg-white/[0.03] text-white transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:shadow-glow"
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-5">
            <FooterColumn title="Services" links={FOOTER_SERVICE_LINKS} />
            <div>
              <h3 className="mb-5 text-sm font-semibold tracking-[0.14em] text-white uppercase">
                Contact Information
              </h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-primary"
                  >
                    <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-primary"
                  >
                    <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 transition-colors duration-300 hover:text-primary"
                  >
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>
                      {CONTACT_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-semibold tracking-[0.14em] text-white uppercase">
              Newsletter
            </h3>
            <p className="mb-4 text-sm text-white/65">
              Travel tips, route offers, and seasonal getaway ideas—straight to your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
              Trust Badges
            </p>
            <div className="flex flex-wrap gap-3">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/80 transition-all duration-300 hover:border-primary/50 hover:text-white"
                >
                  <badge.icon className="size-3.5 text-primary" aria-hidden />
                  {badge.label}
                </div>
              ))}
            </div>
          </div>
          <div className="md:ml-auto md:text-right">
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
              Payment Options
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              {paymentLabels.map((label) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-[12px] border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-white/80"
                >
                  <CreditCard className="size-3.5 text-primary" aria-hidden />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href={ROUTES.privacy} className="transition-colors duration-300 hover:text-primary">
              Privacy Policy
            </Link>
            <Link href={ROUTES.terms} className="transition-colors duration-300 hover:text-primary">
              Terms & Conditions
            </Link>
            <BookNowLink className="transition-colors duration-300 hover:text-primary">
              Book a Ride
            </BookNowLink>
          </div>
        </Container>
      </div>
    </footer>
  );
}
