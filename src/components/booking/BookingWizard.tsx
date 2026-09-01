"use client";

import { useMemo, useState } from "react";
import type { Appointment, ServiceItem, SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";
import { serviceModeLabel, serviceName, serviceShort } from "@/lib/i18n/copy";

export function BookingWizard({
  services,
  settings,
  presetServiceId,
  locale,
}: {
  services: ServiceItem[];
  settings: SiteSettings;
  presetServiceId?: string;
  locale: Locale;
}) {
  const m = t(locale);
  const steps = [m.bkService, m.bkDate, m.bkTime, m.bkDetails, m.bkPayment, m.bkConfirm];
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(presetServiceId || services[0]?.id || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [concern, setConcern] = useState("");
  const [mode, setMode] = useState("online");
  const [paymentMethod, setPaymentMethod] = useState(settings.upiId ? "upi" : "pay_later");
  const [done, setDone] = useState<Appointment | null>(null);
  const [wa, setWa] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const service = useMemo(() => services.find((s) => s.id === serviceId), [services, serviceId]);
  const minDate = new Date().toISOString().slice(0, 10);

  async function submit() {
    setBusy(true);
    setError("");
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serviceId,
        date,
        time,
        name,
        mobile,
        email,
        dob,
        birthTime,
        birthPlace,
        concern,
        mode,
        paymentMethod,
        paymentStatus: paymentMethod === "pay_later" ? "pay_later" : "unpaid",
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error || m.bkFailed);
      return;
    }
    setDone(data.appointment);
    setWa(data.whatsappConfirmUrl);
    setStep(5);
  }

  return (
    <div className="card-ja p-5 sm:p-8">
      <ol className="mb-6 flex flex-wrap gap-2 text-xs">
        {steps.map((s, i) => (
          <li
            key={s}
            className={`rounded-full px-3 py-1 ${i === step ? "bg-maroon text-white" : "bg-cream-2"}`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div>
          <label htmlFor="svc">{m.bkSelectService}</label>
          <select id="svc" value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {serviceName(s, locale)}
              </option>
            ))}
          </select>
          <p className="mt-3 text-sm text-muted">{service ? serviceShort(service, locale) : ""}</p>
        </div>
      )}

      {step === 1 && (
        <div>
          <label htmlFor="dt">{m.bkSelectDate}</label>
          <input id="dt" type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      )}

      {step === 2 && (
        <div>
          <label>{m.bkSelectTime}</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {settings.availableSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                className={`rounded-full border px-4 py-2 ${time === slot ? "border-maroon bg-cream-2" : "border-line"}`}
                onClick={() => setTime(slot)}
              >
                {slot}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">{m.bkSlotsHint}</p>
        </div>
      )}

      {step === 3 && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name">{m.bkName}</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="mob">{m.bkMobile}</label>
            <input id="mob" value={mobile} onChange={(e) => setMobile(e.target.value)} />
          </div>
          <div>
            <label htmlFor="em">{m.bkEmail}</label>
            <input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="dob">{m.bkDob}</label>
            <input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
          </div>
          <div>
            <label htmlFor="bt">{m.bkBirthTime}</label>
            <input id="bt" type="time" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bp">{m.bkBirthPlace}</label>
            <input id="bp" value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="q">{m.bkConcern}</label>
            <textarea id="q" rows={3} value={concern} onChange={(e) => setConcern(e.target.value)} />
          </div>
          <div>
            <label htmlFor="mode">{m.bkMode}</label>
            <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="online">{m.modeOnline}</option>
              <option value="offline">{m.modeOffline}</option>
            </select>
          </div>
        </div>
      )}

      {step === 4 && !done && (
        <div>
          <p className="text-sm text-muted">{locale === "hi" ? m.paymentNoteDefault : settings.paymentNote}</p>
          {settings.upiId ? <p className="mt-3 text-sm">UPI: {settings.upiId}</p> : null}
          <div className="mt-4 space-y-2">
            {settings.upiId ? (
              <label className="flex items-center gap-2 font-normal">
                <input
                  type="radio"
                  className="w-auto"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                {m.bkUpiUnpaid}
              </label>
            ) : null}
            <label className="flex items-center gap-2 font-normal">
              <input
                type="radio"
                className="w-auto"
                checked={paymentMethod === "pay_later"}
                onChange={() => setPaymentMethod("pay_later")}
              />
              {m.bkPayLater}
            </label>
          </div>
          {error ? <p className="mt-3 text-sm text-maroon">{error}</p> : null}
        </div>
      )}

      {done && (
        <div>
          <h2 className="font-serif text-2xl">{m.bkReceived}</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              {m.bkApptId}: {done.id}
            </li>
            <li>
              {m.bkDate}: {done.date}
            </li>
            <li>
              {m.bkTime}: {done.time}
            </li>
            <li>
              {m.bkService}: {service ? serviceName(service, locale) : done.serviceName}
            </li>
            <li>
              {m.bkMode}: {serviceModeLabel(done.mode, m)}
            </li>
            <li>
              {m.bkPayStatus}: {done.paymentStatus}
            </li>
          </ul>
          {wa ? (
            <a href={wa} className="btn-primary mt-5" target="_blank" rel="noreferrer">
              {m.bkWaConfirm}
            </a>
          ) : (
            <p className="mt-4 text-sm text-muted">{m.bkWaMissing}</p>
          )}
        </div>
      )}

      {!done && (
        <div className="mt-6 flex flex-wrap gap-3">
          {step > 0 ? (
            <button type="button" className="btn-secondary" onClick={() => setStep((s) => s - 1)}>
              {m.bkBack}
            </button>
          ) : null}
          {step < 4 ? (
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                if (step === 1 && !date) return;
                if (step === 2 && !time) return;
                setStep((s) => s + 1);
              }}
            >
              {m.bkContinue}
            </button>
          ) : (
            <button type="button" className="btn-primary" disabled={busy} onClick={submit}>
              {busy ? m.bkSaving : m.bkConfirmBtn}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
