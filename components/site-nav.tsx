"use client";

import { usePathname } from "next/navigation";
import { TopNav, type NavLink } from "@/components/brand/top-nav";
import { BookCallButton } from "@/components/book-call-button";
import { CONTACT, CTA_NOTE } from "@/lib/brand";
import { isFullBleed } from "@/lib/full-bleed";

/*
  jothamhall.com's top navigation: the shared TopNav (components/brand/
  top-nav.tsx) with this site's wordmark and links. It sits on every page,
  Home included; only the full screen Path room (/services/path) hands the
  screen to its guest and keeps its own way back.
*/

const LINKS: readonly NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/credits", label: "Credits" },
  { href: "/services", label: "Services", match: ["/miami"] },
  { href: "/ventures", label: "Ventures" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  if (isFullBleed(pathname)) return null;
  return (
    <TopNav
      wordmark="Jotham Hall"
      links={LINKS}
      action={<BookCallButton size="compact" />}
      menuAction={
        <>
          <BookCallButton />
          <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#8A837B]">{CTA_NOTE}</p>
        </>
      }
      menuFooter={
        <p>
          <a href={CONTACT.callHref} className="inline-flex min-h-[44px] items-center px-2 hover:text-[#FAF8F5]">
            Call {CONTACT.call}
          </a>
          <span aria-hidden="true" className="text-[#3D3A35]">
            {" "}
            |{" "}
          </span>
          <a href={CONTACT.textHref} className="inline-flex min-h-[44px] items-center px-2 hover:text-[#FAF8F5]">
            Text {CONTACT.text}
          </a>
        </p>
      }
    />
  );
}
