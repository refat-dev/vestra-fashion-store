"use client";
/**
 * Checkout: validated customer + shipping form → POST /api/orders.
 * Prices are re-calculated on the server, so a tampered client
 * total is ignored. On success the bag is cleared and the user is
 * redirected to the order confirmation page.
 *
 * Payment: this demo records the order as "pay on delivery".
 * Plug Stripe Checkout into /api/orders to take card payments.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { shippingCost, useShop } from "@/components/ShopProvider";
import { money } from "@/lib/catalog";

type Fields = "name" | "email" | "phone" | "address" | "city" | "zip" | "country";
const LABELS: Record<Fields, string> = { name: "Full name", email: "Email", phone: "Phone", address: "Street address", city: "City", zip: "Postcode", country: "Country" };

export default function CheckoutPage() {
  const { lines, subtotal, clearCart, ready } = useShop();
  const router = useRouter();
  const [method, setMethod] = useState<"standard" | "express">("standard");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const ship = shippingCost(subtotal, method);

  function validate(data: Record<Fields, string>) {
    const e: Partial<Record<Fields, string>> = {};
    (Object.keys(LABELS) as Fields[]).forEach((k) => { if (!data[k]?.trim()) e[k] = `${LABELS[k]} is required`; });
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) e.email = "Enter a valid email";
    if (data.phone && !/^[+\d\s()-]{7,20}$/.test(data.phone)) e.phone = "Enter a valid phone number";
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.currentTarget)) as Record<Fields, string>;
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setStatus("loading"); setServerError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: data, shipping: method, items: lines.map((l) => ({ productId: l.productId, qty: l.qty, size: l.size, color: l.color, name: l.product.name, price: l.product.price })), shippingCost: ship }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not place order");
      clearCart();
      router.push(`/order?id=${json.order.id}&email=${encodeURIComponent(data.email)}`);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Network error — please try again.");
    }
  }

  if (ready && lines.length === 0) {
    return (
      <>
        <PageHero title="Checkout" crumbs={[{ label: "Bag", href: "/cart" }, { label: "Checkout" }]} />
        <div className="container py-16 text-center">
          <p className="font-display text-2xl font-bold">Your bag is empty</p>
          <Link href="/shop" className="btn-dark mt-6">Go to shop</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero title="Checkout" crumbs={[{ label: "Bag", href: "/cart" }, { label: "Checkout" }]} tint="#BFE3F5" />
      <form onSubmit={submit} noValidate className="container grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="space-y-10">
          <fieldset>
            <legend className="font-display text-xl font-bold">Contact & shipping</legend>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {(Object.keys(LABELS) as Fields[]).map((k) => (
                <div key={k} className={k === "address" ? "sm:col-span-2" : ""}>
                  <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-medium">{LABELS[k]} *</label>
                  <input id={`f-${k}`} name={k} type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                    autoComplete={{ name: "name", email: "email", phone: "tel", address: "street-address", city: "address-level2", zip: "postal-code", country: "country-name" }[k]}
                    aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined}
                    className={`field ${errors[k] ? "!border-[#C0392B]" : ""}`} />
                  {errors[k] && <p id={`e-${k}`} className="mt-1 text-xs text-[#C0392B]">{errors[k]}</p>}
                </div>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display text-xl font-bold">Delivery method</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {([["standard", "Standard", "3–5 working days", shippingCost(subtotal, "standard")], ["express", "Express", "1–2 working days", 18]] as const).map(([k, t, d, c]) => (
                <label key={k} className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 p-5 transition ${method === k ? "border-ink dark:border-saffron" : "border-line dark:border-white/15"}`}>
                  <span className="flex items-center gap-3">
                    <input type="radio" name="method" value={k} checked={method === k} onChange={() => setMethod(k)} className="h-4 w-4 accent-ink" />
                    <span><b className="block">{t}</b><span className="text-sm opacity-70">{d}</span></span>
                  </span>
                  <b>{c === 0 ? "Free" : money(c)}</b>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display text-xl font-bold">Payment</legend>
            <p className="mt-3 rounded-2xl bg-white p-5 text-sm dark:bg-white/5">Pay on delivery (cash or card). Online card payments can be enabled by connecting Stripe — see README.</p>
          </fieldset>
        </div>

        <aside className="h-fit rounded-4xl bg-white p-8 lg:sticky lg:top-28 dark:bg-white/5">
          <h2 className="font-display text-xl font-bold">Your order</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {lines.map((l) => (
              <li key={l.key} className="flex justify-between gap-4"><span>{l.product.name} <span className="opacity-60">× {l.qty} · {l.size}</span></span><span>{money(l.qty * l.product.price)}</span></li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm dark:border-white/10">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{ship === 0 ? "Free" : money(ship)}</dd></div>
            <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{money(subtotal + ship)}</dd></div>
          </dl>
          {serverError && <p role="alert" className="mt-4 rounded-xl bg-[#C0392B]/10 p-3 text-sm text-[#C0392B]">{serverError}</p>}
          <button disabled={status === "loading" || !ready} className="btn-dark mt-6 w-full py-4">
            {status === "loading" ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> Placing order…</> : `Place order · ${money(subtotal + ship)}`}
          </button>
        </aside>
      </form>
    </>
  );
}
