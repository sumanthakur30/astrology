import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import {
  getAppointments,
  getArticles,
  getKundliRequests,
  getPandit,
  getServices,
  getSettings,
  getTestimonials,
  saveAppointments,
  saveArticles,
  saveKundliRequests,
  savePandit,
  saveServices,
  saveSettings,
  saveTestimonials,
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const [settings, pandit, services, testimonials, articles, appointments, kundli] =
    await Promise.all([
      getSettings(),
      getPandit(),
      getServices(),
      getTestimonials(),
      getArticles(),
      getAppointments(),
      getKundliRequests(),
    ]);
  return NextResponse.json({
    settings,
    pandit,
    services,
    testimonials,
    articles,
    appointments,
    kundli,
  });
}

export async function PUT(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json();
  const key = body?.key as string;
  const value = body?.value;
  switch (key) {
    case "settings":
      await saveSettings(value);
      break;
    case "pandit":
      await savePandit(value);
      break;
    case "services":
      await saveServices(value);
      break;
    case "testimonials":
      await saveTestimonials(value);
      break;
    case "articles":
      await saveArticles(value);
      break;
    case "appointments":
      await saveAppointments(value);
      break;
    case "kundli":
      await saveKundliRequests(value);
      break;
    default:
      return NextResponse.json({ error: "Unknown key" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
