import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PricingCalculator from "@/components/ip/PricingCalculator";
import WhatsAppCTA from "@/components/ip/WhatsAppCTA";
import CalculatorQuickLeadForm from "@/components/calculator/CalculatorQuickLeadForm";
import { NICE_CLASSES_MAP } from "@/data/niceClasses";
import dbConnect from "@/lib/mongodb";
import { NiceClass } from "@/models";

interface ClassPageProps {
  params: Promise<{
    classNumber: string;
  }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  return Array.from({ length: 45 }, (_, i) => ({
    classNumber: (i + 1).toString(),
  }));
}

function parseStrictClassNumber(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const num = Number(raw);
  return num >= 1 && num <= 45 ? num : null;
}

const CLASS_META_OVERRIDES: Record<number, { title: string; description: string }> = {
  30: {
    title: "Trademark Class 30 India: Spices, Tea, Food List & Class 32 Water Rule",
    description:
      "Check what Class 30 covers in India: spices, masala, tea, coffee, flour, bakery, honey, and namkeen. Clear Class 30 vs Class 32 packaged water rule, Sec 9/11 risks & TM-A fees from ₹4,500.",
  },
  32: {
    title: "Trademark Class 32 India: Packaged Drinking Water, Beverages & Juices",
    description:
      "Official Trademark Class 32 guide for packaged drinking water, mineral waters, fruit juices, and aerated beverages in India. Form TM-A e-filing fees from ₹4,500.",
  },
  25: {
    title: "Trademark Class 25 India: Clothing, Footwear & Headgear (Filing Guide)",
    description:
      "Statutory guide to Trademark Class 25 in India for apparel, garments, shoes, and fashion brands. Form TM-A e-filing fees from ₹4,500 for MSME & startups.",
  },
  41: {
    title: "Trademark Class 41 India: Education, Coaching & Entertainment Services",
    description:
      "Register trademarks under Class 41 in India for schools, edtech, coaching institutes, media production, and events. Form TM-A filing fees from ₹4,500.",
  },
  42: {
    title: "Trademark Class 42 India: Software, SaaS, IT & Cloud Services",
    description:
      "Statutory Trademark Class 42 guide in India for software development, SaaS platforms, cloud computing, and cybersecurity. MSME e-filing from ₹4,500.",
  },
  10: {
    title: "Trademark Class 10 India: Medical Devices & Surgical Instruments",
    description:
      "Official Trademark Class 10 guide for medical apparatus, diagnostics, surgical instruments, and orthopedic devices in India. Form TM-A fees from ₹4,500.",
  },
  7: {
    title: "Trademark Class 7 India: Machinery, Motors & Industrial Pumps",
    description:
      "Trademark Class 7 guide for industrial machinery, motors, pumps, and agricultural machines in India. Form TM-A fees from ₹4,500.",
  },
  26: {
    title: "Trademark Class 26 India: Lace, Embroidery, Ribbons & Haberdashery",
    description:
      "Statutory Trademark Class 26 guide for lace, ribbons, buttons, zippers, and artificial flowers under Nice Classification in India.",
  },
};

export async function generateMetadata({ params }: ClassPageProps): Promise<Metadata> {
  const { classNumber } = await params;
  const num = parseStrictClassNumber(classNumber);
  if (!num) {
    return { title: "Trademark Class Not Found", robots: { index: false, follow: false } };
  }

  const override = CLASS_META_OVERRIDES[num];
  const fallbackRef = NICE_CLASSES_MAP[num];
  const title = override
    ? override.title
    : `Trademark Class ${num} India: ${fallbackRef?.shortTitle || "Nice Classification"}`;
  const description = override
    ? override.description
    : `Statutory guide to Trademark Class ${num} (${fallbackRef?.type || (num <= 34 ? "Goods" : "Services")}) in India: ${fallbackRef?.description || "Nice Classification"}. Form TM-A e-filing fees from ₹4,500.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://servicedialtm.com/ip-services/trademarks/class/${num}`,
    },
  };
}

export default async function NiceClassPage({ params }: ClassPageProps) {
  const { classNumber } = await params;

  const suffixedMatch = classNumber.match(/^(\d+)(?:-\d+)+$/);
  if (suffixedMatch) {
    const cleanNum = Number(suffixedMatch[1]);
    if (cleanNum >= 1 && cleanNum <= 45) {
      permanentRedirect(`/ip-services/trademarks/class/${cleanNum}`);
    }
  }

  const num = parseStrictClassNumber(classNumber);
  if (!num) {
    notFound();
  }

  const staticRef = NICE_CLASSES_MAP[num];
  let classDoc: any = null;
  try {
    await dbConnect();
    classDoc = (await NiceClass.findOne({ classNumber: num }).lean()) as any;
  } catch {
    // Offline/build fallback to verified WIPO 12th Edition reference dataset
  }

  if (!classDoc) {
    classDoc = {
      classNumber: num,
      type: staticRef?.type || (num <= 34 ? "Goods" : "Services"),
      shortTitle: staticRef?.shortTitle || `Class ${num}`,
      description:
        staticRef?.description ||
        `Nice Classification Class ${num} goods and services in India under the Trade Marks Rules 2017.`,
      examples: staticRef?.examples || [`Goods/services covered under International Nice Class ${num}`],
      industryTags: staticRef?.industryTags || ["Commercial Trading", "Enterprise Services"],
    };
  }

  const resolvedType = classDoc.type || classDoc.category || (num <= 34 ? "Goods" : "Services");
  const prevClass = num > 1 ? num - 1 : 45;
  const nextClass = num < 45 ? num + 1 : 1;

  const pairedClasses: number[] = [];
  if (num === 25) pairedClasses.push(24, 35, 18);
  else if (num === 9) pairedClasses.push(42, 35, 38);
  else if (num === 5) pairedClasses.push(3, 10, 35);
  else if (num === 35) pairedClasses.push(9, 25, 42);
  else if (num === 42) pairedClasses.push(9, 35, 41);
  else if (num === 3) pairedClasses.push(5, 21, 35);
  else if (num === 30) pairedClasses.push(29, 31, 32);
  else if (num === 32) pairedClasses.push(30, 29, 33);
  else pairedClasses.push(35, num === 1 ? 2 : num - 1);

  return (
    <div className="bg-sd-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "IP Services", href: "/ip-services" },
            { label: "Nice Classes", href: "/ip-services/class-finder" },
            { label: `Class ${num}`, href: `/ip-services/trademarks/class/${num}` },
          ]}
        />

        {/* Hero Header */}
        <div className="mt-4 bg-white border border-sd-border rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-sd-pink text-white text-xs font-bold rounded-full uppercase tracking-wider font-mono">
                Class {num}
              </span>
              <span className="px-3 py-1 bg-sd-bg-2 border border-sd-border text-sd-text text-xs font-semibold rounded-full">
                {resolvedType} Category
              </span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-medium rounded-full">
                Nice Classification (12th Edition)
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <Link
                href={`/ip-services/trademarks/class/${prevClass}`}
                className="px-3 py-1 bg-sd-bg border border-sd-border rounded-lg text-sd-muted hover:text-sd-text"
              >
                ← Class {prevClass}
              </Link>
              <Link
                href={`/ip-services/trademarks/class/${nextClass}`}
                className="px-3 py-1 bg-sd-bg border border-sd-border rounded-lg text-sd-muted hover:text-sd-text"
              >
                Class {nextClass} →
              </Link>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-sd-text">
            {num === 30 ? (
              <>
                Trademark <span className="text-sd-pink">Class 30</span> India: Food Products, Spices, Tea &amp; Bakery
              </>
            ) : (
              <>
                Trademark <span className="text-sd-pink">Class {num}</span> Registration in India
              </>
            )}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-sd-muted max-w-4xl leading-relaxed">
            {num === 30 ? (
              <>
                <strong>Trademark Class 30</strong> covers plant-origin processed foods, daily kitchen staples, coffee, tea, rice, atta, spices, masala blends, honey, biscuits, and bakery confectionery. It does <strong>not</strong> cover packaged drinking water (Class 32) or dairy/edible oils (Class 29).
              </>
            ) : (
              <>
                {classDoc.description}. Securing trademark registration under Class {num} grants exclusive statutory rights across India under the Trade Marks Act, 1999.
              </>
            )}
          </p>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <div className="w-full sm:w-auto">
              <WhatsAppCTA
                intentTitle={`Class ${num} Registration`}
                buttonText={`File Class ${num} Trademark on WhatsApp`}
              />
            </div>
            <a
              href="#pricing-calculator"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-sd-bg-2 hover:bg-sd-border/40 text-sd-text font-semibold text-sm rounded-xl border border-sd-border transition-colors"
            >
              Calculate Class {num} Filing Fees ↓
            </a>
            <Link
              href="/ip-services/class-finder"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-sd-pink hover:underline"
            >
              Search Other Classes →
            </Link>
          </div>
        </div>

        {/* ABOVE-THE-FOLD CLASS 30 GOODS, WATER RULE & OBJECTION DEFENSE */}
        {num === 30 && (
          <div className="mt-8 space-y-8">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "What goods are covered under Trademark Class 30 in India?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Trademark Class 30 covers staple processed food products including spices, blended masalas, coffee, tea, rice, atta and flour preparations, bread, biscuits, confectionery, chocolate, ice cream, sugar, honey, vinegar, sauces, and extruded namkeen snacks.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Is packaged drinking water registered under Class 30 or Class 32?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Packaged drinking water, mineral waters, aerated waters, and fruit juices belong strictly to Trademark Class 32. Class 30 covers tea, coffee, cocoa, and beverage flavorings.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Why do Class 30 spice and food marks face Section 9 or Section 11 objections?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Descriptive food terms (such as Pure Masala or Malabar Tea) face Section 9(1)(b) refusal unless prior use is proved, while phonetically similar marks in cognate food classes 29 and 31 frequently trigger Section 11 conflicts.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "What are the government fees for Class 30 trademark registration in 2026?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Form TM-A e-filing is ₹4,500 per class for Individuals, DPIIT Startups, and Udyam Micro/Small enterprises, and ₹9,000 per class for Companies, LLPs, and non-MSME partnerships.",
                      },
                    },
                  ],
                }),
              }}
            />

            {/* Direct Answer Table: Class 30 vs Class 29 vs Class 31 vs Class 32 */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-1 bg-amber-200/70 text-amber-950 text-xs font-bold rounded-md font-mono">
                  Instant Goods Classification Check
                </span>
                <span className="text-xs font-semibold text-amber-900">
                  Class 30 vs Class 32 vs Class 29 / 31
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-amber-950 mb-4">
                Class 30 Food Scope &amp; Packaged Drinking Water Boundary
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
                <div className="bg-white p-4 rounded-xl border border-amber-200/80">
                  <h3 className="font-bold text-slate-900 mb-1">✓ Class 30 (Core Food)</h3>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Spices, blended masalas, atta, rice, noodles, bakery, sweets, namkeen, honey, tea, coffee, cocoa, sauces.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-amber-200/80">
                  <h3 className="font-bold text-slate-900 mb-1">
                    ✗ Bottled Water →{" "}
                    <Link href="/ip-services/trademarks/class/32" className="text-sky-700 underline">
                      Class 32
                    </Link>
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Packaged drinking water, mineral water, soda, energy drinks, and fruit juices must be filed in Class 32.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-amber-200/80">
                  <h3 className="font-bold text-slate-900 mb-1">
                    ↔ Dairy &amp; Oils →{" "}
                    <Link href="/ip-services/trademarks/class/29" className="text-sd-pink underline">
                      Class 29
                    </Link>
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Ghee, paneer, edible oils, dry fruits, jams, pickles, and processed meat/poultry fall under Class 29.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-amber-200/80">
                  <h3 className="font-bold text-slate-900 mb-1">
                    ↔ Raw Agri →{" "}
                    <Link href="/ip-services/trademarks/class/31" className="text-emerald-700 underline">
                      Class 31
                    </Link>
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Unprocessed raw grains, fresh fruits, vegetables, seeds, and animal feed belong in Class 31.
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Class 30 Food Categories */}
            <div className="bg-white border border-sd-border rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-sd-text mb-2">
                Specific Indian Goods Covered Under Class 30
              </h2>
              <p className="text-sm text-sd-muted mb-5 leading-relaxed">
                Exact item descriptions matter on Form TM-A: narrow wording misses SKU launches, while overly vague headings invite objection. Typical Indian D2C &amp; FMCG specifications include:
              </p>
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
                  <p className="font-bold text-slate-900 mb-1">Spices, Masalas &amp; Seasonings</p>
                  <p className="text-slate-600">Turmeric, chili powder, coriander, garam masala, blended curry powders, table salt, vinegar, and sauces.</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
                  <p className="font-bold text-slate-900 mb-1">Atta, Rice &amp; Grain Staples</p>
                  <p className="text-slate-600">Whole wheat atta, besan, maida, milled rice, suji, oats, noodles, pasta, vermicelli, and breakfast cereals.</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
                  <p className="font-bold text-slate-900 mb-1">Bakery, Mithai &amp; Confectionery</p>
                  <p className="text-slate-600">Biscuits, bread, cakes, chocolates, Indian sweets/mithai, ice cream, and frozen desserts.</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
                  <p className="font-bold text-slate-900 mb-1">Tea, Coffee &amp; Cocoa</p>
                  <p className="text-slate-600">CTC Assam tea, Darjeeling tea leaves, green tea infusions, roast coffee beans, instant coffee, and chicory mixes.</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
                  <p className="font-bold text-slate-900 mb-1">Natural Sweeteners &amp; Condiments</p>
                  <p className="text-slate-600">Raw honey, jaggery (gur), cane sugar, culinary chutneys, mustard, and seasoning pastes.</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
                  <p className="font-bold text-slate-900 mb-1">Namkeen &amp; Extruded Snacks</p>
                  <p className="text-slate-600">Flour/cereal-based namkeen, bhujia, khakhra, popcorn, roasted grain mixes, and wafers (note: potato chips belong in Class 29).</p>
                </div>
              </div>
            </div>

            {/* Practitioner Reality: Section 9 / 11 Objections + Direct Conflict Check Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-white border border-sd-border rounded-2xl p-6 sm:p-8 space-y-4">
                <span className="inline-block px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold rounded-md font-mono">
                  Why Class 30 Applications Get Objected (And How We Clear Them)
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  Real Section 9 &amp; Section 11 Traps for Indian Food Brands
                </h2>
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="font-bold text-slate-900 mb-1">
                      1. Section 9(1)(b) Descriptive / Geographical Words
                    </p>
                    <p className="text-xs sm:text-sm">
                      Names such as <em>&quot;Pure Ghar Masala&quot;</em>, <em>&quot;Shudh Chai&quot;</em>, or geographic terms like <em>&quot;Malabar Spice&quot;</em> routinely draw Examination Reports for lacking distinctiveness. Filing early with GST sales invoices &amp; User Affidavit or choosing an arbitrary coined prefix prevents costly hearings.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="font-bold text-slate-900 mb-1">
                      2. Section 11 Cross-Class Citation (Classes 29 &amp; 31)
                    </p>
                    <p className="text-xs sm:text-sm">
                      Because Indian kirana stores and quick-commerce apps shelve rice, spices, edible oil, and dairy together, Registry Examiners frequently cite existing marks in <strong>Class 29</strong> and <strong>Class 31</strong> as cognate/allied goods — and enforce a strict <strong>30-day Rule 33 reply deadline</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-sd-border rounded-2xl p-6 shadow-sm">
                <CalculatorQuickLeadForm
                  service="Trademark Class 30 Conflict Check"
                  heading="Check Class 30 / 29 / 32 Availability Free"
                  ctaLabel="Request Class 30 Conflict Report"
                  contextSummary="Class 30 Food & Spices Page — Free Pre-Filing Clearance & Section 9/11 Risk Audit"
                  analyticsChannel="class_30_conflict_check"
                  variant="light"
                  analyticsMeta={{ class_number: 30 }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Detailed Industry Applications */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-sd-border rounded-xl p-6">
            <span className="text-xs font-semibold text-sd-pink uppercase tracking-wider">Industries Covered</span>
            <h3 className="mt-2 text-lg font-bold text-sd-text">Target Commercial Sectors</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(classDoc.industryTags || []).map((tag: string) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-sd-bg border border-sd-border/80 rounded-lg text-xs font-medium text-sd-text"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white border border-sd-border rounded-xl p-6">
            <span className="text-xs font-semibold text-sd-pink uppercase tracking-wider">Multi-Class Strategy</span>
            <h3 className="mt-2 text-lg font-bold text-sd-text">Recommended Co-Filings</h3>
            <p className="mt-2 text-xs text-sd-muted leading-relaxed">
              Trademarks under Class {num} frequently face brand spillover. Co-filing in complementary classes prevents competitor hijacking:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {pairedClasses.map((pc) => (
                <Link
                  key={pc}
                  href={`/ip-services/trademarks/class/${pc}`}
                  className="px-2.5 py-1 bg-sd-pink/10 hover:bg-sd-pink/20 text-sd-pink rounded-lg text-xs font-bold transition-colors"
                >
                  Class {pc} →
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white border border-sd-border rounded-xl p-6">
            <span className="text-xs font-semibold text-sd-pink uppercase tracking-wider">Statutory Fee Slabs</span>
            <h3 className="mt-2 text-lg font-bold text-sd-text">Form TM-A E-Filing</h3>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-sd-border/60">
                <span className="text-sd-muted">Individual / Udyam Micro-Small / Startup:</span>
                <strong className="font-mono text-emerald-700">₹4,500</strong>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-sd-muted">Company / LLP / Medium Enterprise:</span>
                <strong className="font-mono text-sd-text">₹9,000</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Embedded Dynamic Calculator for this Class */}
        <section id="pricing-calculator" className="mt-12">
          <PricingCalculator
            cityName="Pan-India"
            intentTitle={`Class ${num} Trademark Registration`}
          />
        </section>

        {/* Nice Classes Grid Navigator */}
        <section className="mt-12 bg-white border border-sd-border rounded-2xl p-6 sm:p-10 mb-12">
          <h2 className="text-2xl font-bold text-sd-text mb-2">
            Explore All 45 Nice Classification Classes
          </h2>
          <p className="text-xs text-sd-muted mb-6">
            Classes 1 to 34 represent Goods, while Classes 35 to 45 represent Services under international WIPO standards.
          </p>

          <div className="grid grid-cols-5 sm:grid-cols-9 lg:grid-cols-15 gap-2">
            {Array.from({ length: 45 }, (_, i) => i + 1).map((cNum) => (
              <Link
                key={cNum}
                href={`/ip-services/trademarks/class/${cNum}`}
                className={`py-2 text-center text-xs font-bold rounded-lg border transition-all ${
                  cNum === num
                    ? "bg-sd-pink text-white border-sd-pink shadow-sm"
                    : "bg-sd-bg hover:bg-sd-border/50 text-sd-text border-sd-border"
                }`}
              >
                {cNum}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
