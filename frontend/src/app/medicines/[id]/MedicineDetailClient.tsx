"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type QAState = "active" | "empty" | "stale" | "cdsco" | "ambiguous" | "skeleton" | "error";
type StockFilter = "all" | "instock" | "generic";
type SortOption = "price-asc" | "distance-asc";

interface PharmacyOffer {
  id: string;
  name: string;
  type: "Retail Chain" | "Govt Subsidized Generic" | "Community Chemist";
  licenseVerified: boolean;
  address: string;
  distanceKm: number;
  pricePerStrip: number;
  packSize: number;
  mrp: number;
  unitPrice: number;
  savingsText?: string;
  stockStatus: "instock" | "needs-call" | "outdated" | "outofstock";
  stockStatusLabel: string;
  freshnessText: string;
  batchOrLot?: string;
  phone: string;
  isGenericSpotlight?: boolean;
}

const MEDICINE_CATALOG: Record<
  string,
  {
    name: string;
    brand: string;
    manufacturer: string;
    standard: string;
    salt: string;
    drugId: string;
    form: string;
    strength: string;
    mrp: number;
    packSize: number;
    therapeuticClass: string;
    isScheduleH: boolean;
    bioequivalenceNote: string;
  }
> = {
  "dolo-650": {
    name: "Dolo 650 Tablet",
    brand: "Dolo",
    manufacturer: "Micro Labs Ltd",
    standard: "Indian Pharmacopoeia (IP)",
    salt: "Paracetamol IP 650 mg",
    drugId: "DOLO650-IP-MLAB",
    form: "Solid Oral Tablet (Uncoated / Immediate)",
    strength: "650 mg per tablet",
    mrp: 34.15,
    packSize: 15,
    therapeuticClass: "Analgesic & Antipyretic",
    isScheduleH: true,
    bioequivalenceNote:
      "100% chemically equivalent to certified Paracetamol IP 650mg tablets. Never substitute with extended-release variants without doctor authorization.",
  },
  "jan-aushadhi-paracetamol-650": {
    name: "Jan Aushadhi Paracetamol 650mg",
    brand: "Jan Aushadhi",
    manufacturer: "PMBI (Govt of India)",
    standard: "Indian Pharmacopoeia (IP)",
    salt: "Paracetamol IP 650 mg",
    drugId: "PMBJP-PARA650-GOV",
    form: "Solid Oral Tablet (Uncoated)",
    strength: "650 mg per tablet",
    mrp: 11.0,
    packSize: 10,
    therapeuticClass: "Analgesic & Antipyretic",
    isScheduleH: false,
    bioequivalenceNote:
      "Govt quality-tested generic equivalent compliant with National List of Essential Medicines (NLEM).",
  },
  "calpol-650": {
    name: "Calpol 650 Tablet",
    brand: "Calpol",
    manufacturer: "GlaxoSmithKline Pharmaceuticals",
    standard: "Indian Pharmacopoeia (IP)",
    salt: "Paracetamol IP 650 mg",
    drugId: "CALP650-IP-GSK",
    form: "Solid Oral Tablet (Coated / Immediate)",
    strength: "650 mg per tablet",
    mrp: 33.8,
    packSize: 15,
    therapeuticClass: "Analgesic & Antipyretic",
    isScheduleH: true,
    bioequivalenceNote:
      "Direct bioequivalent to other Paracetamol 650mg formulations. Safe for antipyretic administration under prescribed guidance.",
  },
  "pacimol-650": {
    name: "Pacimol 650 Tablet",
    brand: "Pacimol",
    manufacturer: "IPCA Laboratories Ltd",
    standard: "Indian Pharmacopoeia (IP)",
    salt: "Paracetamol IP 650 mg",
    drugId: "PACI650-IP-IPCA",
    form: "Solid Oral Tablet",
    strength: "650 mg per tablet",
    mrp: 32.5,
    packSize: 15,
    therapeuticClass: "Analgesic & Antipyretic",
    isScheduleH: true,
    bioequivalenceNote:
      "Bioequivalent salt composition. Check with physician for specific enteric or pediatric dosage requirements.",
  },
};

const PHARMACY_OFFERS: PharmacyOffer[] = [
  {
    id: "jan-aushadhi-412",
    name: "Pradhan Mantri Jan Aushadhi Kendra #412",
    type: "Govt Subsidized Generic",
    licenseVerified: true,
    address: "Near BDA Complex, 4th Block, Koramangala",
    distanceKm: 0.9,
    pricePerStrip: 11.0,
    packSize: 10,
    mrp: 34.15,
    unitPrice: 1.1,
    savingsText: "68% cheaper than Dolo MRP",
    stockStatus: "instock",
    stockStatusLabel: "Recently Reported In Stock",
    freshnessText: "Verified 35 mins ago by nodal supervisor",
    batchOrLot: "Jan Aushadhi Scheme Lot: 24K-881",
    phone: "+918025530198",
    isGenericSpotlight: true,
  },
  {
    id: "apollo-5th-block",
    name: "Apollo Pharmacy - 5th Block",
    type: "Retail Chain",
    licenseVerified: true,
    address: "80 Feet Rd, Opp Forum Mall, Koramangala",
    distanceKm: 0.4,
    pricePerStrip: 30.5,
    packSize: 15,
    mrp: 34.15,
    unitPrice: 2.03,
    savingsText: "Save ₹3.65 (11% off MRP)",
    stockStatus: "instock",
    stockStatusLabel: "Recently Reported In Stock",
    freshnessText: "Reported 45 mins ago by Chemist POS",
    batchOrLot: "Batch: ML-D2409",
    phone: "+918025534120",
  },
  {
    id: "medplus-1st-block",
    name: "MedPlus Pharmacy - 1st Block",
    type: "Retail Chain",
    licenseVerified: true,
    address: "Near Wipro Signal, 1st Block, Koramangala",
    distanceKm: 1.2,
    pricePerStrip: 31.0,
    packSize: 15,
    mrp: 34.15,
    unitPrice: 2.06,
    savingsText: "Save ₹3.15 (9% off MRP)",
    stockStatus: "instock",
    stockStatusLabel: "Recently Reported In Stock",
    freshnessText: "Reported 2 hours ago via API",
    batchOrLot: "Batch: ML-D2409",
    phone: "+918025535567",
  },
  {
    id: "sri-balaji-medicals",
    name: "Sri Balaji Medicos & General Stores",
    type: "Community Chemist",
    licenseVerified: true,
    address: "60 Feet Main Rd, 6th Block, Koramangala",
    distanceKm: 0.7,
    pricePerStrip: 32.0,
    packSize: 15,
    mrp: 34.15,
    unitPrice: 2.13,
    savingsText: "Save ₹2.15 (6% off MRP)",
    stockStatus: "needs-call",
    stockStatusLabel: "Availability Needs Confirmation",
    freshnessText: "Phone check strongly advised before visiting",
    batchOrLot: "Verified yesterday evening",
    phone: "+918025539922",
  },
  {
    id: "trust-chemist",
    name: "Trust Chemists & Druggists",
    type: "Community Chemist",
    licenseVerified: true,
    address: "Sarjapur Main Road, Near Jakkasandra",
    distanceKm: 1.8,
    pricePerStrip: 34.15,
    packSize: 15,
    mrp: 34.15,
    unitPrice: 2.28,
    savingsText: "Standard MRP (No Retail Discount)",
    stockStatus: "outdated",
    stockStatusLabel: "Information Outdated (>48 hrs)",
    freshnessText: "Last inventory sync 3 days ago",
    batchOrLot: "Price may have changed",
    phone: "+918025531872",
  },
  {
    id: "guardian-pharmacy",
    name: "Guardian Pharmacy - 3rd Block",
    type: "Retail Chain",
    licenseVerified: true,
    address: "Near BDA Park, 3rd Block, Koramangala",
    distanceKm: 2.1,
    pricePerStrip: 0,
    packSize: 15,
    mrp: 34.15,
    unitPrice: 0,
    savingsText: "Stock replenishment expected tomorrow",
    stockStatus: "outofstock",
    stockStatusLabel: "Out-of-Stock Report",
    freshnessText: "Flagged by customer report 1 hour ago",
    batchOrLot: "Do not visit without calling",
    phone: "+918025537719",
  },
];

export default function MedicineDetailClient({
  id,
}: {
  id: string;
}) {
  const medicineSlug = id || "dolo-650";
  const med = MEDICINE_CATALOG[medicineSlug] || MEDICINE_CATALOG["dolo-650"];

  const [qaState, setQaState] = useState<QAState>("active");
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("price-asc");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalChemist, setModalChemist] = useState("");
  const [reportSuccess, setReportSuccess] = useState(false);

  // Filtered & sorted offers
  const filteredOffers = PHARMACY_OFFERS.filter((offer) => {
    if (stockFilter === "instock") {
      return offer.stockStatus === "instock";
    }
    if (stockFilter === "generic") {
      return offer.isGenericSpotlight;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-asc") {
      if (a.pricePerStrip === 0) return 1;
      if (b.pricePerStrip === 0) return -1;
      return a.pricePerStrip - b.pricePerStrip;
    }
    if (sortBy === "distance-asc") {
      return a.distanceKm - b.distanceKm;
    }
    return 0;
  });

  const handleOpenCorrection = (pharmacyName: string) => {
    setModalChemist(pharmacyName);
    setIsModalOpen(true);
    setReportSuccess(false);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setReportSuccess(false);
    }, 1800);
  };

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* QA Simulation Toolbar */}
          <aside className="w-full bg-surface-container-high py-2 shadow-sm sticky top-16 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">tune</span>
                <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                  QA Simulation View:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
                <button
                  type="button"
                  onClick={() => setQaState("active")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "active"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  1. Active Offers (6)
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("empty")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "empty"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  2. No Offers
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("stale")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "stale"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  3. Stale (&gt;48h)
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("cdsco")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "cdsco"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  4. CDSCO Incomplete
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("ambiguous")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "ambiguous"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  5. Match Review
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("skeleton")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "skeleton"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  6. Skeleton Loader
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("error")}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    qaState === "error"
                      ? "bg-primary text-on-primary font-semibold shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-medium"
                  }`}
                >
                  7. Network Fail
                </button>
              </div>
            </div>
          </aside>

          {/* Watermark Sub-Banner */}
          <div className="w-full bg-surface-container-low py-1.5 border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center text-on-surface-variant text-xs">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[15px] text-primary">info</span>
                Sample Data for UI Demonstration • Not a Live Medical Prescription
              </span>
              <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-outline">
                Drug ID: {med.drugId}
              </span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 w-full">
            {/* Breadcrumb Hierarchy */}
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-on-surface-variant">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li className="flex items-center text-outline">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </li>
                <li>
                  <span className="hover:text-primary transition-colors cursor-pointer">
                    Bengaluru
                  </span>
                </li>
                <li className="flex items-center text-outline">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </li>
                <li>
                  <Link
                    href={`/search?q=${encodeURIComponent(med.name)}`}
                    className="hover:text-primary transition-colors"
                  >
                    Search: {med.salt}
                  </Link>
                </li>
                <li className="flex items-center text-outline">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </li>
                <li aria-current="page" className="text-on-surface font-semibold truncate max-w-xs sm:max-w-md">
                  {med.name} ({med.manufacturer})
                </li>
              </ol>
            </nav>

            {/* SKELETON LOADER VIEW (State 6) */}
            {qaState === "skeleton" && (
              <section className="flex flex-col gap-6 w-full animate-pulse">
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-56 h-56 bg-surface-container rounded-lg" />
                  <div className="flex-1 flex flex-col gap-3 justify-center">
                    <div className="h-6 w-36 bg-surface-container rounded" />
                    <div className="h-10 w-3/4 bg-surface-container rounded" />
                    <div className="h-5 w-1/2 bg-surface-container rounded" />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                      <div className="h-16 bg-surface-container rounded" />
                      <div className="h-16 bg-surface-container rounded" />
                      <div className="h-16 bg-surface-container rounded" />
                      <div className="h-16 bg-surface-container rounded" />
                    </div>
                  </div>
                </div>
                <div className="h-14 bg-surface-container rounded-xl" />
                <div className="h-64 bg-surface-container rounded-xl" />
              </section>
            )}

            {/* NETWORK ERROR VIEW (State 7) */}
            {qaState === "error" && (
              <section className="flex flex-col items-center justify-center p-12 bg-surface-container-lowest rounded-xl shadow-sm text-center my-6">
                <div className="w-16 h-16 rounded-full bg-error-container/40 flex items-center justify-center text-error mb-4">
                  <span className="material-symbols-outlined text-[36px]">cloud_off</span>
                </div>
                <h2 className="text-xl font-bold text-on-surface">Unable to Connect to Pricing Registry</h2>
                <p className="text-sm text-on-surface-variant max-w-md mt-2 mb-6 leading-relaxed">
                  The local dispensary synchronization pipeline could not be reached. Local chemist price tables are currently offline.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQaState("active")}
                    className="px-6 py-2.5 bg-primary hover:bg-primary-container text-on-primary font-semibold text-sm rounded-lg shadow-sm transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">refresh</span>
                    <span>Retry Sync Connection</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQaState("active")}
                    className="px-4 py-2.5 bg-surface-container text-on-surface text-sm rounded-lg hover:bg-surface-container-high transition-colors font-medium"
                  >
                    Browse Cached Snapshot
                  </button>
                </div>
              </section>
            )}

            {/* MAIN CONTENT VIEW (States 1, 2, 3, 4, 5) */}
            {qaState !== "skeleton" && qaState !== "error" && (
              <div className="flex flex-col gap-6">
                {/* Alert State 3: Stale Prices */}
                {qaState === "stale" && (
                  <aside className="bg-tertiary-container/15 border border-tertiary/20 p-4 rounded-xl text-on-surface flex items-start gap-4">
                    <span className="material-symbols-outlined text-tertiary text-[26px] mt-0.5">history</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base text-tertiary font-bold">Unverified Older Data Notice (&gt; 48 Hours)</h3>
                        <span className="text-xs px-2 py-0.5 rounded bg-tertiary text-on-tertiary font-semibold">
                          Stale Snapshot
                        </span>
                      </div>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Chemists in Koramangala have not updated physical inventory tallies in the last 48 hours. Retail prices may differ slightly upon physical counter billing. Please ring chemists via verified phone numbers below.
                      </p>
                    </div>
                  </aside>
                )}

                {/* Alert State 4: CDSCO Incomplete */}
                {qaState === "cdsco" && (
                  <aside className="bg-surface-container-high border border-outline-variant/50 p-4 rounded-xl text-on-surface flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary text-[26px] mt-0.5">fact_check</span>
                    <div className="flex-1">
                      <h3 className="text-base text-on-surface font-bold">
                        Central Drugs Standard Control Organisation (CDSCO) Audit Incomplete
                      </h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Manufacturing Batch Certificate and standard bio-availability dossiers for this formulation lot are currently undergoing batch re-validation under Drug Rule 71. Clinical metadata below reflects primary manufacturer packaging specifications.
                      </p>
                    </div>
                  </aside>
                )}

                {/* Alert State 5: Ambiguous Brand Match */}
                {qaState === "ambiguous" && (
                  <aside className="bg-error-container/40 border border-error/20 p-4 rounded-xl text-on-surface flex items-start gap-4">
                    <span className="material-symbols-outlined text-error text-[26px] mt-0.5">rule</span>
                    <div className="flex-1">
                      <h3 className="text-base text-error font-bold">Pharmacist Equivalence Review In Progress</h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Cross-brand parity checks flagged potential release profile distinctions between 650mg conventional oral strips and dispersible tablets across local listings. Do not substitute without registered physician guidance.
                      </p>
                    </div>
                  </aside>
                )}

                {/* Medicine Identity & Clinical Header Section */}
                <section
                  aria-label="Medicine Overview"
                  className="bg-surface-container-lowest p-5 sm:p-7 rounded-xl shadow-sm flex flex-col lg:flex-row gap-6 border border-surface-container"
                >
                  {/* Packaging Visual Box */}
                  <div className="w-full lg:w-72 flex-shrink-0 flex flex-col items-center">
                    <div className="w-full aspect-square bg-surface-container-low rounded-xl p-5 flex flex-col items-center justify-between text-center relative overflow-hidden border border-surface-container">
                      <span className="text-[11px] px-2 py-0.5 bg-surface-container text-on-surface-variant rounded self-start font-mono font-semibold">
                        IP STANDARD REF
                      </span>
                      <div className="my-auto flex flex-col items-center gap-1 text-primary">
                        <span className="material-symbols-outlined text-[68px]">medication</span>
                        <span className="text-base text-on-surface font-bold mt-1">
                          {med.packSize} Tablets / Strip
                        </span>
                        <span className="text-xs text-on-surface-variant">Blister Pack (White/Teal)</span>
                      </div>
                      <div className="w-full bg-surface-container-lowest/90 backdrop-blur-sm py-1 px-2 rounded text-center">
                        <p className="text-[11px] text-outline font-medium">Packaging Reference Only</p>
                      </div>
                    </div>
                    <div className="w-full mt-3 flex items-center justify-center gap-1.5 text-secondary text-xs font-semibold">
                      <span className="material-symbols-outlined text-[16px]">verified_user</span>
                      <span>{med.manufacturer} • Certified Manufacturer</span>
                    </div>
                  </div>

                  {/* Clinical Details Column */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {med.isScheduleH ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-xs font-bold">
                          <span className="material-symbols-outlined text-[14px]">prescriptions</span>
                          SCHEDULE H (PRESCRIPTION REQUIRED)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                          <span className="material-symbols-outlined text-[14px]">check_circle</span>
                          OVER THE COUNTER (OTC)
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/50 text-on-secondary-container text-xs font-semibold">
                        <span className="material-symbols-outlined text-[14px]">check</span>
                        Verified Product Specs
                      </span>
                      <span className="text-xs text-outline ml-auto">Form 20/21 Compliance</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                      {med.name}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-on-surface-variant text-sm">
                      <span>
                        By <strong className="text-on-surface font-semibold">{med.manufacturer}</strong>
                      </span>
                      <span className="text-outline">•</span>
                      <span>
                        Drug Standard: <strong className="text-on-surface font-semibold">{med.standard}</strong>
                      </span>
                      <span className="text-outline">•</span>
                      <span>
                        Active Salt: <strong className="text-primary font-semibold">{med.salt}</strong>
                      </span>
                    </div>

                    {/* Schedule H Alert Callout */}
                    {med.isScheduleH && (
                      <div className="mt-4 p-3 bg-tertiary-container/10 border border-tertiary/20 rounded-lg flex items-start gap-2.5">
                        <span className="material-symbols-outlined text-tertiary text-[20px] mt-0.5 flex-shrink-0">
                          warning
                        </span>
                        <p className="text-xs text-on-surface leading-relaxed">
                          <strong className="font-semibold text-tertiary">Schedule H Drug Notice:</strong> Dispensation
                          strictly requires presentation of a valid doctor&apos;s prescription upon physical chemist
                          collection or delivery. Overdosage may cause severe liver damage.
                        </p>
                      </div>
                    )}

                    {/* Technical Spec Matrix Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-2">
                      <div className="bg-surface-container-low p-3 rounded-lg flex flex-col border border-surface-container">
                        <span className="text-[11px] text-on-surface-variant uppercase font-semibold">
                          Dosage Form
                        </span>
                        <span className="text-sm text-on-surface font-bold mt-1 line-clamp-1">{med.form}</span>
                        <span className="text-xs text-outline mt-0.5">Immediate Release</span>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-lg flex flex-col border border-surface-container">
                        <span className="text-[11px] text-on-surface-variant uppercase font-semibold">Strength</span>
                        <span className="text-sm text-on-surface font-bold mt-1">{med.strength}</span>
                        <span className="text-xs text-outline mt-0.5">Per unit dose</span>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-lg flex flex-col border border-surface-container">
                        <span className="text-[11px] text-on-surface-variant uppercase font-semibold">
                          Standard Strip MRP
                        </span>
                        <span className="text-sm text-on-surface font-bold mt-1">₹{med.mrp.toFixed(2)}</span>
                        <span className="text-xs text-secondary font-medium mt-0.5">
                          ₹{(med.mrp / med.packSize).toFixed(2)} per tab
                        </span>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-lg flex flex-col border border-surface-container">
                        <span className="text-[11px] text-on-surface-variant uppercase font-semibold">
                          Therapeutic Class
                        </span>
                        <span className="text-sm text-on-surface font-bold mt-1">{med.therapeuticClass}</span>
                        <span className="text-xs text-outline mt-0.5">NLEM Listed</span>
                      </div>
                    </div>

                    {/* Equivalence Notice */}
                    <div className="mt-4 pt-2 flex items-start gap-2 text-on-surface-variant text-xs leading-relaxed">
                      <span className="material-symbols-outlined text-[16px] text-primary flex-shrink-0 mt-0.5">
                        sync_alt
                      </span>
                      <span>
                        <strong>Bioequivalence Note:</strong> {med.bioequivalenceNote}
                      </span>
                    </div>
                  </div>
                </section>

                {/* Section 3: Locality Context & Filter Controls */}
                <section
                  aria-label="Location and Filter Controls"
                  className="bg-surface-container-lowest p-4 sm:p-5 rounded-xl shadow-sm flex flex-col gap-4 border border-surface-container"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1.5 rounded-full text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
                        <span className="text-xs sm:text-sm font-semibold">Koramangala, Bengaluru (560034)</span>
                        <span className="text-xs text-outline">• Radius 5 km</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          alert(
                            "Locality selector: You can switch to Indiranagar (560038), HSR Layout (560102), or Jayanagar (560041)."
                          )
                        }
                        className="text-primary hover:text-primary-container text-xs sm:text-sm font-semibold underline underline-offset-2 transition-colors"
                      >
                        Change Locality
                      </button>
                    </div>

                    {/* Price Range Summary Badge */}
                    <div className="flex items-center gap-2 bg-secondary-container/20 border border-secondary/20 px-3.5 py-1.5 rounded-lg text-on-surface">
                      <span className="material-symbols-outlined text-secondary text-[20px]">trending_down</span>
                      <div className="text-xs sm:text-sm">
                        <span>
                          Reported Range: <strong>₹11.00 – ₹34.15</strong> across 6 verified outlets
                        </span>
                        <span className="text-secondary font-bold ml-1.5">(Save up to 68% via Generic)</span>
                      </div>
                    </div>
                  </div>

                  {/* Filter bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-surface-container">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-on-surface-variant uppercase font-bold mr-1">Filter by:</span>
                      <button
                        type="button"
                        onClick={() => setStockFilter("all")}
                        className={`px-3 py-1 rounded text-xs transition-colors ${
                          stockFilter === "all"
                            ? "bg-primary text-on-primary font-semibold"
                            : "bg-surface-container hover:bg-surface-container-high text-on-surface font-medium"
                        }`}
                      >
                        All Results ({PHARMACY_OFFERS.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setStockFilter("instock")}
                        className={`px-3 py-1 rounded text-xs transition-colors ${
                          stockFilter === "instock"
                            ? "bg-primary text-on-primary font-semibold"
                            : "bg-surface-container hover:bg-surface-container-high text-on-surface font-medium"
                        }`}
                      >
                        Verified In-Stock (3)
                      </button>
                      <button
                        type="button"
                        onClick={() => setStockFilter("generic")}
                        className={`px-3 py-1 rounded text-xs transition-colors ${
                          stockFilter === "generic"
                            ? "bg-primary text-on-primary font-semibold"
                            : "bg-surface-container hover:bg-surface-container-high text-on-surface font-medium"
                        }`}
                      >
                        Jan Aushadhi Generic (1)
                      </button>
                    </div>

                    {/* Sort Dropdown */}
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-on-surface-variant font-medium">Sort by:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="bg-surface-container border border-outline-variant/40 rounded px-2.5 py-1 text-on-surface font-semibold focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                      >
                        <option value="price-asc">Lowest Price First</option>
                        <option value="distance-asc">Nearest Distance First</option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* EMPTY VIEW STATE (State 2) */}
                {qaState === "empty" ? (
                  <section className="bg-surface-container-lowest p-10 rounded-xl shadow-sm text-center flex flex-col items-center justify-center my-2 border border-surface-container">
                    <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-outline mb-4">
                      <span className="material-symbols-outlined text-[36px]">storefront_off</span>
                    </div>
                    <h2 className="text-xl font-bold text-on-surface">No Registered Chemists Stocking in 5 km</h2>
                    <p className="text-sm text-on-surface-variant max-w-md mt-2 mb-5 leading-relaxed">
                      None of the participating chemist outlets in Koramangala reported active stock of {med.name} within the last 48 hours.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          alert(
                            "Radius expanded to 10 km. Discovered 14 additional chemist outlets across HSR Layout, BTM Layout, and Indiranagar."
                          );
                          setQaState("active");
                        }}
                        className="px-5 py-2.5 bg-primary hover:bg-primary-container text-on-primary font-semibold text-xs sm:text-sm rounded-lg shadow-sm transition-colors flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">radar</span>
                        <span>Expand Radius to 10 km</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setQaState("active")}
                        className="px-4 py-2.5 bg-surface-container text-on-surface text-xs sm:text-sm rounded-lg hover:bg-surface-container-high font-medium transition-colors"
                      >
                        Reset Local Search
                      </button>
                    </div>
                  </section>
                ) : (
                  /* Section 4: Pharmacy Price Comparison Table */
                  <section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col border border-surface-container">
                    {/* Table Header (Desktop) */}
                    <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3 bg-surface-container text-on-surface-variant text-xs uppercase font-bold tracking-wider border-b border-surface-container-high">
                      <div className="col-span-4">Pharmacy & Locality</div>
                      <div className="col-span-3">Reported Price & Savings</div>
                      <div className="col-span-3">Freshness & Stock Availability</div>
                      <div className="col-span-2 text-right">Actions</div>
                    </div>

                    {/* Pharmacy Rows List */}
                    <div className="divide-y divide-surface-container">
                      {filteredOffers.map((offer) => {
                        const isSpotlight = offer.isGenericSpotlight;
                        return (
                          <div
                            key={offer.id}
                            className={`p-4 lg:px-6 lg:py-4 flex flex-col lg:grid lg:grid-cols-12 gap-4 items-start lg:items-center transition-colors ${
                              isSpotlight
                                ? "bg-secondary-container/20 hover:bg-secondary-container/30 border-l-4 border-l-secondary"
                                : "bg-surface-container-lowest hover:bg-surface-container-low"
                            } ${offer.stockStatus === "outofstock" ? "opacity-75" : ""}`}
                          >
                            {/* Col 1: Pharmacy Name & Tag */}
                            <div className="w-full lg:col-span-4 flex flex-col">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-bold tracking-wide uppercase ${
                                    isSpotlight
                                      ? "bg-secondary text-on-secondary"
                                      : "bg-surface-container text-on-surface-variant"
                                  }`}
                                >
                                  {offer.type}
                                </span>
                                {offer.licenseVerified && (
                                  <span className="text-[11px] text-secondary font-bold flex items-center gap-0.5">
                                    <span className="material-symbols-outlined text-[14px]">
                                      {isSpotlight ? "shield" : "verified"}
                                    </span>
                                    {isSpotlight ? "PMBI Verified" : "License Verified"}
                                  </span>
                                )}
                              </div>
                              <h3 className="text-base font-bold text-on-surface mt-1">
                                {offer.name}
                              </h3>
                              <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                                <span className="material-symbols-outlined text-[14px] text-outline">near_me</span>
                                <span>
                                  {offer.address} • <strong>{offer.distanceKm} km away</strong>
                                </span>
                              </p>
                              {isSpotlight && (
                                <div className="mt-1 flex items-center gap-1 text-[11px] text-secondary font-semibold bg-surface-container-lowest/80 px-2 py-0.5 rounded w-fit border border-secondary/20">
                                  <span className="material-symbols-outlined text-[13px]">medication_liquid</span>
                                  <span>Dispenses: Paracetamol IP 650mg (Strip of 10)</span>
                                </div>
                              )}
                            </div>

                            {/* Col 2: Price & Unit Cost */}
                            <div className="w-full lg:col-span-3 flex lg:flex-col justify-between items-baseline lg:items-start">
                              <div>
                                {offer.pricePerStrip > 0 ? (
                                  <>
                                    <div className="flex items-baseline gap-1.5">
                                      <span className="text-2xl font-extrabold text-on-surface">
                                        ₹{offer.pricePerStrip.toFixed(2)}
                                      </span>
                                      <span className="text-xs text-on-surface-variant">
                                        / strip of {offer.packSize}
                                      </span>
                                    </div>
                                    <div className="text-xs text-secondary font-semibold mt-0.5">
                                      ₹{offer.unitPrice.toFixed(2)} / tablet •{" "}
                                      <span className="bg-secondary-container/40 px-1 py-0.5 rounded text-on-secondary-container">
                                        {offer.savingsText}
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="text-lg font-bold text-outline">Price Unavailable</div>
                                    <div className="text-xs text-outline">{offer.savingsText}</div>
                                  </>
                                )}
                              </div>

                              {/* Mobile Status Pill */}
                              <span
                                className={`lg:hidden text-xs px-2 py-0.5 rounded font-semibold ${
                                  offer.stockStatus === "instock"
                                    ? "bg-secondary-container text-on-secondary-container"
                                    : offer.stockStatus === "needs-call"
                                    ? "bg-surface-container text-on-surface-variant"
                                    : offer.stockStatus === "outdated"
                                    ? "bg-surface-container-high text-outline"
                                    : "bg-error-container text-on-error-container"
                                }`}
                              >
                                {offer.stockStatus === "instock"
                                  ? "In Stock"
                                  : offer.stockStatus === "needs-call"
                                  ? "Needs Call"
                                  : offer.stockStatus === "outdated"
                                  ? "Outdated"
                                  : "Out of Stock"}
                              </span>
                            </div>

                            {/* Col 3: Freshness & Stock Availability */}
                            <div className="w-full lg:col-span-3 flex flex-col gap-1">
                              <div
                                className={`flex items-center gap-1.5 text-xs font-semibold ${
                                  offer.stockStatus === "instock"
                                    ? "text-secondary"
                                    : offer.stockStatus === "needs-call"
                                    ? "text-tertiary-container"
                                    : offer.stockStatus === "outdated"
                                    ? "text-outline"
                                    : "text-error"
                                }`}
                              >
                                <span className="material-symbols-outlined text-[18px]">
                                  {offer.stockStatus === "instock"
                                    ? "check_circle"
                                    : offer.stockStatus === "needs-call"
                                    ? "help"
                                    : offer.stockStatus === "outdated"
                                    ? "history_toggle_off"
                                    : "cancel"}
                                </span>
                                <span>{offer.stockStatusLabel}</span>
                              </div>
                              <div className="text-xs text-on-surface-variant flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-outline">schedule</span>
                                <span>{offer.freshnessText}</span>
                              </div>
                              {offer.batchOrLot && (
                                <span className="text-[11px] text-outline font-mono">{offer.batchOrLot}</span>
                              )}
                            </div>

                            {/* Col 4: Action Buttons */}
                            <div className="w-full lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-2 mt-2 lg:mt-0">
                              <a
                                href={`tel:${offer.phone}`}
                                className={`w-full sm:w-auto lg:w-full py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-colors text-center ${
                                  isSpotlight
                                    ? "bg-secondary hover:bg-secondary/90 text-on-secondary"
                                    : offer.stockStatus === "outofstock"
                                    ? "bg-surface-container hover:bg-surface-container-high text-on-surface"
                                    : "bg-primary hover:bg-primary-container text-on-primary"
                                }`}
                              >
                                <span className="material-symbols-outlined text-[16px]">call</span>
                                <span>{isSpotlight ? "Call Kendra" : "Call Store"}</span>
                              </a>
                              <div className="flex items-center gap-1.5 w-full sm:w-auto lg:w-full">
                                <button
                                  type="button"
                                  onClick={() =>
                                    alert(`Opening Google Maps directions to ${offer.name} (${offer.address})...`)
                                  }
                                  className="flex-1 py-1 px-2.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
                                >
                                  <span className="material-symbols-outlined text-[14px]">directions</span>
                                  <span>Directions</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenCorrection(offer.name)}
                                  title="Report price discrepancy"
                                  className="p-1 text-outline hover:text-primary rounded hover:bg-surface-container transition-colors"
                                >
                                  <span className="material-symbols-outlined text-[16px]">flag</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Chemist Reporting Callout */}
                    <div className="p-4 bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-surface-container">
                      <div className="flex items-center gap-2 text-on-surface-variant text-xs sm:text-sm">
                        <span className="material-symbols-outlined text-[18px] text-primary">add_business</span>
                        <span>Are you a licensed chemist in Koramangala with {med.name} inventory?</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          alert(
                            "Chemist Onboarding: Provide Drug License No. Form 20B/21B to publish verified real-time stock directly to MediCompare Bengaluru registry."
                          )
                        }
                        className="text-xs sm:text-sm text-primary font-semibold hover:underline"
                      >
                        Update Your Chemist Stock →
                      </button>
                    </div>
                  </section>
                )}

                {/* Section 5: Trust, Clinical Verification & Correction CTA */}
                <section aria-label="Trust and Clinical Advisory" className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Left: Disclaimer Card */}
                  <div className="md:col-span-7 bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-start gap-4 border border-surface-container">
                    <span className="material-symbols-outlined text-primary text-[28px] mt-0.5 flex-shrink-0">
                      shield
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base font-bold text-on-surface">Important Patient Advisory</h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        MediCompare operates exclusively as an open-access healthcare directory and price discovery index. We are not an online pharmacy, do not warehouse or sell pharmaceutical formulations, and do not receive transaction margins or affiliate fees from chemists.
                      </p>
                      <p className="text-xs text-outline mt-1 leading-relaxed">
                        Pricing and stock indicators represent crowd-sourced customer reports and chemist-submitted point-of-sale audits. Please telephone the chemist prior to traveling for critical medications.
                      </p>
                    </div>
                  </div>

                  {/* Right: Report Correction Module */}
                  <div className="md:col-span-5 bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col justify-between border border-surface-container">
                    <div>
                      <div className="flex items-center gap-2 text-primary font-bold text-base mb-1">
                        <span className="material-symbols-outlined text-[20px]">report</span>
                        <span>Notice an Inaccurate Price?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Help us protect consumers against arbitrary overcharging. Report expired rates, chemist stock-outs, or billing discrepancies in under 30 seconds.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenCorrection("Selected Local Chemist")}
                      className="mt-4 w-full py-2.5 px-4 bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 transition-colors border border-outline-variant/30"
                    >
                      <span className="material-symbols-outlined text-[18px] text-tertiary">edit_note</span>
                      <span>Submit Price Correction</span>
                    </button>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Price Correction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-xl max-w-lg w-full p-6 shadow-xl border border-surface-container">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-primary font-bold text-lg">
                <span className="material-symbols-outlined text-[24px]">flag</span>
                <span>Report Price Discrepancy</span>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-outline hover:text-on-surface p-1 rounded"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {reportSuccess ? (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-secondary flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[28px]">check</span>
                </div>
                <h3 className="text-base font-bold text-on-surface">Thank You for Your Report!</h3>
                <p className="text-xs text-on-surface-variant mt-1 max-w-xs">
                  Your correction for {modalChemist} has been logged for pharmacist moderation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    Chemist Outlet
                  </label>
                  <input
                    type="text"
                    value={modalChemist}
                    onChange={(e) => setModalChemist(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-surface-container border border-outline-variant/40 rounded-lg text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                      Observed Price (₹)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="e.g. 34.00"
                      required
                      className="w-full px-3 py-2 bg-surface-container border border-outline-variant/40 rounded-lg text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                      Availability Status
                    </label>
                    <select className="w-full px-3 py-2 bg-surface-container border border-outline-variant/40 rounded-lg text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary">
                      <option value="in_stock">In Stock (Different Price)</option>
                      <option value="out_of_stock">Out of Stock</option>
                      <option value="refused_discount">Refused Listed Discount</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    Remarks / Receipt Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide any details from cash memo or verbal chemist quote..."
                    className="w-full px-3 py-2 bg-surface-container border border-outline-variant/40 rounded-lg text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-on-surface-variant hover:text-on-surface rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-lg shadow-sm transition-colors"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

