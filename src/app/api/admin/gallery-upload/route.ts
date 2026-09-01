import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { getGallery, newId, saveGallery } from "@/lib/store";
import type { GalleryImage } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const MAX_BYTES = 8 * 1024 * 1024;

function galleryDir() {
  return path.join(process.cwd(), "public", "gallery");
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const form = await req.formData();
  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  if (!files.length) {
    return NextResponse.json({ error: "No files" }, { status: 400 });
  }

  await fs.mkdir(galleryDir(), { recursive: true });
  const existing = await getGallery();
  const added: GalleryImage[] = [];

  for (const file of files) {
    if (!ALLOWED.has(file.type)) {
      return NextResponse.json(
        { error: `Unsupported type: ${file.name || file.type}` },
        { status: 400 },
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: `${file.name} is larger than 8 MB` }, { status: 400 });
    }
    const id = newId("gal");
    const ext = EXT[file.type] || ".jpg";
    const filename = `${id}${ext}`;
    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(galleryDir(), filename), buf);
    added.push({
      id,
      src: `/gallery/${filename}`,
      caption: "",
      captionHi: "",
      published: true,
      createdAt: new Date().toISOString(),
    });
  }

  await saveGallery([...added, ...existing]);
  return NextResponse.json({ ok: true, added });
}
