import type { Metadata } from "next";
import { CreditsContent } from "./credits-content";
import { CONFIRMED_CREDITS } from "@/lib/brand";

// The root layout's title template appends "| Jotham Hall", so the page title
// stops before it. Open Graph titles skip the template, so they carry it.
export const metadata: Metadata = {
  title: "Television Credits & Filmography",
  description:
    "Jotham Hall's TV credits: 15 years producing network TV, 50+ shows on Hallmark, Food Network, NBC, USA Network, VH1, MTV, and BET.",
  keywords: [
    "Jotham Hall credits",
    "Jotham Hall filmography",
    "Jotham Hall television producer",
    "Jotham Hall talent producer",
    "Temptation Island",
    "Flavor of Love",
    "Rock of Love",
    "I Love Money",
    "From G's to Gents",
    "Ciao House",
    "Snake in the Grass",
    "Finding Mr Christmas",
    "After Happily Ever After",
    "51 Minds Entertainment",
    "Big Films Only",
    "reality TV producer",
  ],
  openGraph: {
    title: "Television Credits & Filmography | Jotham Hall",
    description:
      "15 years producing network TV. 50+ shows. Reality and competition series for Hallmark, Food Network, NBC, USA Network, VH1, MTV, and BET.",
    url: "https://jothamhall.com/credits",
    siteName: "Jotham Hall",
    type: "profile",
    images: [{ url: "https://jothamhall.com/jotham-hall-headshot.jpg" }],
  },
  alternates: {
    canonical: "https://jothamhall.com/credits",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jotham Hall",
  url: "https://jothamhall.com/credits",
  image: "https://jothamhall.com/jotham-hall-headshot.jpg",
  jobTitle: "Television Producer & AI Systems Architect",
  description:
    "Television producer: 15 years producing network TV, 50+ shows, 7 networks (Hallmark, Food Network, NBC, USA Network, VH1, MTV, BET). Founder of Success Upgrade and Big Films Only.",
  homeLocation: { "@type": "Place", name: "Miami Beach, Florida" },
  worksFor: [
    {
      "@type": "Organization",
      name: "Success Upgrade",
      url: "https://www.successupgrade.ai",
    },
    { "@type": "Organization", name: "Big Films Only" },
  ],
  knowsAbout: [
    "Television Production",
    "Reality TV",
    "Unscripted Television",
    "Talent Producing",
    "AI Automation",
    "Business Systems",
    "VibeCoding",
  ],
  sameAs: [
    "https://www.successupgrade.ai",
    "https://www.linkedin.com/in/jotham-hall-b6b9491b2",
    "https://www.instagram.com/successupgrade_",
    "https://www.tiktok.com/@successupgrade_",
  ],
};

// The spec's eight confirmed credits only, each with its network. Titles not
// yet confirmed by Jo stay out of the structured data. No per title role until
// Jo confirms each one.
const creditsList = CONFIRMED_CREDITS.map((c) => ({ name: c.title, company: c.network }));

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Jotham Hall Television Credits",
  itemListElement: creditsList.map((credit, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TVSeries",
      name: credit.name,
      productionCompany: { "@type": "Organization", name: credit.company },
      contributor: { "@type": "Person", name: "Jotham Hall" },
    },
  })),
};

// No FAQPage here: the page no longer shows a FAQ, and the site wide schema in
// components/structured-data.tsx already answers "Who is Jotham Hall?" on
// every page, so a second FAQPage block would only duplicate it.

export default function CreditsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <CreditsContent />
    </>
  );
}
