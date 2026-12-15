import React from "react";

export interface MasterBreadcrumbItem {
  name: string;
  url: string;
}

export interface MasterFaqItem {
  question: string;
  answer: string;
}

export interface MasterServiceData {
  name: string;
  description: string;
  serviceType: string;
  areaServed?: string;
  areaServedUri?: string;
  category?: "AccountingService" | "LegalService" | "EmploymentAgency" | "Service" | "TaxService";
}

export interface MasterPermitData {
  name: string;
  validIn: string;
  issuingAuthority: string;
}

export interface EavMasterSchemaProps {
  pageType: "WebPage" | "ItemPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  title: string;
  description: string;
  url: string;
  breadcrumbs?: MasterBreadcrumbItem[];
  faqs?: MasterFaqItem[];
  serviceData?: MasterServiceData;
  permitData?: MasterPermitData;
  skipFaqSchema?: boolean;
}

function serializeJsonLd(obj: object): string {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e");
}

function buildCleanFaqSchema(
  faqs: MasterFaqItem[],
  url: string,
  maxItems = 6
) {
  const seen = new Set<string>();
  const clean: MasterFaqItem[] = [];

  for (const faq of faqs) {
    if (!faq?.question || !faq?.answer) continue;
    const q = faq.question.trim().replace(/<[^>]*>/g, "");
    const a = faq.answer.trim().replace(/<[^>]*>/g, "");
    if (q.length < 8 || a.length < 15) continue;
    const key = q.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    clean.push({ question: q, answer: a });
    if (clean.length >= maxItems) break;
  }

  if (clean.length === 0) return null;

  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: clean.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export default function EavMasterSchema({
  pageType,
  title,
  description,
  url,
  breadcrumbs,
  faqs,
  serviceData,
  permitData,
  skipFaqSchema = false,
}: EavMasterSchemaProps) {
  const organizationNode = {
    "@type": ["Organization", "AccountingService", "LegalService"],
    "@id": "https://servicedialtm.com/#organization",
    name: "Service Dial Talent Management Private Limited",
    alternateName: ["Service Dial", "Service Dial TM"],
    url: "https://servicedialtm.com",
    logo: {
      "@type": "ImageObject",
      url: "https://servicedialtm.com/logo.png",
      caption: "Service Dial Logo",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Corporate Identification Number (CIN)",
      value: "U74999WB2016PTC216954",
    },
    foundingDate: "2016-08-01",
    address: {
      "@type": "PostalAddress",
      streetAddress: "58 (30), S.N. Banerjee Road, Barrackpore",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700120",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-87778-64949",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Bengali"],
    },
    knowsAbout: [
      "Outsourced Accounts Department & Bookkeeping (TallyPrime / Zoho Books)",
      "GST Registration, GSTR-1/3B/9/9C & DRC-01 Notice Defense",
      "Income Tax Return Filing (ITR-1, ITR-2, ITR-3, ITR-4 44AD/44ADA)",
      "Property Sale TDS Form 26QB & NRI 27Q Compliance",
      "Corporate Tax Audit Section 44AB & TDS 24Q/26Q",
      "MCA / ROC Annual Filings (AOC-4, MGT-7, DIR-3 KYC)",
      "Managed HRMS & Payroll Outsourcing",
      "Statutory Labour Law Compliance (EPFO, ESIC, Multi-State PT, LWF)",
      "Factories Act 1948 Form 1 Sanctions & CLRA Licensing",
      "CARO 2020 Fixed Asset & Inventory Audits",
      "Trade Marks Act 1999 Registration & Section 9/11 Hearing Defense",
    ],
  };

  const webSiteNode = {
    "@type": "WebSite",
    "@id": "https://servicedialtm.com/#website",
    url: "https://servicedialtm.com",
    name: "Service Dial",
    publisher: {
      "@id": "https://servicedialtm.com/#organization",
    },
  };

  const webPageNode = {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url: url,
    name: title,
    description: description,
    isPartOf: {
      "@id": "https://servicedialtm.com/#website",
    },
    about: {
      "@id": "https://servicedialtm.com/#organization",
    },
    inLanguage: "en-IN",
  };

  const graphNodes: Record<string, unknown>[] = [organizationNode, webSiteNode, webPageNode];

  if (serviceData) {
    const schemaServiceType =
      serviceData.category === "TaxService"
        ? ["Service", "AccountingService"]
        : serviceData.category || "Service";
    const serviceNode: Record<string, unknown> = {
      "@type": schemaServiceType,
      "@id": `${url}#service`,
      name: serviceData.name,
      description: serviceData.description,
      serviceType: serviceData.serviceType,
      provider: {
        "@id": "https://servicedialtm.com/#organization",
      },
    };

    if (serviceData.areaServed) {
      serviceNode.areaServed = {
        "@type": "City",
        name: serviceData.areaServed,
        ...(serviceData.areaServedUri ? { sameAs: serviceData.areaServedUri } : {}),
      };
    }

    graphNodes.push(serviceNode);
  }

  if (permitData) {
    graphNodes.push({
      "@type": "GovernmentPermit",
      "@id": `${url}#permit`,
      name: permitData.name,
      validIn: {
        "@type": "AdministrativeArea",
        name: permitData.validIn,
      },
      issuedBy: {
        "@type": "GovernmentOrganization",
        name: permitData.issuingAuthority,
      },
    });
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    graphNodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  if (!skipFaqSchema && faqs && faqs.length > 0) {
    const faqNode = buildCleanFaqSchema(faqs, url, 6);
    if (faqNode) graphNodes.push(faqNode);
  }

  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaJson) }}
    />
  );
}
