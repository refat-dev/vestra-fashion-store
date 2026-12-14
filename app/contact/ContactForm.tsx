"use client";
/** Contact form → POST /api/contact with field validation + honeypot. */
import { useState } from "react";
import Magnetic from "@/components/motion/Magnetic";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error);
      setState("ok"); setMsg(j.message); form.reset();
    } catch (err) { setState("error"); setMsg(err instanceof Error ? err.message : "Network error"); }
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div><label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Name *</label><input id="c-name" name="name" required minLength={2} className="field" autoComplete="name" /></div>
      <div><label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">Email *</label><input id="c-email" name="email" type="email" required className="field" autoComplete="email" /></div>
      <div className="sm:col-span-2"><label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium">Subject *</label>
        <select id="c-subject" name="subject" required className="field" defaultValue=""><option value="" disabled>Choose a topic</option><option>Order question</option><option>Returns & exchanges</option><option>Sizing advice</option><option>Wholesale & press</option><option>Something else</option></select></div>
      <div className="sm:col-span-2"><label htmlFor="c-message" className="mb-1.5 block text-sm font-medium">Message *</label><textarea id="c-message" name="message" required minLength={10} rows={6} className="field resize-y" /></div>
      {/* Honeypot — hidden from humans and screen readers */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Magnetic><button disabled={state === "loading"} className="btn-dark px-10 py-4">{state === "loading" ? "Sending…" : "Send message"}</button></Magnetic>
        <p role="status" className={`text-sm ${state === "error" ? "text-[#C0392B]" : "text-emerald-700 dark:text-emerald-400"}`}>{msg}</p>
      </div>
    </form>
  );
}
