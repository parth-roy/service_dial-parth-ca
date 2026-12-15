import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/admin/", "/*?_rsc=*", "/*&_rsc=*", "/*?s=*"],
      },
      // Explicitly allow AI & search discovery crawlers for GEO / AEO
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Amazonbot", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
      { userAgent: "Applebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
    ],
    sitemap: [
      "https://servicedialtm.com/sitemap.xml",
      "https://servicedialtm.com/sitemap-core.xml",
      "https://servicedialtm.com/sitemap-tax-accounts.xml",
      "https://servicedialtm.com/sitemap-compliance-payroll.xml",
      "https://servicedialtm.com/sitemap-b2c-filings.xml",
      "https://servicedialtm.com/sitemap-hubs.xml",
      "https://servicedialtm.com/sitemap-ip.xml",
      "https://servicedialtm.com/sitemap-mumbai.xml",
    ],
    host: "https://servicedialtm.com",
  };
}
