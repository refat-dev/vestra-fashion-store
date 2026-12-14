/**
 * POST /api/orders  — create an order (server recalculates prices)
 * GET  /api/orders?id=VST-XXXX&email=a@b.c — look up an order
 *
 * The email must match for a lookup, so order numbers alone can't
 * be used to read someone else's details.
 */
import { NextResponse } from "next/server";
import { products } from "@/lib/catalog";
import { isEmail, mutate, newOrderId, query, str, type Order } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const b = body as { customer?: Record<string, unknown>; shipping?: string; items?: { productId: string; qty: number; size: string; color: string }[] };

  // ---- validate customer ----
  const c = b.customer ?? {};
  const customer = {
    name: str(c.name, 2, 100), email: isEmail(c.email) ? String(c.email).trim().toLowerCase() : null,
    phone: str(c.phone, 7, 20), address: str(c.address, 4, 200), city: str(c.city, 2, 80),
    zip: str(c.zip, 2, 20), country: str(c.country, 2, 80),
  };
  const missing = Object.entries(customer).filter(([, v]) => !v).map(([k]) => k);
  if (missing.length) return NextResponse.json({ error: `Please check: ${missing.join(", ")}` }, { status: 422 });

  // ---- validate items against the catalogue (never trust client prices) ----
  if (!Array.isArray(b.items) || b.items.length === 0 || b.items.length > 50)
    return NextResponse.json({ error: "Your bag is empty" }, { status: 422 });
  const items = [];
  for (const it of b.items) {
    const p = products.find((x) => x.id === it.productId);
    const qty = Math.floor(Number(it.qty));
    if (!p || !p.sizes.includes(it.size) || !p.colors.includes(it.color) || qty < 1 || qty > 10)
      return NextResponse.json({ error: "One of the items in your bag is no longer available" }, { status: 422 });
    items.push({ productId: p.id, name: p.name, price: p.price, qty, size: it.size, color: it.color });
  }
  const shipping = b.shipping === "express" ? "express" : "standard";
  const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);
  const shippingCost = shipping === "express" ? 18 : subtotal >= 150 ? 0 : 8;

  const order: Order = {
    id: newOrderId(), createdAt: new Date().toISOString(), status: "Processing",
    customer: customer as Order["customer"], shipping, items, subtotal, shippingCost, total: subtotal + shippingCost,
  };
  await mutate((db) => { db.orders.push(order); });
  return NextResponse.json({ order: { id: order.id, total: order.total } }, { status: 201 });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id")?.trim().toUpperCase();
  const email = url.searchParams.get("email")?.trim().toLowerCase();
  if (!id || !email) return NextResponse.json({ error: "Order number and email are required" }, { status: 400 });
  const db = await query();
  const order = db.orders.find((o) => o.id === id && o.customer.email === email);
  if (!order) return NextResponse.json({ error: "We couldn't find an order with those details" }, { status: 404 });

  // Simulated fulfilment timeline based on order age (demo logic).
  const hours = (Date.now() - new Date(order.createdAt).getTime()) / 36e5;
  const status: Order["status"] = hours > 96 ? "Delivered" : hours > 48 ? "Shipped" : hours > 2 ? "Packed" : "Processing";
  return NextResponse.json({ order: { ...order, status } });
}
