"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type {
  Appointment,
  Article,
  KundliRequest,
  PanditProfile,
  ServiceItem,
  SiteSettings,
  Testimonial,
  GalleryImage,
} from "@/lib/types";
import { newClientId } from "./ids";
import { GalleryForm } from "./GalleryForm";

type Tab =
  | "profile"
  | "services"
  | "appointments"
  | "kundli"
  | "testimonials"
  | "blog"
  | "gallery"
  | "sync"
  | "settings";

type Bundle = {
  settings: SiteSettings;
  pandit: PanditProfile;
  services: ServiceItem[];
  testimonials: Testimonial[];
  articles: Article[];
  appointments: Appointment[];
  kundli: KundliRequest[];
  gallery: GalleryImage[];
};

const TABS: { id: Tab; label: string }[] = [
  { id: "profile", label: "Pandit Profile" },
  { id: "services", label: "Services" },
  { id: "appointments", label: "Appointments" },
  { id: "kundli", label: "Kundli Requests" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
  { id: "gallery", label: "Gallery" },
  { id: "sync", label: "SugamFlow sync" },
  { id: "settings", label: "Website Settings" },
];

async function save(key: string, value: unknown) {
  const res = await fetch("/api/admin/data", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, value }),
  });
  if (!res.ok) throw new Error("Save failed");
}

export function AdminDesk() {
  const [tab, setTab] = useState<Tab>("appointments");
  const [data, setData] = useState<Bundle | null>(null);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/admin/data");
    if (res.status === 401) {
      window.location.href = "/admin/login";
      return;
    }
    setData(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  if (!data) return <p className="p-8">Loading…</p>;

  return (
    <div className="container-ja py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Admin</h1>
        <div className="flex gap-3">
          <button
            type="button"
            className="btn-secondary"
            onClick={async () => {
              const res = await fetch("/api/admin/erp-sso", { method: "POST" });
              if (!res.ok) return;
              const j = await res.json();
              window.open(j.url || "http://localhost:4200/astro", "_blank");
            }}
          >
            SugamFlow ERP
          </button>
          <Link href="/" className="btn-secondary">
            View site
          </Link>
          <button
            type="button"
            className="btn-secondary"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              window.location.href = "/admin/login";
            }}
          >
            Logout
          </button>
        </div>
      </div>
      {msg ? <p className="mt-3 text-sm text-saffron">{msg}</p> : null}
      <nav className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`rounded-full px-3 py-1.5 text-sm ${tab === t.id ? "bg-maroon text-white" : "bg-cream-2"}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "profile" && (
        <ProfileForm
          pandit={data.pandit}
          onSave={async (pandit) => {
            await save("pandit", pandit);
            setData({ ...data, pandit });
            setMsg("Profile saved");
          }}
        />
      )}
      {tab === "settings" && (
        <SettingsForm
          settings={data.settings}
          onSave={async (settings) => {
            await save("settings", settings);
            setData({ ...data, settings });
            setMsg("Settings saved");
          }}
        />
      )}
      {tab === "services" && (
        <ServicesForm
          items={data.services}
          onSave={async (services) => {
            await save("services", services);
            setData({ ...data, services });
            setMsg("Services saved");
          }}
        />
      )}
      {tab === "appointments" && (
        <AppointmentsForm
          items={data.appointments}
          onSave={async (appointments) => {
            await save("appointments", appointments);
            setData({ ...data, appointments });
            setMsg("Appointments updated");
          }}
        />
      )}
      {tab === "kundli" && (
        <KundliAdmin
          items={data.kundli}
          onSave={async (kundli) => {
            await save("kundli", kundli);
            setData({ ...data, kundli });
            setMsg("Kundli queue updated");
          }}
        />
      )}
      {tab === "testimonials" && (
        <TestimonialsForm
          items={data.testimonials}
          onSave={async (testimonials) => {
            await save("testimonials", testimonials);
            setData({ ...data, testimonials });
            setMsg("Testimonials saved");
          }}
        />
      )}
      {tab === "blog" && (
        <BlogForm
          items={data.articles}
          onSave={async (articles) => {
            await save("articles", articles);
            setData({ ...data, articles });
            setMsg("Articles saved");
          }}
        />
      )}
      {tab === "gallery" && (
        <GalleryForm
          items={data.gallery || []}
          onSave={async (gallery) => {
            await save("gallery", gallery);
            setData({ ...data, gallery });
            setMsg("Gallery saved");
          }}
          onReload={load}
        />
      )}
      {tab === "sync" && <SyncPanel />}
    </div>
  );
}

function SyncPanel() {
  const [items, setItems] = useState<{ id: string; eventType: string; status: string; lastError?: string; retryCount: number }[]>([]);
  useEffect(() => {
    fetch("/api/admin/outbox")
      .then((r) => r.json())
      .then((j) => setItems(j.items || []));
  }, []);
  return (
    <div className="mt-6">
      <p className="text-sm text-muted">
        Kundli and booking submissions stay on this site even if SugamFlow is down. Failed rows retry automatically.
        Set <code>SUGAMFLOW_JYOTISH_URL</code> and <code>JYOTISH_API_KEY</code> in the server env.
      </p>
      <button
        type="button"
        className="btn-secondary mt-3"
        onClick={async () => {
          const res = await fetch("/api/admin/outbox", { method: "POST" });
          const j = await res.json();
          setItems(j.items || []);
        }}
      >
        Retry now
      </button>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.id} className="card-ja p-3">
            {i.eventType} · {i.status} · retries {i.retryCount}
            {i.lastError ? ` · ${i.lastError}` : ""}
          </li>
        ))}
        {!items.length ? <li className="text-muted">No sync events yet.</li> : null}
      </ul>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div>
      <label>{label}</label>
      {multiline ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

function ProfileForm({
  pandit,
  onSave,
}: {
  pandit: PanditProfile;
  onSave: (p: PanditProfile) => Promise<void>;
}) {
  const [p, setP] = useState(pandit);
  return (
    <div className="card-ja mt-6 grid gap-3 p-6">
      <Field label="Name" value={p.name} onChange={(name) => setP({ ...p, name })} />
      <Field label="Title (English)" value={p.title} onChange={(title) => setP({ ...p, title })} />
      <Field label="Title (Hindi)" value={p.titleHi || ""} onChange={(titleHi) => setP({ ...p, titleHi })} />
      <Field label="Photo URL" value={p.photoUrl} onChange={(photoUrl) => setP({ ...p, photoUrl })} />
      <Field label="About (Hindi)" value={p.about} multiline onChange={(about) => setP({ ...p, about })} />
      <Field label="About (English)" value={p.aboutEn || ""} multiline onChange={(aboutEn) => setP({ ...p, aboutEn })} />
      <Field
        label="Experience years (only if real)"
        value={p.experienceYears}
        onChange={(experienceYears) => setP({ ...p, experienceYears })}
      />
      <Field
        label="Consultations count (only if real)"
        value={p.consultationsCount}
        onChange={(consultationsCount) => setP({ ...p, consultationsCount })}
      />
      <Field
        label="Expertise (comma separated)"
        value={p.expertise.join(", ")}
        onChange={(v) => setP({ ...p, expertise: v.split(",").map((x) => x.trim()).filter(Boolean) })}
      />
      <Field
        label="Languages (comma separated)"
        value={p.languages.join(", ")}
        onChange={(v) => setP({ ...p, languages: v.split(",").map((x) => x.trim()).filter(Boolean) })}
      />
      <Field label="Location (English)" value={p.location} onChange={(location) => setP({ ...p, location })} />
      <Field label="Location (Hindi)" value={p.locationHi || ""} onChange={(locationHi) => setP({ ...p, locationHi })} />
      <Field
        label="Consultation modes (English)"
        value={p.consultationModes}
        onChange={(consultationModes) => setP({ ...p, consultationModes })}
      />
      <Field
        label="Consultation modes (Hindi)"
        value={p.consultationModesHi || ""}
        onChange={(consultationModesHi) => setP({ ...p, consultationModesHi })}
      />
      <button type="button" className="btn-primary" onClick={() => onSave(p)}>
        Save profile
      </button>
    </div>
  );
}

function SettingsForm({
  settings,
  onSave,
}: {
  settings: SiteSettings;
  onSave: (s: SiteSettings) => Promise<void>;
}) {
  const [s, setS] = useState(settings);
  return (
    <div className="card-ja mt-6 grid gap-3 p-6 sm:grid-cols-2">
      {(
        [
          ["siteName", "Site name"],
          ["tagline", "Tagline"],
          ["organizationName", "Organization"],
          ["phone", "Office phone"],
          ["phoneResidence", "Residence phone"],
          ["whatsapp", "WhatsApp (digits with country code)"],
          ["whatsappPrefill", "WhatsApp default message"],
          ["email", "Email"],
          ["address", "Address (Delhi)"],
          ["address2", "Address (Ghaziabad)"],
          ["mapsEmbedUrl", "Google Maps embed URL"],
          ["consultationHours", "Consultation hours"],
          ["upiId", "UPI ID"],
          ["paymentNote", "Payment note"],
          ["youtube", "YouTube URL"],
          ["facebook", "Facebook URL"],
          ["instagram", "Instagram URL"],
          ["seoTitle", "SEO title"],
          ["seoDescription", "SEO description"],
          ["ogImage", "OG image URL"],
          ["siteUrl", "Site URL"],
        ] as const
      ).map(([key, label]) => (
        <Field key={key} label={label} value={String(s[key] || "")} onChange={(v) => setS({ ...s, [key]: v })} />
      ))}
      <Field
        label="Available slots (comma, HH:MM)"
        value={s.availableSlots.join(", ")}
        onChange={(v) =>
          setS({
            ...s,
            availableSlots: v.split(",").map((x) => x.trim()).filter(Boolean),
          })
        }
      />
      <div className="sm:col-span-2">
        <button type="button" className="btn-primary" onClick={() => onSave(s)}>
          Save settings
        </button>
      </div>
    </div>
  );
}

function ServicesForm({
  items,
  onSave,
}: {
  items: ServiceItem[];
  onSave: (s: ServiceItem[]) => Promise<void>;
}) {
  const [list, setList] = useState(items);
  return (
    <div className="mt-6 space-y-4">
      {list.map((s, i) => (
        <div key={s.id} className="card-ja grid gap-2 p-4 sm:grid-cols-2">
          <Field
            label="Name (English)"
            value={s.name}
            onChange={(name) => {
              const next = [...list];
              next[i] = { ...s, name };
              setList(next);
            }}
          />
          <Field
            label="Name (Hindi)"
            value={s.nameHi || ""}
            onChange={(nameHi) => {
              const next = [...list];
              next[i] = { ...s, nameHi };
              setList(next);
            }}
          />
          <Field
            label="Price"
            value={s.startingPrice}
            onChange={(startingPrice) => {
              const next = [...list];
              next[i] = { ...s, startingPrice };
              setList(next);
            }}
          />
          <Field
            label="Duration"
            value={s.duration}
            onChange={(duration) => {
              const next = [...list];
              next[i] = { ...s, duration };
              setList(next);
            }}
          />
          <Field
            label="Short (English)"
            value={s.short}
            onChange={(short) => {
              const next = [...list];
              next[i] = { ...s, short };
              setList(next);
            }}
          />
          <Field
            label="Short (Hindi)"
            value={s.shortHi || ""}
            onChange={(shortHi) => {
              const next = [...list];
              next[i] = { ...s, shortHi };
              setList(next);
            }}
          />
          <Field
            label="Description (Hindi)"
            value={s.descriptionHi || ""}
            multiline
            onChange={(descriptionHi) => {
              const next = [...list];
              next[i] = { ...s, descriptionHi };
              setList(next);
            }}
          />
          <label className="flex items-center gap-2 font-normal">
            <input
              type="checkbox"
              className="w-auto"
              checked={s.published}
              onChange={(e) => {
                const next = [...list];
                next[i] = { ...s, published: e.target.checked };
                setList(next);
              }}
            />
            Published
          </label>
          <button
            type="button"
            className="text-sm text-maroon"
            onClick={() => setList(list.filter((x) => x.id !== s.id))}
          >
            Delete
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn-secondary"
        onClick={() =>
          setList([
            ...list,
            {
              id: newClientId("svc"),
              category: "jyotish",
              name: "New service",
              slug: "new-service",
              short: "",
              description: "",
              duration: "40 min",
              mode: "both",
              startingPrice: "On request",
              imageUrl: "",
              published: false,
            },
          ])
        }
      >
        Add service
      </button>
      <button type="button" className="btn-primary ml-3" onClick={() => onSave(list)}>
        Save services
      </button>
    </div>
  );
}

function AppointmentsForm({
  items,
  onSave,
}: {
  items: Appointment[];
  onSave: (a: Appointment[]) => Promise<void>;
}) {
  const statuses = ["pending", "confirmed", "completed", "cancelled", "rescheduled"] as const;
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-muted">
            <th className="p-2">ID</th>
            <th className="p-2">When</th>
            <th className="p-2">Who</th>
            <th className="p-2">Service</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a.id} className="border-t border-line">
              <td className="p-2">{a.id}</td>
              <td className="p-2">
                {a.date} {a.time}
              </td>
              <td className="p-2">
                {a.name}
                <br />
                {a.mobile}
              </td>
              <td className="p-2">{a.serviceName}</td>
              <td className="p-2">
                <select
                  value={a.status}
                  onChange={(e) =>
                    onSave(items.map((x) => (x.id === a.id ? { ...x, status: e.target.value as Appointment["status"] } : x)))
                  }
                >
                  {statuses.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 ? <p className="mt-4 text-muted">No appointments yet.</p> : null}
    </div>
  );
}

function KundliAdmin({
  items,
  onSave,
}: {
  items: KundliRequest[];
  onSave: (k: KundliRequest[]) => Promise<void>;
}) {
  const statuses = ["new", "in_progress", "completed", "delivered"] as const;
  return (
    <div className="mt-6 space-y-3">
      {items.map((k) => (
        <div key={k.id} className="card-ja flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="text-sm">
            <p className="font-semibold">
              {k.name} · {k.id}
            </p>
            <p className="text-muted">
              {k.dob} {k.birthTime} · {k.birthPlace} · {k.mobile}
            </p>
          </div>
          <select
            value={k.status}
            onChange={(e) =>
              onSave(items.map((x) => (x.id === k.id ? { ...x, status: e.target.value as KundliRequest["status"] } : x)))
            }
          >
            {statuses.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      ))}
      {items.length === 0 ? <p className="text-muted">No Kundli requests yet.</p> : null}
    </div>
  );
}

function TestimonialsForm({
  items,
  onSave,
}: {
  items: Testimonial[];
  onSave: (t: Testimonial[]) => Promise<void>;
}) {
  const [list, setList] = useState(items);
  return (
    <div className="mt-6 space-y-3">
      <p className="text-sm text-muted">Sirf asli reviews. Publish tabhi karein jab client ne diya ho.</p>
      {list.map((t, i) => (
        <div key={t.id} className="card-ja grid gap-2 p-4">
          <Field
            label="Name"
            value={t.name}
            onChange={(name) => {
              const n = [...list];
              n[i] = { ...t, name };
              setList(n);
            }}
          />
          <Field
            label="City"
            value={t.city}
            onChange={(city) => {
              const n = [...list];
              n[i] = { ...t, city };
              setList(n);
            }}
          />
          <Field
            label="Service"
            value={t.service}
            onChange={(service) => {
              const n = [...list];
              n[i] = { ...t, service };
              setList(n);
            }}
          />
          <Field
            label="Review"
            value={t.review}
            multiline
            onChange={(review) => {
              const n = [...list];
              n[i] = { ...t, review };
              setList(n);
            }}
          />
          <label className="flex items-center gap-2 font-normal">
            <input
              type="checkbox"
              className="w-auto"
              checked={t.published}
              onChange={(e) => {
                const n = [...list];
                n[i] = { ...t, published: e.target.checked };
                setList(n);
              }}
            />
            Published
          </label>
        </div>
      ))}
      <button
        type="button"
        className="btn-secondary"
        onClick={() =>
          setList([
            ...list,
            { id: newClientId("tm"), name: "", city: "", service: "", review: "", published: false },
          ])
        }
      >
        Add testimonial
      </button>
      <button type="button" className="btn-primary ml-3" onClick={() => onSave(list)}>
        Save
      </button>
    </div>
  );
}

function BlogForm({
  items,
  onSave,
}: {
  items: Article[];
  onSave: (a: Article[]) => Promise<void>;
}) {
  const [list, setList] = useState(items);
  return (
    <div className="mt-6 space-y-3">
      {list.map((a, i) => (
        <div key={a.id} className="card-ja grid gap-2 p-4">
          <Field
            label="Title"
            value={a.title}
            onChange={(title) => {
              const n = [...list];
              n[i] = { ...a, title };
              setList(n);
            }}
          />
          <Field
            label="Slug"
            value={a.slug}
            onChange={(slug) => {
              const n = [...list];
              n[i] = { ...a, slug };
              setList(n);
            }}
          />
          <Field
            label="Category"
            value={a.category}
            onChange={(category) => {
              const n = [...list];
              n[i] = { ...a, category };
              setList(n);
            }}
          />
          <Field
            label="Excerpt"
            value={a.excerpt}
            onChange={(excerpt) => {
              const n = [...list];
              n[i] = { ...a, excerpt };
              setList(n);
            }}
          />
          <Field
            label="Body"
            value={a.body}
            multiline
            onChange={(body) => {
              const n = [...list];
              n[i] = { ...a, body };
              setList(n);
            }}
          />
          <label className="flex items-center gap-2 font-normal">
            <input
              type="checkbox"
              className="w-auto"
              checked={a.published}
              onChange={(e) => {
                const n = [...list];
                n[i] = { ...a, published: e.target.checked };
                setList(n);
              }}
            />
            Published (uncheck = draft)
          </label>
        </div>
      ))}
      <button
        type="button"
        className="btn-secondary"
        onClick={() =>
          setList([
            ...list,
            {
              id: newClientId("art"),
              slug: "new-article",
              title: "New article",
              excerpt: "",
              category: "Astrology Basics",
              body: "",
              published: false,
              createdAt: new Date().toISOString().slice(0, 10),
            },
          ])
        }
      >
        Create article
      </button>
      <button type="button" className="btn-primary ml-3" onClick={() => onSave(list)}>
        Save blog
      </button>
    </div>
  );
}
