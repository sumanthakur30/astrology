import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type AuthLoginBody = {
  shopId?: string;
  tenantId?: number;
  username?: string;
  accessToken?: string | null;
  mfaRequired?: boolean | null;
  message?: string;
};

function erpBase(): string {
  return (process.env.SUGAMFLOW_ERP_URL || "https://astro.sugamflow.com").replace(/\/$/, "");
}

function shopId(): string {
  return (process.env.JYOTISH_SHOP_ID || process.env.JYOTISH_ORG || "JHAASTRO").trim();
}

function authLoginUrl(): string {
  const raw = (process.env.SUGAMFLOW_AUTH_URL || "https://sugamflow.com/api/v1/auth/login").trim();
  return raw.endsWith("/login") ? raw : `${raw.replace(/\/$/, "")}/login`;
}

export async function POST(req: Request) {
  let username = "";
  let password = "";
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    username = (body.username || "").trim();
    password = body.password || "";
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!username || !password) {
    return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(authLoginUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ shopId: shopId(), username, password }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "Could not reach SugamFlow login." }, { status: 502 });
  }

  let payload: AuthLoginBody = {};
  try {
    payload = (await upstream.json()) as AuthLoginBody;
  } catch {
    payload = {};
  }

  if (!upstream.ok) {
    return NextResponse.json(
      { error: payload.message || "Invalid shop credentials" },
      { status: upstream.status === 401 ? 401 : 400 },
    );
  }
  if (payload.mfaRequired) {
    return NextResponse.json(
      { error: "This account requires a second factor. Sign in at sugamflow.com first." },
      { status: 401 },
    );
  }
  const token = payload.accessToken;
  if (!token) {
    return NextResponse.json({ error: "Login did not return a session." }, { status: 502 });
  }

  const tenantId = payload.tenantId != null ? String(payload.tenantId) : "";
  const url = `${erpBase()}/#sso=${encodeURIComponent(token)}`;
  return NextResponse.json({
    url,
    shopId: payload.shopId || shopId(),
    tenantId,
    username: payload.username || username,
  });
}
