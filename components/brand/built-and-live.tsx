"use client";

import { useEffect, useRef, useState } from "react";
import { BUILT_AND_LIVE, canEmbed, type LiveApp } from "@/lib/built-and-live";

/*
  BUILT AND LIVE. The one proof section, identical on jothamhall.com and
  successupgrade.ai (source: ~/one-brand-2026-11-28/shared/components/brand/
  built-and-live.tsx). Copy changes go in lib/built-and-live.ts, in both repos.

  Each app sits in a plain device frame. Its screenshot shows at once; where
  the app allows this site to frame it, the live product loads over the
  screenshot when the card comes into view and fades in only after it has
  loaded, so a slow or refused embed never shows a broken frame.

  With a mouse the live app can be used right inside the frame. On a touch
  screen the frame is a link that opens the real product in a new tab, so a
  swipe on the page never gets caught scrolling the app instead.

  Layout: phones get a sideways gallery, one frame centered with the next
  one peeking; tablets two by two; desktop four across.
*/

const APP_W = 390;
const APP_H = 844;
const LOAD_TIMEOUT_MS = 15000;

function DeviceFrame({ app }: { app: LiveApp }) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [live, setLive] = useState(false); // mount the iframe
  const [loaded, setLoaded] = useState(false); // iframe finished loading
  const [finePointer, setFinePointer] = useState(false);

  // Fit the 390x844 app to the frame's width.
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / APP_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A mouse can use the app inside the frame; touch opens it instead.
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const set = () => setFinePointer(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Load the live app only where it is allowed, and only once it is in view.
  useEffect(() => {
    const el = screenRef.current;
    if (!el || !canEmbed(app, window.location.hostname)) return;
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [app]);

  // Give up on an embed that never loads: the screenshot simply stays.
  useEffect(() => {
    if (!live || loaded) return;
    const t = window.setTimeout(() => setLive(false), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(t);
  }, [live, loaded]);

  const showLive = live && loaded;
  const interactive = showLive && finePointer;

  return (
    <div className="w-full rounded-[34px] border border-[#3D3A35] bg-[#0A0A0A] p-[7px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.95)]">
      <div
        ref={screenRef}
        className="relative w-full overflow-hidden rounded-[27px] bg-black"
        style={{ aspectRatio: `${APP_W} / ${APP_H}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={app.poster}
          alt={`${app.name} on a phone`}
          width={600}
          height={1300}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 motion-reduce:transition-none ${showLive ? "opacity-0" : "opacity-100"}`}
        />
        {live && scale > 0 && (
          <iframe
            src={app.url}
            title={`${app.name}, live`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => setLoaded(true)}
            tabIndex={interactive ? 0 : -1}
            aria-hidden={interactive ? undefined : true}
            className={`absolute left-0 top-0 origin-top-left border-0 bg-black transition-opacity duration-700 motion-reduce:transition-none ${showLive ? "opacity-100" : "opacity-0"} ${interactive ? "" : "pointer-events-none"}`}
            /* maxWidth none: a host stylesheet rule like iframe { max-width: 100% }
               (successupgrade.ai has one) would squeeze the 390px app to the
               frame's width before the scale, leaving it a third too narrow. */
            style={{ width: APP_W, height: APP_H, maxWidth: "none", transform: `scale(${scale})` }}
          />
        )}
        {!interactive && (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${app.name} in a new tab`}
            className="absolute inset-0 z-10"
          />
        )}
      </div>
    </div>
  );
}

export function BuiltAndLive({ id = "built-and-live", className = "" }: { id?: string; className?: string }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`border-t border-[#3D3A35]/60 bg-[#0D0D0D] py-20 md:py-28 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <h2
          id={`${id}-title`}
          className="text-center font-display text-[24px] font-normal uppercase leading-tight tracking-[0.12em] text-[#FAF8F5] md:text-[32px]"
        >
          Built and live
        </h2>
      </div>
      <ul className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[12vw] pb-4 [scrollbar-width:none] md:mx-auto md:mt-16 md:grid md:max-w-3xl md:grid-cols-2 md:gap-x-12 md:gap-y-16 md:overflow-visible md:px-10 md:pb-0 lg:max-w-6xl lg:grid-cols-4 lg:gap-x-8 [&::-webkit-scrollbar]:hidden">
        {BUILT_AND_LIVE.map((app) => (
          <li
            key={app.slug}
            className="flex w-[76vw] max-w-[300px] shrink-0 snap-center flex-col items-center text-center md:w-full md:max-w-[300px] md:justify-self-center"
          >
            <DeviceFrame app={app} />
            <h3 className="mt-7 font-display text-[15px] font-normal uppercase tracking-[0.14em] text-[#FAF8F5]">
              {app.name}
            </h3>
            <p className="mt-2 max-w-[270px] flex-1 text-[15px] leading-relaxed text-[#B8B0A8]">{app.line}</p>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${app.name} in a new tab`}
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[12px] uppercase tracking-[0.18em] text-[#D4A853] transition-colors duration-300 hover:text-[#E8C97A]"
            >
              Open
              <span aria-hidden="true">&#8599;</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
