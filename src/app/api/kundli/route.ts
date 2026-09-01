import { NextResponse } from "next/server";
import { enqueue } from "@/lib/integration/outbox";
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
  await enqueue("kundli.upsert", {
    name: item.name,
    mobile: item.mobile,
    email: item.email,
    date_of_birth: item.dob,
    time_of_birth: item.birthTime,
    birth_place: item.birthPlace,
    external_customer_id: `JHA-CUST-${item.mobile}`,
    external_person_id: item.id,
    external_kundli_id: item.id,
    source: "jhaastro.com",
  });
  return NextResponse.json({
    request: item,
    message: "Your Kundli request has been received.",
    followup:
      "Pandit Ji aapki Kundli ka vishleshan karke aapko margdarshan denge. Automated chart generation is not enabled on this site.",
  });
}
