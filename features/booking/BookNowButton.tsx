"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import type { ButtonSize, ButtonVariant } from "@/components/ui/Button";
import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/utils/cn";

type BookNowButtonProps = {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onBeforeNavigate?: () => void;
  /**
   * Hero CTA only: open booking modal on homepage.
   * Header and all other CTAs navigate to /book-now.
   */
  openFlowOnHome?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick" | "type">;

/**
 * Global Book Now.
 * - Header / other pages → /book-now
 * - Hero with openFlowOnHome → booking modal
 */
export function BookNowButton({
  children = "Book Now",
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  leftIcon,
  rightIcon,
  onBeforeNavigate,
  openFlowOnHome = false,
  ...props
}: BookNowButtonProps) {
  const pathname = usePathname();
  const router = useRouter();
  const openBookingFlow = useBookingStore((s) => s.openBookingFlow);
  const runQuote = useBookingStore((s) => s.runQuote);
  const form = useBookingStore((s) => s.form);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setPending(false);
  }, [pathname]);

  const onClick = async () => {
    onBeforeNavigate?.();

    if (openFlowOnHome && pathname === ROUTES.home) {
      setPending(true);
      try {
        const canQuote =
          form.pickupLocation.trim().length >= 2 &&
          form.dropLocation.trim().length >= 2 &&
          form.pickupLocation.trim().toLowerCase() !== form.dropLocation.trim().toLowerCase();
        if (canQuote) {
          await runQuote();
        }
        openBookingFlow("quote");
      } finally {
        setPending(false);
      }
      return;
    }

    router.push(ROUTES.bookNow);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      className={cn(className)}
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      onClick={onClick}
      isLoading={pending}
      {...props}
    >
      {children}
    </Button>
  );
}
