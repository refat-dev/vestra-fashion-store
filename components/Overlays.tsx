"use client";
/**
 * Global overlays: toast notifications, back-to-top button and the
 * Pixio-style newsletter popup (shown once, after 35% scroll, and
 * never again once dismissed or subscribed).
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useShop } from "./ShopProvider";
import NewsletterForm from "./NewsletterForm";
import { IconArrow, IconClose } from "./Icons";
import Photo from "./Photo";
import { sitePhotos } from "@/lib/images";

export default function Overlays() {
  const { toast } = useShop();
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 800);
      const depth = window.scrollY / (document.documentElement.scrollHeight - innerHeight);
      if (depth > 0.35 && pathname === "/") {
        try {
          if (!localStorage.getItem("vestra:nl-dismissed")) setModal(true);
        } catch { /* ignore */ }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const close = () => {
    setModal(false);
    try { localStorage.setItem("vestra:nl-dismissed", "1"); } catch { /* ignore */ }
  };

  return (
    <>
      {/* Toast */}
      <div aria-live="polite" className={`fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 transition-all duration-500 ${toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
        <p className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-xl">{toast}</p>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 -rotate-90 place-items-center rounded-full bg-ink text-white shadow-lg transition-all duration-500 hover:scale-110 ${showTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
        aria-label="Back to top"
      >
        <IconArrow />
      </button>

      {/* Newsletter modal */}
      {modal && (
        <div className="fixed inset-0 z-[85] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="nl-title">
          <div className="absolute inset-0 animate-[fadeIn_.4s_both] bg-ink/50" onClick={close} />
          <div className="relative grid w-full max-w-3xl animate-[modalIn_.6s_cubic-bezier(.2,.8,.2,1)_both] overflow-hidden rounded-4xl bg-white shadow-2xl md:grid-cols-2 dark:bg-[#1d1b19]">
            <div className="relative hidden min-h-[380px] bg-blush md:block">
              <Photo img={sitePhotos.newsletter} w={500} ratio={1.3} sizes="380px" className="absolute inset-0" />
            </div>
            <div className="p-8 md:p-10">
              <button onClick={close} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition hover:rotate-90" aria-label="Close newsletter popup"><IconClose /></button>
              <p className="eyebrow opacity-60">Newsletter</p>
              <h2 id="nl-title" className="h-display mt-2 text-3xl">Get 10% off your first order</h2>
              <p className="mt-3 text-sm opacity-70">Early access to drops, styling notes and members-only sales.</p>
              <div className="mt-6"><NewsletterForm variant="stacked" onDone={() => setTimeout(close, 1800)} /></div>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes fadeIn{from{opacity:0}}@keyframes modalIn{from{opacity:0;transform:translateY(40px) scale(.96)}}`}</style>
    </>
  );
}
