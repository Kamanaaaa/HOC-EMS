"use client";

/**
 * components/layout/SiteChrome.tsx
 *
 * Wraps the site chrome (navbar, footer, Nani chatbot) around page content.
 * Some pages are deliberately chromeless:
 *  - /museum is a self-contained full-screen experience (ported from the HOC
 *    project's online museum): it has its own control row, language switch and
 *    contact popup.
 *  - /events/<slug> opens in its own window from the events list, so it shows
 *    only the event (details + registration) and no site navigation.
 */

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/nani/Chatbot";

/** Exact paths that render without the site chrome. */
const CHROMELESS = new Set(["/museum"]);

/** Paths (and everything under them) that render without the site chrome. */
const CHROMELESS_PREFIXES = ["/events/"];

function isChromeless(pathname: string): boolean {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return CHROMELESS.has(path) || CHROMELESS_PREFIXES.some((p) => path.startsWith(p));
}

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const chromeless = isChromeless(pathname);

  return (
    <>
      {!chromeless && <Navbar />}
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {!chromeless && <Footer />}
      {!chromeless && <Chatbot />}
    </>
  );
}
