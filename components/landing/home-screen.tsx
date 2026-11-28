import Image from "next/image";
import { BookCallButton } from "@/components/book-call-button";
import { BuiltAndLive } from "@/components/brand/built-and-live";
import { FooterSection } from "@/components/landing/footer-section";
import { CTA_NOTE, PROOF } from "@/lib/brand";

/*
  Home. The first screen keeps its single screen restraint: who, what I do,
  the proof line, one action. It fills the window under the top navigation
  (64px on a phone, 72px from lg). Below it, the apps themselves are the
  proof (Built and live), then the full footer.

  The business assessment, the Call, Text, or Email row and the venture line
  left this screen on Nov 28, 2026: one door, the strategy call. Calls and
  texts are one scroll away in the footer and in the phone menu.
*/
export function HomeScreen() {
  return (
    <main id="main" className="bg-[#0D0D0D] text-[#FAF8F5]">
      <section
        aria-labelledby="home-title"
        className="flex min-h-[calc(100svh-64px)] flex-col items-center justify-center px-6 py-10 text-center md:px-10 lg:min-h-[calc(100svh-72px)] lg:py-12"
      >
        <Image
          src="/jotham-hall-headshot-480.jpg"
          alt="Jotham Hall"
          width={272}
          height={272}
          priority
          className="size-24 rounded-full object-cover ring-1 ring-[#D4A853]/45 ring-offset-[5px] ring-offset-[#0D0D0D] md:size-36 md:ring-offset-[6px] lg:size-40"
        />
        {/* pl matches the tracking, so letterspaced lines sit exactly on center. */}
        <h1
          id="home-title"
          className="mt-7 pl-[0.12em] font-display text-[30px] font-normal uppercase leading-[1.1] tracking-[0.12em] text-[#FAF8F5] md:mt-9 md:text-5xl lg:text-6xl"
        >
          Jotham Hall
        </h1>
        <p className="mt-3 pl-[0.2em] text-[12px] font-medium uppercase tracking-[0.2em] text-[#D4A853] md:mt-4 md:text-[13px]">
          AI Systems Architect &middot; TV Producer
        </p>
        <p className="mt-5 max-w-[21rem] text-balance text-[18px] leading-snug text-[#FAF8F5]/90 md:mt-6 md:max-w-2xl md:text-[22px]">
          I build AI systems and apps that bring in clients and save you time.
        </p>

        <div className="mt-7 w-full max-w-xl border-y border-[#3D3A35]/60 py-5 md:mt-10 md:py-6">
          <p className="text-[13px] uppercase tracking-[0.16em] text-[#FAF8F5] md:text-[14px]">
            <span className="inline-block">{PROOF.years}.</span> <span className="inline-block">{PROOF.shows}.</span>
          </p>
          <p className="mx-auto mt-2 max-w-[20rem] text-balance text-[14px] leading-relaxed text-[#B8B0A8] md:max-w-none md:text-[15px]">
            {PROOF.networks.length} networks: {PROOF.networks.join(", ")}.
          </p>
        </div>

        <div className="mt-7 flex w-full flex-col items-center md:mt-10">
          <BookCallButton />
          <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#8A837B]">{CTA_NOTE}</p>
        </div>
      </section>

      <BuiltAndLive />
      <FooterSection />
    </main>
  );
}
