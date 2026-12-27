"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type FAQCategory =
  | "all"
  | "searching"
  | "pricing"
  | "stock"
  | "nearby"
  | "partners"
  | "privacy";

interface FAQItem {
  id: string;
  category: FAQCategory;
  categoryLabel: string;
  categoryIcon: string;
  question: string;
  answer: React.ReactNode;
}

const FAQ_DATA: FAQItem[] = [
  // SECTION 1: SEARCHING MEDICINES
  {
    id: "faq-1",
    category: "searching",
    categoryLabel: "Searching for Medicines",
    categoryIcon: "manage_search",
    question: "How do I search for a medicine?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Type either the brand name (e.g., <strong className="text-on-surface font-semibold">Dolo 650</strong>, <strong className="text-on-surface font-semibold">Calpol 500</strong>) or the generic active chemical salt (e.g., <strong className="text-on-surface font-semibold">Paracetamol 650mg</strong>) in the search bar.
        </p>
        <p>
          You can specify your 6-digit PIN code or neighborhood to locate nearby licensed counters with matching stock reports and transparent per-tablet pricing.
        </p>
        <div className="inline-flex items-center gap-2 bg-surface-container-low p-3 rounded-lg text-primary text-xs font-medium">
          <span className="material-symbols-outlined text-[18px]">lightbulb</span>
          <span>Pro-tip: Searching by generic chemical composition reveals identical branded drugs with up to 70% price variances.</span>
        </div>
      </div>
    ),
  },
  {
    id: "faq-2",
    category: "searching",
    categoryLabel: "Searching for Medicines",
    categoryIcon: "manage_search",
    question: "Why do strength and pack size matter?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Medicines with the same chemical name can come in different dosages (such as 500mg vs 650mg) and packaging formats (strips of 10 vs 15 tablets, syrups, or sustained-release SR formulations).
        </p>
        <p>
          MediCompare normalizes pricing to a per-unit metric (e.g., <strong className="text-on-surface font-semibold">₹/tablet</strong> or <strong className="text-on-surface font-semibold">₹/ml</strong>) so you compare exact equivalents without misleading packaging distortions.
        </p>
      </div>
    ),
  },
  {
    id: "faq-3",
    category: "searching",
    categoryLabel: "Searching for Medicines",
    categoryIcon: "manage_search",
    question: "Can I search for government Jan Aushadhi generic alternatives?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Yes. Every medicine search automatically pairs prescribed branded formulations with bioequivalent <strong className="text-on-surface font-semibold">Pradhan Mantri Bhartiya Janaushadhi Pariyojana (PMBJP)</strong> alternatives whenever standardized pharmacopoeial matches exist.
        </p>
        <p>
          We highlight potential out-of-pocket savings—frequently between 50% to 85% compared to commercial branded equivalents—along with nearby registered Jan Aushadhi Kendras that stock them.
        </p>
      </div>
    ),
  },

  // SECTION 2: COMPARING PRICES
  {
    id: "faq-4",
    category: "pricing",
    categoryLabel: "Comparing Prices",
    categoryIcon: "currency_rupee",
    question: "Why can prices differ between pharmacies for the exact same medicine?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Retail pharmacy prices can vary due to differing manufacturer MRPs, retailer trade discounts (typically 10%–20% off branded drugs passed on directly by volume chemists), and whether the counter is a subsidized government Jan Aushadhi Kendra offering unbranded generic formulations.
        </p>
        <p>
          All maximum retail prices listed on MediCompare are strictly capped by the <strong className="text-on-surface font-semibold">National Pharmaceutical Pricing Authority (NPPA)</strong> under Drugs (Prices Control) Order (DPCO) ceiling regulations.
        </p>
      </div>
    ),
  },
  {
    id: "faq-5",
    category: "pricing",
    categoryLabel: "Comparing Prices",
    categoryIcon: "currency_rupee",
    question: "How recent is the displayed price?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Every listed price features a transparent timestamp indicating when it was last audited—e.g., <span className="bg-surface-container px-2 py-0.5 rounded text-xs text-on-surface font-medium">&quot;Updated 45 mins ago via Chemist POS&quot;</span> or <span className="bg-surface-container px-2 py-0.5 rounded text-xs text-on-surface font-medium">&quot;Verified today morning&quot;</span>.
        </p>
        <p>
          Prices are cross-checked regularly against point-of-sale inventory feeds, weekly batch changes, and NPPA national ceiling revisions.
        </p>
      </div>
    ),
  },
  {
    id: "faq-6",
    category: "pricing",
    categoryLabel: "Comparing Prices",
    categoryIcon: "currency_rupee",
    question: "Are there hidden platform charges or referral commissions added to medicine costs?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          No. MediCompare is an informational civic public good. We charge zero convenience fees, zero booking markups, and zero referral commissions.
        </p>
        <p>
          The price you inspect on the platform is the exact OTC rate you pay directly to the licensed chemist counter at pickup.
        </p>
      </div>
    ),
  },

  // SECTION 3: UNDERSTANDING STOCK AVAILABILITY
  {
    id: "faq-7",
    category: "stock",
    categoryLabel: "Understanding Stock Availability",
    categoryIcon: "inventory_2",
    question: "Does a listed pharmacy definitely have the medicine in stock?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          No system can guarantee physical counter stock in real time without human confirmation. Retail shelves move rapidly during peak evening hospital dispensary hours.
        </p>
        <p>
          MediCompare highlights <strong className="text-on-surface font-semibold">&quot;Reported In Stock&quot;</strong> alongside the exact verification timestamp, but we explicitly advise patients and caregivers to call the pharmacist prior to traveling for emergency or chronic life-saving formulations.
        </p>
      </div>
    ),
  },
  {
    id: "faq-8",
    category: "stock",
    categoryLabel: "Understanding Stock Availability",
    categoryIcon: "inventory_2",
    question: "How can I confirm availability before visiting?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Use the direct, one-tap <strong className="text-on-surface font-semibold">&quot;Call Chemist&quot;</strong> button available on every pharmacy profile card.
        </p>
        <p>
          Chemist telephone numbers are displayed only when verified against State Drug Control Administration retail licensing records, ensuring you are speaking directly to a certified registered pharmacist.
        </p>
      </div>
    ),
  },

  // SECTION 4: FINDING NEARBY PHARMACIES
  {
    id: "faq-9",
    category: "nearby",
    categoryLabel: "Finding Nearby Pharmacies",
    categoryIcon: "near_me",
    question: "How does nearby pharmacy discovery work?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          We calculate radial distances based on the PIN code, locality, or optional browser GPS coordinates you provide.
        </p>
        <p>
          Results clearly distinguish between independent licensed chemists, retail pharmacy chains (e.g. Apollo, MedPlus), and subsidized Pradhan Mantri Jan Aushadhi Kendras within walking or driving radius.
        </p>
      </div>
    ),
  },
  {
    id: "faq-10",
    category: "nearby",
    categoryLabel: "Finding Nearby Pharmacies",
    categoryIcon: "near_me",
    question: "Do I need to enable GPS to find pharmacies?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          No. Geolocation permission is completely optional. You can enter any 6-digit Indian postal PIN code (e.g., <strong className="text-on-surface font-semibold">560034</strong>) or neighborhood name manually.
        </p>
        <p>
          We value your civil right to privacy; you will never be blocked or forced into enabling device GPS location services to view chemist listings.
        </p>
      </div>
    ),
  },

  // SECTION 5: PHARMACY PARTNERS
  {
    id: "faq-11",
    category: "partners",
    categoryLabel: "Pharmacy Partners",
    categoryIcon: "storefront",
    question: "How can a pharmacy join MediCompare?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Licensed retail chemists and PMBJP coordinators can register for free through our Chemist Onboarding Portal. Pharmacies must submit a valid <strong className="text-on-surface font-semibold">Form 20</strong> or <strong className="text-on-surface font-semibold">Form 21 retail drug license</strong> issued by their State Drug Control Administration.
        </p>
        <p>
          Listing on MediCompare is completely free; we charge zero commission and sell zero priority rankings. Chemists gain neighborhood visibility while helping patients find life-saving drugs faster.
        </p>
      </div>
    ),
  },
  {
    id: "faq-12",
    category: "partners",
    categoryLabel: "Pharmacy Partners",
    categoryIcon: "storefront",
    question: "How do I report incorrect pricing or outdated information?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          Every medicine row and pharmacy card features a <strong className="text-on-surface font-semibold">&quot;Report Discrepancy&quot;</strong> flag link.
        </p>
        <p>
          Citizens, hospital caregivers, and licensed pharmacists can flag outdated prices, changed operating hours, or out-of-stock items. Reports are reviewed by our civic verification desk within 24 to 48 hours.
        </p>
      </div>
    ),
  },

  // SECTION 6: PRIVACY & ACCOUNT SECURITY
  {
    id: "faq-13",
    category: "privacy",
    categoryLabel: "Privacy & Account Security",
    categoryIcon: "security",
    question: "Do I need an account to search or compare prices?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          No. MediCompare is an open public health directory. You can search medicines, compare prices across pharmacies, inspect Jan Aushadhi alternatives, and check operating hours without creating an account or logging in.
        </p>
        <p>
          Account creation is optional and reserved solely for pharmacists managing licensed counter profiles or citizens saving local bookmark lists.
        </p>
      </div>
    ),
  },
  {
    id: "faq-14",
    category: "privacy",
    categoryLabel: "Privacy & Account Security",
    categoryIcon: "security",
    question: "How is my location and medical search data used?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          We do not sell, track, or commercialize your search history. We comply with Indian Digital Personal Data Protection (DPDP) Act standards.
        </p>
        <p>
          Location data entered via PIN code or optional GPS is used strictly in-session to calculate physical store distance and is never stored on our permanent databases or mapped to ad targeting profiles.
        </p>
      </div>
    ),
  },
  {
    id: "faq-15",
    category: "privacy",
    categoryLabel: "Privacy & Account Security",
    categoryIcon: "security",
    question: "Does MediCompare sell or deliver prescription medicines?",
    answer: (
      <div className="pt-1 flex flex-col gap-2">
        <p>
          No. MediCompare does not operate as an online pharmacy, warehouse pharmaceuticals, or deliver Schedule H drugs.
        </p>
        <p>
          We are strictly a civic price transparency and discovery directory. Dispensation of medicines occurs physically across verified chemist counters upon presenting a certified doctor’s prescription, conforming strictly to the Indian Drugs and Cosmetics Act.
        </p>
      </div>
    ),
  },
];

const CATEGORIES: { id: FAQCategory; label: string; count: number }[] = [
  { id: "all", label: "All Questions", count: 14 },
  { id: "searching", label: "Searching medicines", count: 3 },
  { id: "pricing", label: "Comparing prices", count: 3 },
  { id: "stock", label: "Stock availability", count: 2 },
  { id: "nearby", label: "Nearby pharmacies", count: 2 },
  { id: "partners", label: "Pharmacy partners", count: 2 },
  { id: "privacy", label: "Privacy & security", count: 3 },
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [isAllExpanded, setIsAllExpanded] = useState(false);
  const [grievanceSubmitted, setGrievanceSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [grievanceContact, setGrievanceContact] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement !== searchInputRef.current &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter logic
  const filteredFAQs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        (typeof item.answer === "string" && item.answer.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  // Group filtered items by category group
  const groupedFAQs = useMemo(() => {
    const groups: { [cat: string]: FAQItem[] } = {};
    filteredFAQs.forEach((item) => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredFAQs]);

  // Toggle single item
  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Bulk expand/collapse
  const handleToggleAll = () => {
    if (isAllExpanded) {
      setExpandedIds(new Set());
      setIsAllExpanded(false);
    } else {
      const allIds = new Set(filteredFAQs.map((f) => f.id));
      setExpandedIds(allIds);
      setIsAllExpanded(true);
    }
  };

  // Quick search micro-chip click
  const handleQuickSearch = (term: string) => {
    setSearchQuery(term);
    setSelectedCategory("all");
    searchInputRef.current?.focus();
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setExpandedIds(new Set());
    setIsAllExpanded(false);
  };

  // Handle grievance submit
  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceContact.trim()) {
      alert("Please enter an email or mobile number so our verification desk can follow up.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setGrievanceSubmitted(true);
    }, 800);
  };

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* Top Utility Bar: Breadcrumbs & Civic Trust Banner */}
          <section className="w-full bg-surface-container-lowest shadow-xs border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              {/* Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  <span>Home</span>
                </Link>
                <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
                <span className="text-primary font-semibold">Frequently Asked Questions</span>
              </nav>

              {/* Civic Trust Badge */}
              <div className="inline-flex items-center gap-1.5 bg-surface-container-low px-3 py-1 rounded-full border border-surface-container">
                <span className="material-symbols-outlined text-[15px] text-secondary">verified_user</span>
                <span className="text-[11px] tracking-wide text-on-surface-variant font-semibold uppercase">
                  CIVIC HEALTH TRANSPARENCY • CITIZEN HELP DESK
                </span>
              </div>
            </div>
          </section>

          {/* Hero & Search Section */}
          <section className="w-full relative overflow-hidden bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface py-10 lg:py-16">
            {/* Ambient Civic Watermark */}
            <div className="absolute -right-16 -top-16 w-96 h-96 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none" />
            <div className="absolute left-1/3 bottom-0 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-2xl pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col items-center text-center">
              {/* Badge Overline */}
              <div className="inline-flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full mb-3 border border-surface-container-high">
                <span className="material-symbols-outlined text-primary text-[18px]">help_center</span>
                <span className="text-xs text-primary font-semibold">Verified Consumer Guidance</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-on-surface tracking-tight max-w-3xl mb-3">
                Frequently Asked Questions
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed mb-8">
                Clear, honest answers about how MediCompare indexes medicine prices, verifies local pharmacy inventories, and protects patient privacy under Indian DPCO regulations.
              </p>

              {/* Accessible Interactive Search Container */}
              <div className="w-full max-w-3xl relative">
                <div className="relative flex items-center bg-surface-container-lowest rounded-xl shadow-md border border-surface-container transition-all focus-within:shadow-xl focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
                  <label className="sr-only" htmlFor="faq-search">Search frequently asked questions</label>
                  <span className="material-symbols-outlined absolute left-4 text-primary text-[24px] pointer-events-none">search</span>
                  <input
                    ref={searchInputRef}
                    id="faq-search"
                    type="text"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions by keyword (e.g. pack size, stock, Jan Aushadhi)..."
                    className="w-full h-14 pl-12 pr-32 bg-transparent text-on-surface placeholder:text-outline text-sm sm:text-base focus:outline-hidden rounded-xl"
                  />
                  {/* Shortcut Pill & Clear Button */}
                  <div className="absolute right-3 flex items-center gap-1.5">
                    {searchQuery.length > 0 && (
                      <button
                        type="button"
                        aria-label="Clear search input"
                        onClick={() => {
                          setSearchQuery("");
                          searchInputRef.current?.focus();
                        }}
                        className="p-1 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    )}
                    <kbd className="hidden sm:inline-flex items-center px-2 py-1 rounded bg-surface-container-low text-on-surface-variant text-[11px] font-semibold border border-surface-container">
                      /
                    </kbd>
                  </div>
                </div>

                {/* Quick Help Micro-Chips under Search */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
                  <span className="text-xs text-on-surface-variant font-medium">Common searches:</span>
                  <button
                    type="button"
                    onClick={() => handleQuickSearch("Jan Aushadhi")}
                    className="text-xs bg-surface-container-lowest hover:bg-surface-container px-2.5 py-1 rounded-md text-primary font-medium transition-colors shadow-xs border border-surface-container"
                  >
                    Jan Aushadhi
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSearch("stock")}
                    className="text-xs bg-surface-container-lowest hover:bg-surface-container px-2.5 py-1 rounded-md text-primary font-medium transition-colors shadow-xs border border-surface-container"
                  >
                    Stock availability
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSearch("per-unit")}
                    className="text-xs bg-surface-container-lowest hover:bg-surface-container px-2.5 py-1 rounded-md text-primary font-medium transition-colors shadow-xs border border-surface-container"
                  >
                    Pack size &amp; MRP
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSearch("license")}
                    className="text-xs bg-surface-container-lowest hover:bg-surface-container px-2.5 py-1 rounded-md text-primary font-medium transition-colors shadow-xs border border-surface-container"
                  >
                    Chemist verification
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Category Filter Pill Navigation & Bulk Controls */}
          <section className="w-full bg-surface-container-lowest shadow-xs border-b border-surface-container sticky top-16 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Horizontal Scrollable Tabs */}
              <div
                aria-label="FAQ Categories"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none"
                role="tablist"
              >
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                        isSelected
                          ? "bg-primary-container text-on-primary shadow-xs"
                          : "bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                      }`}
                    >
                      {cat.label}{" "}
                      <span className="ml-1 opacity-75">
                        ({cat.id === "all" ? FAQ_DATA.length : FAQ_DATA.filter((f) => f.category === cat.id).length})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Expand / Collapse Controls & Count Info */}
              <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                <span className="text-xs text-on-surface-variant font-medium">
                  Showing {filteredFAQs.length} FAQ{filteredFAQs.length === 1 ? "" : "s"}
                </span>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-primary text-xs font-semibold hover:bg-surface-container-low transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {isAllExpanded ? "unfold_less" : "unfold_more"}
                  </span>
                  <span>{isAllExpanded ? "Collapse All" : "Expand All"}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Main FAQ Listing Body */}
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
            {/* Empty State View */}
            {filteredFAQs.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center p-8 bg-surface-container-lowest rounded-xl shadow-xs border border-surface-container my-4">
                <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined text-[32px]">find_in_page</span>
                </div>
                <h2 className="text-lg font-bold text-on-surface mb-1">
                  No questions found matching your search
                </h2>
                <p className="text-sm text-on-surface-variant max-w-md mb-6 leading-relaxed">
                  Try checking your spelling, using broader queries like &ldquo;stock&rdquo;, &ldquo;generic&rdquo;, or &ldquo;Jan Aushadhi&rdquo;, or reset filters to browse by category.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-container text-on-primary text-sm font-semibold rounded-lg shadow-sm hover:bg-primary transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">restart_alt</span>
                  <span>Reset Search &amp; Show All Questions</span>
                </button>
              </div>
            ) : (
              /* Accordion Groups Container */
              <div className="flex flex-col gap-8">
                {Object.keys(groupedFAQs).map((catKey) => {
                  const items = groupedFAQs[catKey];
                  const firstItem = items[0];
                  return (
                    <div key={catKey} className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 pt-2 pb-1 border-b border-surface-container">
                        <span className="material-symbols-outlined text-primary text-[20px]">
                          {firstItem.categoryIcon}
                        </span>
                        <h2 className="text-base font-bold text-on-surface tracking-tight">
                          {firstItem.categoryLabel}
                        </h2>
                        <span className="text-on-surface-variant text-xs ml-auto font-medium">
                          {items.length} {items.length === 1 ? "query" : "queries"}
                        </span>
                      </div>

                      <div className="flex flex-col gap-3">
                        {items.map((item) => {
                          const isExpanded =
                            expandedIds.has(item.id) ||
                            (searchQuery.trim().length > 1 && !expandedIds.has(item.id) && false);
                          return (
                            <article
                              key={item.id}
                              className="bg-surface-container-lowest rounded-xl shadow-xs border border-surface-container overflow-hidden transition-all duration-200"
                            >
                              <h3>
                                <button
                                  type="button"
                                  aria-expanded={isExpanded}
                                  onClick={() => toggleItem(item.id)}
                                  className="w-full flex items-center justify-between text-left p-4 sm:p-5 focus:outline-hidden hover:bg-surface-container-low transition-colors"
                                >
                                  <span className="text-sm sm:text-base text-on-surface font-semibold pr-4">
                                    {item.question}
                                  </span>
                                  <span
                                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                      isExpanded
                                        ? "bg-primary-fixed text-on-primary-fixed"
                                        : "bg-surface-container text-primary"
                                    }`}
                                  >
                                    <span className="material-symbols-outlined text-[20px]">
                                      {isExpanded ? "remove" : "add"}
                                    </span>
                                  </span>
                                </button>
                              </h3>
                              {isExpanded && (
                                <div className="px-4 sm:px-5 pb-5 pt-0 text-on-surface-variant text-sm leading-relaxed border-t border-surface-container pt-3">
                                  {item.answer}
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Regulatory Advisory Banner */}
            <div className="mt-12 p-4 rounded-xl bg-surface-container-low border border-surface-container flex items-start gap-3 shadow-xs">
              <span className="material-symbols-outlined text-primary text-[24px] shrink-0 mt-0.5">policy</span>
              <div className="flex flex-col gap-1">
                <h4 className="text-sm font-semibold text-on-surface">NPPA &amp; DPCO Statutory Regulatory Compliance</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  MediCompare indexes publicly notified National Pharmaceutical Pricing Authority (NPPA) ceiling prices, State Drug Control registries, and verified chemist point-of-sale data feeds. Medicine availability indicators are advisory. Always consult a qualified medical practitioner before substituting or altering prescribed dosage regimens.
                </p>
              </div>
            </div>
          </div>

          {/* Citizen Support & Grievance Contact Section */}
          <section className="w-full bg-surface-container-low py-10 lg:py-16 mt-6 border-t border-surface-container">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-md border border-surface-container flex flex-col lg:flex-row items-stretch justify-between gap-8">
                {/* Support Details Left Column */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full mb-3 text-primary border border-surface-container-high">
                      <span className="material-symbols-outlined text-[16px]">support_agent</span>
                      <span className="text-xs font-semibold uppercase">Citizen Assistance Desk</span>
                    </div>
                    <h3 className="text-2xl font-bold text-on-surface tracking-tight mb-2">
                      Still have questions or need assistance?
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                      Our dedicated civic verification team is available to assist citizens, caregivers, and licensed community pharmacists.
                    </p>

                    <div className="space-y-4">
                      {/* Channel 1: Phone */}
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0 mt-0.5 border border-surface-container-high">
                          <span className="material-symbols-outlined text-[18px]">call</span>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-on-surface">Helplines &amp; Support Desks</div>
                          <div className="text-xs text-on-surface-variant mt-0.5">
                            <span className="font-semibold text-on-surface">1800-180-8080</span> (PMBJP National Helpline)
                            <br />
                            <span className="font-semibold text-on-surface">080-4921-8200</span> (MediCompare Grievance Cell)
                          </div>
                        </div>
                      </div>

                      {/* Channel 2: Email */}
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0 mt-0.5 border border-surface-container-high">
                          <span className="material-symbols-outlined text-[18px]">mail</span>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-on-surface">Direct Email Inquiries</div>
                          <div className="text-xs text-on-surface-variant mt-0.5">
                            <a className="text-primary hover:underline font-medium" href="mailto:support@medicompare.in">
                              support@medicompare.in
                            </a>{" "}
                            •{" "}
                            <a className="text-primary hover:underline font-medium" href="mailto:grievance@medicompare.in">
                              grievance@medicompare.in
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Turnaround */}
                      <div className="flex items-center gap-1.5 pt-1 text-on-surface-variant text-xs">
                        <span className="material-symbols-outlined text-secondary text-[16px]">schedule</span>
                        <span>Typical response window: Within 24–48 business hours</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form / Action Card Right Column */}
                <div className="lg:w-96 bg-surface-container-low p-6 rounded-xl flex flex-col justify-between border border-surface-container shadow-inner">
                  {grievanceSubmitted ? (
                    <div className="flex flex-col items-center justify-center text-center py-8">
                      <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-3">
                        <span className="material-symbols-outlined text-[24px]">task_alt</span>
                      </div>
                      <h4 className="text-base font-bold text-on-surface">Ticket Registered</h4>
                      <p className="text-xs text-on-surface-variant mt-1 mb-4">
                        Ref: #MC-2025-08. Our verification desk will review your inquiry within 24–48 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setGrievanceSubmitted(false);
                          setGrievanceContact("");
                        }}
                        className="text-xs text-primary font-semibold hover:underline"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleGrievanceSubmit} className="flex flex-col h-full justify-between">
                      <div>
                        <h4 className="text-base font-bold text-on-surface mb-1">Submit Citizen Inquiry</h4>
                        <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                          Submit price audit discrepancies, licensing updates, or general feedback directly to our editorial team.
                        </p>
                        <div className="space-y-3 mb-4">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface mb-1" htmlFor="grievance-type">
                              Inquiry Type
                            </label>
                            <select
                              id="grievance-type"
                              className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest text-on-surface text-xs focus:outline-hidden focus:ring-2 focus:ring-primary border border-surface-container shadow-xs"
                            >
                              <option>Price Discrepancy Report</option>
                              <option>Pharmacy Licensing Update</option>
                              <option>Jan Aushadhi Generic Listing Query</option>
                              <option>Website Accessibility / General Query</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface mb-1" htmlFor="grievance-contact">
                              Email or Mobile Number
                            </label>
                            <input
                              id="grievance-contact"
                              type="text"
                              value={grievanceContact}
                              onChange={(e) => setGrievanceContact(e.target.value)}
                              placeholder="name@example.com or 10-digit mobile"
                              className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest text-on-surface text-xs placeholder:text-outline focus:outline-hidden focus:ring-2 focus:ring-primary border border-surface-container shadow-xs"
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-11 bg-primary text-on-primary text-sm font-semibold rounded-lg shadow-sm hover:bg-primary-container transition-all flex items-center justify-center gap-2 focus:outline-hidden focus:ring-2 focus:ring-primary"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span>
                            <span>Submitting Ticket...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Citizen Grievance</span>
                            <span className="material-symbols-outlined text-[18px]">send</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
