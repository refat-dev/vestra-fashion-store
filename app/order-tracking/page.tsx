"use client";
/** Order tracking: look up an order with its number + email. */
import { useState } from "react";
import PageHero from "@/components/PageHero";
import OrderStatus from "@/components/OrderStatus";

export default function TrackingPage() {
  const [query, setQuery] = useState<{ id: string; email: string } | null>(null);
  return (
    <>
      <PageHero title="Track your order" crumbs={[{ label: "Order tracking" }]} tint="#E0D4FF" intro="Enter the order number from your confirmation and the email you used at checkout." />
      <div className="container grid max-w-5xl gap-10 lg:grid-cols-[360px_1fr]">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setQuery({ id: String(f.get("id")), email: String(f.get("email")) }); }}>
          <div><label htmlFor="t-id" className="mb-1.5 block text-sm font-medium">Order number</label><input id="t-id" name="id" required placeholder="VST-XXXXXX" className="field uppercase" /></div>
          <div><label htmlFor="t-email" className="mb-1.5 block text-sm font-medium">Email</label><input id="t-email" name="email" type="email" required className="field" /></div>
          <button className="btn-dark w-full">Track order</button>
        </form>
        <div>{query ? <OrderStatus id={query.id} email={query.email} /> : <p className="rounded-4xl border border-dashed border-line p-10 text-center opacity-70 dark:border-white/15">Your order status will appear here.</p>}</div>
      </div>
    </>
  );
}
