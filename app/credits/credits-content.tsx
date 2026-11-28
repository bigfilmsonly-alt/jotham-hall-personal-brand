"use client";

import { useBooking } from "@/components/booking-provider";
import { FooterSection } from "@/components/landing/footer-section";
import { SiteHeader } from "@/components/site-header";
import { BTN_PRIMARY, CTA_LABEL, CTA_NOTE, PROOF } from "@/lib/brand";

/*
  Phone first. The unprefixed classes are the approved phone layout: one
  centered column from 360px to 430px. The site no longer sits in a 430px
  column on desktop, so md: (768px up) and lg: (1024px up) give the page its
  desktop size: sections held to centered widths, larger type, the selected
  credits in two columns, the buttons at their own width. Only add md: and
  lg: variants here; never change the phone classes.

  The top bar is the site's shared one (components/site-header.tsx). TV
  Credits sits inside About, so the bar's left side is the way back there.

  Every fact on this page comes from the lists below. Years read "2023 to
  2025", never with a dash.

  Nov 28, 2026 (Jo's spec): network, seasons and years show ONLY on the eight
  credits the spec confirms (lib/brand.ts CONFIRMED_CREDITS). Every other
  title keeps its name and nothing else until Jo confirms it. Jo's role is
  stated once, in the intro; the per title roles wait for Jo too. The only
  numbers are the proof line.
*/

// Two fixed lines of near equal width, so the row never leaves one name alone.
// From lg up the two lines join into one even line.
const networkRows = [
  ["Hallmark", "Food Network", "NBC"],
  ["USA Network", "VH1", "MTV", "BET"],
];

type Credit = {
  show: string;
  // Confirmed credits only (the spec's eight). Absent on every other title.
  network?: string;
  seasons?: string;
  years?: string;
  description?: string;
};

// Newest first. The first four are confirmed. After Happily Ever After is not
// in the spec's confirmed list, so it shows its name only (flagged for Jo).
const featuredCredits: Credit[] = [
  {
    show: "Finding Mr. Christmas",
    network: "Hallmark",
    years: "2023 to 2025",
    seasons: "Seasons 1 and 2",
    description:
      "Competition series where aspiring actors compete for a leading role in a Hallmark Christmas movie.",
  },
  {
    show: "Ciao House",
    network: "Food Network",
    years: "2023 to 2024",
    seasons: "Seasons 1 and 2",
    description:
      "Culinary competition series hosted by Alex Guarnaschelli, filmed on location in Italy.",
  },
  {
    show: "Snake in the Grass",
    network: "NBC",
    years: "2022",
    description:
      "Outdoor competition series where contestants identify the saboteur among them.",
  },
  {
    show: "Temptation Island",
    network: "USA Network",
    years: "2019 to 2023",
    description:
      "Reality dating series testing committed couples.",
  },
  {
    show: "After Happily Ever After",
    description:
      "Relationship reality series following couples navigating marriage challenges.",
  },
];

// The 51 Minds Entertainment years. Four of these six are confirmed; For the
// Love of Ray J and Real Chance of Love show their names only (flagged for Jo).
const fiftyMindsCredits: Credit[] = [
  { show: "Flavor of Love", network: "VH1" },
  { show: "Rock of Love", network: "VH1" },
  { show: "I Love Money", network: "VH1" },
  { show: "For the Love of Ray J" },
  { show: "Real Chance of Love" },
  { show: "From G's to Gents", network: "MTV" },
];

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-[11px] md:text-xs tracking-[0.15em] uppercase text-[#D4A853] mb-3 md:mb-4">{eyebrow}</p>
      <h2 className="font-display text-[1.375rem] md:text-3xl leading-snug tracking-[0.12em] uppercase text-balance text-[#FAF8F5]">
        {title}
      </h2>
    </div>
  );
}

export function CreditsContent() {
  const { open: openBooking } = useBooking();
  const openCalendly = () => openBooking();

  return (
    <>
      <SiteHeader back={{ href: "/about", label: "About" }} />

      <main className="min-h-screen bg-background text-foreground">
        {/* Hero: the role, the range, one action. */}
        <header className="px-6 pt-8 pb-10 md:px-10 md:pt-10 md:pb-16 text-center animate-in fade-in duration-700 motion-reduce:animate-none">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] md:text-xs tracking-[0.15em] uppercase text-[#D4A853] mb-4 md:mb-6">TV Credits</p>
            <h1 className="font-display text-[2.125rem] md:text-5xl lg:text-6xl leading-[1.15] tracking-[0.12em] uppercase text-balance text-[#FAF8F5] mb-5 md:mb-7">
              Television Producer
            </h1>
            <p className="text-[1.0625rem] md:text-lg lg:text-xl leading-relaxed text-balance text-[#B8B0A8] max-w-[330px] md:max-w-xl mx-auto mb-8 md:mb-10">
              I started at 51 Minds Entertainment in 2008 as a production assistant and rose to Talent Producer.
            </p>
            <div className="flex flex-col items-center">
              <button type="button" onClick={openCalendly} className={BTN_PRIMARY}>
                {CTA_LABEL}
              </button>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#8A837B]">{CTA_NOTE}</p>
            </div>
          </div>
        </header>

        {/* Proof at a glance: the numbers, then the networks behind them. */}
        <section aria-label="Career at a glance" className="px-6 pb-14 md:px-10 md:pb-20">
          <div className="mx-auto max-w-5xl">
            {/* The proof line, the only numbers on the site (lib/brand.ts). */}
            <p className="border-y border-[#3D3A35]/60 py-6 text-center font-display text-[15px] uppercase leading-relaxed tracking-[0.14em] text-[#FAF8F5] text-balance md:py-9 md:text-xl">
              <span className="inline-block">{PROOF.years}.</span> <span className="inline-block">{PROOF.shows}.</span>{" "}
              <span className="inline-block">{PROOF.networks.length} networks.</span>
            </p>

            <p className="mt-8 md:mt-12 text-[11px] md:text-xs tracking-[0.15em] uppercase text-[#8A837B] text-center">
              Produced For
            </p>
            {/* Read aloud as one list ("Hallmark, Food Network, ..."); shown as two
                even lines, joined into one from lg up by a dot that only shows there. */}
            <p className="mt-3 md:mt-4 space-y-2 lg:space-y-0 text-center text-[13px] md:text-sm tracking-[0.15em] uppercase text-[#FAF8F5]/90">
              {networkRows.map((row, r) => (
                <span key={row.join()} className="block lg:inline">
                  {row.map((network, i) => (
                    <span key={network}>
                      {(i > 0 || r > 0) && <span className="sr-only">, </span>}
                      {(i > 0 || r > 0) && (
                        <span
                          aria-hidden="true"
                          className={`mx-2.5 md:mx-3.5 text-[#D4A853]/70${i === 0 ? " hidden lg:inline" : ""}`}
                        >
                          &middot;
                        </span>
                      )}
                      <span className="whitespace-nowrap">{network}</span>
                    </span>
                  ))}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* Recent network credits: one card each, newest first. From md up they
            sit two to a row, read row by row, and an odd last card spans the
            whole row, its edges on both columns' edges. Descriptions stop at a
            reading width (max-w-2xl), which only the full row card reaches. */}
        <section className="px-6 py-14 md:px-10 md:py-20 border-t border-[#3D3A35]/60">
          <div className="mx-auto max-w-5xl">
            <SectionHeading eyebrow="Network Television" title="Selected Credits" />
            <ul className="mt-8 md:mt-12 space-y-3 md:space-y-0 md:grid md:grid-cols-2 md:gap-5">
              {featuredCredits.map((credit) => (
                <li
                  key={credit.show}
                  className="bg-[#1A1A1A] border border-[#3D3A35] p-5 md:p-6 lg:p-8 md:odd:last:col-span-2"
                >
                  {credit.network && (
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[11px] md:text-xs tracking-[0.15em] uppercase text-[#D4A853]">{credit.network}</p>
                      {credit.years && (
                        <p className="shrink-0 text-[13px] tracking-[0.12em] uppercase text-[#8A837B] tabular-nums">
                          {credit.years}
                        </p>
                      )}
                    </div>
                  )}
                  <h3
                    className={`${credit.network ? "mt-3 md:mt-4" : ""} font-display text-[1.125rem] lg:text-[1.375rem] leading-snug tracking-[0.1em] uppercase text-balance text-[#FAF8F5]`}
                  >
                    {credit.show}
                  </h3>
                  {credit.seasons && (
                    <p className="mt-1.5 md:mt-2 text-[13px] md:text-sm text-[#B8B0A8]">{credit.seasons}</p>
                  )}
                  {credit.description && (
                    <p className="mt-3 pt-3 md:mt-5 md:pt-5 border-t border-[#3D3A35]/60 text-[15px] md:text-[17px] leading-relaxed text-pretty text-[#B8B0A8]">
                      <span className="block max-w-2xl">{credit.description}</span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Where it started: a compact, scannable list. From lg up it reads in
            two columns, row by row, each column with its own rules. */}
        <section className="px-6 py-14 md:px-10 md:py-20 border-t border-[#3D3A35]/60">
          <div className="mx-auto max-w-2xl lg:max-w-5xl">
            <SectionHeading eyebrow="Where It Started" title="The 51 Minds Years" />
            <p className="mt-5 md:mt-6 text-[15px] md:text-[17px] leading-relaxed text-balance text-[#B8B0A8] text-center max-w-[340px] md:max-w-xl mx-auto">
              I joined 51 Minds Entertainment in 2008 as a production assistant and rose to Talent Producer on its
              dating and competition series.
            </p>
            <ul className="mt-8 md:mt-12 border-y border-[#3D3A35]/60 divide-y divide-[#3D3A35]/60 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:border-y-0">
              {fiftyMindsCredits.map((credit) => (
                <li
                  key={credit.show}
                  className="flex items-center justify-between gap-4 py-4 md:py-5 lg:border-b lg:border-[#3D3A35]/60 lg:[&:nth-child(-n+2)]:border-t"
                >
                  <span className="font-display text-[0.95rem] md:text-lg leading-snug tracking-[0.1em] uppercase text-[#FAF8F5]">
                    {credit.show}
                  </span>
                  {credit.network && (
                    <span className="shrink-0 text-[11px] md:text-xs tracking-[0.15em] uppercase text-[#D4A853]">
                      {credit.network}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The bridge to the business, in the words the old page already used. */}
        <section className="px-6 py-14 md:px-10 md:py-20 border-t border-[#3D3A35]/60">
          <div className="mx-auto max-w-3xl">
            <SectionHeading eyebrow="What TV Taught Me" title="From the Control Room to the Command Line" />
            <div className="mt-6 md:mt-8 space-y-4 md:space-y-5 text-[1.0625rem] md:text-lg lg:text-xl leading-relaxed text-balance text-[#B8B0A8] text-center max-w-[340px] md:max-w-2xl mx-auto">
              <p>
                Producing reality TV at scale is one skill: building systems that perform without you in every seat.
                Now I apply it to business, building AI systems that run companies.
              </p>
              <p>
                I founded Big Films Only, an independent television and content production company, and Success
                Upgrade, where I build AI business systems and custom software for founders.
              </p>
            </div>
          </div>
        </section>

        {/* Final ask, right before the footer. */}
        <section aria-labelledby="credits-final-cta" className="px-6 pt-2 pb-16 md:px-10 md:pb-24">
          <div className="mx-auto max-w-3xl px-6 py-10 md:px-16 md:py-16 bg-[#1A1A1A] border border-[#3D3A35] text-center">
            <h2
              id="credits-final-cta"
              className="font-display text-[1.25rem] md:text-3xl leading-snug tracking-[0.12em] uppercase text-balance text-[#FAF8F5] mb-4 md:mb-5"
            >
              Work With a Producer Who Builds Systems
            </h2>
            <p className="text-[15px] md:text-[17px] leading-relaxed text-balance text-[#B8B0A8] mb-7 md:mb-9 max-w-[290px] md:max-w-md mx-auto">
              A 30 minute call about your business: what still runs through you, and what a system could run
              instead.
            </p>
            {/* One action. Call, text and email sit right below in the footer. */}
            <div className="flex flex-col items-center">
              <button type="button" onClick={openCalendly} className={BTN_PRIMARY}>
                {CTA_LABEL}
              </button>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#8A837B]">{CTA_NOTE}</p>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </>
  );
}
