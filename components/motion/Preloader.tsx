"use client";
/**
 * Initial loading animation — runs once per browser session.
 * The logo mark draws in, a counter runs to 100, then two panels
 * split apart to reveal the page. Skipped for reduced motion and
 * for repeat visits in the same session.
 */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("vestra:loaded") === "1"; } catch { /* ignore */ }
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(true); return; }

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try { sessionStorage.setItem("vestra:loaded", "1"); } catch { /* ignore */ }
        setDone(true);
      },
    });
    tl.from(".pl-mark", { scale: 0, rotate: -180, duration: 0.8, ease: "back.out(1.7)" })
      .to(counter, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)); } }, 0.2)
      .to(".pl-word", { yPercent: 0, duration: 0.7, ease: "expo.out" }, 0.4)
      .to(".pl-top", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.15")
      .to(".pl-bottom", { yPercent: 100, duration: 0.9, ease: "expo.inOut" }, "<")
      .to(".pl-center", { opacity: 0, duration: 0.3 }, "<");
    return () => { tl.kill(); };
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden>
      <div className="pl-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="pl-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div className="pl-center absolute inset-0 grid place-items-center text-white">
        <div className="flex flex-col items-center gap-4">
          <svg className="pl-mark" width="64" height="64" viewBox="0 0 30 30"><path d="M2 28V14A12 12 0 0 1 14 2h14v14A12 12 0 0 1 16 28Z" fill="#FFC21A" /><circle cx="15" cy="15" r="4.5" fill="#fff" /></svg>
          <span className="overflow-hidden font-display text-3xl font-bold"><span className="pl-word inline-block translate-y-full">Vestra</span></span>
          <span className="font-display text-sm opacity-60"><span ref={num}>0</span>%</span>
        </div>
      </div>
    </div>
  );
}
