import { NextResponse } from "next/server";
import { getPublicPayload } from "@/lib/public";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPublicPayload();
  return NextResponse.json(data);
}
