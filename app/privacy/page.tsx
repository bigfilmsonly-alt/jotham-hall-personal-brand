import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { CONTACT } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What jothamhall.com collects through its forms, booking and analytics, where it goes (Supabase, Resend, GoHighLevel, Calendly), and how to have it removed.",
  alternates: { canonical: "https://jothamhall.com/privacy" },
};

/*
  Read off the code on Nov 28, 2026: saveRecord into contact_submissions and
  email_captures (lib/supabase.ts), /api/notify (Resend, and GoHighLevel via
  lib/gohighlevel.ts), the Calendly modal, and the tags in app/layout.tsx
  (Google Tag Manager, Google Analytics, Meta Pixel) plus Vercel Analytics.
  The Path's "joined" flag sits in the visitor's own browser storage.
*/
const SECTIONS: LegalSection[] = [
  {
    h: "What this site collects",
    p: [
      "Through the contact form: your name, email, phone number, company, website and social handle, the help you pick, what is slowing you down, your revenue range and budget, and how you found me. Only what you choose to enter.",
      "Through the newsletter box: your email address.",
      "Through the Path: the email address you join with.",
      "Through booking: Calendly runs the calendar and receives the details you give it. This site is told that a booking happened.",
      "Usage data, such as pages viewed and links clicked, through Google Analytics, Google Tag Manager, Vercel Analytics and the Meta Pixel.",
    ],
  },
  {
    h: "Where it goes",
    p: [
      "Form entries are stored in a database hosted by Supabase. The same database serves successupgrade.ai, my other site.",
      "Email about your entry, to me and to you, is sent through Resend.",
      "Contact details from the forms are also kept in my customer relationship tool, GoHighLevel, so I can follow up.",
      "Calls are booked through Calendly. Analytics are processed by Google, Vercel and Meta.",
      "Each of those companies handles your data under its own privacy policy.",
    ],
  },
  {
    h: "Payments",
    p: [
      "This site takes no payments. Mentorship is sold on successupgrade.ai, where payments are processed by Stripe.",
    ],
  },
  {
    h: "Cookies and your browser",
    p: [
      "Google Analytics, Google Tag Manager and the Meta Pixel set cookies to measure visits and ads.",
      "Joining the Path is remembered in your browser's local storage, so it opens next time. That stays on your device.",
      "You can block or clear cookies in your browser settings.",
    ],
  },
  {
    h: "Your choices",
    p: [
      "You can unsubscribe from the newsletter at any time.",
      `You can ask what I hold about you, ask for it to be corrected, or ask for it to be deleted. Email ${CONTACT.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Your information"
      intro="What this site collects, where it goes, and how to have it removed. jothamhall.com is run by Jotham Hall in Miami Beach, Florida."
      sections={SECTIONS}
    />
  );
}
