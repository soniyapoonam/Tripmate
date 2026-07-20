import Image from "next/image";
import Link from "next/link";

import { APP_NAME } from "@/constants";
import { BRAND_ASSETS } from "@/constants/brand-assets";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/utils/cn";

export interface LogoProps {
  className?: string;
  /** Use white logo on dark backgrounds; dark logo on light backgrounds. */
  inverted?: boolean;
  priority?: boolean;
}

export function Logo({ className, inverted = false, priority = false }: LogoProps) {
  const src = inverted ? BRAND_ASSETS.logoWhite : BRAND_ASSETS.logoDark;

  return (
    <Link
      href={ROUTES.home}
      className={cn(
        "inline-flex items-center transition-ui hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      )}
      aria-label={`${APP_NAME} home`}
    >
      <Image
        src={src}
        alt={`${APP_NAME} logo`}
        width={180}
        height={48}
        priority={priority}
        className="h-9 w-auto object-contain md:h-10"
      />
    </Link>
  );
}
