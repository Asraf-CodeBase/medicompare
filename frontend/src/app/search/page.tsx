"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type QAState = "loaded" | "autocomplete" | "skeleton" | "no-offers" | "empty" | "error";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") || "Paracetamol 650mg";
  const initialLocality = searchParams.get("locality") || "Koramangala, 560034";
  const initialStateParam = (searchParams.get("state") as QAState) || "loaded";

  const [activeState, setActiveState] = useState<QAState>(initialStateParam);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [locality, setLocality] = useState(initialLocality);
  const [sortBy, setSortBy] = useState("price-asc");
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter selections
  const [filters, setFilters] = useState({
    strength650: true,
    strength500: false,
    strength1000: false,
    strength120: false,
    releasePlain: true,
    releaseSR: false,
    releaseDT: false,
    channelAll: true,
    channelJanAushadhi: false,
    channelRetail: false,
    channelIndependent: false,
  });


  const handleStateChange = (target: QAState) => {
    setActiveState(target);
    if (target === "autocomplete") {
      setShowAutocomplete(true);
    } else {
      setShowAutocomplete(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setActiveState("empty");
      return;
    }
    setShowAutocomplete(false);
    if (activeState !== "loaded") {
      setActiveState("loaded");
    }
    router.push(`/search?q=${encodeURIComponent(searchQuery)}&locality=${encodeURIComponent(locality)}`);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowAutocomplete(true);
  };

  return (
    <>
      <Header currentLocality={locality} />

      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* Interactive QA State Switcher Strip */}
          <div className="w-full bg-surface-container-high/60 border-b border-outline-variant/40 py-2 px-margin sm:px-margin-desktop sticky top-16 z-40 backdrop-blur-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-space-sm overflow-x-auto">
              <div className="flex items-center gap-space-xs text-on-surface-variant shrink-0">
                <span className="material-symbols-outlined text-[16px] text-primary">visibility</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                  QA State Switcher:
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0" id="state-tabs">
                <button
                  type="button"
                  onClick={() => handleStateChange("loaded")}
                  className={`px-2.5 py-1 rounded text-label-sm font-label-sm font-semibold transition-all cursor-pointer ${
                    activeState === "loaded"
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Active Results (4 Verified)
                </button>
                <button
                  type="button"
                  onClick={() => handleStateChange("autocomplete")}
                  className={`px-2.5 py-1 rounded text-label-sm font-label-sm font-medium transition-all cursor-pointer ${
                    activeState === "autocomplete"
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Autocomplete Open
                </button>
                <button
                  type="button"
                  onClick={() => handleStateChange("skeleton")}
                  className={`px-2.5 py-1 rounded text-label-sm font-label-sm font-medium transition-all cursor-pointer ${
                    activeState === "skeleton"
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Loading Skeleton
                </button>
                <button
                  type="button"
                  onClick={() => handleStateChange("no-offers")}
                  className={`px-2.5 py-1 rounded text-label-sm font-label-sm font-medium transition-all cursor-pointer ${
                    activeState === "no-offers"
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  No Stock Within 10km
                </button>
                <button
                  type="button"
                  onClick={() => handleStateChange("empty")}
                  className={`px-2.5 py-1 rounded text-label-sm font-label-sm font-medium transition-all cursor-pointer ${
                    activeState === "empty"
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  No Formulation Match
                </button>
                <button
                  type="button"
                  onClick={() => handleStateChange("error")}
                  className={`px-2.5 py-1 rounded text-label-sm font-label-sm font-medium transition-all cursor-pointer ${
                    activeState === "error"
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Network Timeout (504)
                </button>
              </div>
            </div>
          </div>

          {/* Breadcrumbs & Primary Search Header Strip */}
          <section className="w-full bg-surface-container-lowest border-b border-outline-variant/30 py-space-md sm:py-space-lg">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-desktop flex flex-col gap-space-sm">
              {/* Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs text-on-surface-variant">
                <Link
                  href="/"
                  className="font-body-sm text-body-sm hover:text-primary transition-colors flex items-center gap-0.5"
                >
                  <span className="material-symbols-outlined text-[14px]">home</span> Home
                </Link>
                <span className="material-symbols-outlined text-[12px] opacity-40">chevron_right</span>
                <span className="font-body-sm text-body-sm hover:text-primary transition-colors">Bengaluru</span>
                <span className="material-symbols-outlined text-[12px] opacity-40">chevron_right</span>
                <span aria-current="page" className="font-label-md text-label-md text-on-surface font-semibold">
                  {searchQuery || "Medicine"} Search
                </span>
              </nav>

              {/* Search Input Container with Form */}
              <div className="relative w-full max-w-4xl mt-1">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center bg-surface-container-lowest rounded-xl shadow-md border border-outline-variant/50 p-1 sm:p-1.5 gap-2"
                >
                  {/* Text Input */}
                  <div className="flex items-center flex-1 px-3 py-1.5 gap-2">
                    <span className="material-symbols-outlined text-primary text-[22px] shrink-0">search</span>
                    <input
                      id="search-input-field"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setShowAutocomplete(true)}
                      placeholder="Search by salt composition, brand, or clinical code..."
                      className="w-full bg-transparent font-headline-sm text-headline-sm text-on-surface focus:outline-none placeholder:text-on-surface-variant/60 font-medium"
                    />
                    {searchQuery.length > 0 && (
                      <button
                        type="button"
                        aria-label="Clear search query"
                        onClick={clearSearch}
                        className="text-on-surface-variant/70 hover:text-on-surface p-1 rounded-full shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">cancel</span>
                      </button>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="hidden sm:block w-[1px] h-8 bg-outline-variant/40 shrink-0" />

                  {/* Location Target Pill */}
                  <div className="flex items-center justify-between sm:justify-start px-3 py-1.5 bg-surface-container-low rounded-lg gap-2 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-primary text-[18px]">distance</span>
                      <div className="flex flex-col text-left">
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium leading-none">
                          Locality (5 km radius)
                        </span>
                        <span className="font-label-md text-label-md text-on-surface font-semibold truncate max-w-[190px]">
                          {locality}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLocality("Indiranagar, 560038")}
                      className="text-primary hover:text-primary-container font-label-sm text-label-sm font-semibold underline ml-1 cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm shrink-0 cursor-pointer"
                  >
                    <span>Update Search</span>
                  </button>
                </form>

                {/* Autocomplete Dropdown Drawer */}
                {showAutocomplete && (
                  <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/60 overflow-hidden divide-y divide-outline-variant/20">
                    <div className="p-3 bg-surface-container-low/70 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-primary">science</span>
                        <span className="font-label-md text-label-md font-semibold text-on-surface">
                          Exact Active Salt Matches (Therapeutic Composition)
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Indian Pharmacopoeia (IP) Registered
                      </span>
                    </div>

                    {/* Suggestion 1 */}
                    <div
                      onClick={() => {
                        setSearchQuery("Paracetamol 650mg Tablet");
                        setShowAutocomplete(false);
                        setActiveState("loaded");
                      }}
                      className="block p-3.5 hover:bg-surface-container-low transition-colors bg-surface-container-low/30 cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="material-symbols-outlined text-primary text-[20px]">medication</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                                Paracetamol 650 mg Tablet
                              </span>
                              <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                                Salt Exact Match
                              </span>
                            </div>
                            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                              Common Brands: Dolo 650, Calpol 650, P-650, Pacimol 650, Jan Aushadhi Paracetamol
                            </p>
                          </div>
                        </div>
                        <span className="font-label-sm text-label-sm text-secondary font-semibold">
                          14 Chemists Reporting Prices
                        </span>
                      </div>
                    </div>

                    {/* Suggestion 2 */}
                    <div
                      onClick={() => {
                        setSearchQuery("Paracetamol 500mg Tablet");
                        setShowAutocomplete(false);
                        setActiveState("loaded");
                      }}
                      className="block p-3.5 hover:bg-surface-container-low transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                            medication
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-body-lg text-body-lg text-on-surface font-semibold">
                                Paracetamol 500 mg Tablet
                              </span>
                              <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                                Standard Adult Dose
                              </span>
                            </div>
                            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                              Common Brands: Crocin 500, Calpol 500, Metacin 500
                            </p>
                          </div>
                        </div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          9 Chemists Reporting
                        </span>
                      </div>
                    </div>

                    {/* Suggestion 3 */}
                    <div
                      onClick={() => {
                        setSearchQuery("Paracetamol Paediatric Oral Suspension IP");
                        setShowAutocomplete(false);
                        setActiveState("loaded");
                      }}
                      className="block p-3.5 hover:bg-surface-container-low transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">vaccines</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-body-lg text-body-lg text-on-surface font-semibold">
                                Paracetamol Paediatric Oral Suspension IP 120mg / 5ml
                              </span>
                              <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                                Syrup / Drops
                              </span>
                            </div>
                            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                              Common Brands: Calpol Pead Drops, T-98 Suspension
                            </p>
                          </div>
                        </div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          6 Chemists Reporting
                        </span>
                      </div>
                    </div>

                    {/* Suggestion 4: Warning Combination */}
                    <div
                      onClick={() => {
                        setSearchQuery("Paracetamol (325mg) + Tramadol Hydrochloride (37.5mg)");
                        setShowAutocomplete(false);
                        setActiveState("loaded");
                      }}
                      className="block p-3.5 hover:bg-surface-container-low transition-colors bg-error-container/20 cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="material-symbols-outlined text-error text-[20px]">warning</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-body-lg text-body-lg text-on-surface font-semibold">
                                Paracetamol (325mg) + Tramadol Hydrochloride (37.5mg)
                              </span>
                              <span className="px-2 py-0.5 rounded bg-error/10 text-error font-label-sm text-label-sm font-semibold">
                                Schedule H1 Strict Prescription
                              </span>
                            </div>
                            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                              Fixed-dose analgesic combination (Ultracet, Tramazac-P). Requires in-person physical prescription handover.
                            </p>
                          </div>
                        </div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          4 Chemists Reporting
                        </span>
                      </div>
                    </div>

                    {/* Autocomplete Footer */}
                    <div className="p-2.5 bg-surface-container text-right">
                      <button
                        type="button"
                        onClick={() => setShowAutocomplete(false)}
                        className="text-primary hover:underline font-label-sm text-label-sm font-semibold cursor-pointer"
                      >
                        Dismiss Suggestions ✕
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Main Body Content Area (State Controlled) */}
          <div className="max-w-7xl mx-auto px-margin sm:px-margin-desktop py-space-lg w-full">
            {/* ========================================== */}
            {/* STATE 1 & AUTOCOMPLETE: RESULTS LOADED VIEW */}
            {/* ========================================== */}
            {(activeState === "loaded" || activeState === "autocomplete") && (
              <div className="flex flex-col gap-space-md">
                {/* Search Summary & Quick Controls Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-xl border border-outline-variant/30 shadow-sm">
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                        Search Results for <span className="text-primary">“{searchQuery}”</span>
                      </h1>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary font-label-md text-label-md font-bold inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                        Live Directory
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      <strong>4 formulations matching exact composition</strong> • Sourced from{" "}
                      <strong>14 neighborhood licensed pharmacies &amp; PM Jan Aushadhi Kendras</strong> within 5.0 km
                    </p>
                  </div>

                  {/* Sorting & Mobile Filter Toggle */}
                  <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
                    {/* Mobile filter toggle */}
                    <button
                      type="button"
                      onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                      className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md border border-outline-variant/40"
                    >
                      <span className="material-symbols-outlined text-[18px]">tune</span>
                      <span>Filters (3)</span>
                    </button>

                    {/* Desktop Sort Selector */}
                    <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/30">
                      <label
                        className="font-label-sm text-label-sm text-on-surface-variant font-medium whitespace-nowrap"
                        htmlFor="sort-dropdown"
                      >
                        Sort by:
                      </label>
                      <select
                        id="sort-dropdown"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-transparent font-label-md text-label-md text-on-surface font-semibold focus:outline-none cursor-pointer"
                      >
                        <option value="price-asc">Lowest Reported Price (Per Unit)</option>
                        <option value="distance-asc">Distance: Nearest First</option>
                        <option value="freshness">Report Freshness (Most Recent)</option>
                        <option value="offers-count">Highest Pharmacy Availability</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Mobile Filter Sheet Drawer */}
                {mobileFilterOpen && (
                  <div className="lg:hidden bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/40 shadow-sm flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
                      <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">Filters Applied</h3>
                      <button
                        type="button"
                        onClick={() => setMobileFilterOpen(false)}
                        className="text-primary font-label-sm text-label-sm font-semibold"
                      >
                        Apply &amp; Close
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Strength: 650mg
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Form: Tablet
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Pack: Strip of 15
                      </span>
                    </div>
                  </div>
                )}

                {/* Main Layout: Sidebar Filters + Tabular Row Results */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
                  {/* Filter Sidebar Column */}
                  <aside className="hidden lg:flex flex-col gap-space-md lg:col-span-4 xl:col-span-3 bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/40 shadow-sm sticky top-28">
                    <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[20px]">filter_alt</span>
                        <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          Filters Applied (3)
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setFilters({
                            strength650: false,
                            strength500: false,
                            strength1000: false,
                            strength120: false,
                            releasePlain: false,
                            releaseSR: false,
                            releaseDT: false,
                            channelAll: false,
                            channelJanAushadhi: false,
                            channelRetail: false,
                            channelIndependent: false,
                          })
                        }
                        className="font-label-sm text-label-sm text-primary hover:underline font-semibold cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>

                    {/* Active Quick Pills */}
                    <div className="flex flex-wrap gap-1.5 pb-3 border-b border-outline-variant/20">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Strength: 650mg
                        <span className="material-symbols-outlined text-[14px] cursor-pointer hover:opacity-75">
                          close
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Form: Tablet
                        <span className="material-symbols-outlined text-[14px] cursor-pointer hover:opacity-75">
                          close
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                        Pack: Strip of 15
                        <span className="material-symbols-outlined text-[14px] cursor-pointer hover:opacity-75">
                          close
                        </span>
                      </span>
                    </div>

                    {/* Filter Group: Salt Strength */}
                    <div className="flex flex-col gap-2">
                      <span className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider">
                        Salt Strength (IP)
                      </span>
                      <div className="space-y-1.5">
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.strength650}
                              onChange={(e) => setFilters({ ...filters, strength650: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>650 mg (Adult standard)</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">4</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.strength500}
                              onChange={(e) => setFilters({ ...filters, strength500: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>500 mg</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">3</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.strength1000}
                              onChange={(e) => setFilters({ ...filters, strength1000: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>1000 mg (IV Infusion)</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">1</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.strength120}
                              onChange={(e) => setFilters({ ...filters, strength120: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>120 mg / 5ml (Syrup)</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">2</span>
                        </label>
                      </div>
                    </div>

                    {/* Filter Group: Release Type */}
                    <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant/20">
                      <span className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider">
                        Release Mechanism
                      </span>
                      <div className="space-y-1.5">
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.releasePlain}
                              onChange={(e) => setFilters({ ...filters, releasePlain: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>Plain / Immediate Release</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">4</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.releaseSR}
                              onChange={(e) => setFilters({ ...filters, releaseSR: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>Sustained Release (SR/ER)</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">0</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.releaseDT}
                              onChange={(e) => setFilters({ ...filters, releaseDT: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>Dispersible / Effervescent</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">1</span>
                        </label>
                      </div>
                    </div>

                    {/* Filter Group: Pharmacy Channel */}
                    <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant/20">
                      <span className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider">
                        Pharmacy Channel
                      </span>
                      <div className="space-y-1.5">
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.channelAll}
                              onChange={(e) => setFilters({ ...filters, channelAll: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>All Verified Chemists</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">14</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.channelJanAushadhi}
                              onChange={(e) => setFilters({ ...filters, channelJanAushadhi: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>Jan Aushadhi Kendras (Govt)</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">2</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.channelRetail}
                              onChange={(e) => setFilters({ ...filters, channelRetail: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>Organized Retail (Apollo, MedPlus)</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">8</span>
                        </label>
                        <label className="flex items-center justify-between text-body-sm font-body-sm text-on-surface hover:text-primary cursor-pointer">
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.channelIndependent}
                              onChange={(e) => setFilters({ ...filters, channelIndependent: e.target.checked })}
                              className="w-4 h-4 accent-primary rounded cursor-pointer"
                            />
                            <span>Independent Chemists</span>
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">4</span>
                        </label>
                      </div>
                    </div>

                    {/* Critical Clinical Disclaimer Box */}
                    <div className="p-3.5 bg-surface-container rounded-lg border border-outline-variant/40 mt-1">
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                          verified_user
                        </span>
                        <div className="flex flex-col">
                          <span className="font-label-sm text-label-sm font-bold text-on-surface">
                            Strict Form Equivalence
                          </span>
                          <p className="font-body-sm text-body-sm text-on-surface-variant text-[11px] leading-relaxed mt-0.5">
                            Safety rule: MediCompare never aggregates plain vs. sustained release or oral suspension prices. All listings represent exact unit equivalence.
                          </p>
                        </div>
                      </div>
                    </div>
                  </aside>

                  {/* Main Results Column */}
                  <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-space-md">
                    {/* Government Generic Equivalence Spotlight Banner */}
                    <div className="w-full bg-secondary-fixed/30 rounded-xl p-4 border border-secondary-fixed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-on-secondary shrink-0">
                          <span className="material-symbols-outlined text-[22px]">savings</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                              Generic Salt Alternative Available
                            </span>
                            <span className="px-2 py-0.2 rounded bg-secondary text-on-secondary font-label-sm text-label-sm font-semibold">
                              Save up to 67%
                            </span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                            PM Jan Aushadhi Paracetamol IP 650mg is chemically bioequivalent to popular brands, priced at ₹1.10 per tablet.
                          </p>
                        </div>
                      </div>
                      <a
                        href="#jan-aushadhi-card"
                        className="px-3.5 py-2 bg-secondary text-on-secondary font-label-md text-label-md font-semibold rounded-lg hover:bg-on-secondary-container transition-colors shrink-0 whitespace-nowrap"
                      >
                        View Jan Aushadhi ↓
                      </a>
                    </div>

                    {/* RESULT ROW 1: DOLO 650 TABLET */}
                    <article className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-4 sm:p-5 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        {/* Left: Medicine Info */}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
                              Dolo 650 Tablet
                            </h3>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-medium">
                              Micro Labs Ltd
                            </span>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                              Schedule H (Rx)
                            </span>
                          </div>
                          {/* Salt Composition */}
                          <div className="flex items-center gap-2 mt-1.5 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                            <span className="font-semibold text-on-surface">Active Salt:</span> Paracetamol IP 650 mg
                          </div>
                          {/* Taxonomy Pills */}
                          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Tablet
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Plain / Immediate Release
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Strip of 15 Tablets
                            </span>
                            <span className="px-2 py-0.5 rounded bg-secondary-fixed/50 text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold">
                              Most Widely Stocked
                            </span>
                          </div>
                          {/* Freshness Tag */}
                          <div className="flex items-center gap-1.5 mt-3 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                            <span>
                              Lowest reported price verified <strong>45 mins ago</strong> by Apollo Pharmacy, 5th Block (0.4 km)
                            </span>
                          </div>
                        </div>

                        {/* Right: Price Metrics Box & CTA */}
                        <div className="w-full md:w-64 bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/30 flex flex-col justify-between shrink-0">
                          <div>
                            <div className="flex items-baseline justify-between">
                              <span className="font-label-sm text-label-sm text-on-surface-variant">Lowest Reported</span>
                              <span className="line-through font-body-sm text-body-sm text-outline">MRP ₹34.15</span>
                            </div>
                            <div className="flex items-baseline gap-1 mt-0.5">
                              <span className="font-price-hero text-price-hero text-on-surface font-extrabold text-primary">
                                ₹30.50
                              </span>
                              <span className="font-label-sm text-label-sm text-secondary font-bold">
                                (11% below MRP)
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1 pb-2 border-b border-outline-variant/30">
                              <span>Unit Cost:</span>
                              <span className="font-semibold text-on-surface">₹2.03 / tablet</span>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-primary">storefront</span> 6 Nearby Chemists
                              </span>
                              <span className="text-secondary font-semibold">In Stock</span>
                            </div>
                            <Link
                              href="/medicines/dolo-650"
                              className="w-full h-10 px-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold flex items-center justify-center gap-1 transition-colors shadow-sm text-center"
                            >
                              <span>Compare 6 Prices</span>
                              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>

                    {/* RESULT ROW 2: PM JAN AUSHADHI */}
                    <article
                      className="bg-surface-container-lowest rounded-xl border-2 border-secondary/40 shadow-sm p-4 sm:p-5 hover:shadow-md transition-shadow relative overflow-hidden"
                      id="jan-aushadhi-card"
                    >
                      {/* Central Generic Indicator Stripe */}
                      <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-3 py-0.5 rounded-bl-lg font-label-sm text-label-sm font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">account_balance</span>
                        Pradhan Mantri Jan Aushadhi
                      </div>
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-2 sm:mt-0">
                        {/* Left: Info */}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
                              Paracetamol Tablets IP 650mg
                            </h3>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-medium">
                              Bureau of Pharma PSUs (BPPI)
                            </span>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-bold">
                              Subsidized Generic
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                            <span className="font-semibold text-on-surface">Active Salt:</span> Paracetamol IP 650 mg (Exact bioequivalent)
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Tablet
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Plain / Immediate Release
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Strip of 10 Tablets
                            </span>
                            <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                              Direct Govt. Price Cap
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-3 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                            <span>
                              Verified price <strong>2 hrs ago</strong> at PMBI Kendra #412, 1st Block (1.2 km away)
                            </span>
                          </div>
                        </div>

                        {/* Right: Price Box */}
                        <div className="w-full md:w-64 bg-secondary-fixed/20 p-3.5 rounded-lg border border-secondary/30 flex flex-col justify-between shrink-0">
                          <div>
                            <div className="flex items-baseline justify-between">
                              <span className="font-label-sm text-label-sm text-on-surface-variant">Jan Aushadhi MRP</span>
                              <span className="font-label-sm text-label-sm text-secondary font-bold">Fixed Official Rate</span>
                            </div>
                            <div className="flex items-baseline gap-1 mt-0.5">
                              <span className="font-price-hero text-price-hero text-on-surface font-extrabold text-secondary">
                                ₹11.00
                              </span>
                              <span className="font-label-sm text-label-sm text-on-surface-variant">/ strip</span>
                            </div>
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1 pb-2 border-b border-outline-variant/30">
                              <span>Unit Cost:</span>
                              <span className="font-bold text-secondary text-[13px]">₹1.10 / tablet</span>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-secondary">domain</span> 2 Kendras in Vicinity
                              </span>
                              <span className="text-secondary font-semibold">Stock Active</span>
                            </div>
                            <Link
                              href="/medicines/jan-aushadhi-paracetamol-650"
                              className="w-full h-10 px-3 rounded-lg bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-md text-label-md font-semibold flex items-center justify-center gap-1 transition-colors shadow-sm text-center"
                            >
                              <span>Compare 2 Kendra Offers</span>
                              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>

                    {/* RESULT ROW 3: CALPOL 650 TABLET */}
                    <article className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-4 sm:p-5 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
                              Calpol 650 Tablet
                            </h3>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-medium">
                              GlaxoSmithKline Pharma
                            </span>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                              Schedule H (Rx)
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                            <span className="font-semibold text-on-surface">Active Salt:</span> Paracetamol IP 650 mg (Fast Release Technology)
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Tablet
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Plain / Rapid Absorption
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Strip of 15 Tablets
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-3 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                            <span>
                              Verified <strong>3 hrs ago</strong> by MedPlus Pharmacy, 7th Block (0.8 km away)
                            </span>
                          </div>
                        </div>

                        <div className="w-full md:w-64 bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/30 flex flex-col justify-between shrink-0">
                          <div>
                            <div className="flex items-baseline justify-between">
                              <span className="font-label-sm text-label-sm text-on-surface-variant">Lowest Reported</span>
                              <span className="line-through font-body-sm text-body-sm text-outline">MRP ₹34.20</span>
                            </div>
                            <div className="flex items-baseline gap-1 mt-0.5">
                              <span className="font-price-hero text-price-hero text-on-surface font-extrabold text-primary">
                                ₹32.00
                              </span>
                              <span className="font-label-sm text-label-sm text-secondary font-bold">
                                (6% below MRP)
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1 pb-2 border-b border-outline-variant/30">
                              <span>Unit Cost:</span>
                              <span className="font-semibold text-on-surface">₹2.13 / tablet</span>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-primary">storefront</span> 5 Nearby Chemists
                              </span>
                              <span className="text-secondary font-semibold">In Stock</span>
                            </div>
                            <Link
                              href="/medicines/calpol-650"
                              className="w-full h-10 px-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold flex items-center justify-center gap-1 transition-colors shadow-sm text-center"
                            >
                              <span>Compare 5 Prices</span>
                              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>

                    {/* RESULT ROW 4: PACIMOL 650 TABLET */}
                    <article className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-4 sm:p-5 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
                              Pacimol 650 Tablet
                            </h3>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-medium">
                              Ipca Laboratories Ltd
                            </span>
                            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                              Schedule H (Rx)
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                            <span className="font-semibold text-on-surface">Active Salt:</span> Paracetamol IP 650 mg
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Tablet
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Plain
                            </span>
                            <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                              Strip of 15 Tablets
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-3 text-on-surface-variant font-body-sm text-body-sm">
                            <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                            <span>
                              Verified <strong>5 hrs ago</strong> by Sri Balaji Medico, Koramangala 8th Block (1.4 km)
                            </span>
                          </div>
                        </div>

                        <div className="w-full md:w-64 bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/30 flex flex-col justify-between shrink-0">
                          <div>
                            <div className="flex items-baseline justify-between">
                              <span className="font-label-sm text-label-sm text-on-surface-variant">Lowest Reported</span>
                              <span className="line-through font-body-sm text-body-sm text-outline">MRP ₹34.00</span>
                            </div>
                            <div className="flex items-baseline gap-1 mt-0.5">
                              <span className="font-price-hero text-price-hero text-on-surface font-extrabold text-primary">
                                ₹31.20
                              </span>
                              <span className="font-label-sm text-label-sm text-secondary font-bold">
                                (8% below MRP)
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mt-1 pb-2 border-b border-outline-variant/30">
                              <span>Unit Cost:</span>
                              <span className="font-semibold text-on-surface">₹2.08 / tablet</span>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-primary">storefront</span> 4 Nearby Chemists
                              </span>
                              <span className="text-secondary font-semibold">In Stock</span>
                            </div>
                            <Link
                              href="/medicines/pacimol-650"
                              className="w-full h-10 px-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold flex items-center justify-center gap-1 transition-colors shadow-sm text-center"
                            >
                              <span>Compare 4 Prices</span>
                              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================== */}
            {/* STATE 2: LOADING SKELETON PREVIEW         */}
            {/* ========================================== */}
            {activeState === "skeleton" && (
              <div className="flex flex-col gap-space-md">
                <div className="h-14 bg-surface-container-low rounded-xl animate-pulse" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
                  <div className="hidden lg:block lg:col-span-3 h-96 bg-surface-container-low rounded-xl animate-pulse" />
                  <div className="lg:col-span-9 flex flex-col gap-4">
                    <div className="h-20 bg-surface-container-low rounded-xl animate-pulse" />
                    {/* Card Skeleton 1 */}
                    <div className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/30 flex flex-col sm:flex-row justify-between gap-6 animate-pulse">
                      <div className="flex-1 space-y-3">
                        <div className="h-6 w-3/4 bg-surface-container-high rounded" />
                        <div className="h-4 w-1/2 bg-surface-container rounded" />
                        <div className="flex gap-2">
                          <div className="h-5 w-16 bg-surface-container rounded" />
                          <div className="h-5 w-24 bg-surface-container rounded" />
                          <div className="h-5 w-20 bg-surface-container rounded" />
                        </div>
                        <div className="h-4 w-2/3 bg-surface-container rounded mt-4" />
                      </div>
                      <div className="w-full sm:w-56 h-36 bg-surface-container-low rounded-lg" />
                    </div>
                    {/* Card Skeleton 2 */}
                    <div className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/30 flex flex-col sm:flex-row justify-between gap-6 animate-pulse">
                      <div className="flex-1 space-y-3">
                        <div className="h-6 w-2/3 bg-surface-container-high rounded" />
                        <div className="h-4 w-1/3 bg-surface-container rounded" />
                        <div className="flex gap-2">
                          <div className="h-5 w-20 bg-surface-container rounded" />
                          <div className="h-5 w-28 bg-surface-container rounded" />
                        </div>
                        <div className="h-4 w-1/2 bg-surface-container rounded mt-4" />
                      </div>
                      <div className="w-full sm:w-56 h-36 bg-surface-container-low rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================== */}
            {/* STATE 3: NO NEARBY PHARMACY OFFERS        */}
            {/* ========================================== */}
            {activeState === "no-offers" && (
              <div className="flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-outline-variant/30 gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">
                          Formulation Identified
                        </span>
                        <span className="font-label-sm text-label-sm text-error font-semibold">
                          No Local Chemist Reports
                        </span>
                      </div>
                      <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-1">
                        Paracetamol Infusion 1000mg/100ml IV Bottle
                      </h2>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                        Active Salt: Paracetamol IP 1000mg / 100ml Infusion Bottle (Intravenous Hospital Pack)
                      </p>
                    </div>
                    <div className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface-variant font-label-md text-label-md">
                      Locality: Koramangala (within 10 km)
                    </div>
                  </div>
                  <div className="py-8 flex flex-col items-center text-center max-w-xl mx-auto">
                    <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 mb-4">
                      <span className="material-symbols-outlined text-[32px]">storefront</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                      No retail chemists currently report price for this IV formulation within 10 km
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                      Intravenous Paracetamol bottles are primarily stocked by hospital attached inpatient pharmacies rather than neighborhood OTC retailers.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 w-full justify-center">
                      <button
                        type="button"
                        onClick={() => handleStateChange("loaded")}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">expand</span>
                        <span>Search Broader Radius (25 km across Bengaluru)</span>
                      </button>
                      <button
                        type="button"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit_notifications</span>
                        <span>Request Nearby Chemists to Report Price</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================== */}
            {/* STATE 4: NO FORMULATION MATCH (EMPTY)      */}
            {/* ========================================== */}
            {activeState === "empty" && (
              <div className="flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-8 text-center max-w-2xl mx-auto w-full my-6">
                  <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant mx-auto mb-4">
                    <span className="material-symbols-outlined text-[36px]">search_off</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                    No Exact Medicine or Active Salt Matched
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                    We could not locate an approved formulation for your query. Please confirm the spelling or try searching by generic salt molecule name.
                  </p>
                  {/* Suggestion Box */}
                  <div className="mt-6 p-4 rounded-xl bg-surface-container-low text-left border border-outline-variant/30">
                    <span className="font-label-md text-label-md font-bold text-on-surface">
                      Tips for Indian Healthcare Searches:
                    </span>
                    <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-2 mt-2">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[16px] shrink-0 mt-0.5">check</span>
                        <span>
                          Search generic scientific salt names: <strong>Paracetamol</strong>, <strong>Amoxicillin</strong>, <strong>Metformin</strong>, <strong>Atorvastatin</strong>.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[16px] shrink-0 mt-0.5">check</span>
                        <span>
                          Look up subsidized government generics directly under the <strong>Pradhan Mantri Jan Aushadhi Scheme</strong> catalog.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[16px] shrink-0 mt-0.5">check</span>
                        <span>Check for dosage strength suffix (e.g. &quot;650mg&quot;, &quot;500mg&quot;, &quot;100ml&quot;).</span>
                      </li>
                    </ul>
                  </div>
                  <div className="mt-6 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("Paracetamol 650mg");
                        handleStateChange("loaded");
                      }}
                      className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold cursor-pointer"
                    >
                      Try Another Search
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================== */}
            {/* STATE 5: NETWORK TIMEOUT / ERROR STATE     */}
            {/* ========================================== */}
            {activeState === "error" && (
              <div className="flex flex-col gap-space-md">
                <div className="bg-error-container/20 rounded-xl border border-error/40 p-6 sm:p-8 max-w-xl mx-auto w-full my-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-error-container text-on-error-container flex items-center justify-center mx-auto mb-3">
                    <span className="material-symbols-outlined text-[32px]">cloud_off</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                    Unable to Fetch Live Pharmacy Directory (Timeout)
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                    The connection to local chemist node feeds timed out after 4,000ms. Your network or the local regional sync server is experiencing temporary high latency.
                  </p>
                  <div className="flex items-center justify-center gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => handleStateChange("loaded")}
                      className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-container transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">refresh</span>
                      <span>Retry Connection</span>
                    </button>
                    <button
                      type="button"
                      className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                    >
                      Check Node Status
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Statutory Medical & Regulatory Compliance Disclaimer Footer Strip */}
          <section className="w-full bg-surface-container-low border-t border-outline-variant/30 py-6 mt-8">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-desktop flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-amber-700 text-[24px] shrink-0 mt-0.5">
                  health_and_safety
                </span>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md font-bold text-on-surface">
                    Statutory Drug Compliance &amp; Safe Usage Note:
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mt-0.5">
                    Medicines containing Paracetamol exceeding standard pediatric doses or in combination formulations are Schedule H drugs under the Drugs &amp; Cosmetics Act 1940. A valid doctor&apos;s prescription is legally required at chemist counter pickup. MediCompare strictly compares identical strength and pack sizes — therapeutic drug substitution should never be practiced without physician authorization.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm self-end md:self-center">
                <span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
                <span>CDSCO Registered Data Pipeline</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-surface flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}
