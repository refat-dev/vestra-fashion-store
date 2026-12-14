/** POST /api/newsletter — subscribe an email (idempotent). */
import { NextResponse } from "next/server";
import { isEmail, mutate } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { email } = (await req.json().catch(() => ({}))) as { email?: string };
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  const clean = email.trim().toLowerCase();
  const already = await mutate((db) => {
    if (db.newsletter.some((s) => s.email === clean)) return true;
    db.newsletter.push({ email: clean, createdAt: new Date().toISOString() });
    return false;
  });
  return NextResponse.json({ message: already ? "You’re already on the list — thank you!" : "You’re in! Check your inbox for 10% off." }, { status: already ? 200 : 201 });
}
