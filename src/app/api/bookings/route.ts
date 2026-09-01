import { NextResponse } from "next/server";
import { enqueue } from "@/lib/integration/outbox";
import {
  getAppointments,
  getServices,
  getSettings,
  newId,
  saveAppointments,
} from "@/lib/store";
import { whatsappHref } from "@/lib/whatsapp";
import type { Appointment } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Appointment>;
  if (!body.name?.trim() || !body.mobile?.trim() || !body.serviceId || !body.date || !body.time) {
    return NextResponse.json({ error: "Name, mobile, service, date and time are required." }, { status: 400 });
  }
  const services = await getServices();
  const svc = services.find((s) => s.id === body.serviceId);
  const item: Appointment = {
    id: newId("JA"),
    serviceId: body.serviceId,
    serviceName: svc?.name || body.serviceName || "Consultation",
    date: body.date,
    time: body.time,
    name: body.name.trim(),
    mobile: body.mobile.trim(),
    email: (body.email || "").trim(),
    dob: body.dob || "",
    birthTime: body.birthTime || "",
    birthPlace: body.birthPlace || "",
    concern: body.concern || "",
    mode: body.mode || "online",
    paymentStatus: body.paymentStatus || "unpaid",
    paymentMethod: body.paymentMethod || "pay_later",
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  const all = await getAppointments();
  all.unshift(item);
  await saveAppointments(all);
  await enqueue("booking.upsert", {
    name: item.name,
    mobile: item.mobile,
    email: item.email,
    date_of_birth: item.dob,
    time_of_birth: item.birthTime,
    birth_place: item.birthPlace,
    service_id: item.serviceId,
    service_name: item.serviceName,
    booking_date: item.date,
    booking_time: item.time,
    mode: item.mode,
    payment_status: item.paymentStatus,
    concern: item.concern,
    external_customer_id: `JHA-CUST-${item.mobile}`,
    external_booking_id: item.id,
    external_kundli_id: item.dob ? item.id : undefined,
    source: "jhaastro.com",
  });

  const settings = await getSettings();
  const msg = `Namaste, meri booking confirm karein. Appointment ID: ${item.id}, ${item.serviceName}, ${item.date} ${item.time}.`;
  const wa = whatsappHref(settings.whatsapp, msg);

  return NextResponse.json({
    appointment: item,
    whatsappConfirmUrl: wa,
    notice:
      "Confirmation WhatsApp/SMS/email only go out when those channels are configured in Admin → Settings.",
  });
}
