import fs from "node:fs/promises";
import path from "node:path";
import { submitToIndexNow } from "../src/lib/indexnow";

const SITEMAP_FILES = [
  "sitemap-core.xml",
  "sitemap-tax-accounts.xml",
  "sitemap-compliance-payroll.xml",
  "sitemap-b2c-filings.xml",
  "sitemap-hubs.xml",
];

function extractLocsFromXml(xml: string): string[] {
  return Array.from(xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g), (m) => m[1]);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const publicDir = path.resolve(process.cwd(), "public");
  const urls: string[] = [];

  for (const file of SITEMAP_FILES) {
    try {
      const xml = await fs.readFile(path.join(publicDir, file), "utf8");
      urls.push(...extractLocsFromXml(xml));
    } catch {
      console.warn(`Skipping missing sitemap: ${file}`);
    }
  }

  if (urls.length === 0) {
    console.error("No URLs extracted from public sitemaps. Run generate-sitemaps first.");
    process.exit(1);
  }

  const res = await submitToIndexNow(urls, { dryRun });
  console.log(JSON.stringify(res, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
