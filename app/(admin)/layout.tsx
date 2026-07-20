import type { ReactNode } from "react";

import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";

/**
 * Admin shell layout placeholder.
 * Full admin chrome arrives in the admin dashboard phase.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-section">
      <header className="border-b border-border bg-secondary text-white">
        <Container className="flex h-16 items-center justify-between">
          <Logo inverted />
          <p className="text-sm text-white/80">Admin Console · Shell</p>
        </Container>
      </header>
      <main id="main-content">{children}</main>
    </div>
  );
}
