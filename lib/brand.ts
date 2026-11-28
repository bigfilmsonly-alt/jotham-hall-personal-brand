/*
  ONE BRAND, TWO SITES. This file is identical on jothamhall.com and
  successupgrade.ai (source: ~/one-brand-2026-11-28/shared/lib/brand.ts).
  Change it there and copy it to both repos, never in one site only.

  Every fact below comes from Jo's spec of Nov 28, 2026 (the "source of
  truth" block). Anything a page says that disagrees with this file is wrong.

  Colors were sampled from live jothamhall.com on Nov 28, 2026: the only gold
  painted anywhere on that site is rgb(212, 168, 83) = #D4A853.
*/

export const BRAND = {
  black: "#0D0D0D",
  card: "#1A1A1A",
  line: "#3D3A35",
  ink: "#FAF8F5", // warm off-white: headings and primary text
  body: "#B8B0A8", // reading text
  muted: "#8A837B", // labels, fine print
  gold: "#D4A853", // the single gold token
  goldHover: "#E8C97A", // the same gold, lifted, for hover only
} as const;

/* The one call to action, in the same words on every page of both sites. */
export const CTA_LABEL = "Book a strategy call";
export const CTA_NOTE = "Free, 30 minutes.";

/* The only stats used anywhere. */
/* Non breaking spaces (\u00a0) keep "15 years", "50+ shows", "7 networks" and
   each network name whole when the line wraps on a phone. */
export const PROOF = {
  years: "15\u00a0years producing network\u00a0TV",
  shows: "50+\u00a0shows",
  networks: ["Hallmark", "Food\u00a0Network", "NBC", "USA\u00a0Network", "VH1", "MTV", "BET"],
} as const;
export const PROOF_LINE =
  "15\u00a0years producing network\u00a0TV. 50+\u00a0shows. 7\u00a0networks: Hallmark, Food\u00a0Network, NBC, USA\u00a0Network, VH1, MTV, BET.";

export const PERSON = {
  name: "Jotham Hall",
  city: "Miami Beach, Florida",
} as const;

export const CONTACT = {
  call: "(510) 680-9100",
  callHref: "tel:+15106809100",
  text: "(510) 693-4083",
  textHref: "sms:+15106934083",
  email: "successupgradeinbox@gmail.com",
  emailHref: "mailto:successupgradeinbox@gmail.com",
} as const;

/*
  One event, 30 minutes, booked from both sites. The color settings are
  Calendly's own embed parameters (black ground, off-white text, gold
  primary). Calendly applies them only on a paid Calendly plan; on a free plan
  the calendar keeps its default white look.
*/
export const CALENDLY = {
  url: "https://calendly.com/bigfilmsonly/30min",
  pageSettings: {
    backgroundColor: "0d0d0d",
    textColor: "faf8f5",
    primaryColor: "d4a853",
    hideGdprBanner: true,
  },
} as const;

/* The same settings as a query string, for an <iframe> or a plain link. */
export function calendlyEmbedUrl(base: string = CALENDLY.url): string {
  const p = new URLSearchParams({
    hide_gdpr_banner: "1",
    background_color: CALENDLY.pageSettings.backgroundColor,
    text_color: CALENDLY.pageSettings.textColor,
    primary_color: CALENDLY.pageSettings.primaryColor,
  });
  return `${base}${base.includes("?") ? "&" : "?"}${p.toString()}`;
}

/* successupgrade.ai's one offer and the one agency price line. */
export const OFFER_SENTENCE =
  "Systems for business owners, done for you: website, funnel, and follow-up, built in 14 to 30 days, starting at $799.";
export const SYSTEMS_PRICE_LINE = "Systems builds start at $799 and are scoped on the strategy call.";

/* Mentorship tiers: unchanged prices. Names come from each site's own data. */
export const MENTORSHIP_PRICES = ["$297 one time", "$997 a month", "$2,970 a month"] as const;

/*
  The eight confirmed TV credits. Network and seasons only where the spec
  states them; nothing else is added here.
*/
export const CONFIRMED_CREDITS = [
  { title: "Finding Mr. Christmas", network: "Hallmark", seasons: "Seasons 1 and 2" },
  { title: "Ciao House", network: "Food Network", seasons: "Seasons 1 and 2" },
  { title: "Temptation Island", network: "USA Network" },
  { title: "Snake in the Grass", network: "NBC" },
  { title: "Flavor of Love", network: "VH1" },
  { title: "Rock of Love", network: "VH1" },
  { title: "I Love Money", network: "VH1" },
  { title: "From G's to Gents", network: "MTV" },
] as const;

/* Privacy and Terms on both sites carry this date. */
export const LEGAL_LAST_UPDATED = "November 28, 2026";

/*
  Shared class strings, so a button is the same object on both sites:
  gold fill, black text, sharp corners (the jothamhall.com treatment).
  Desktop never stretches a button across the page: one capped size.
*/
export const BTN_PRIMARY =
  "inline-flex h-[52px] w-full max-w-[340px] items-center justify-center gap-2 rounded-none bg-[#D4A853] px-8 text-[15px] font-medium tracking-[0.025em] text-[#0D0D0D] transition-colors duration-300 hover:bg-[#E8C97A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#D4A853] md:w-auto md:min-w-[280px]";
export const BTN_COMPACT =
  "inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-none bg-[#D4A853] px-5 text-[13px] font-medium tracking-[0.025em] text-[#0D0D0D] transition-colors duration-300 hover:bg-[#E8C97A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#D4A853]";
export const BTN_SECONDARY =
  "inline-flex h-[52px] w-full max-w-[340px] items-center justify-center gap-2 rounded-none border border-[#3D3A35] px-8 text-[15px] font-medium tracking-[0.025em] text-[#FAF8F5] transition-colors duration-300 hover:border-[#D4A853] hover:text-[#E8C97A] md:w-auto md:min-w-[280px]";
export const LINK_QUIET =
  "inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.16em] text-[#B8B0A8] transition-colors duration-300 hover:text-[#FAF8F5]";
export const EYEBROW = "text-[11px] uppercase tracking-[0.2em] text-[#8A837B]";
export const DISPLAY = "font-display font-normal uppercase tracking-[0.12em] text-[#FAF8F5]";
