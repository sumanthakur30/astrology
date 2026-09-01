"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setError("Galat password");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form onSubmit={onSubmit} className="card-ja w-full p-8">
        <h1 className="font-serif text-3xl">JhaAstro Admin</h1>
        <p className="mt-2 text-sm text-muted">Password environment variable ADMIN_PASSWORD se aata hai.</p>
        <label htmlFor="pw" className="mt-6">
          Password
        </label>
        <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error ? <p className="mt-2 text-sm text-maroon">{error}</p> : null}
        <button type="submit" className="btn-primary mt-5 w-full">
          Sign in
        </button>
      </form>
    </div>
  );
}
