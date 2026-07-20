import type { ReactNode } from "react";
import Link from "next/link";

import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { ROUTES } from "@/constants/routes";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-section">
      <header className="border-b border-border bg-white">
        <Container className="flex h-[var(--header-height)] items-center justify-between">
          <Logo />
          <Link href={ROUTES.home} className="text-sm font-medium text-paragraph hover:text-primary">
            Back to Home
          </Link>
        </Container>
      </header>
      <main id="main-content" className="flex flex-1 items-center justify-center py-12">
        <Container className="w-full max-w-md">{children}</Container>
      </main>
    </div>
  );
}
