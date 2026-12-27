"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type QAState = "verified" | "pending" | "no-offers" | "stale" | "no-phone";
type CategoryFilter = "all" | "chronic" | "fever" | "gastro" | "respiratory";
type SortOption = "savings" | "price-asc" | "recent" | "alpha";

interface MedicineItem {
  id: string;
  name: string;
  slug: string;
  category: "chronic" | "fever" | "gastro" | "respiratory";
  categoryLabel: string;
  subTitle: string;
  dosageForm: string;
  sellingPrice: number;
  mrp: number;
  savingsPercent: number;
  unitPriceText: string;
  stockStatusText: string;
  isScheduleH: boolean;
  isOutOfStock?: boolean;
  icon: string;
}

const INVENTORY_ITEMS: MedicineItem[] = [
  {
    id: "item-1",
    name: "Paracetamol Tablets IP 650mg",
    slug: "dolo-650",
    category: "fever",
    categoryLabel: "Analgesic & Antipyretic",
    subTitle: "Uncoated Solid Tablet • Strip of 10 Tablets • PMBJP Salt Code: PARA-650",
    dosageForm: "Tablet (Strip of 10)",
    sellingPrice: 11.0,
    mrp: 34.15,
    savingsPercent: 68,
    unitPriceText: "₹1.10/tab",
    stockStatusText: "Reported In Stock (Verified 35m ago)",
    isScheduleH: true,
    icon: "medication",
  },
  {
    id: "item-2",
    name: "Telmisartan Tablets IP 40mg",
    slug: "telmisartan-40",
    category: "chronic",
    categoryLabel: "Hypertension / Cardiovascular",
    subTitle: "Solid Oral Tablet • Strip of 10 Tablets • Subsidized Generic (PMBJP Catalogue Code: 432)",
    dosageForm: "Tablet (Strip of 10)",
    sellingPrice: 14.0,
    mrp: 110.0,
    savingsPercent: 87,
    unitPriceText: "₹1.40/tab",
    stockStatusText: "Recently Reported In Stock (Sync: Today 08:30 AM)",
    isScheduleH: true,
    icon: "vital_signs",
  },
  {
    id: "item-3",
    name: "Metformin Hydrochloride Sustained Release 500mg",
    slug: "metformin-500",
    category: "chronic",
    categoryLabel: "Type-2 Diabetes Management",
    subTitle: "Sustained Release Tablet • Strip of 10 Tablets • PMBJP Salt Code: METF-SR",
    dosageForm: "Sustained Release (Strip of 10)",
    sellingPrice: 11.0,
    mrp: 48.0,
    savingsPercent: 77,
    unitPriceText: "₹1.10/tab",
    stockStatusText: "Reported In Stock (Verified 1 hour ago)",
    isScheduleH: true,
    icon: "blood_pressure",
  },
  {
    id: "item-4",
    name: "Pantoprazole Gastro-Resistant Tablets IP 40mg",
    slug: "pantoprazole-40",
    category: "gastro",
    categoryLabel: "Antacid & Anti-Ulcerant",
    subTitle: "Enteric Coated Tablet • Strip of 10 Tablets • Quality Tested NABL Batch 2024-K09",
    dosageForm: "Enteric Coated (Strip of 10)",
    sellingPrice: 16.0,
    mrp: 85.5,
    savingsPercent: 81,
    unitPriceText: "₹1.60/tab",
    stockStatusText: "Reported In Stock (Verified 2 hours ago)",
    isScheduleH: true,
    icon: "healing",
  },
  {
    id: "item-5",
    name: "Montelukast & Levocetirizine Tablets",
    slug: "montelukast-levocetirizine",
    category: "respiratory",
    categoryLabel: "Anti-Allergic",
    subTitle: "Film-coated Tablet (10mg + 5mg) • Strip of 10 Tablets • BPPI Code: 1109",
    dosageForm: "Tablet (Strip of 10)",
    sellingPrice: 24.0,
    mrp: 165.0,
    savingsPercent: 85,
    unitPriceText: "₹2.40/tab",
    stockStatusText: "Reported Out of Stock (Replenishment due tomorrow)",
    isScheduleH: true,
    isOutOfStock: true,
    icon: "air",
  },
];

export default function PharmacyDetailClient({ id }: { id: string }) {
  const [qaState, setQaState] = useState<QAState>("verified");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("savings");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Pharmacy details based on id
  const isApollo = id.includes("apollo");
  const pharmacyName = isApollo
    ? "Apollo Pharmacy 24x7 - 5th Block"
    : "Pradhan Mantri Jan Aushadhi Kendra #412";
  const pharmacyType = isApollo
    ? "Retail Pharmacy Chain"
    : "Govt. Subsidized Generic Kendra";
  const licenseNumber = isApollo ? "KA-BLR-20B-1198" : "KA-BLR-0412/2023";
  const phone = isApollo ? "+918025534120" : "+918025524110";

  // Filter inventory
  const filteredMeds = INVENTORY_ITEMS.filter((item) => {
    if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.subTitle.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === "savings") return b.savingsPercent - a.savingsPercent;
    if (sortBy === "price-asc") return a.sellingPrice - b.sellingPrice;
    if (sortBy === "alpha") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-64px)] pb-16">
        <div className="flex flex-col w-full">
          {/* QA Simulation State Switcher Bar */}
          <aside
            aria-label="Development QA State Switcher"
            className="w-full bg-surface-container-high py-1.5 px-4 sm:px-6 lg:px-10 shadow-sm sticky top-16 z-40"
          >
            <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-on-primary text-[11px] font-bold">
                  QA
                </span>
                <span className="text-xs text-on-surface font-semibold">Simulation States:</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs w-full md:w-auto">
                <button
                  type="button"
                  onClick={() => setQaState("verified")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    qaState === "verified"
                      ? "bg-primary text-on-primary font-semibold shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  1. Verified Profile (Default)
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("pending")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    qaState === "pending"
                      ? "bg-primary text-on-primary font-semibold shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  2. Form 20/21 Pending
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("no-offers")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    qaState === "no-offers"
                      ? "bg-primary text-on-primary font-semibold shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  3. No Offers Listed
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("stale")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    qaState === "stale"
                      ? "bg-primary text-on-primary font-semibold shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  4. Outdated Info (&gt;48h)
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("no-phone")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    qaState === "no-phone"
                      ? "bg-primary text-on-primary font-semibold shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  5. Contact Unavailable
                </button>
              </div>
            </div>
          </aside>

          {/* Main Viewport Wrap */}
          <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col gap-5">
            {/* Breadcrumb Hierarchy */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-on-surface-variant flex-wrap">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Bengaluru Urban</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <Link href="/nearby-pharmacies" className="hover:text-primary transition-colors">
                Nearby Pharmacies
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-on-surface font-semibold truncate max-w-xs sm:max-w-md">
                {pharmacyName}
              </span>
            </nav>

            {/* Outdated Notice Banner (State 4) */}
            {qaState === "stale" && (
              <div className="p-4 rounded-xl bg-surface-container-low shadow-sm border border-tertiary/20 flex items-start gap-3">
                <span className="material-symbols-outlined text-tertiary text-[24px] shrink-0 mt-0.5">
                  update_disabled
                </span>
                <div>
                  <h2 className="text-sm font-bold text-tertiary">Price & Inventory Staleness Warning</h2>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                    This dispensary&apos;s last inventory ledger sync was recorded over 54 hours ago. Listed subsidized rates and quantity statuses may differ from physical counter inventory. Contact the store supervisor directly before visiting.
                  </p>
                </div>
              </div>
            )}

            {/* Verification Pending Notice Banner (State 2) */}
            {qaState === "pending" && (
              <div className="p-4 rounded-xl bg-surface-container-low shadow-sm border border-secondary/20 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-[24px] shrink-0 mt-0.5">
                  pending_actions
                </span>
                <div>
                  <h2 className="text-sm font-bold text-secondary">Regulatory Credential Review in Progress</h2>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                    Form 20/21 Retail Drug License documentation submitted under application reference{" "}
                    <code className="font-semibold text-on-surface">APP-KA-2025-0819</code>. Physical validation by the zonal Drug Inspectorate is pending. Pricing data is self-reported by chemist staff.
                  </p>
                </div>
              </div>
            )}

            {/* Pharmacy Profile Header Card */}
            <section className="p-5 sm:p-7 rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                {/* Header Left Info */}
                <div className="flex flex-col gap-2 max-w-3xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                      <span className="material-symbols-outlined text-[14px]">local_pharmacy</span>
                      <span>{pharmacyType}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-surface-container text-primary text-xs font-semibold">
                      <span className="material-symbols-outlined text-[14px]">
                        {qaState === "pending" ? "pending" : "verified"}
                      </span>
                      <span>
                        {qaState === "pending"
                          ? "Form 20/21 Verification In-Review"
                          : `Drug License ${licenseNumber} Verified`}
                      </span>
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight mt-1">
                    {pharmacyName}
                  </h1>

                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Operated under the Pharmaceuticals & Medical Devices Bureau of India (PMBI). Provides quality generic therapeutic formulations at regulated citizen pricing.
                  </p>

                  {/* Disclaimer pill on verification neutrality */}
                  <div className="flex items-center gap-1.5 p-2 px-3 rounded bg-surface-container-low text-on-surface-variant text-[11px] sm:text-xs mt-1 border border-surface-container">
                    <span className="material-symbols-outlined text-[14px] text-primary shrink-0">policy</span>
                    <span>
                      Verification indicates Form 20/21 licensure cross-checked against Karnataka State Drug Control authority; not a commercial recommendation.
                    </span>
                  </div>
                </div>

                {/* Header Actions CTAs */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 sm:self-start lg:w-64">
                  {qaState === "no-phone" ? (
                    <div className="flex items-center justify-center gap-1.5 h-11 px-4 rounded-lg bg-surface-container-high text-on-surface-variant text-xs sm:text-sm font-semibold cursor-not-allowed">
                      <span className="material-symbols-outlined text-[20px]">phone_disabled</span>
                      <span>Phone Not Listed</span>
                    </div>
                  ) : (
                    <a
                      href={`tel:${phone}`}
                      className="flex items-center justify-center gap-1.5 h-11 px-4 rounded-lg bg-secondary hover:bg-secondary/90 text-on-secondary text-xs sm:text-sm font-semibold shadow-sm transition-colors text-center"
                    >
                      <span className="material-symbols-outlined text-[20px]">call</span>
                      <span>Call Chemist</span>
                    </a>
                  )}

                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 h-11 px-4 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary text-xs sm:text-sm font-semibold transition-colors text-center border border-outline-variant/30"
                  >
                    <span className="material-symbols-outlined text-[20px]">directions</span>
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Quick Info Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-surface-container">
                {/* Physical Location */}
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">near_me</span>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                      Dispensary Address
                    </span>
                    <span className="text-xs font-semibold text-on-surface mt-0.5">
                      Shop No. 12, Ground Floor, BDA Complex
                    </span>
                    <span className="text-xs text-on-surface-variant">4th Block, Koramangala (560034)</span>
                  </div>
                </div>

                {/* Counter Timing */}
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">schedule</span>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                      Counter Hours
                    </span>
                    <span className="text-xs font-semibold text-secondary mt-0.5">
                      09:00 AM – 08:30 PM
                    </span>
                    <span className="text-xs text-on-surface-variant">Mon – Sat (Sun Half-Day)</span>
                  </div>
                </div>

                {/* Supervising Pharmacist */}
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">badge</span>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                      Pharmacist on Duty
                    </span>
                    <span className="text-xs font-semibold text-on-surface mt-0.5">Ramesh S. Rao, B.Pharm</span>
                    <span className="text-xs text-on-surface-variant">KSPC Reg: 88912</span>
                  </div>
                </div>

                {/* Freshness sync metadata */}
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">sync</span>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                      Latest Stock Sync
                    </span>
                    <span className="text-xs font-semibold text-on-surface mt-0.5">35 minutes ago</span>
                    <span className="text-xs text-on-surface-variant">By PMBI Zonal Officer</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Two-Column Architecture: Main Inventory (68% -> 8 cols) & Sidebar (32% -> 4 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT MAIN CONTENT */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                {/* Inventory Section Header */}
                <section className="p-4 sm:p-5 bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container flex flex-col gap-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base sm:text-lg font-bold text-on-surface">
                          Reported Formulations & Pricing
                        </h2>
                        <span className="px-2 py-0.5 rounded-full bg-surface-container text-primary text-xs font-semibold">
                          {filteredMeds.length} Reported
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Prices matched directly against DPCO regulatory ceilings and citizen subsidy catalogs.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
                      <span className="text-on-surface-variant font-medium">Sort:</span>
                      <select
                        aria-label="Sort medicines"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="bg-surface-container-low text-on-surface text-xs font-semibold rounded p-1.5 focus:outline-none cursor-pointer border border-outline-variant/30"
                      >
                        <option value="savings">Highest Savings %</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="recent">Recently Updated</option>
                        <option value="alpha">Alphabetical (A-Z)</option>
                      </select>
                    </div>
                  </div>

                  {/* Internal Search Bar & Filter Chips */}
                  <div className="flex flex-col gap-2.5 pt-1">
                    <div className="relative w-full">
                      <span className="material-symbols-outlined absolute left-3 top-2.5 text-[18px] text-on-surface-variant">
                        search
                      </span>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search within this store (e.g. Paracetamol, Metformin, Pantoprazole)..."
                        className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/70 rounded-lg pl-9 pr-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/20"
                      />
                    </div>

                    {/* Taxonomy Filter Pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("all")}
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          selectedCategory === "all"
                            ? "bg-primary text-on-primary shadow-xs"
                            : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        All Formulations (18)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("chronic")}
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          selectedCategory === "chronic"
                            ? "bg-primary text-on-primary shadow-xs"
                            : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        Chronic Care (7)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("fever")}
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          selectedCategory === "fever"
                            ? "bg-primary text-on-primary shadow-xs"
                            : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        Fever & Analgesic (4)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("gastro")}
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          selectedCategory === "gastro"
                            ? "bg-primary text-on-primary shadow-xs"
                            : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        Gastro / Antacid (3)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("respiratory")}
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          selectedCategory === "respiratory"
                            ? "bg-primary text-on-primary shadow-xs"
                            : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        Respiratory / Anti-allergy (4)
                      </button>
                    </div>
                  </div>
                </section>

                {/* Empty State Container (State 3 - No Offers) */}
                {qaState === "no-offers" ? (
                  <section className="p-8 sm:p-12 bg-surface-container-lowest rounded-xl shadow-sm text-center flex flex-col items-center justify-center gap-3 border border-surface-container">
                    <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-outline">
                      <span className="material-symbols-outlined text-[32px]">inventory_2</span>
                    </div>
                    <div className="max-w-md">
                      <h3 className="text-base sm:text-lg font-bold text-on-surface">
                        No Active Offers Reported Currently
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                        This pharmacy location has not uploaded its stock register or pricing sheets within the active window. You can still reach them by phone or submit a counter price receipt.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <a
                        href={`tel:${phone}`}
                        className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold"
                      >
                        Call Pharmacy Counter
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="px-4 py-2 rounded-lg bg-surface-container text-primary text-xs font-semibold hover:bg-surface-container-high"
                      >
                        Contribute Stock Info
                      </button>
                    </div>
                  </section>
                ) : (
                  /* Medicine Listings Feed */
                  <div className="flex flex-col gap-3">
                    {filteredMeds.map((med) => (
                      <article
                        key={med.id}
                        className={`p-4 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4 border border-surface-container ${
                          med.isOutOfStock ? "opacity-90" : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-11 h-11 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                            <span className="material-symbols-outlined text-[24px]">{med.icon}</span>
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h3 className="text-sm sm:text-base font-bold text-on-surface">{med.name}</h3>
                              <span className="px-1.5 py-0.5 rounded bg-surface-container text-primary text-[10px] font-semibold">
                                {med.categoryLabel}
                              </span>
                            </div>
                            <p className="text-xs text-on-surface-variant">{med.subTitle}</p>
                            <div className="flex items-center gap-2 mt-1 text-xs flex-wrap">
                              {med.isOutOfStock ? (
                                <span className="inline-flex items-center gap-1 text-[11px] text-error font-semibold">
                                  <span className="material-symbols-outlined text-[14px]">cancel</span>
                                  <span>{med.stockStatusText}</span>
                                </span>
                              ) : (
                                <>
                                  <span className="inline-flex items-center gap-1 text-[11px] text-secondary font-semibold">
                                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                    <span>{med.stockStatusText}</span>
                                  </span>
                                  {med.isScheduleH && (
                                    <>
                                      <span className="text-outline-variant">•</span>
                                      <span className="text-[11px] text-on-surface-variant">Schedule H (Rx Needed)</span>
                                    </>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Price & Action Section */}
                        <div className="flex md:flex-col items-end justify-between md:justify-center gap-1.5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-surface-container">
                          <div className="text-left md:text-right">
                            <div className="flex items-baseline gap-1.5 md:justify-end">
                              <span className="text-xl sm:text-2xl font-extrabold text-on-surface">
                                ₹{med.sellingPrice.toFixed(2)}
                              </span>
                              <span className="text-xs text-on-surface-variant line-through">
                                ₹{med.mrp.toFixed(2)}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-xs md:justify-end">
                              <span className="text-secondary font-bold">
                                {med.savingsPercent}% lower than MRP
                              </span>
                              <span className="text-on-surface-variant">({med.unitPriceText})</span>
                            </div>
                          </div>
                          <Link
                            href={`/medicines/${med.slug}`}
                            className="px-3.5 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold transition-colors whitespace-nowrap border border-outline-variant/30"
                          >
                            Compare Salts
                          </Link>
                        </div>
                      </article>
                    ))}

                    {/* Inventory Footer Advisory & Pagination */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 bg-surface-container-low rounded-xl border border-surface-container text-xs text-on-surface-variant">
                      <p>
                        Displaying {filteredMeds.length} of 18 verified listings • Stock ledger refreshed bi-daily by zonal coordinators.
                      </p>
                      <button
                        type="button"
                        onClick={() => alert("All 18 verified formulation codes currently active in Koramangala Kendra #412.")}
                        className="px-3.5 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant text-xs font-semibold shadow-xs hover:text-on-surface transition-colors cursor-pointer border border-surface-container"
                      >
                        View All 18 Formulations
                      </button>
                    </div>

                    {/* Citizen Reminder Banner */}
                    <div className="p-4 rounded-xl bg-surface-container-low flex items-start gap-2.5 border border-surface-container">
                      <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                        info
                      </span>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        <strong className="font-semibold text-on-surface">Consumer Advisory:</strong> Subsidized medicines in Jan Aushadhi Kendras have the exact same active pharmaceutical ingredients (APIs), potency, and pharmacological bioequivalence as prominent retail brands. Prescriptions written with brand names can be legally fulfilled with generic chemical equivalents as per the National Medical Commission (NMC) regulations.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT SIDEBAR: Location, Timings, Pharmacist, and Compliance Audit (4 cols / ~32%) */}
              <aside
                aria-label="Pharmacy Location, Timings and Credential Details"
                className="lg:col-span-4 flex flex-col gap-4"
              >
                {/* MODULE 1: Location & Map Module */}
                <section className="p-4 sm:p-5 bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-on-surface">Store Location</h3>
                    <span className="text-xs text-secondary font-semibold">0.9 km from Koramangala</span>
                  </div>

                  {/* Visual Map Canvas Box */}
                  <div className="w-full h-40 rounded-lg bg-surface-container-high relative overflow-hidden flex items-end p-2 border border-surface-container bg-[#e5ede9]">
                    <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="kendra-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#005149" strokeWidth="0.8" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#kendra-grid)" />
                      <path d="M -20 80 Q 100 60 250 140" stroke="#ffffff" strokeWidth="6" fill="none" />
                      <path d="M 80 -10 L 110 200" stroke="#ffffff" strokeWidth="5" fill="none" />
                    </svg>

                    <div className="relative z-10 bg-surface-container-lowest/95 backdrop-blur-xs p-2 rounded flex items-center gap-1.5 shadow-xs w-full text-xs">
                      <span className="material-symbols-outlined text-primary text-[18px]">near_me</span>
                      <span className="font-medium text-on-surface truncate">
                        BDA Shopping Complex, 4th Block
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Shop No. 12, Ground Floor, BDA Complex, 4th Block, Koramangala, Bengaluru, Karnataka 560034
                  </p>
                  <p className="text-[11px] text-outline">
                    Landmark: Opposite BDA Shopping Complex Post Office & Canara Bank
                  </p>

                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-xs transition-colors border border-outline-variant/30"
                  >
                    <span className="material-symbols-outlined text-[16px]">navigation</span>
                    <span>Open in Google Maps</span>
                  </a>
                </section>

                {/* MODULE 2: Operating Schedule & Qualified Pharmacist Profile */}
                <section className="p-4 sm:p-5 bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-on-surface">Operating Hours</h3>
                    <span className="inline-flex items-center gap-1 text-xs text-secondary font-bold">
                      <span className="w-2 h-2 rounded-full bg-secondary inline-block" />
                      <span>Open Now</span>
                    </span>
                  </div>

                  {/* Day-by-Day Timings Table */}
                  <div className="space-y-1 text-xs text-on-surface-variant">
                    <div className="flex justify-between py-1 bg-surface-container-low px-2 rounded font-semibold text-on-surface">
                      <span>Monday (Today)</span>
                      <span>09:00 AM – 08:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 px-2">
                      <span>Tuesday</span>
                      <span>09:00 AM – 08:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 px-2">
                      <span>Wednesday</span>
                      <span>09:00 AM – 08:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 px-2">
                      <span>Thursday</span>
                      <span>09:00 AM – 08:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 px-2">
                      <span>Friday</span>
                      <span>09:00 AM – 08:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 px-2">
                      <span>Saturday</span>
                      <span>09:00 AM – 08:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 px-2">
                      <span>Sunday</span>
                      <span>10:00 AM – 02:00 PM (Half Day)</span>
                    </div>
                  </div>

                  {/* Pharmacist on Duty Badge */}
                  <div className="p-2.5 rounded-lg bg-surface-container-low flex items-start gap-2 border border-surface-container">
                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                      badge
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-on-surface">Qualified Pharmacist Onsite</h4>
                      <p className="text-[11px] text-on-surface-variant mt-0.5 leading-relaxed">
                        Pharmacist: <span className="font-semibold text-on-surface">Ramesh S. Rao, B.Pharm</span>
                        <br />
                        Reg. No: <span className="font-semibold text-on-surface">KA-KSPC-88912</span> (Karnataka State Pharmacy Council)
                      </p>
                    </div>
                  </div>

                  {/* 24x7 Night Shift Alternate Referral */}
                  <div className="p-2.5 rounded-lg bg-surface-container flex items-start gap-2">
                    <span className="material-symbols-outlined text-tertiary text-[18px] shrink-0 mt-0.5">
                      nightlight
                    </span>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      <strong className="text-tertiary">Need midnight emergency medicines?</strong> This Kendra closes at 08:30 PM. Nearest 24/7 store is Apollo Pharmacy, 5th Block (0.5 km away).
                    </p>
                  </div>
                </section>

                {/* MODULE 3: Regulatory Compliance & Drug Inspection Ledger */}
                <section className="p-4 sm:p-5 bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container flex flex-col gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-[20px]">verified_user</span>
                    <h3 className="text-sm font-bold text-on-surface">Statutory Licensure Audit</h3>
                  </div>

                  <div className="flex flex-col gap-1 text-xs">
                    <div className="flex items-center justify-between py-1 border-b border-surface-container">
                      <span className="text-on-surface-variant">Drug License Form 20/21:</span>
                      <span className="font-semibold text-on-surface font-mono">{licenseNumber}</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-surface-container">
                      <span className="text-on-surface-variant">Validity Expiry:</span>
                      <span className="font-semibold text-secondary">31 Dec 2026 (Active)</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-surface-container">
                      <span className="text-on-surface-variant">Last Physical Inspection:</span>
                      <span className="font-semibold text-on-surface">14 days ago</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">Supervising Inspector:</span>
                      <span className="text-on-surface">Asst Drug Controller, Zone 4</span>
                    </div>
                  </div>

                  {/* Report Issue Trigger */}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold transition-colors border border-outline-variant/30"
                  >
                    <span className="material-symbols-outlined text-[16px] text-error">report_problem</span>
                    <span>Flag Discrepancy or Closed Store</span>
                  </button>
                </section>
              </aside>
            </div>
          </div>
        </div>
      </main>

      {/* Discrepancy Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-xl max-w-md w-full p-6 shadow-xl border border-surface-container">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">edit_note</span>
                <span>Flag Discrepancy for {pharmacyName}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-outline hover:text-on-surface p-1 rounded"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
              Report incorrect store operating hours, out-of-stock formulations, or billing differences.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Counter report received for verification.");
                setIsModalOpen(false);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold text-on-surface mb-1">Issue Type</label>
                <select className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-lg text-xs">
                  <option>Store Closed During Listed Working Hours</option>
                  <option>Medicine Out of Stock (Reported Available)</option>
                  <option>Billed Above Subsidized / MRP Rate</option>
                  <option>Pharmacist Not Available on Counter</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-on-surface mb-1">Medicine Name / Details</label>
                <input
                  type="text"
                  placeholder="e.g. Paracetamol 650mg or Telmisartan 40mg"
                  required
                  className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-on-surface mb-1">Observations / Cash Memo Notes</label>
                <textarea
                  rows={3}
                  placeholder="Provide any details from cash memo or verbal quote..."
                  className="w-full px-3 py-2 bg-surface-container border border-outline-variant/30 rounded-lg text-xs resize-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1.5 text-on-surface-variant hover:text-on-surface font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-primary text-on-primary font-bold rounded-lg shadow-sm"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
