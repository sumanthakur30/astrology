import { NextResponse } from "next/server";
import { getKundliRequests, newId, saveKundliRequests } from "@/lib/store";
import type { KundliRequest } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<KundliRequest>;
  if (!body.name?.trim() || !body.dob || !body.birthPlace?.trim() || !body.mobile?.trim()) {
    return NextResponse.json(
      { error: "Name, date of birth, birth place and mobile are required." },
      { status: 400 },
    );
  }
  const item: KundliRequest = {
    id: newId("KL"),
    name: body.name.trim(),
    dob: body.dob,
    birthTime: body.birthTime || "",
    birthPlace: body.birthPlace.trim(),
    mobile: body.mobile.trim(),
    email: (body.email || "").trim(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  const all = await getKundliRequests();
  all.unshift(item);
  await saveKundliRequests(all);
  return NextResponse.json({
    request: item,
    message: "Your Kundli request has been received.",
    followup:
      "Pandit Ji aapki Kundli ka vishleshan karke aapko margdarshan denge. Automated chart generation is not enabled on this site.",
  });
}
