import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

export interface SiteShellProps {
  children: ReactNode;
  transparentHeader?: boolean;
  showWhatsApp?: boolean;
}

export function SiteShell({
  children,
  transparentHeader = false,
  showWhatsApp = true,
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar transparentOnTop={transparentHeader} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      {showWhatsApp ? <WhatsAppFloat /> : null}
    </div>
  );
}
