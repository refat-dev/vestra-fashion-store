"use client";
/**
 * Route template — re-mounts on every navigation, which gives us
 * a smooth page-enter transition (P18): a saffron curtain wipes
 * away and the new page fades/rises in.
 */
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Template({ children }: { children: React.ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(curtain.current, { display: "none" });
      return;
    }
    const tl = gsap.timeline();
    tl.fromTo(curtain.current, { scaleY: 1 }, { scaleY: 0, transformOrigin: "top", duration: 0.7, ease: "expo.inOut" })
      .fromTo(page.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: "transform" }, "-=0.35");
    return () => { tl.kill(); };
  }, []);

  return (
    <>
      <div ref={curtain} aria-hidden className="pointer-events-none fixed inset-0 z-[90] origin-top bg-saffron" />
      <div ref={page}>{children}</div>
    </>
  );
}
