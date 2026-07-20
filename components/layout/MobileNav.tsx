"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { CONTACT_INFO, PRIMARY_NAV } from "@/constants";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/utils/cn";

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <Drawer open={open} onClose={onClose} title="TripMate Menu" side="right">
      <nav className="flex flex-col gap-1" aria-label="Mobile primary">
        {PRIMARY_NAV.map((item) => {
          const active =
            item.href === ROUTES.home ? pathname === item.href : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "rounded-[14px] px-4 py-3 text-base font-medium transition-ui",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-heading hover:bg-section hover:text-primary",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 space-y-4 border-t border-border pt-6">
        <a
          href={CONTACT_INFO.phoneHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-secondary"
        >
          <Phone className="size-4" aria-hidden />
          {CONTACT_INFO.phone}
        </a>
        <BookNowButton fullWidth onBeforeNavigate={onClose}>
          Book Now
        </BookNowButton>
        <ButtonLink href={ROUTES.login} variant="outline" fullWidth>
          Login
        </ButtonLink>
      </div>
    </Drawer>
  );
}
