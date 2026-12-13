import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { manuals, ragQueries, reports, savedViews, workOrders, machines } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

const seedMachines = [
  { code: "MOT-001", name: "Motor principal M1", type: "Motor eléctrico", plant: "Planta Norte", status: "En alerta", risk: 84, temperature: 88, vibration: 8, pressure: 118 },
  { code: "BOM-014", name: "Bomba hidráulica BH-14", type: "Bomba hidráulica", plant: "Planta Norte", status: "Crítica", risk: 92, temperature: 94, vibration: 11, pressure: 96 },
  { code: "CMP-007", name: "Compresor de aire C7", type: "Compresor", plant: "Planta Sur", status: "Operativa", risk: 31, temperature: 71, vibration: 4, pressure: 142 },
  { code: "RED-003", name: "Reductor R-3", type: "Reductor", plant: "Planta Norte", status: "Operativa", risk: 44, temperature: 76, vibration: 5, pressure: 121 },
  { code: "VEN-022", name: "Ventilador industrial V22", type: "Ventilador", plant: "Planta Sur", status: "En alerta", risk: 67, temperature: 82, vibration: 7, pressure: 110 },
  { code: "TRN-009", name: "Transportador T9", type: "Transportador", plant: "Planta Este", status: "Operativa", risk: 18, temperature: 64, vibration: 2, pressure: 128 },
];

const seedManuals = [
  { title: "Manual de mantenimiento — Bomba hidráulica BH-14", equipment: "Bomba hidráulica BH-14", category: "Hidráulica", pages: 186, size: "12.4 MB", chunks: 842 },
  { title: "Motor eléctrico trifásico — Diagnóstico y fallas", equipment: "Motor principal M1", category: "Eléctrica", pages: 142, size: "9.1 MB", chunks: 611 },
  { title: "Compresor de aire C7 — Operación segura", equipment: "Compresor de aire C7", category: "Neumática", pages: 98, size: "6.8 MB", chunks: 405 },
  { title: "Reductores y caja de engranajes — Lubricación", equipment: "Reductor R-3", category: "Mecánica", pages: 164, size: "10.2 MB", chunks: 720 },
  { title: "Vibración industrial ISO 10816 — Guía práctica", equipment: "Todos los equipos", category: "Telemetría", pages: 76, size: "5.3 MB", chunks: 298 },
];

async function ensureSeed() {
  const [m] = await db.select().from(machines).limit(1);
  if (!m) await db.insert(machines).values(seedMachines);
  const [man] = await db.select().from(manuals).limit(1);
  if (!man) await db.insert(manuals).values(seedManuals);
}

export async function GET() {
  try {
    await ensureSeed();
    const [machinesData, manualsData, queriesData, reportsData, viewsData, ordersData] = await Promise.all([
      db.select().from(machines).orderBy(desc(machines.risk)),
      db.select().from(manuals).orderBy(desc(manuals.updatedAt)),
      db.select().from(ragQueries).orderBy(desc(ragQueries.createdAt)).limit(30),
      db.select().from(reports).orderBy(desc(reports.createdAt)).limit(20),
      db.select().from(savedViews).orderBy(desc(savedViews.createdAt)).limit(20),
      db.select().from(workOrders).orderBy(desc(workOrders.createdAt)).limit(20),
    ]);
    return NextResponse.json({ machines: machinesData, manuals: manualsData, queries: queriesData, reports: reportsData, views: viewsData, workOrders: ordersData });
  } catch (e) {
    // Fallback graceful if DB not yet pushed: return seed shapes
    return NextResponse.json({
      machines: seedMachines.map((s, i) => ({ id: i + 1, ...s })),
      manuals: seedManuals.map((s, i) => ({ id: i + 1, ...s, updatedAt: new Date().toISOString() })),
      queries: [], reports: [], views: [], workOrders: [], fallback: String(e),
    });
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const action = body.action as string;

  try {
    if (action === "addManual") {
      const [row] = await db.insert(manuals).values({
        title: body.title, equipment: body.equipment || "Todos los equipos", category: body.category || "General",
        pages: Number(body.pages) || 100, size: body.size || "4.2 MB", chunks: (Number(body.pages) || 100) * 4,
      }).returning();
      return NextResponse.json({ ok: true, item: row });
    }
    if (action === "addQuery") {
      const [row] = await db.insert(ragQueries).values({
        question: body.question, answer: body.answer, source: body.source || "", page: Number(body.page) || 1,
      }).returning();
      return NextResponse.json({ ok: true, item: row });
    }
    if (action === "addReport") {
      const [row] = await db.insert(reports).values({
        title: body.title, type: body.type, period: body.period, format: body.format,
      }).returning();
      return NextResponse.json({ ok: true, item: row });
    }
    if (action === "addView") {
      const [row] = await db.insert(savedViews).values({
        name: body.name, description: body.description || "", template: body.template || "Panel principal",
      }).returning();
      return NextResponse.json({ ok: true, item: row });
    }
    if (action === "addWorkOrder") {
      const [row] = await db.insert(workOrders).values({
        title: body.title, machine: body.machine, priority: body.priority || "Media",
      }).returning();
      return NextResponse.json({ ok: true, item: row });
    }
    if (action === "updateMachineRisk") {
      await db.update(machines).set({ risk: body.risk, status: body.status }).where(eq(machines.id, Number(body.id)));
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, error: "acción desconocida" }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ ok: false, fallback: true, error: String(e) }, { status: 200 });
  }
}
