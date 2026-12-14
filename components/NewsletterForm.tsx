"use client";
/**
 * Newsletter sign-up form → POST /api/newsletter.
 * Used in the footer, the popup modal and the journal page.
 * Shows loading, success and error states.
 */
import { useState } from "react";
import { IconArrow } from "./Icons";

export default function NewsletterForm({ variant = "inline", onDone }: { variant?: "inline" | "stacked"; onDone?: () => void }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(variant === "inline");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) { setState("error"); setMsg("Please tick the box to agree to receive emails."); return; }
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState("ok"); setMsg(data.message); setEmail("");
      onDone?.();
    } catch (err) {
      setState("error"); setMsg(err instanceof Error ? err.message : "Network error");
    }
  }

  const id = `nl-${variant}`;
  return (
    <form onSubmit={submit} noValidate className="w-full">
      <label htmlFor={id} className="sr-only">Email address</label>
      {variant === "inline" ? (
        <div className="flex overflow-hidden rounded-xl border border-line bg-white focus-within:border-ink dark:border-white/15 dark:bg-white/5">
          <input id={id} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none" />
          <button disabled={state === "loading"} className="grid w-12 place-items-center bg-saffron text-ink transition hover:bg-[#ffd24d]" aria-label="Subscribe">
            {state === "loading" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" /> : <IconArrow />}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <input id={id} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email address" className="field" />
          <button disabled={state === "loading"} className="btn-dark w-full">{state === "loading" ? "Subscribing…" : "Subscribe"}</button>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="h-4 w-4 accent-ink" />
            I agree to receive marketing emails
          </label>
        </div>
      )}
      <p role="status" className={`mt-2 min-h-5 text-sm ${state === "error" ? "text-[#C0392B]" : "text-emerald-700 dark:text-emerald-400"}`}>{msg}</p>
    </form>
  );
}
