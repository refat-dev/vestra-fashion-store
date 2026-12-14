/**
 * Tiny JSON-file data store used by the API route handlers.
 * -------------------------------------------------------------
 * Good for local dev, demos and single-instance hosting
 * (a VPS, Render, Railway). On serverless hosts with a read-only
 * filesystem (e.g. Vercel), point DATA_FILE at a writable path
 * such as /tmp/store.json, or swap these helpers for a database.
 */
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export interface OrderItem { productId: string; name: string; price: number; qty: number; size: string; color: string }
export interface Order {
  id: string;
  createdAt: string;
  status: "Processing" | "Packed" | "Shipped" | "Delivered";
  customer: { name: string; email: string; phone: string; address: string; city: string; zip: string; country: string };
  shipping: "standard" | "express";
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
}
interface DB {
  orders: Order[];
  newsletter: { email: string; createdAt: string }[];
  messages: { id: string; name: string; email: string; subject: string; message: string; createdAt: string }[];
}

const FILE = path.resolve(process.env.DATA_FILE || "./data/store.json");
const EMPTY: DB = { orders: [], newsletter: [], messages: [] };

/** Serialises writes so concurrent requests never corrupt the file. */
let queue: Promise<unknown> = Promise.resolve();

async function read(): Promise<DB> {
  try {
    return { ...EMPTY, ...JSON.parse(await fs.readFile(FILE, "utf8")) };
  } catch {
    return structuredClone(EMPTY);
  }
}

export function mutate<T>(fn: (db: DB) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await read();
    const result = await fn(db);
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(db, null, 2));
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

export const query = read;

/** Human-friendly order number, e.g. VST-7K3Q9P */
export const newOrderId = () =>
  "VST-" + crypto.randomBytes(4).toString("base64").replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 6).padEnd(6, "X");

export const newId = () => crypto.randomUUID();

/* ---------- validation helpers ---------- */
export const isEmail = (v: unknown): v is string =>
  typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && v.length <= 200;

export const str = (v: unknown, min = 1, max = 500): string | null =>
  typeof v === "string" && v.trim().length >= min && v.trim().length <= max ? v.trim() : null;
