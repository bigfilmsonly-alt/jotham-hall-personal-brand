"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/*
  THE TOP NAVIGATION. The same object on every page of jothamhall.com and
  successupgrade.ai, home pages included (source: ~/one-brand-2026-11-28/
  shared/components/brand/top-nav.tsx). There is no bottom tab bar at any
  size on either site.

  Desktop (1024 and up): wordmark at the left, a few quiet links, and the one
  gold action at the right.
  Phones and tablets: the wordmark centered (Jo: centered on phones) and
  Menu at the right; Menu opens a full screen sheet with the links, the gold
  action and the phone numbers.

  It is sticky, so it takes its own height in the page flow and pages need no
  padding to clear it. Sticky needs every ancestor to leave overflow visible
  (or use overflow-x: clip, never hidden on body or a wrapper).

  Each site passes its own wordmark, links and action. The action is the
  site's own booking control, labeled "Book a strategy call".
*/

export type NavLink = {
  href: string;
  label: string;
  /* Other paths that light this link (a section's inner pages). */
  match?: readonly string[];
  external?: boolean;
};

function isActive(pathname: string, link: NavLink): boolean {
  if (link.external) return false;
  return [link.href, ...(link.match ?? [])].some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/"),
  );
}

export function TopNav({
  wordmark,
  links,
  action,
  menuAction,
  menuFooter,
}: {
  wordmark: string;
  links: readonly NavLink[];
  /* Compact gold action for the desktop bar. */
  action: ReactNode;
  /* Full size gold action for the phone sheet. */
  menuAction: ReactNode;
  /* Small print at the foot of the phone sheet (call and text lines). */
  menuFooter?: ReactNode;
}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Any navigation closes the sheet.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While the sheet is open: the page behind it does not scroll, Escape
  // closes it, and focus moves into it and back out to Menu afterwards.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const trigger = menuButton.current;
    return () => {
      root.style.overflow = before;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const linkClass = (active: boolean) =>
    `inline-flex h-11 items-center text-[12px] uppercase tracking-[0.18em] transition-colors duration-300 ${
      active ? "text-[#D4A853]" : "text-[#B8B0A8] hover:text-[#FAF8F5]"
    }`;

  return (
    <>
      <header
        data-top-nav
        className="sticky top-0 z-50 border-b border-[#3D3A35]/60 bg-[#0D0D0D]/95 backdrop-blur-md supports-[backdrop-filter]:bg-[#0D0D0D]/85"
      >
        <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[44px_1fr_44px] items-center px-4 md:px-10 lg:flex lg:h-[72px] lg:justify-between">
          <span aria-hidden="true" className="lg:hidden" />
          <Link
            href="/"
            className="justify-self-center whitespace-nowrap font-display text-[14px] font-normal uppercase tracking-[0.2em] text-[#FAF8F5] transition-colors duration-300 hover:text-[#E8C97A] lg:text-[16px]"
          >
            {wordmark}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {links.map((l) =>
              l.external ? (
                <a key={l.href} href={l.href} className={linkClass(false)}>
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(pathname, l) ? "page" : undefined}
                  className={linkClass(isActive(pathname, l))}
                >
                  {l.label}
                </Link>
              ),
            )}
            <span className="ml-2">{action}</span>
          </nav>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="inline-flex h-11 w-11 items-center justify-center justify-self-end text-[#FAF8F5] lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <svg aria-hidden="true" width="22" height="12" viewBox="0 0 22 12" fill="none">
              <path d="M0 1h22M0 11h22" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#0D0D0D] lg:hidden"
        >
          <div className="grid h-16 shrink-0 grid-cols-[44px_1fr_44px] items-center border-b border-[#3D3A35]/60 px-4 md:px-10">
            <span aria-hidden="true" />
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="justify-self-center whitespace-nowrap font-display text-[14px] font-normal uppercase tracking-[0.2em] text-[#FAF8F5]"
            >
              {wordmark}
            </Link>
            <button
              ref={closeButton}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center justify-self-end text-[#FAF8F5]"
            >
              <span className="sr-only">Close menu</span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            </button>
          </div>
          <nav aria-label="Main" className="flex flex-1 flex-col items-center justify-center gap-1 px-6 py-10">
            {links.map((l) =>
              l.external ? (
                <a
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-[56px] items-center font-display text-[20px] font-normal uppercase tracking-[0.12em] text-[#FAF8F5]"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, l) ? "page" : undefined}
                  className={`inline-flex min-h-[56px] items-center font-display text-[20px] font-normal uppercase tracking-[0.12em] ${
                    isActive(pathname, l) ? "text-[#D4A853]" : "text-[#FAF8F5]"
                  }`}
                >
                  {l.label}
                </Link>
              ),
            )}
            {/* A click on the action closes the sheet, so the action must not
                keep its own modal inside it: host the booking modal at the
                layout (a provider) or make the action a link to the booking page. */}
            <div className="mt-10 flex w-full flex-col items-center" onClick={() => setOpen(false)}>
              {menuAction}
            </div>
          </nav>
          {menuFooter && (
            <div className="shrink-0 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-[13px] leading-relaxed text-[#8A837B]">
              {menuFooter}
            </div>
          )}
        </div>
      )}
    </>
  );
}
