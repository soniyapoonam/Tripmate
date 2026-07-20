"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { SiteShell } from "@/components/layout/SiteShell";
import { ROUTES } from "@/constants/routes";

export function MarketingShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const transparentHeader = pathname === ROUTES.home;

  return <SiteShell transparentHeader={transparentHeader}>{children}</SiteShell>;
}
