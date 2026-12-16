"use client";

import { useEffect } from "react";

/**
 * Enables smooth scrolling only for same-page `#anchor` clicks while leaving
 * cross-route navigations (e.g. `/bidang/[slug]` <-> `/#bidang`) instant.
 */
export default function SmoothAnchorHandler() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || !rawHref.startsWith("#")) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

      if (rawHref === "#") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const targetId = rawHref.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();
      targetEl.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", rawHref);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
