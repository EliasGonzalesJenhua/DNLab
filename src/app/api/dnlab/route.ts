import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { leads, quoteRequests } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  try {
    if (body.kind === "quote") {
      const name = String(body.name || "").trim();
      const email = String(body.email || "").trim();
      const products = String(body.products || "").trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !products) {
        return NextResponse.json({ ok: false, error: "Nombre, correo válido y producto son obligatorios." }, { status: 400 });
      }
      const [row] = await db.insert(quoteRequests).values({ name, email, products }).returning();
      return NextResponse.json({ ok: true, item: row });
    }
    const [row] = await db.insert(leads).values({
      name: body.name || "", email: body.email || "", phone: body.phone || "",
      subject: body.subject || "Consulta general", message: body.message || "",
    }).returning();
    return NextResponse.json({ ok: true, item: row });
  } catch (e) {
    return NextResponse.json({ ok: false, fallback: true, error: String(e) });
  }
}
