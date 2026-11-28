/*
  BUILT AND LIVE: the proof on both sites is the apps themselves.
  Identical on jothamhall.com and successupgrade.ai (source:
  ~/one-brand-2026-11-28/shared/lib/built-and-live.ts).

  One line per app, word for word from Jo's spec of Nov 28, 2026. No metrics,
  no claims beyond the line.

  `embed` says where the live product may load inside the frame, read from
  each app's own response headers on Nov 28, 2026:
    "never"  the app refuses every frame (X-Frame-Options: DENY), so the card
             shows its screenshot and links out
    "any"    no framing rule, it loads anywhere
    [hosts]  frame-ancestors names only these hosts; anywhere else (a preview
             URL, localhost) the browser would block it, so the card shows
             the screenshot instead of a broken frame
  Re-check with: curl -sIL <url> | grep -iE 'x-frame-options|content-security-policy'

  `poster` is a 390x844 phone screenshot at 2x (600x1300 here), taken Nov 28
  2026 in WebKit with analytics blocked. It shows at once, and the live app
  fades in over it once loaded, so a slow or failed embed never looks broken.
*/

export type LiveApp = {
  slug: string;
  name: string;
  line: string;
  url: string;
  poster: string;
  embed: "never" | "any" | readonly string[];
};

const OWN_HOSTS = ["jothamhall.com", "www.jothamhall.com", "successupgrade.ai", "www.successupgrade.ai"] as const;

export const BUILT_AND_LIVE: readonly LiveApp[] = [
  {
    slug: "verza-tv",
    name: "Verza TV",
    line: "Short vertical dramas, reality, and music, made for your phone.",
    url: "https://www.verzatv.com/",
    poster: "/built-and-live/verza-tv.jpg",
    embed: "never",
  },
  {
    slug: "peaceful-healing-rx",
    name: "Peaceful Healing Rx",
    line: "Reads hospital bills in plain words and interprets for patients.",
    url: "https://peacefulhealingrx.com/",
    poster: "/built-and-live/peaceful-healing-rx.jpg",
    embed: "any",
  },
  {
    slug: "evolve-longevity",
    name: "Evolve Longevity",
    line: "A longevity program and platform.",
    url: "https://www.evolvelongevity.co/",
    poster: "/built-and-live/evolve-longevity.jpg",
    embed: OWN_HOSTS,
  },
  {
    slug: "lumi",
    name: "Lumi",
    line: "An assistant for med spas that answers client questions and books appointments.",
    url: "https://builtbyjothamhall.vercel.app/",
    poster: "/built-and-live/lumi.jpg",
    embed: "any",
  },
] as const;

export function canEmbed(app: LiveApp, hostname: string): boolean {
  if (app.embed === "never") return false;
  if (app.embed === "any") return true;
  return app.embed.includes(hostname);
}
