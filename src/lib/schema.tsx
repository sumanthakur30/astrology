import type { PanditProfile, SiteSettings } from "./types";

export function JsonLd({ settings, pandit }: { settings: SiteSettings; pandit: PanditProfile }) {
  const graph: object[] = [
    {
      "@type": "WebSite",
      name: settings.siteName,
      url: settings.siteUrl,
      description: settings.seoDescription,
    },
  ];
  if (pandit.name && settings.address) {
    graph.push({
      "@type": "LocalBusiness",
      name: settings.organizationName || settings.siteName,
      url: settings.siteUrl,
      telephone: settings.phone || undefined,
      email: settings.email || undefined,
      address: { "@type": "PostalAddress", streetAddress: settings.address },
    });
  }
  if (pandit.name) {
    graph.push({
      "@type": "Person",
      name: pandit.name,
      jobTitle: pandit.title,
      url: `${settings.siteUrl}/about`,
    });
  }
  const payload = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />
  );
}
