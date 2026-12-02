"use client";

import { useEffect } from "react";
import { INTRO_LEAVING_EVENT, INTRO_SEEN_KEY } from "@/lib/site";

/** Hard cap (ms after the intro switched on), only for when the animation never runs at all. */
const MAX_WAIT_MS = 14000;
/** After the choreography has played, wait at most this long (ms) for the page to finish loading. */
const LOAD_GRACE_MS = 2500;
/** Duration of the exit fade (must match .fg-intro.is-leaving in intro.css). */
const EXIT_MS = 920;
/**
 * The exit starts when this CSS animation has finished: the silver shine over the logo,
 * or the logo fade when the visitor prefers reduced motion (the shine is hidden then).
 */
const CUE_ANIMATIONS = ["fg-shine", "fg-logo-reduced"];

/**
 * Drives the intro overlay rendered by IntroSplash: waits until the choreography has played
 * AND the page has finished loading, then fades the overlay out and hides it. Renders nothing.
 */
export default function IntroController() {
  useEffect(() => {
    const root = document.documentElement;
    const el = document.getElementById("fg-intro");
    if (!el || !root.classList.contains("fg-intro-active")) {
      el?.setAttribute("hidden", "");
      return;
    }

    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* private mode: the intro simply plays again next time */
    }

    const timers: number[] = [];
    let raf = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      el.classList.add("is-leaving");
      // the page's entrance animations (hero images sliding in …) waited for this moment
      (window as Window & { __fgIntroLeaving?: boolean }).__fgIntroLeaving = true;
      window.dispatchEvent(new Event(INTRO_LEAVING_EVENT));
      timers.push(
        window.setTimeout(() => {
          el.setAttribute("hidden", "");
          root.classList.remove("fg-intro-active", "fg-intro-go");
        }, EXIT_MS),
      );
    };

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    // The cue animation exists once the stylesheet applies (can be after hydration in dev).
    const played = new Promise<void>((resolve) => {
      const look = () => {
        const anims = el.getAnimations({ subtree: true });
        const cue = CUE_ANIMATIONS.map((name) =>
          anims.find((a) => a instanceof CSSAnimation && a.animationName === name),
        ).find(Boolean);
        if (cue) cue.finished.then(() => resolve(), () => resolve());
        else raf = requestAnimationFrame(look);
      };
      look();
    });

    // Once the choreography has played, wait for the page load, but not forever.
    played.then(() => {
      timers.push(window.setTimeout(finish, LOAD_GRACE_MS));
      loaded.then(finish);
    });

    // Last resort only (e.g. the stylesheet never applied). The normal path above is timed by
    // the animation itself, so a late first paint on a slow connection never cuts the logo off.
    const t0 = (window as Window & { __fgIntroT0?: number }).__fgIntroT0 ?? performance.now();
    timers.push(window.setTimeout(finish, Math.max(0, MAX_WAIT_MS - (performance.now() - t0))));

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
