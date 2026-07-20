"use client";

import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { ROUTES } from "@/constants/routes";
import { cn } from "@/utils/cn";

type BookNowLinkProps = {
  children?: ReactNode;
  className?: string;
};

/** Footer / text Book Now → always /book-now */
export function BookNowLink({ children = "Book Now", className }: BookNowLinkProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (pathname !== ROUTES.bookNow) {
          router.push(ROUTES.bookNow);
        }
      }}
      className={cn(
        "cursor-pointer bg-transparent p-0 text-left transition-colors duration-300",
        className,
      )}
    >
      {children}
    </button>
  );
}
