export function ConceptBanner() {
  return (
    <div className="border-b border-black/30 bg-wall-deep px-4 py-2.5 text-center text-sign shadow-md">
      <p className="mx-auto max-w-4xl text-balance text-base font-semibold tracking-wide">
        Concept site by{" "}
        <span className="whitespace-nowrap">
          <a
            href="https://quengadesigns.dev/demo?from=orland-automotive"
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center underline decoration-sky decoration-2 underline-offset-2 hover:text-sky"
          >
            Quenga Designs
          </a>
        </span>{" "}
        (this is an unsolicited design demo, not Orland Automotive Oil &amp;
        Lube&rsquo;s official website). For the real shop, visit their{" "}
        <span className="whitespace-nowrap">
          <a
            href="https://www.facebook.com/OTownAuto/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center underline decoration-sky decoration-2 underline-offset-2 hover:text-sky"
          >
            Facebook page
          </a>
          .
        </span>
      </p>
    </div>
  );
}
