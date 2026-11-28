import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { SYSTEMS_PRICE_LINE } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms for using jothamhall.com: free strategy calls, no payments on this site, the free Path, links to other companies' sites, and what is not promised.",
  alternates: { canonical: "https://jothamhall.com/terms" },
};

/*
  Adapted from successupgrade.ai's terms (Nov 28, 2026) and true of how this
  site works today. Refunds, governing law, retention, revocation and
  liability are Jo's decisions and are not written here until made.
*/
const SECTIONS: LegalSection[] = [
  {
    h: "This site",
    p: [
      "jothamhall.com is the personal site of Jotham Hall, based in Miami Beach, Florida.",
      "You can read about my work, book a free strategy call, send me your details, join the newsletter, and open the Path.",
    ],
  },
  {
    h: "Calls and work",
    p: [
      "The strategy call is free and takes 30 minutes. It is booked through Calendly.",
      `${SYSTEMS_PRICE_LINE} Any work is agreed separately before it starts.`,
    ],
  },
  {
    h: "Payments",
    p: [
      "No payments are taken on jothamhall.com. Mentorship is sold on successupgrade.ai, where payments are processed by Stripe.",
    ],
  },
  {
    h: "The Path",
    p: [
      "The Path is free: no card, no code, no trial. It runs on a separate site, AI Army, inside this one.",
      "Joining is remembered in your browser. Clearing your browser data or using another device can ask you to join again.",
    ],
  },
  {
    h: "Other sites",
    p: [
      "The Ventures pages link to sites run by their own companies, some of them partner builds I do not own. Their own terms apply there.",
    ],
  },
  {
    h: "What is not promised",
    p: [
      "Nothing here is a guarantee of income, results or business outcomes.",
      "Nothing here is legal, tax, financial or medical advice.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of use"
      intro="The terms for using jothamhall.com, kept short and true to how the site works."
      sections={SECTIONS}
    />
  );
}
