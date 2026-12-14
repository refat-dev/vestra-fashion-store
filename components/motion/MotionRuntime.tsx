"use client";
/**
 * MotionRuntime
 * -------------------------------------------------------------
 * One client component that powers every scroll animation on the
 * site through declarative data-attributes, so pages can stay
 * Server Components:
 *
 *   data-reveal            fade + rise when entering the viewport
 *   data-reveal="stagger"  same, applied to direct children in sequence
 *   data-split             word-by-word masked text reveal (P2)
 *   data-clip              image/panel clip-path wipe reveal (P3)
 *   data-parallax="0.15"   vertical parallax, value = speed factor (P8)
 *   data-count="65250"     count-up number (P19)
 *
 * Also owns Lenis smooth scrolling (P1), synced to GSAP's ticker.
 * Re-scans the DOM on every route change. Fully disabled for
 * users with prefers-reduced-motion.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Splits an element's text into masked word spans (once). */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return el.querySelectorAll<HTMLElement>(".w-inner");
  const words = (el.textContent ?? "").trim().split(/\s+/);
  el.setAttribute("aria-label", el.textContent?.trim() ?? "");
  el.innerHTML = words
    .map((w) => `<span class="w-mask" aria-hidden="true"><span class="w-inner">${w}</span></span>`)
    .join(" ");
  el.dataset.splitDone = "1";
  return el.querySelectorAll<HTMLElement>(".w-inner");
}

export default function MotionRuntime() {
  const pathname = usePathname();

  // Lenis smooth scroll — created once for the whole session.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { lenis?: Lenis }).lenis = lenis;
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  // Build scroll animations for the current page.
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Always reset scroll to top on navigation.
    (window as unknown as { lenis?: Lenis }).lenis?.scrollTo(0, { immediate: true });

    const ctx = gsap.context(() => {
      if (reduce) {
        // Make sure nothing stays hidden for reduced-motion users.
        gsap.set("[data-reveal], [data-reveal] > *, [data-clip]", { clearProps: "all", opacity: 1 });
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = Number(el.dataset.count).toLocaleString("en-US") + (el.dataset.suffix ?? "");
        });
        return;
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const targets = el.dataset.reveal === "stagger" ? Array.from(el.children) : [el];
        gsap.fromTo(targets,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el);
        gsap.fromTo(words, { yPercent: 110 }, {
          yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(18% 18% 18% 18% round 32px)", scale: 1.06 }, {
          clipPath: "inset(0% 0% 0% 0% round 32px)", scale: 1, duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        gsap.to(el, { yPercent: -100 * speed, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 2, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("en-US") + (el.dataset.suffix ?? ""); } });
      });
    });

    // Recalculate trigger positions once fonts/images settle.
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { window.clearTimeout(t); ctx.revert(); };
  }, [pathname]);

  return null;
}
