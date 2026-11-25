"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/site-data";

// Trade → the one action is a call ("walk-ins welcome or book now").
// The bar appears only once the page's hero (first section of <main>) has scrolled away, so it never
// covers the hero. Without JS the hero's own call button is the action.
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector("main section");
      if (!hero) return setShow(window.scrollY > window.innerHeight);
      setShow(hero.getBoundingClientRect().bottom < window.innerHeight * 0.5);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      aria-label="Quick actions"
      className={`fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_auto] gap-2 border-t-2 border-wall-deep bg-sign p-2 transition-transform duration-200 md:hidden ${show ? "translate-y-0" : "invisible translate-y-full"}`}
    >
      <a href={business.phoneHref} className="btn btn-tab w-full">
        Call {business.phone}
      </a>
      <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line px-4">
        Directions
      </a>
    </nav>
  );
}
