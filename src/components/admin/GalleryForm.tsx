"use client";

import { useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/lib/types";

export function GalleryForm({
  items,
  onSave,
  onReload,
}: {
  items: GalleryImage[];
  onSave: (next: GalleryImage[]) => Promise<void>;
  onReload: () => Promise<void>;
}) {
  const [list, setList] = useState(items);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setList(items);
  }, [items]);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setErr("");
    const body = new FormData();
    Array.from(files).forEach((f) => body.append("files", f));
    const res = await fetch("/api/admin/gallery-upload", { method: "POST", body });
    setBusy(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setErr(j.error || "Upload failed");
      return;
    }
    if (inputRef.current) inputRef.current.value = "";
    await onReload();
  }

  return (
    <div className="mt-6 space-y-4">
      <p className="text-sm text-muted">
        Select several photos at once (JPG, PNG, WebP, GIF — max 8 MB each). They appear on{" "}
        <a href="/gallery" className="text-maroon underline" target="_blank" rel="noreferrer">
          /gallery
        </a>{" "}
        when Published is checked. Save captions after upload.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        disabled={busy}
        onChange={(e) => upload(e.target.files)}
      />
      {busy ? <p className="text-sm">Uploading…</p> : null}
      {err ? <p className="text-sm text-maroon">{err}</p> : null}

      {list.map((g, i) => (
        <div key={g.id} className="card-ja grid gap-3 p-4 md:grid-cols-[140px_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.src} alt="" className="h-32 w-full rounded-lg object-cover" />
          <div className="space-y-2">
            <label>
              Caption (English)
              <input
                value={g.caption}
                onChange={(e) => {
                  const next = [...list];
                  next[i] = { ...g, caption: e.target.value };
                  setList(next);
                }}
              />
            </label>
            <label>
              Caption (Hindi)
              <input
                value={g.captionHi || ""}
                onChange={(e) => {
                  const next = [...list];
                  next[i] = { ...g, captionHi: e.target.value };
                  setList(next);
                }}
              />
            </label>
            <label className="flex items-center gap-2 font-normal">
              <input
                type="checkbox"
                className="w-auto"
                checked={g.published}
                onChange={(e) => {
                  const next = [...list];
                  next[i] = { ...g, published: e.target.checked };
                  setList(next);
                }}
              />
              Published
            </label>
            <button
              type="button"
              className="text-sm text-maroon"
              onClick={() => setList(list.filter((x) => x.id !== g.id))}
            >
              Remove from list
            </button>
          </div>
        </div>
      ))}

      <button type="button" className="btn-primary" onClick={() => onSave(list)}>
        Save gallery
      </button>
    </div>
  );
}
