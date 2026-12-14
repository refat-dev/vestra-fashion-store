/** POST /api/contact — store a contact-form message. Includes a honeypot field. */
import { NextResponse } from "next/server";
import { isEmail, mutate, newId, str } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  // Bots fill every field; humans never see "company_website".
  if (b.company_website) return NextResponse.json({ message: "Thanks!" }, { status: 200 });
  const name = str(b.name, 2, 100), subject = str(b.subject, 2, 150), message = str(b.message, 10, 4000);
  if (!name || !isEmail(b.email) || !subject || !message)
    return NextResponse.json({ error: "Please complete every field (message min. 10 characters)." }, { status: 422 });
  await mutate((db) => { db.messages.push({ id: newId(), name, email: String(b.email).trim(), subject, message, createdAt: new Date().toISOString() }); });
  return NextResponse.json({ message: `Thanks ${name.split(" ")[0]}! We’ll reply within one working day.` }, { status: 201 });
}
