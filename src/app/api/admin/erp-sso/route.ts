import { NextResponse } from "next/server";
import { createHmac } from "crypto";
import { requireAdmin } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

function b64url(input: Buffer | string) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export async function POST() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const secret = process.env.JYOTISH_SSO_SECRET || "local-jhaastro-sso-dev-secret-change-me";
  const key = secret.length >= 32 ? secret : secret.padEnd(32, "0");
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = b64url(
    JSON.stringify({
      iss: "jhaastro.com",
      aud: "sugamflow-astro",
      sub: "jhaastro-admin",
      organization_id: process.env.JYOTISH_ORG || "JHAASTRO",
      role: "admin",
      iat: now,
      exp: now + 60,
      jti: `jti_${now}_${Math.random().toString(36).slice(2, 8)}`,
    }),
  );
  const sig = b64url(createHmac("sha256", key).update(`${header}.${payload}`).digest());
  const token = `${header}.${payload}.${sig}`;
  const erp = (process.env.SUGAMFLOW_ERP_URL || "http://localhost:4200/astro").replace(/\/$/, "");
  return NextResponse.json({ url: `${erp}?sso=1`, token });
}
