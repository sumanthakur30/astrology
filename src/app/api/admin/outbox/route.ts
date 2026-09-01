import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { drainOutbox, listOutbox } from "@/lib/integration/outbox";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json({ items: await listOutbox() });
}

export async function POST() {
  const denied = await requireAdmin();
  if (denied) return denied;
  await drainOutbox();
  return NextResponse.json({ items: await listOutbox() });
}
