import dbConnect from "@/lib/mongodb";
import { IPPageAsset, Geography, Jurisdiction } from "@/models";

export const revalidate = 86400; // 24 hours ISR

const CORRUPTED_SLUG_RE = /(?:-\d+)+$/;
const RELEASE_DATE = "2026-12-07";

export async function GET() {
  const BASE_URL = "https://servicedialtm.com";

  // Authoritative non-Mumbai IP hub, tools, and jurisdiction pages owned by sitemap-ip.xml
  // (Mumbai jurisdiction & Mumbai-jurisdiction State-Hub URLs are owned exclusively by sitemap-mumbai.xml)
  const coreIpEntries: { path: string; priority: string; changefreq: string }[] = [
    { path: "ip-services", priority: "1.0", changefreq: "weekly" },
    { path: "ip-services/class-finder", priority: "0.9", changefreq: "weekly" },
    { path: "ip-services/tools/fee-calculator", priority: "0.9", changefreq: "weekly" },
    { path: "ip-services/tools/status-check", priority: "0.9", changefreq: "weekly" },
    { path: "ip-services/tools/hearing-cause-lists", priority: "0.85", changefreq: "weekly" },
    { path: "ip-services/jurisdiction/new-delhi", priority: "0.85", changefreq: "monthly" },
    { path: "ip-services/jurisdiction/chennai", priority: "0.85", changefreq: "monthly" },
    { path: "ip-services/jurisdiction/kolkata", priority: "0.85", changefreq: "monthly" },
    { path: "ip-services/jurisdiction/ahmedabad", priority: "0.85", changefreq: "monthly" },
  ];

  const seenPaths = new Set<string>(coreIpEntries.map((e) => e.path));
  const dynamicEntries: { path: string; lastMod: string; priority: string; changefreq: string }[] = [];

  try {
    await dbConnect();

    const mumbaiOffice = (await Jurisdiction.findOne({ officeName: "Mumbai" }).lean()) as any;
    let mumbaiGeoIds = new Set<string>();
    if (mumbaiOffice?._id) {
      const mumbaiGeos = (await Geography.find({ jurisdictionId: mumbaiOffice._id }).select("_id").lean()) as any[];
      mumbaiGeoIds = new Set(mumbaiGeos.map((g) => g._id.toString()));
    }

    const assets = (await IPPageAsset.find({
      publicationState: "Published",
    }).lean()) as any[];

    for (const a of assets) {
      if (!a.slug || CORRUPTED_SLUG_RE.test(a.slug)) continue;
      if (a.routeFamily === "City-Intent") continue;
      const cleanPath = String(a.slug).replace(/^\/+/, "");
      if (cleanPath === "ip-services/jurisdiction/mumbai") continue;
      if (seenPaths.has(cleanPath)) continue;

      const isMumbaiOwned =
        a.routeFamily === "State-Hub" &&
        a.geographyId &&
        mumbaiGeoIds.has(a.geographyId.toString());
      if (isMumbaiOwned) continue;

      seenPaths.add(cleanPath);
      const lastMod = a.updatedAt
        ? new Date(a.updatedAt).toISOString().split("T")[0]
        : RELEASE_DATE;

      let priority = "0.8";
      if (a.routeFamily === "Tool") priority = "0.9";
      else if (a.routeFamily === "State-Hub") priority = "0.85";

      dynamicEntries.push({ path: cleanPath, lastMod, priority, changefreq: "weekly" });
    }
  } catch (error) {
    console.warn("[sitemap-ip]: MongoDB unavailable, serving static IP & Nice Class URLs", error);
  }

  const coreXml = coreIpEntries
    .map(
      (e) => `
  <url>
    <loc>${BASE_URL}/${e.path}</loc>
    <lastmod>${RELEASE_DATE}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("");

  const dynamicXml = dynamicEntries
    .map(
      (e) => `
  <url>
    <loc>${BASE_URL}/${e.path}</loc>
    <lastmod>${e.lastMod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("");

  const classUrlsXml = Array.from({ length: 45 }, (_, i) => i + 1)
    .map(
      (cNum) => `
  <url>
    <loc>${BASE_URL}/ip-services/trademarks/class/${cNum}</loc>
    <lastmod>${RELEASE_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join("");

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${coreXml}${dynamicXml}${classUrlsXml}
</urlset>`;

  return new Response(sitemapContent, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
