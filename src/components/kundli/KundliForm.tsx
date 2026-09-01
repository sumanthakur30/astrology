"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";

export function KundliForm({ locale }: { locale: Locale }) {
  const m = t(locale);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<{ id: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/kundli", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, dob, birthTime, birthPlace, mobile, email }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error || m.klFailed);
      return;
    }
    setResult({ id: data.request.id });
  }

  if (result) {
    return (
      <div className="card-ja p-6">
        <h2 className="font-serif text-2xl">{m.klDone}</h2>
        <p className="mt-3 text-muted">{m.klFollow}</p>
        <p className="mt-2 text-sm">
          {m.klId}: {result.id}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-ja grid gap-3 p-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="kn">{m.klName}</label>
        <input id="kn" required value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="kd">{m.klDob}</label>
        <input id="kd" type="date" required value={dob} onChange={(e) => setDob(e.target.value)} />
      </div>
      <div>
        <label htmlFor="kt">{m.klTob}</label>
        <input id="kt" type="time" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} />
      </div>
      <div>
        <label htmlFor="kp">{m.klPlace}</label>
        <input id="kp" required value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} />
      </div>
      <div>
        <label htmlFor="km">{m.klMobile}</label>
        <input id="km" required value={mobile} onChange={(e) => setMobile(e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="ke">{m.klEmail}</label>
        <input id="ke" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      {error ? <p className="sm:col-span-2 text-sm text-maroon">{error}</p> : null}
      <button type="submit" className="btn-primary sm:col-span-2" disabled={busy}>
        {busy ? m.klSending : m.klSubmit}
      </button>
    </form>
  );
}
