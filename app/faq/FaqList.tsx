"use client";
/** Accordion with smooth height animation (CSS grid-rows trick, as on motion.so). */
import { useState } from "react";
import { faqs } from "@/lib/content";
import { IconPlus } from "@/components/Icons";

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-line border-y border-line dark:divide-white/10 dark:border-white/10">
      {faqs.map((f, k) => {
        const isOpen = open === k;
        return (
          <li key={f.q}>
            <h3>
              <button onClick={() => setOpen(isOpen ? null : k)} aria-expanded={isOpen} aria-controls={`faq-${k}`} className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold">
                {f.q}
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-transform duration-500 dark:border-white/15 ${isOpen ? "rotate-45 bg-saffron text-ink" : ""}`}><IconPlus /></span>
              </button>
            </h3>
            <div id={`faq-${k}`} role="region" className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <p className="overflow-hidden pr-16 opacity-75"><span className="block pb-6">{f.a}</span></p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
