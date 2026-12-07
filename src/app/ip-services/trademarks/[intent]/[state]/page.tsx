import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import StateCitySelector from "@/components/ip/StateCitySelector";
import dbConnect from "@/lib/mongodb";
import { Geography } from "@/models";

interface StateIntentPageProps {
  params: Promise<{
    intent: string;
    state: string;
  }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

const INTENT_NAMES: Record<string, string> = {
  registration: "Trademark Registration",
  renewal: "Trademark Renewal",
  "objection-sec9": "Section 9 Trademark Objection Reply",
  "objection-sec11": "Section 11 Trademark Objection Reply",
  opposition: "Trademark Opposition Services",
  "show-cause-hearing": "Show Cause Hearing Representation",
};

const FALLBACK_STATE_DIRECTORY: Record<
  string,
  { name: string; officeName: string; officeSlug: string; cities: { name: string; slug: string }[] }
> = {
  goa: {
    name: "Goa",
    officeName: "Mumbai",
    officeSlug: "mumbai",
    cities: [
      { name: "Panaji", slug: "panaji" },
      { name: "Margao", slug: "margao" },
      { name: "Vasco da Gama", slug: "vasco-da-gama" },
      { name: "Mapusa", slug: "mapusa" },
      { name: "Ponda", slug: "ponda" },
      { name: "Verna Industrial Estate", slug: "verna" },
    ],
  },
  maharashtra: {
    name: "Maharashtra",
    officeName: "Mumbai",
    officeSlug: "mumbai",
    cities: [
      { name: "Mumbai", slug: "mumbai" },
      { name: "Pune", slug: "pune" },
      { name: "Nagpur", slug: "nagpur" },
      { name: "Nashik", slug: "nashik" },
      { name: "Thane", slug: "thane" },
      { name: "Chhatrapati Sambhajinagar", slug: "aurangabad" },
    ],
  },
  "west-bengal": {
    name: "West Bengal",
    officeName: "Kolkata",
    officeSlug: "kolkata",
    cities: [
      { name: "Kolkata", slug: "kolkata" },
      { name: "Howrah", slug: "howrah" },
      { name: "Siliguri", slug: "siliguri" },
      { name: "Durgapur", slug: "durgapur" },
      { name: "Barrackpore", slug: "barrackpore" },
    ],
  },
  "tamil-nadu": {
    name: "Tamil Nadu",
    officeName: "Chennai",
    officeSlug: "chennai",
    cities: [
      { name: "Chennai", slug: "chennai" },
      { name: "Coimbatore", slug: "coimbatore" },
      { name: "Madurai", slug: "madurai" },
      { name: "Tiruchirappalli", slug: "tiruchirappalli" },
      { name: "Hosur", slug: "hosur" },
    ],
  },
  telangana: {
    name: "Telangana",
    officeName: "Chennai",
    officeSlug: "chennai",
    cities: [
      { name: "Hyderabad", slug: "hyderabad" },
      { name: "Warangal", slug: "warangal" },
      { name: "Secunderabad", slug: "secunderabad" },
    ],
  },
  karnataka: {
    name: "Karnataka",
    officeName: "Chennai",
    officeSlug: "chennai",
    cities: [
      { name: "Bengaluru", slug: "bengaluru" },
      { name: "Mysuru", slug: "mysuru" },
      { name: "Hubballi-Dharwad", slug: "hubballi" },
      { name: "Mangaluru", slug: "mangaluru" },
    ],
  },
  gujarat: {
    name: "Gujarat",
    officeName: "Ahmedabad",
    officeSlug: "ahmedabad",
    cities: [
      { name: "Ahmedabad", slug: "ahmedabad" },
      { name: "Surat", slug: "surat" },
      { name: "Vadodara", slug: "vadodara" },
      { name: "Rajkot", slug: "rajkot" },
    ],
  },
  delhi: {
    name: "Delhi",
    officeName: "New Delhi",
    officeSlug: "new-delhi",
    cities: [
      { name: "New Delhi", slug: "new-delhi" },
      { name: "Central Delhi", slug: "central-delhi" },
      { name: "South Delhi", slug: "south-delhi" },
      { name: "Okhla Industrial Area", slug: "okhla" },
    ],
  },
};

export async function generateMetadata({ params }: StateIntentPageProps): Promise<Metadata> {
  const { intent, state } = await params;
  const intentTitle = INTENT_NAMES[intent] || "Trademark Services";
  const stateName = state
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const isGoa = state === "goa";
  const title = isGoa
    ? `${intentTitle} in Goa Online | Mumbai Registry Filing & Fee Guide`
    : `${intentTitle} in ${stateName} | IP India Advisory & Filing`;

  const description = isGoa
    ? `File your trademark in Goa 100% online through our central IP desk under the Mumbai Trade Marks Registry. Clear TM-A ₹4,500 Udyam vs ₹9,000 fee breakdown, document checklist, and fast Form TM-48 onboarding.`
    : `Statewide ${intentTitle.toLowerCase()} services across all commercial hubs in ${stateName}. Jurisdiction mapping, Nice classification advisory, and transparent statutory fee schedule.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://servicedialtm.com/ip-services/trademarks/${intent}/${state}`,
    },
  };
}

export default async function StateIntentPage({ params }: StateIntentPageProps) {
  const { intent, state } = await params;
  const intentTitle = INTENT_NAMES[intent];

  if (!intentTitle) {
    notFound();
  }

  let stateDoc: any = null;
  let cities: any[] = [];

  try {
    await dbConnect();
    stateDoc = (await Geography.findOne({ slug: state, level: "State" })
      .populate("jurisdictionId")
      .lean()) as any;
    if (stateDoc) {
      cities = (await Geography.find({
        parentId: stateDoc._id,
        level: { $in: ["District", "Subdistrict", "LocalBody"] },
      })
        .sort({ name: 1 })
        .lean()) as any[];
    }
  } catch {
    // Offline/build fallback below
  }

  const fallbackState = FALLBACK_STATE_DIRECTORY[state];
  if (!stateDoc && fallbackState) {
    stateDoc = {
      name: fallbackState.name,
      slug: state,
      jurisdictionId: {
        officeName: fallbackState.officeName,
        slug: fallbackState.officeSlug,
      },
    };
    cities = fallbackState.cities;
  }

  if (!stateDoc) {
    notFound();
  }

  const jurisdiction = stateDoc.jurisdictionId || {
    officeName: fallbackState?.officeName || "Regional",
    slug: fallbackState?.officeSlug || "mumbai",
  };
  const isGoa = state === "goa";
  const officeSlug =
    jurisdiction.slug ||
    jurisdiction.officeName?.toLowerCase().replace(/\s+/g, "-") ||
    "mumbai";

  return (
    <div className="bg-sd-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "IP Services", href: "/ip-services" },
            { label: intentTitle, href: `/ip-services/trademarks/${intent}/${state}` },
            { label: stateDoc.name, href: `/ip-services/trademarks/${intent}/${state}` },
          ]}
        />

        {/* Hero / Direct Answer Header */}
        <header className="mt-4 bg-white border border-sd-border rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block px-3 py-1 bg-sd-pink/10 text-sd-pink text-xs font-semibold rounded-full uppercase tracking-wider">
              {isGoa ? "100% Online Filing Desk · Mumbai Jurisdiction" : "Statewide Trademark Portal"}
            </span>
            <Link
              href={`/ip-services/jurisdiction/${officeSlug}`}
              className="inline-block px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-full transition-colors"
            >
              {jurisdiction.officeName} Registry Bench →
            </Link>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            {intentTitle} in{" "}
            <span className="text-sd-pink">{stateDoc.name}</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 max-w-3xl leading-relaxed">
            {isGoa ? (
              <>
                Applicants across Panaji, Margao, Mapusa, Vasco, and Verna Industrial Estate do{" "}
                <strong className="text-slate-900">not need to visit a registry counter in person</strong>. Goa falls under the{" "}
                <strong className="text-slate-900">Mumbai Trade Marks Registry</strong> jurisdiction, and Service Dial&apos;s central TM attorneys manage your entire search, Form TM-A filing, examination reply, and virtual show-cause representation remotely over IP India&apos;s e-filing portal.
              </>
            ) : (
              <>
                All trademark filings and statutory proceedings originating from commercial centers in{" "}
                {stateDoc.name} are adjudicated by the{" "}
                <strong className="text-slate-900">{jurisdiction.officeName} Registry</strong>.
                Review jurisdiction rules, explore related TM actions, or pick your city below to request a clearance check and filing callback.
              </>
            )}
          </p>

          {/* Direct Tool CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(`trademark-${intent}`)}&city=${encodeURIComponent(stateDoc.name)}`}
              className="px-5 py-3 rounded-xl bg-sd-pink text-white text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              <span>Request {stateDoc.name} Filing Callback →</span>
            </Link>
            <Link
              href="/ip-services/tools/fee-calculator"
              className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>TM Fee Calculator (₹4,500 / ₹9,000)</span>
            </Link>
            <Link
              href="/ip-services/class-finder"
              className="px-4 py-3 rounded-xl border border-slate-200 hover:border-sd-pink text-slate-700 hover:text-sd-pink text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Nice Class Finder (1–45)</span>
            </Link>
          </div>
        </header>

        {/* Goa / Online Workflow & Document Checklist */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-sd-border rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sd-pink">
              <span>Central Desk Online Filing Workflow ({stateDoc.name})</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              How {intentTitle} Works Remotely for {stateDoc.name} Businesses
            </h2>
            <ol className="space-y-3 text-sm text-slate-600 list-decimal pl-5 leading-relaxed">
              <li>
                <strong className="text-slate-900">Same-Day Clearance &amp; Class Audit:</strong> Our IP desk screens word marks and device logos against active Class 1–45 records before you commit government fees.
              </li>
              <li>
                <strong className="text-slate-900">Jurisdiction Routing ({jurisdiction.officeName}):</strong> Application is filed online on CGPDTM with {stateDoc.name} proprietor address — automatically assigning your docket to the {jurisdiction.officeName} Registry bench.
              </li>
              <li>
                <strong className="text-slate-900">Same-Day TM Receipt &amp; Prosecution:</strong> Official filing receipt and TM application number (allowing immediate ™ usage) are issued electronically on filing day, with remote attorney attendance for virtual Section 9/11 hearings.
              </li>
            </ol>
          </div>

          <div className="bg-white border border-sd-border rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
              <span>Required Filing Checklist &amp; Official Fee Rule</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Documents Needed Before Filing Form TM-A
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-slate-900">Udyam Registration (MSME / Startup)</strong> or Proprietorship PAN to qualify for the{" "}
                  <strong className="text-slate-900">₹4,500/class</strong> government fee (Private Limited / LLP without Udyam pays ₹9,000/class).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-slate-900">Signed Form TM-48</strong> authorization appointing our trademark agent/attorney for e-filing &amp; registry hearings.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-slate-900">User Affidavit &amp; Earliest Invoice</strong> if claiming prior commercial use in {stateDoc.name} (otherwise filed on a &quot;Proposed to be Used&quot; basis).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-slate-900">High-Resolution Logo (JPEG/PNG)</strong> if protecting a stylized mark or label alongside the brand name.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Interactive Non-Link City Selector (replaces 522 dead-end city anchor URLs) */}
        <StateCitySelector
          stateName={stateDoc.name}
          stateSlug={stateDoc.slug}
          intent={intent}
          intentTitle={intentTitle}
          registryOffice={jurisdiction.officeName}
          cities={cities.map((c: any) => ({ name: c.name, slug: c.slug }))}
        />

        {/* Lateral IP Intent Navigation */}
        <section className="mt-8 bg-white border border-sd-border rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Other Trademark Actions in {stateDoc.name}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {Object.entries(INTENT_NAMES).map(([slug, label]) => (
              <Link
                key={slug}
                href={`/ip-services/trademarks/${slug}/${stateDoc.slug}`}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  slug === intent
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-sd-pink hover:text-sd-pink"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
