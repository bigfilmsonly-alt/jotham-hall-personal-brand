import { FooterSection } from "@/components/landing/footer-section";
import { CONTACT, LEGAL_LAST_UPDATED } from "@/lib/brand";

/*
  Privacy and Terms share this page. Written from what the code does (adapted
  from successupgrade.ai's pages, Nov 28, 2026): no promises the owner has not
  made, so nothing about selling, retention periods, refunds or governing law
  until Jo decides them. The last updated date lives in lib/brand.ts.
*/

export type LegalSection = { h: string; p: string[] };

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <main className="bg-[#0D0D0D] text-[#FAF8F5]">
        <header className="px-6 pt-14 pb-10 text-center md:px-10 md:pt-20 md:pb-14">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A853] md:text-xs">{eyebrow}</p>
          <h1 className="mt-4 font-display text-[1.75rem] font-normal uppercase leading-tight tracking-[0.12em] text-balance md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-[#8A837B]">Last updated: {LEGAL_LAST_UPDATED}</p>
          <p className="mx-auto mt-6 max-w-[340px] text-balance text-[16px] leading-relaxed text-[#B8B0A8] md:max-w-2xl md:text-lg">
            {intro}
          </p>
        </header>

        <div className="border-t border-[#3D3A35]/60 px-6 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-2xl space-y-10 md:space-y-12">
            {sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-center font-display text-[15px] font-normal uppercase tracking-[0.14em] text-[#FAF8F5] md:text-left md:text-lg">
                  {s.h}
                </h2>
                <ul className="mt-4 space-y-3 text-left md:mt-5">
                  {s.p.map((line) => (
                    <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-[#B8B0A8] md:text-base">
                      <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-[#D4A853]/60" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="border-t border-[#3D3A35]/60 pt-8 text-center text-[15px] leading-relaxed text-[#B8B0A8] md:text-left">
              Questions:{" "}
              <a href={CONTACT.emailHref} className="text-[#FAF8F5] underline decoration-[#3D3A35] underline-offset-4 hover:text-[#E8C97A]">
                {CONTACT.email}
              </a>{" "}
              or call{" "}
              <a href={CONTACT.callHref} className="whitespace-nowrap text-[#FAF8F5] hover:text-[#E8C97A]">
                {CONTACT.call}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
