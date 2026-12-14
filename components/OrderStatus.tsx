"use client";
/**
 * Fetches an order from GET /api/orders and renders a status
 * timeline + itemised receipt. Shared by the confirmation page and
 * the order-tracking page. Handles loading, error and not-found.
 */
import { useEffect, useState } from "react";
import { money } from "@/lib/catalog";
import type { Order } from "@/lib/store";

const STEPS: Order["status"][] = ["Processing", "Packed", "Shipped", "Delivered"];

export default function OrderStatus({ id, email }: { id: string; email: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setOrder(null); setError("");
    fetch(`/api/orders?id=${encodeURIComponent(id)}&email=${encodeURIComponent(email)}`)
      .then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error); setOrder(j.order); })
      .catch((e) => setError(e.message || "Could not load the order"));
  }, [id, email]);

  if (error) return <p role="alert" className="rounded-2xl bg-[#C0392B]/10 p-5 text-[#C0392B]">{error}</p>;
  if (!order) return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading order">
      {[0, 1, 2].map((k) => <div key={k} className="h-14 animate-pulse rounded-2xl bg-black/5 dark:bg-white/10" />)}
    </div>
  );

  const step = STEPS.indexOf(order.status);
  return (
    <div className="space-y-8">
      <ol className="grid grid-cols-4 gap-2" aria-label="Order progress">
        {STEPS.map((s, k) => (
          <li key={s} className="text-center text-xs sm:text-sm">
            <div className={`mx-auto mb-2 h-2 rounded-full transition-colors duration-700 ${k <= step ? "bg-saffron" : "bg-black/10 dark:bg-white/10"}`} />
            <span className={k === step ? "font-bold" : "opacity-60"}>{s}</span>
          </li>
        ))}
      </ol>
      <div className="rounded-4xl bg-white p-6 dark:bg-white/5">
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <p>Order <b>{order.id}</b></p>
          <p className="opacity-70">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <ul className="mt-5 divide-y divide-line text-sm dark:divide-white/10">
          {order.items.map((i, k) => (
            <li key={k} className="flex justify-between py-3"><span>{i.name} <span className="opacity-60">× {i.qty} · {i.size}</span></span><span>{money(i.price * i.qty)}</span></li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1 border-t border-line pt-3 text-sm dark:border-white/10">
          <div className="flex justify-between"><dt>Shipping ({order.shipping})</dt><dd>{order.shippingCost ? money(order.shippingCost) : "Free"}</dd></div>
          <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{money(order.total)}</dd></div>
        </dl>
        <p className="mt-5 text-sm opacity-70">Shipping to {order.customer.name}, {order.customer.address}, {order.customer.city} {order.customer.zip}, {order.customer.country}</p>
      </div>
    </div>
  );
}
