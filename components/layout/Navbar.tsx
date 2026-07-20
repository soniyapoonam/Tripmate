"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { Container } from "@/components/ui/Container";
import { IconButton } from "@/components/ui/IconButton";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { CONTACT_INFO, PRIMARY_NAV } from "@/constants";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/utils/cn";

export interface NavbarProps {
  /** When true, navbar starts transparent over hero and solidifies on scroll. */
  transparentOnTop?: boolean;
}

export function Navbar({ transparentOnTop = false }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solid = !transparentOnTop || scrolled || mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-ui",
          solid
            ? "border-b border-border/80 bg-white/95 shadow-soft backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Logo inverted={transparentOnTop && !solid} priority />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            {PRIMARY_NAV.map((item) => {
              const active =
                item.href === ROUTES.home
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-[12px] px-2.5 py-2 text-sm font-medium transition-ui",
                    solid
                      ? active
                        ? "bg-primary/10 text-primary"
                        : "text-heading hover:bg-section hover:text-primary"
                      : active
                        ? "text-primary-soft"
                        : "text-white/90 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <a
              href={CONTACT_INFO.phoneHref}
              className={cn(
                "phone-attention inline-flex items-center gap-2 text-sm font-semibold transition-ui",
                solid
                  ? "text-secondary hover:text-primary"
                  : "text-white hover:text-primary-soft",
              )}
            >
              <Phone className="size-4" aria-hidden />
              {CONTACT_INFO.phone}
            </a>
            <BookNowButton size="sm">Book Now</BookNowButton>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <IconButton
              label="Open menu"
              icon={<Menu className="size-5" />}
              onClick={() => setMobileOpen(true)}
              className={cn(
                !solid && "border-white/30 bg-white/10 text-white hover:bg-white/20",
              )}
            />
          </div>
        </Container>
      </header>

      {!transparentOnTop ? <div className="h-[var(--header-height)]" aria-hidden /> : null}

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
