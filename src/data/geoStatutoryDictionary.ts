import { CITIES_DATA } from "./locations";

export interface GeoStatutoryProfile {
  slug: string;
  cityName: string;
  state: string;
  municipalTradeAct: string;
  ptPortalRule: string;
  lwfAuthority: string;
  gstJurisdiction: string;
  rocBench: string;
  trademarkRegistry: string;
  seThreshold: string;
  industrialFocus: string;
}

interface StateStatutoryBaseline {
  defaultMunicipalAct: string;
  ptPortalRule: string;
  lwfAuthority: string;
  gstJurisdiction: string;
  rocBench: string;
  trademarkRegistry: string;
  seThreshold: string;
}

const STATE_BASELINES: Record<string, StateStatutoryBaseline> = {
  "west-bengal": {
    defaultMunicipalAct: "WB Municipal Act / KMC Sec 199 Certificate of Enlistment",
    ptPortalRule: "WB Professional Tax Act VI of 1979 (GRIPS PTRC/PTEC & Form III-A, ₹2,500/yr cap)",
    lwfAuthority: "West Bengal Labour Welfare Board (Form D Jun 30 & Dec 31 — ₹3 emp / ₹15–₹30 emplyr)",
    gstJurisdiction: "CGST Kolkata / Howrah / Siliguri Zone + WB Commercial Taxes Portal",
    rocBench: "Registrar of Companies (RoC), Nizam Palace, Kolkata",
    trademarkRegistry: "Trade Marks Registry Kolkata (Boudhik Sampada Bhawan, Salt Lake)",
    seThreshold: "WB Shops & Establishments Act 1963 Form B mandatory registration within 30 days",
  },
  maharashtra: {
    defaultMunicipalAct: "Maharashtra Municipal Corporation Trade License & Fire NOC",
    ptPortalRule: "Maharashtra PT via Mahagst (Women ≤₹25,000 exempt; Male >₹10k ₹200/mo + ₹300 Feb)",
    lwfAuthority: "Maharashtra Labour Welfare Board (MLWB Bi-Annual June & Dec — ₹25 / ₹75)",
    gstJurisdiction: "CGST Mumbai / Pune / Nagpur Zone + Mahagst SGST Division",
    rocBench: "Registrar of Companies (RoC Mumbai / RoC Pune)",
    trademarkRegistry: "Trade Marks Registry Mumbai (Head Office, Antop Hill)",
    seThreshold: "Maharashtra S&E Act 2017: <10 staff Form F Intimation vs 10+ Form B Registration",
  },
  karnataka: {
    defaultMunicipalAct: "BBMP / Karnataka Municipal Corporations Trade License (Sec 305)",
    ptPortalRule: "Karnataka Act 14 of 2023 via e-Prerana (<₹25k Nil, ≥₹25k ₹200/mo flat)",
    lwfAuthority: "Karnataka Labour Welfare Board (KLWB Annual Dec deduction due Jan 15 — ₹50 / ₹100)",
    gstJurisdiction: "CGST Bengaluru / Mysuru / Belagavi Zone + Karnataka CT Portal",
    rocBench: "Registrar of Companies (RoC), Kendriya Sadan, Bengaluru",
    trademarkRegistry: "Trade Marks Registry Chennai Bench (Southern Jurisdiction)",
    seThreshold: "Karnataka Shops & Commercial Establishments Act 1961 (e-Karmika Form C)",
  },
  "tamil-nadu": {
    defaultMunicipalAct: "TN ULB / Municipal Trade License (GCC Sec 287 / Coimbatore CC)",
    ptPortalRule: "Half-Yearly ULB Assessment (Deducted Aug due Sep 30 · Jan due Mar 31; max ₹1,250/half-yr)",
    lwfAuthority: "Tamil Nadu Labour Welfare Board (Annual Dec due Jan 31 — ₹20 / ₹40)",
    gstJurisdiction: "CGST Chennai / Coimbatore Zone + TN Commercial Taxes (ctd.tn.gov.in)",
    rocBench: "Registrar of Companies (RoC Chennai / RoC Coimbatore)",
    trademarkRegistry: "Trade Marks Registry Chennai (Guindy)",
    seThreshold: "TN Shops & Establishments Online Form Y Registration & Half-Yearly Form O Return",
  },
  telangana: {
    defaultMunicipalAct: "GHMC Trade License (Sec 521) & Telangana Fire NOC",
    ptPortalRule: "Telangana PT via TGCT Form V by 10th (≤₹15k Nil, ₹15k–20k ₹150, >₹20k ₹200 flat; No Feb spike)",
    lwfAuthority: "Telangana Labour Welfare Board (Annual Form D/G due January 31)",
    gstJurisdiction: "CGST Hyderabad / Rangareddy / Secunderabad Zone + TGCT SGST",
    rocBench: "Registrar of Companies (RoC), Corporate Bhawan, Hyderabad",
    trademarkRegistry: "Trade Marks Registry Chennai Bench (Southern Jurisdiction)",
    seThreshold: "Telangana S&E Act 1988 (TS-iPASS initial setup + continuous monthly TGCT/LWF filings)",
  },
  delhi: {
    defaultMunicipalAct: "MCD Factory / General Trade License (Sec 417) & DPCC Consent",
    ptPortalRule: "Zero Professional Tax (₹0 PT in Delhi NCT)",
    lwfAuthority: "Delhi Labour Welfare Board (Bi-Annual July 15 & Jan 15 — ₹0.75 / ₹2.25 monthly eq.)",
    gstJurisdiction: "CGST Delhi North / South / East / West + Delhi Trade & Taxes Dept",
    rocBench: "Registrar of Companies (RoC Delhi & Haryana, Nehru Place)",
    trademarkRegistry: "Trade Marks Registry New Delhi (Dwarka Sector 14)",
    seThreshold: "Delhi Shops & Establishments Act 1954 Online Registration (labour.delhi.gov.in)",
  },
  haryana: {
    defaultMunicipalAct: "MCG / HSIIDC Industrial Building Plan & Fire NOC",
    ptPortalRule: "Zero Professional Tax (₹0 PT in Haryana)",
    lwfAuthority: "Haryana Labour Welfare Board (Monthly — 0.2% up to ₹31 emp / 2x emplyr due 15th)",
    gstJurisdiction: "CGST Gurugram / Faridabad Commissionerate + Haryana Excise & Taxation",
    rocBench: "Registrar of Companies (RoC Delhi & Haryana)",
    trademarkRegistry: "Trade Marks Registry New Delhi (Dwarka)",
    seThreshold: "Punjab Shops & Commercial Establishments Act (Haryana Online Labour Portal)",
  },
  "uttar-pradesh": {
    defaultMunicipalAct: "NOIDA / GNIDA Industrial Allotment & UP Fire Safety NOC",
    ptPortalRule: "Zero Professional Tax (₹0 PT in Uttar Pradesh)",
    lwfAuthority: "UP Labour Welfare Fund (Applicable thresholds notified via Shram Sewa)",
    gstJurisdiction: "CGST Noida / Gautam Buddh Nagar Zone + UP Commercial Tax Portal",
    rocBench: "Registrar of Companies (RoC Kanpur / Noida Jurisdiction)",
    trademarkRegistry: "Trade Marks Registry New Delhi",
    seThreshold: "UP Dookan Aur Vanijya Adhishthan Adhiniyam 1962 via Nivesh Mitra Single Window",
  },
  gujarat: {
    defaultMunicipalAct: "AMC / SMC / GIDC Estate Notified Area Occupancy & Fire NOC",
    ptPortalRule: "Gujarat PT Notification GHN-35 (≤₹12,000 Nil, >₹12,000 flat ₹200/month)",
    lwfAuthority: "Gujarat Labour Welfare Board (GLWB Bi-Annual June & Dec — ₹6 / ₹18)",
    gstJurisdiction: "CGST Ahmedabad / Vadodara / Surat / Rajkot Zone + Gujarat VAT/SGST",
    rocBench: "Registrar of Companies (RoC), RoC Bhavan, Ahmedabad",
    trademarkRegistry: "Trade Marks Registry Ahmedabad (Ghatlodiya)",
    seThreshold: "Gujarat Shops & Establishments Act 2019 (<10 Intimation Receipt vs 10+ Form A/D)",
  },
  rajasthan: {
    defaultMunicipalAct: "JMC Trade License / RIICO Industrial Estate NOC",
    ptPortalRule: "Zero Professional Tax (₹0 PT in Rajasthan)",
    lwfAuthority: "Rajasthan Labour Welfare Rules (Raj-Fab & Shram Portal filings)",
    gstJurisdiction: "CGST Jaipur / Alwar Commissionerate + Rajasthan Commercial Taxes",
    rocBench: "Registrar of Companies (RoC Jaipur)",
    trademarkRegistry: "Trade Marks Registry New Delhi",
    seThreshold: "Rajasthan Shops & Commercial Establishments Act 1958 Online Portal",
  },
  "madhya-pradesh": {
    defaultMunicipalAct: "IMC Trade License / MPIDC Pithampur Industrial Area NOC",
    ptPortalRule: "MP Vritti Kar (Annual ₹2,500 ceiling for salaried earners above ₹2.25L/yr)",
    lwfAuthority: "MP Labour Welfare Fund (Bi-Annual Remittance via Shram Sewa)",
    gstJurisdiction: "CGST Indore / Ujjain Commissionerate + MP Commercial Tax",
    rocBench: "Registrar of Companies (RoC Gwalior)",
    trademarkRegistry: "Trade Marks Registry Mumbai Bench",
    seThreshold: "MP Shops & Establishments Act 1958 Registration (labour.mp.gov.in)",
  },
  kerala: {
    defaultMunicipalAct: "Kochi Corporation D&O Trade License (Kerala Municipality Act)",
    ptPortalRule: "Kerala ULB Half-Yearly PT (Aug 31 / Feb 28 cutoffs per municipal slab)",
    lwfAuthority: "Kerala Labour Welfare Fund Board (Semi-Annual Employer/Employee Schedule)",
    gstJurisdiction: "CGST Kochi Commissionerate + Kerala SGST Department",
    rocBench: "Registrar of Companies (RoC Ernakulam, Kakkanad)",
    trademarkRegistry: "Trade Marks Registry Chennai Bench",
    seThreshold: "Kerala Shops & Commercial Establishments Act 1960",
  },
  "andhra-pradesh": {
    defaultMunicipalAct: "GVMC Trade License & APIIC Industrial Park NOC",
    ptPortalRule: "AP Professional Tax (≤₹15k Nil, ₹15k–20k ₹150, >₹20k ₹200/mo via APCT)",
    lwfAuthority: "Andhra Pradesh Labour Welfare Board (Annual Dec due Jan 31 — ₹30 / ₹70)",
    gstJurisdiction: "CGST Visakhapatnam Commissionerate + AP Commercial Taxes",
    rocBench: "Registrar of Companies (RoC Vijayawada)",
    trademarkRegistry: "Trade Marks Registry Chennai Bench",
    seThreshold: "AP Shops & Establishments Act 1988 (Single-Desk Labour Portal)",
  },
  odisha: {
    defaultMunicipalAct: "BMC Trade License / IDCO Industrial Estate Allocation & OSPCB CTO",
    ptPortalRule: "Odisha State PT Act REPEALED effective April 1, 2026 (Flat ₹0 / Nil PT)",
    lwfAuthority: "Odisha Labour Welfare Fund (Bi-Annual Remittance via PAReSHRAM)",
    gstJurisdiction: "CGST Bhubaneswar / Rourkela Commissionerate + CT&GST Odisha",
    rocBench: "Registrar of Companies (RoC Cuttack)",
    trademarkRegistry: "Trade Marks Registry Kolkata Bench",
    seThreshold: "Odisha Shops & Commercial Establishments Act 1956 (PAReSHRAM Portal)",
  },
  punjab: {
    defaultMunicipalAct: "Municipal Corporation Chandigarh / Ludhiana Trade License",
    ptPortalRule: "Punjab State Development Tax (PSDT) ₹200/mo on Income Tax assessees only",
    lwfAuthority: "Punjab / Chandigarh Labour Welfare Board (Monthly/Bi-Annual Schedule)",
    gstJurisdiction: "CGST Chandigarh / Ludhiana Commissionerate + Punjab ETD",
    rocBench: "Registrar of Companies (RoC Chandigarh)",
    trademarkRegistry: "Trade Marks Registry New Delhi Bench",
    seThreshold: "Punjab Shops & Commercial Establishments Act 1958",
  },
};

const CITY_SPECIFIC_OVERRIDES: Record<string, Partial<GeoStatutoryProfile>> = {
  kolkata: {
    municipalTradeAct: "KMC Certificate of Enlistment (Sec 199) + WB Fire NOC",
    industrialFocus: "Park Street HQ corporates, manufacturing exporters, trading & MSMEs",
  },
  "salt-lake-sector-v": {
    municipalTradeAct: "NDITA Sector V / NKDA New Town IT Park Enlistment",
    industrialFocus: "IT/ITeS software exporters, SaaS, BPO & GCC payroll/accounting pods",
  },
  barrackpore: {
    municipalTradeAct: "Barrackpore / North 24 Parganas Municipal Enlistment + DISH",
    industrialFocus: "Jute, engineering, logistics & Service Dial corporate HQ delivery",
  },
  "howrah-dankuni": {
    municipalTradeAct: "Howrah Municipal Corp / Dankuni Foundry & Freight License",
    industrialFocus: "Foundries, cold chains, FMCG distribution & NH-16 logistics parks",
  },
  mumbai: {
    municipalTradeAct: "BMC Trade License (Sec 394) & Maharashtra Fire Form B",
    industrialFocus: "BKC BFSI/PE firms, Lower Parel D2C headquarters & Andheri/SEEPZ IT",
  },
  "ttc-navi-mumbai": {
    municipalTradeAct: "NMMC Trade License + MIDC TTC Industrial Fire NOC",
    industrialFocus: "Data centers, cold chain, chemical & industrial logistics corridors",
  },
  pune: {
    municipalTradeAct: "PMC / PCMC Trade License + DISH Pune MIDC Circle",
    industrialFocus: "Hinjewadi IT/SaaS companies + Chakan/Pimpri automotive OEM vendors",
  },
  bengaluru: {
    municipalTradeAct: "BBMP Trade License (Sec 305) & Karnataka Fire NOC",
    industrialFocus: "ORR/Whitefield SaaS startups, GCCs & multi-state GST/ESOP tax desks",
  },
  peenya: {
    municipalTradeAct: "BBMP Industrial License + Karnataka DISH Peenya Factory Circle",
    industrialFocus: "Machine tools, aerospace ancillaries, garment & CNC manufacturing SMEs",
  },
  chennai: {
    municipalTradeAct: "Greater Chennai Corp Trade License (Sec 287) + TN Form Y/O",
    industrialFocus: "OMR/Tidel Park ITeS offices & Guindy/Ambattur enterprise headquarters",
  },
  coimbatore: {
    municipalTradeAct: "CCMC Trade License + Joint Director DISH Coimbatore Circle",
    industrialFocus: "SIDCO Kurichi foundries, pumps, CNC precision engineering & textile mills",
  },
  hyderabad: {
    municipalTradeAct: "GHMC Trade License (Sec 521) + TS-iPASS Establishment Approval",
    industrialFocus: "HITEC City GCCs/IT, Genome Valley pharma R&D & Balanagar units",
  },
  ahmedabad: {
    municipalTradeAct: "AMC Trade License & Gujarat DISH / GIDC Sanand-Naroda Clearance",
    industrialFocus: "SG Highway corporates, Naroda/Vatva pharma-chemical & textile trading",
  },
  surat: {
    municipalTradeAct: "SMC Trade License & Hazira/Pandesara Industrial Compliance",
    industrialFocus: "Textile hubs, diamond polishing, D2C apparel & e-commerce GST sellers",
  },
  delhi: {
    municipalTradeAct: "MCD General/Factory License (Sec 417) + DPCC Consent",
    industrialFocus: "Connaught Place/Okhla corporates, D2C brands & Central/NCR trade desks",
  },
};

export function getGeoStatutoryProfile(citySlug: string): GeoStatutoryProfile | undefined {
  const city = CITIES_DATA[citySlug];
  if (!city) return undefined;
  const baseline = STATE_BASELINES[city.stateSlug];
  if (!baseline) return undefined;
  const override = CITY_SPECIFIC_OVERRIDES[citySlug] || {};

  return {
    slug: city.slug,
    cityName: city.name,
    state: city.state,
    municipalTradeAct: override.municipalTradeAct || baseline.defaultMunicipalAct,
    ptPortalRule: override.ptPortalRule || baseline.ptPortalRule,
    lwfAuthority: override.lwfAuthority || baseline.lwfAuthority,
    gstJurisdiction: override.gstJurisdiction || baseline.gstJurisdiction,
    rocBench: override.rocBench || baseline.rocBench,
    trademarkRegistry: override.trademarkRegistry || baseline.trademarkRegistry,
    seThreshold: override.seThreshold || baseline.seThreshold,
    industrialFocus: override.industrialFocus || city.economicProfile,
  };
}
