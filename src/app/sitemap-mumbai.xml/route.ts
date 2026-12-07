import dbConnect from "@/lib/mongodb";
import { IPPageAsset, Geography, Jurisdiction } from "@/models";

export const revalidate = 43200; // 12 hours ISR

const BASE_URL = "https://servicedialtm.com";
const CORRUPTED_SLUG_RE = /(?:-\d+)+$/;
const RELEASE_DATE = "2026-12-07";

// Core Mumbai-jurisdiction State Hubs always retained even during DB unavailability
const FALLBACK_MUMBAI_STATE_HUBS = [
  "ip-services/trademarks/registration/maharashtra",
  "ip-services/trademarks/registration/goa",
  "ip-services/trademarks/registration/madhya-pradesh",
];

export async function GET() {
  const seenPaths = new Set<string>(["ip-services/jurisdiction/mumbai"]);
  const assetEntries: { path: string; lastMod: string; priority: string }[] = [];

  try {
    await dbConnect();

    const mumbaiOffice = (await Jurisdiction.findOne({ officeName: "Mumbai" }).lean()) as any;
    if (mumbaiOffice?._id) {
      const states = (await Geography.find({
        level: "State",
        jurisdictionId: mumbaiOffice._id,
      }).lean()) as any[];

      const cities = (await Geography.find({
        level: { $in: ["District", "Subdistrict", "LocalBody"] },
        jurisdictionId: mumbaiOffice._id,
      }).lean()) as any[];

      const allGeoIds = cities.map((c) => c._id).concat(states.map((s) => s._id));

      const assets = (await IPPageAsset.find({
        routeFamily: "State-Hub",
        publicationState: "Published",
        geographyId: { $in: allGeoIds },
      }).lean()) as any[];

      for (const a of assets) {
        if (!a.slug || CORRUPTED_SLUG_RE.test(a.slug)) continue;
        const cleanPath = String(a.slug).replace(/^\/+/, "");
        if (seenPaths.has(cleanPath)) continue;
        seenPaths.add(cleanPath);
        const lastMod = a.updatedAt
          ? new Date(a.updatedAt).toISOString().split("T")[0]
          : RELEASE_DATE;
        assetEntries.push({ path: cleanPath, lastMod, priority: "0.85" });
      }
    }
  } catch (error) {
    console.warn("[sitemap-mumbai]: MongoDB unavailable, serving Mumbai jurisdiction fallback URLs", error);
  }

  for (const fallbackPath of FALLBACK_MUMBAI_STATE_HUBS) {
    if (!seenPaths.has(fallbackPath)) {
      seenPaths.add(fallbackPath);
      assetEntries.push({ path: fallbackPath, lastMod: RELEASE_DATE, priority: "0.85" });
    }
  }

  const officeGuideEntry = `
  <url>
    <loc>${BASE_URL}/ip-services/jurisdiction/mumbai</loc>
    <lastmod>${RELEASE_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`;

  const urlsXml = assetEntries
    .map(
      (a) => `
  <url>
    <loc>${BASE_URL}/${a.path}</loc>
    <lastmod>${a.lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${a.priority}</priority>
  </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${officeGuideEntry}${urlsXml}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=3600",
    },
  });
}
