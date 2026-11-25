import { business, hours } from "@/lib/site-data";

const links = [
  { label: "Facebook", href: business.social.facebook },
  { label: "Yelp", href: business.social.yelp },
  { label: "Google Maps", href: business.social.google },
];

export function SiteFooter() {
  return (
    <footer className="brick text-sign">
      <div className="mx-auto grid max-w-[75rem] gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="painted">
          <p className="font-script text-4xl leading-none">Orland Automotive</p>
          <p className="font-block text-3xl tracking-wide">OIL &amp; LUBE</p>
        </div>
        <div className="text-base leading-relaxed">
          <p className="font-bold">
            {business.address.line1}, {business.address.city}, {business.address.state} {business.address.zip}
          </p>
          <p>
            <a href={business.phoneHref} className="inline-flex min-h-11 min-w-11 items-center font-bold underline underline-offset-4">
              {business.phone}
            </a>
          </p>
          {hours.map((h) => (
            <p key={h.day} className="text-sign/90">
              {h.day}: {h.time}
            </p>
          ))}
        </div>
        <ul className="flex flex-wrap content-start gap-2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md bg-black/25 px-4 text-base font-bold hover:bg-black/40">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-wall-deep">
        <div className="mx-auto max-w-[75rem] space-y-2 px-4 py-5 text-base leading-relaxed text-sign/85 sm:px-6">
          <p>Photos: Orland Automotive and its customers, on Facebook and Yelp. Reviews from Yelp and Google.</p>
          <p>
            Concept demo by{" "}
            <span className="whitespace-nowrap">
              <a href="https://quengadesigns.dev/demo?from=orland-automotive" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-bold text-sky underline underline-offset-4">
                Quenga Designs
              </a>
            </span>{" "}
            (unsolicited), not Orland Automotive Oil &amp; Lube&rsquo;s official website and not affiliated with or endorsed by the shop.
          </p>
        </div>
      </div>
      <p className="mx-auto max-w-[75rem] px-4 pb-6 text-base leading-relaxed opacity-80 sm:px-6">Sample site by Quenga Designs. Photos are from Orland Automotive Oil & Lube&apos;s public pages and will be removed on request.</p>
    </footer>
  );
}
