import type { Metadata } from "next";
import { CITIES_DATA } from "@/data/locations";
import { SERVICES_CATALOG } from "@/data/services";

/**
 * Generates unshadowed, single-brand-suffix Metadata for city-specific B2B service pages.
 * Note: Root layout.tsx applies `title.template: "%s | Service Dial"`, so returned `title`
 * strings must NOT include a trailing `| Service Dial`.
 */
export function getCityServiceMetadata(serviceSlug: string, citySlug: string): Metadata {
  const service = SERVICES_CATALOG[serviceSlug];
  const city = CITIES_DATA[citySlug];

  if (!service || !city) {
    return { title: "Service Not Found" };
  }

  let title = `${service.name} in ${city.name}, ${city.state}`;
  let description = service.metaDescriptionTemplate
    .replace("{city}", city.name)
    .replace("{state}", city.state);

  if (serviceSlug === "hrms-and-payroll") {
    if (citySlug === "hyderabad") {
      title = "Payroll Outsourcing & Compliance in Hyderabad | Telangana PT & Form V";
      description =
        "Managed payroll outsourcing & HRMS in Hyderabad (HITEC City & Genome Valley). Automated Telangana PT slabs (flat ₹200 max, no Feb spike), Form V TGCT returns by the 10th, EPF & ESIC.";
    } else if (citySlug === "kolkata") {
      title = "Payroll Outsourcing & WB PT Services in Kolkata | Form III-A & WBLWF";
      description =
        "Managed payroll processing in Kolkata & Salt Lake Sector V backed by our local Barrackpore team. Zero-error WB PT (Act VI Feb spike), Form III-A PTRC/PTEC, WBLWF & PF/ESIC.";
    } else if (citySlug === "indore") {
      title = "Payroll Software & Managed Payroll Services in Indore | MP PT Compliant";
      description =
        "Cloud payroll software and managed payroll outsourcing in Indore. Automated MP Professional Tax, EPF, ESIC challans, and Pithampur industrial compliance.";
    } else if (citySlug === "surat") {
      title = "Payroll Software & Payroll Management Services in Surat | Gujarat PT Compliant";
      description =
        "Automated payroll software and outsourced payroll management in Surat. Zero-error salary processing with Gujarat Professional Tax, textile cluster PF/ESIC, & LWF compliance.";
    } else if (citySlug === "coimbatore") {
      title = "Payroll Software & Payroll Outsourcing Services in Coimbatore | Tamil Nadu PT";
      description =
        "Cloud payroll software and outsourced payroll processing in Coimbatore. Automated Tamil Nadu Professional Tax, EPF, ESIC returns, and engineering cluster payroll.";
    } else {
      title = `Payroll Software & Managed Payroll Services in ${city.name}`;
      description = `Cloud payroll software and managed payroll outsourcing in ${city.name}, ${city.state}. 100% compliant PF, ESIC, ${city.state} Professional Tax slabs, and automated salary processing.`;
    }
  } else if (serviceSlug === "compliance-services") {
    if (citySlug === "coimbatore") {
      title = "Labour Law & Factory Compliance in Coimbatore | TN DISH, CLRA & PT";
      description =
        "Inspection-ready factory & labour compliance in Coimbatore (SIDCO, Kurichi, Peelamedu, CODISSIA). TN DISH Form 21/22 returns, Structural Stability, CLRA vendor audits & PF/ESIC.";
    } else if (citySlug === "chennai") {
      title = "Labour Law & Statutory Compliance in Chennai | Form Y/O, GCC PT & DISH";
      description =
        "Statutory compliance management across Chennai OMR/Guindy IT parks & Ambattur/Oragadam plants. Form Y S&E, Greater Chennai Half-Yearly PT (Sep 30/Mar 31), DISH Form 21/22 & CLRA.";
    } else if (citySlug === "bengaluru") {
      title = "Vendor Compliance Solutions & Labour Law Advisory in Bengaluru";
      description =
        "Enterprise vendor compliance solutions in Bengaluru. Mitigate third-party contractor risk with automated Karnataka CLRA, S&E Act audits, and digital inspection registers.";
    } else if (citySlug === "ahmedabad") {
      title = "Regulatory Compliance Consultants & Factory Audits in Ahmedabad";
      description =
        "Specialized regulatory compliance consultants and factory audit services in Ahmedabad. GMP/GCP documentation, Gujarat Factories Rules 1963, and CLRA statutory filing.";
    } else if (citySlug === "pune") {
      title = "Compliance Services in Pune | MIDC Factory Act & Labour Law Advisory";
      description =
        "Top-rated statutory compliance services in Pune (MIDC industrial belt). Maharashtra Shop Act, DISH factory safety compliance, and third-party contractor audit.";
    } else if (citySlug === "delhi") {
      title = "Statutory Compliance Services & Labour Law Advisory in Delhi NCR";
      description =
        "Comprehensive statutory compliance services in Delhi NCR. Delhi Shops & Establishments Act, CLRA vendor compliance audits, and EPF/ESIC advisory.";
    } else {
      title = `Statutory Compliance & Vendor Compliance Solutions in ${city.name}`;
      description = `Labour law audit and statutory compliance services in ${city.name}, ${city.state}. Maintain inspection-ready digital registers, PF/ESIC returns, and CLRA vendor governance.`;
    }
  } else if (serviceSlug === "staffing-and-recruitment") {
    if (citySlug === "ahmedabad") {
      title = "Regulatory Staffing Services in Ahmedabad | Compliant Manpower Recruitment";
      description =
        "Compliant contract staffing, blue-collar volume deployment, and factory workforce in Ahmedabad with 100% Gujarat CLRA and PF/ESIC adherence.";
    } else if (citySlug === "mumbai") {
      title = "Regulatory Staffing Services in Mumbai | Compliant Contract Manpower";
      description =
        "Zero-liability contract staffing in Mumbai for BFSI, pharma, and logistics with 100% Maharashtra Shop Act, PF, and CLRA compliance.";
    } else if (citySlug === "delhi") {
      title = "Regulatory Staffing Services in Delhi NCR | Compliant Contract Staffing";
      description =
        "End-to-end compliant workforce deployment in Delhi NCR with Delhi Shops & Establishments Act, EPF, ESIC, and CLRA management.";
    } else if (citySlug === "pune") {
      title = "Regulatory Staffing Agency in Pune | IT & Manufacturing Recruitment";
      description =
        "Specialized regulatory staffing and executive recruitment agency in Pune (Hinjawadi IT Park & Chakan MIDC). 100% compliant contract workforce deployment.";
    } else {
      title = `Regulatory Staffing Services & Contract Manpower in ${city.name}`;
      description = `Premier regulatory staffing and recruitment services in ${city.name}, ${city.state}. Deploy compliant contract, IT, and executive workforce with 100% statutory adherence.`;
    }
  } else if (serviceSlug === "finance-and-audit") {
    title = `Finance, Accounting & Internal Audit Outsourcing in ${city.name}`;
    description = `Enterprise finance and accounting outsourcing in ${city.name}, ${city.state}. AP/AR MSME 43B(h) compliance, Record to Report, and CARO 2020 audit readiness.`;
  }

  const canonicalUrl = `https://servicedialtm.com/services/${service.slug}/${city.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Service Dial`,
      description,
      url: canonicalUrl,
      siteName: "Service Dial",
      locale: "en_IN",
      type: "website",
    },
  };
}
