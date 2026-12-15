const BASE_URL = "https://servicedialtm.com";
const RELEASE_DATE = "2026-12-14";

export const revalidate = 86400;

export async function GET() {
  const sitemaps = [
    "sitemap-core.xml",
    "sitemap-tax-accounts.xml",
    "sitemap-compliance-payroll.xml",
    "sitemap-b2c-filings.xml",
    "sitemap-hubs.xml",
    "sitemap-ip.xml",
    "sitemap-mumbai.xml",
  ];

  const items = sitemaps
    .map(
      (file) => `  <sitemap>
    <loc>${BASE_URL}/${file}</loc>
    <lastmod>${RELEASE_DATE}</lastmod>
  </sitemap>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
