export default function OrganizationSchema() {
  const sameAsProfiles = [
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
    process.env.NEXT_PUBLIC_GBP_URL,
    process.env.NEXT_PUBLIC_TWITTER_URL,
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  ].filter((val): val is string => Boolean(val && val.trim().startsWith("http")));

  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "AccountingService", "LegalService"],
    name: "Service Dial Talent Management Private Limited",
    legalName: "Service Dial Talent Management Private Limited",
    alternateName: ["Service Dial", "ServiceDial", "Service Dial TM"],
    url: "https://servicedialtm.com",
    logo: "https://servicedialtm.com/logo.png",
    description:
      "Service Dial is an Indian tech-enabled Accounts Department, Taxation (GST, TDS, ITR, Form 26QB), Statutory Labour Compliance (EPFO, ESIC, Multi-State PT & LWF), Managed Payroll, Contract Staffing, and IP/Trademark institution headquartered in Kolkata serving B2B and B2C clients Pan-India since 2016.",
    foundingDate: "2016-08-01",
    foundingLocation: {
      "@type": "Place",
      name: "Barrackpore, Kolkata, West Bengal, India",
    },
    founder: {
      "@type": "Person",
      name: "Bikash Chandra Roy",
      jobTitle: "Founder & Managing Director",
    },
    knowsAbout: [
      "Outsourced Accounts Department & Bookkeeping",
      "GST Registration, GSTR-1/3B/9/9C & DRC-01 Notice Defense",
      "Income Tax Filing (ITR-1, ITR-2, ITR-3, ITR-4) & Form 26QB",
      "Corporate Tax Audit Section 44AB & TDS 24Q/26Q/27Q",
      "MCA / ROC Annual Filings (AOC-4, MGT-7)",
      "Outsourced Payroll Processing India",
      "EPFO & ESIC Statutory Compliance",
      "Multi-State Professional Tax & LWF",
      "Contract Labour (CLRA) Staffing",
      "DPDP Act 2023 Payroll Compliance",
      "Trademark Registration India",
    ],
    identifier: "U74999WB2016PTC216954",
    email: "connect@servicedialtm.com",
    telephone: "+91-8777864949",
    address: {
      "@type": "PostalAddress",
      streetAddress: "58 (30), S.N. Banerjee Road, Barrackpore",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700120",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-8777864949",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Bengali"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-8777864949",
        contactType: "compliance advisory",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Bengali"],
      },
    ],
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "West Bengal" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "State", name: "Delhi" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Managed HR, Payroll, Compliance & IP Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "HRMS & Payroll Management",
            description:
              "End-to-end cloud payroll processing, automated salary disbursement, Form 16 issuance, multi-state Professional Tax management, and statutory deduction administration.",
            url: "https://servicedialtm.com/services/hrms-and-payroll",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Statutory Compliance Services",
            description:
              "Comprehensive labour law compliance, EPFO ₹25,000 wage limit advisory, ESIC, West Bengal Professional Tax 2026 restructuring, Labour Welfare Fund (LWF) bi-annual filings, and Factory Act auditing.",
            url: "https://servicedialtm.com/services/compliance-services",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Staffing & Recruitment",
            description:
              "IT recruitment, CXO leadership hiring, general flexi-staffing, and blue-collar workforce management under CLRA licensing with 24–72 hour sourcing SLAs.",
            url: "https://servicedialtm.com/services/staffing-and-recruitment",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Finance & Audit",
            description:
              "Internal statutory audits, accounts payable/receivable automation, record-to-report (R2R), and GST/TDS reconciliation.",
            url: "https://servicedialtm.com/services/finance-and-audit",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Taxation, GST & MCA Compliance",
            description:
              "GST registration (including E-Commerce VPOB/APOB), monthly GSTR-1/3B, DRC-01 notice defense, Section 44AB tax audit, TDS 24Q/26Q, and ROC AOC-4/MGT-7 compliance.",
            url: "https://servicedialtm.com/services/taxation-and-gst",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "B2C Express Tax & MSME Filings",
            description:
              "Fast pan-India ITR-1/2/3/4 filing, Property Sale TDS Form 26QB, Income Tax Notice resolution (139(9)/143(1)), E-Commerce GST VPOB, and Udyam/Proprietorship registration.",
            url: "https://servicedialtm.com/filings",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Intellectual Property & Trademark Services",
            description:
              "Trademark filing, CGPDTM status check, trademark renewal, copyright registration, and IP fee calculation across all Indian jurisdictions.",
            url: "https://servicedialtm.com/ip-services",
          },
        },
      ],
    },
    sameAs: sameAsProfiles,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c").replace(/>/g, "\\u003e"),
      }}
    />
  );
}
