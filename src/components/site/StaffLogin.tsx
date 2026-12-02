"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";

export function StaffLogin({ locale }: { locale: Locale }) {
  const m = t(locale);
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/staff-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const body = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !body.url) {
        setError(body.error || m.staffLoginError);
        return;
      }
      window.location.href = body.url;
    } catch {
      setError(m.staffLoginError);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        className="rounded-full border-2 border-maroon bg-[#fff8ee] px-3 py-1.5 text-sm font-bold text-maroon"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {m.staffLogin}
      </button>
      {open ? (
        <form
          onSubmit={onSubmit}
          className="absolute right-0 z-50 mt-2 w-[16.5rem] rounded-xl border border-line bg-card p-3 shadow-lg"
        >
          <p className="mb-2 text-xs font-semibold text-muted">{m.staffLoginHint}</p>
          <label htmlFor="staff-user">{m.staffUsername}</label>
          <input
            id="staff-user"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label htmlFor="staff-pass" className="mt-2">
            {m.staffPassword}
          </label>
          <input
            id="staff-pass"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error ? <p className="mt-2 text-sm text-maroon">{error}</p> : null}
          <button type="submit" className="btn-primary mt-3 w-full py-2 text-sm" disabled={busy}>
            {busy ? m.staffLoginBusy : m.staffLoginGo}
          </button>
        </form>
      ) : null}
    </div>
  );
}
