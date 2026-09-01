import { promises as fs } from "fs";
import path from "path";

export type OutboxStatus = "PENDING" | "PROCESSING" | "SUCCESS" | "FAILED" | "RETRYING";

export interface OutboxItem {
  id: string;
  eventType: "customer.upsert" | "kundli.upsert" | "booking.upsert";
  payload: Record<string, unknown>;
  status: OutboxStatus;
  retryCount: number;
  lastError?: string;
  createdAt: string;
  processedAt?: string;
  erpIds?: Record<string, string>;
}

const FILE = path.join(process.cwd(), "data", "integration-outbox.json");

const BACKOFF_MS = [60_000, 300_000, 900_000, 1_800_000, 3_600_000];

async function readAll(): Promise<OutboxItem[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as OutboxItem[];
  } catch {
    return [];
  }
}

async function writeAll(items: OutboxItem[]): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(items, null, 2) + "\n", "utf8");
}

export async function enqueue(
  eventType: OutboxItem["eventType"],
  payload: Record<string, unknown>,
): Promise<OutboxItem> {
  const item: OutboxItem = {
    id: `evt_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    eventType,
    payload,
    status: "PENDING",
    retryCount: 0,
    createdAt: new Date().toISOString(),
  };
  const all = await readAll();
  all.unshift(item);
  await writeAll(all);
  void drainOutbox();
  return item;
}

function configured() {
  const url = process.env.SUGAMFLOW_JYOTISH_URL || "";
  const key = process.env.JYOTISH_API_KEY || "";
  const org = process.env.JYOTISH_ORG || "JHAASTRO";
  return { url: url.replace(/\/$/, ""), key, org, ready: Boolean(url && key) };
}

function pathFor(type: OutboxItem["eventType"]): string {
  if (type === "booking.upsert") return "/public/bookings";
  if (type === "kundli.upsert") return "/public/kundlis";
  return "/public/customers";
}

export async function drainOutbox(): Promise<void> {
  const cfg = configured();
  if (!cfg.ready) return;
  const all = await readAll();
  const now = Date.now();
  for (const item of all) {
    if (item.status === "SUCCESS") continue;
    const wait = BACKOFF_MS[Math.min(item.retryCount, BACKOFF_MS.length - 1)];
    if (item.status === "RETRYING" && item.processedAt) {
      if (now - Date.parse(item.processedAt) < wait) continue;
    }
    item.status = "PROCESSING";
    try {
      const res = await fetch(`${cfg.url}${pathFor(item.eventType)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Jyotish-Org": cfg.org,
          "X-Jyotish-Api-Key": cfg.key,
          "Idempotency-Key": item.id,
        },
        body: JSON.stringify(item.payload),
      });
      const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (!res.ok) {
        throw new Error((json as { error?: { message?: string } }).error?.message || `HTTP ${res.status}`);
      }
      item.status = "SUCCESS";
      item.erpIds = {
        customer_id: String(json.customer_id || ""),
        person_id: String(json.person_id || ""),
        kundli_id: String(json.kundli_id || ""),
        booking_id: String(json.booking_id || ""),
      };
      item.lastError = undefined;
      item.processedAt = new Date().toISOString();
    } catch (e) {
      item.retryCount += 1;
      item.status = "RETRYING";
      item.lastError = e instanceof Error ? e.message : "sync failed";
      item.processedAt = new Date().toISOString();
    }
  }
  await writeAll(all);
}

export async function listOutbox(): Promise<OutboxItem[]> {
  return readAll();
}
