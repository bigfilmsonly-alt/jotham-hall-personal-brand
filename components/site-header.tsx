import Link from "next/link";

/*
  The top bar itself is now the shared navigation in the root layout
  (components/site-nav.tsx), on every page. What stays here is the quiet way
  back on pages inside a section (a venture to Ventures, a service to
  Services, Credits to About), shown under the navigation. Without `back`
  it renders nothing, so pages can keep calling it.
*/
export function SiteHeader({ back }: { back?: { href: string; label: string } }) {
  if (!back) return null;
  return (
    <div className="mx-auto flex w-full max-w-6xl justify-center px-6 pt-6 md:justify-start md:px-10 md:pt-8">
      <Link
        href={back.href}
        className="-ml-2 inline-flex h-11 items-center gap-2 px-2 text-[12px] uppercase tracking-[0.18em] text-[#8A837B] transition-colors hover:text-[#FAF8F5]"
      >
        <span aria-hidden="true">&#8249;</span>
        {back.label}
      </Link>
    </div>
  );
}
