"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type QAState = "active" | "denied" | "requesting" | "empty" | "no-offers" | "skeleton" | "map-fail";
type FilterType = "all" | "jan-aushadhi" | "24x7" | "stocked" | "verified-phone";
type ViewMode = "split" | "list" | "map";

interface PharmacyCardData {
  id: string;
  pinNumber: number;
  name: string;
  typeTag: string;
  typeCategory: "jan-aushadhi" | "retail-chain" | "independent";
  licenseBadge: string;
  distanceKm: number;
  address: string;
  timings: string;
  phone: string;
  phoneLabel: string;
  is24x7: boolean;
  stockUpdatedText: string;
  stockFresh: boolean;
  savingsTag?: string;
  reportedStockSnippets: string;
  hasOutdatedWarning?: boolean;
  lat: number;
  lng: number;
  mapTop: string;
  mapLeft: string;
}

const PHARMACIES: PharmacyCardData[] = [
  {
    id: "jan-aushadhi-412",
    pinNumber: 1,
    name: "Pradhan Mantri Jan Aushadhi Kendra #412",
    typeTag: "Govt Subsidized Generic Store",
    typeCategory: "jan-aushadhi",
    licenseBadge: "PMBI Lic #KA-BLR-0412",
    distanceKm: 0.9,
    address: "Near BDA Shopping Complex, 4th Block, Koramangala, Bengaluru, Karnataka 560034",
    timings: "09:00 AM – 08:30 PM",
    phone: "+91 80 2552 4110",
    phoneLabel: "Ph: +91 80 2552 4110 (Govt Kendra)",
    is24x7: false,
    stockUpdatedText: "Verified 35 mins ago by nodal supervisor",
    stockFresh: true,
    savingsTag: "50%–90% Savings vs Brand MRP",
    reportedStockSnippets: "Paracetamol 650mg (₹11.80/strip), Telmisartan 40mg (₹14/strip), Metformin 500mg SR (₹11/strip).",
    lat: 12.934,
    lng: 77.625,
    mapTop: "38%",
    mapLeft: "35%",
  },
  {
    id: "apollo-5th-block",
    pinNumber: 2,
    name: "Apollo Pharmacy - 5th Block",
    typeTag: "Retail Pharmacy Chain",
    typeCategory: "retail-chain",
    licenseBadge: "Form 20/21 Verified",
    distanceKm: 0.4,
    address: "80 Feet Road, Opp Forum Mall, 5th Block, Koramangala, Bengaluru - 560095",
    timings: "Open 24 Hours • 7 Days",
    phone: "+91 80 2553 4120",
    phoneLabel: "Ph: +91 80 2553 4120",
    is24x7: true,
    stockUpdatedText: "POS connected 45 mins ago",
    stockFresh: true,
    savingsTag: "Cold-chain insulin storage active",
    reportedStockSnippets: "Dolo 650, Augmentin 625 Duo, Pan-D, Thyronorm 50mcg, Glycomet GP2.",
    lat: 12.936,
    lng: 77.619,
    mapTop: "24%",
    mapLeft: "64%",
  },
  {
    id: "sri-balaji-medicos",
    pinNumber: 3,
    name: "Sri Balaji Medicos & General Stores",
    typeTag: "Independent Retail Chemist",
    typeCategory: "independent",
    licenseBadge: "KA-Drugs Lic #28841-B",
    distanceKm: 0.7,
    address: "60 Feet Main Road, 6th Block, Koramangala, Bengaluru",
    timings: "08:30 AM – 10:30 PM",
    phone: "+91 80 2553 1984",
    phoneLabel: "Ph: +91 80 2553 1984 (Verified)",
    is24x7: false,
    stockUpdatedText: "Stock logged yesterday evening",
    stockFresh: false,
    savingsTag: "Call to confirm rare strengths",
    reportedStockSnippets: "Montair LC, Pan 40, Shelcal 500, Ecosprin 75.",
    lat: 12.939,
    lng: 77.622,
    mapTop: "62%",
    mapLeft: "26%",
  },
  {
    id: "medplus-1st-block",
    pinNumber: 4,
    name: "MedPlus Pharmacy - 1st Block",
    typeTag: "Retail Chain",
    typeCategory: "retail-chain",
    licenseBadge: "Form 20/21 Verified",
    distanceKm: 1.2,
    address: "Near Wipro Park Signal, 100 Feet Road, 1st Block, Koramangala",
    timings: "07:30 AM – 11:00 PM",
    phone: "+91 80 4911 3000",
    phoneLabel: "Ph: +91 80 4911 3000",
    is24x7: false,
    stockUpdatedText: "Stock verified 2 hours ago",
    stockFresh: true,
    savingsTag: "MedPlus Rewards Accepted",
    reportedStockSnippets: "Standard acute care range, baby food, orthopedic supports in stock.",
    lat: 12.928,
    lng: 77.632,
    mapTop: "48%",
    mapLeft: "76%",
  },
  {
    id: "trust-chemists-jakkasandra",
    pinNumber: 5,
    name: "Trust Chemists & Druggists",
    typeTag: "Community Chemist",
    typeCategory: "independent",
    licenseBadge: "Form 20/21 Monitored",
    distanceKm: 1.8,
    address: "Sarjapur Main Road, Near Jakkasandra Junction, Bengaluru - 560034",
    timings: "09:00 AM – 10:00 PM",
    phone: "+91 80 2553 0081",
    phoneLabel: "Ph: +91 80 2553 0081",
    is24x7: false,
    stockUpdatedText: "Stock unverified >48 hrs",
    stockFresh: false,
    reportedStockSnippets: "Medicine data was not refreshed in >48 hours. Please telephone the chemist prior to traveling for urgent or temperature-sensitive medicines.",
    hasOutdatedWarning: true,
    lat: 12.922,
    lng: 77.641,
    mapTop: "76%",
    mapLeft: "60%",
  },
];

export default function NearbyPharmaciesPage() {
  const [qaState, setQaState] = useState<QAState>("active");
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [searchQuery, setSearchQuery] = useState("Koramangala, Bengaluru (560034)");
  const [radiusKm, setRadiusKm] = useState("5");
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>("jan-aushadhi-412");
  const [isDeniedBannerDismissed, setIsDeniedBannerDismissed] = useState(false);

  // Filter logic
  const filteredPharmacies = PHARMACIES.filter((p) => {
    if (activeFilter === "jan-aushadhi") return p.typeCategory === "jan-aushadhi";
    if (activeFilter === "24x7") return p.is24x7;
    if (activeFilter === "stocked") return p.stockFresh;
    if (activeFilter === "verified-phone") return Boolean(p.phone);
    return true;
  });

  const selectedPharmacy = PHARMACIES.find((p) => p.id === selectedPharmacyId) || PHARMACIES[0];

  const handleGpsClick = () => {
    setQaState("requesting");
    setTimeout(() => {
      setQaState("active");
      setSearchQuery("Current Location (Koramangala, 560034)");
    }, 1200);
  };

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-64px)] pb-16">
        <div className="flex flex-col w-full">
          {/* QA Testing & Screen State Controller Bar */}
          <aside
            aria-label="Dev State Switcher"
            className="w-full bg-surface-container-high px-4 sm:px-6 lg:px-10 py-1.5 text-on-surface shadow-sm sticky top-16 z-40"
          >
            <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary">build_circle</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Screen 4 QA States:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setQaState("active")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "active"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  1. Active (8 Stores)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQaState("denied");
                    setIsDeniedBannerDismissed(false);
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "denied"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  2. GPS Denied
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("requesting")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "requesting"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  3. Requesting GPS
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("empty")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "empty"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  4. No Pharmacies (0)
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("no-offers")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "no-offers"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  5. No Stock Updates
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("skeleton")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "skeleton"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  6. Loading Skeleton
                </button>
                <button
                  type="button"
                  onClick={() => setQaState("map-fail")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    qaState === "map-fail"
                      ? "bg-primary text-on-primary shadow-xs"
                      : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  7. Offline OSM Tiles
                </button>
              </div>
            </div>
          </aside>

          {/* Main View Container */}
          <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-4 space-y-4">
            {/* Breadcrumb & Header Section */}
            <header className="space-y-1">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="hover:text-primary transition-colors cursor-pointer">Bengaluru Urban</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-on-surface font-semibold">Nearby Pharmacies</span>
              </nav>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pt-1">
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight">
                    Find pharmacies near you
                  </h1>
                  <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
                    Locate verified retail chemists and Pradhan Mantri Jan Aushadhi Kendras. Real-time open statuses, physical chemist licenses, and verified medicine inventories.
                  </p>
                </div>

                {/* Privacy Assurance Tag */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-high text-on-surface-variant shrink-0 text-xs">
                  <span className="material-symbols-outlined text-[16px] text-primary">security</span>
                  <span className="font-medium">Privacy safeguarded • GPS never stored</span>
                </div>
              </div>
            </header>

            {/* Contextual System Status Banners */}
            <section className="space-y-2">
              {/* Permission Denied Banner (State 2) */}
              {qaState === "denied" && !isDeniedBannerDismissed && (
                <div className="p-3 sm:p-4 rounded-xl bg-error-container text-on-error-container shadow-xs border border-error/20 flex items-start gap-3">
                  <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5 text-error">
                    location_disabled
                  </span>
                  <div className="flex-1 space-y-0.5">
                    <h2 className="text-xs sm:text-sm font-bold">Device location access blocked</h2>
                    <p className="text-xs leading-relaxed text-on-error-container/85">
                      Browser permission was declined or timed out. You can still search normally by typing your 6-digit PIN code (e.g. 560034) or Bengaluru locality in the box below.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsDeniedBannerDismissed(true)}
                    className="p-1 rounded hover:bg-error/10 text-on-error-container"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
              )}

              {/* Permission Requesting Banner (State 3) */}
              {qaState === "requesting" && (
                <div className="p-3 sm:p-4 rounded-xl bg-primary-container text-on-primary shadow-xs flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-on-primary border-t-transparent animate-spin shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold">Requesting your location permissions…</p>
                    <p className="text-xs text-on-primary-container">
                      Please confirm the location prompt in your browser to detect nearby chemists.
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* Search, Geolocation & Radius Controls Toolbar */}
            <section className="bg-surface-container-lowest p-3 sm:p-4 rounded-xl shadow-sm space-y-3 border border-surface-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                {/* Search Input */}
                <div className="lg:col-span-6 relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px] pointer-events-none">
                    search
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter area, landmark, city or 6-digit PIN code"
                    className="w-full h-11 pl-10 pr-9 rounded-lg bg-surface text-on-surface placeholder:text-on-surface-variant/60 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary border border-outline-variant/30"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 p-1 text-on-surface-variant hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[18px]">cancel</span>
                    </button>
                  )}
                </div>

                {/* GPS Action Button */}
                <div className="lg:col-span-3">
                  <button
                    type="button"
                    onClick={handleGpsClick}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors border border-outline-variant/30"
                  >
                    <span className="material-symbols-outlined text-[18px]">my_location</span>
                    <span className="truncate">Use GPS Location</span>
                  </button>
                </div>

                {/* Radius Dropdown */}
                <div className="lg:col-span-3 relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[18px] pointer-events-none">
                    radar
                  </span>
                  <select
                    value={radiusKm}
                    onChange={(e) => setRadiusKm(e.target.value)}
                    className="w-full h-11 pl-10 pr-8 rounded-lg bg-surface text-on-surface text-xs sm:text-sm font-semibold border border-outline-variant/30 appearance-none focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="3">Within 3 km</option>
                    <option value="5">Within 5 km (Standard)</option>
                    <option value="10">Within 10 km (Expanded)</option>
                    <option value="15">Within 15 km (Greater City)</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2.5 text-on-surface-variant text-[20px] pointer-events-none">
                    arrow_drop_down
                  </span>
                </div>
              </div>

              {/* Taxonomy Filter Chips & Layout Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-surface-container">
                <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("all")}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeFilter === "all"
                        ? "bg-primary text-on-primary"
                        : "bg-surface text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span>All Pharmacies</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-surface-container text-on-surface-variant">
                      8
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFilter("jan-aushadhi")}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeFilter === "jan-aushadhi"
                        ? "bg-primary text-on-primary"
                        : "bg-surface text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px] text-secondary">shield</span>
                    <span>PM Jan Aushadhi</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-surface-container text-on-surface-variant">
                      2
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFilter("24x7")}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeFilter === "24x7"
                        ? "bg-primary text-on-primary"
                        : "bg-surface text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px] text-secondary">schedule</span>
                    <span>24x7 Open</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-surface-container text-on-surface-variant">
                      2
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFilter("stocked")}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeFilter === "stocked"
                        ? "bg-primary text-on-primary"
                        : "bg-surface text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px] text-primary">inventory</span>
                    <span>Stock-Updated (&lt;2h)</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-surface-container text-on-surface-variant">
                      5
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFilter("verified-phone")}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      activeFilter === "verified-phone"
                        ? "bg-primary text-on-primary"
                        : "bg-surface text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">call</span>
                    <span>Verified Phone</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-surface-container text-on-surface-variant">
                      7
                    </span>
                  </button>
                </div>

                {/* View Switcher (Split vs List vs Map) */}
                <div className="flex items-center gap-1 bg-surface-container p-0.5 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode("split")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-all ${
                      viewMode === "split"
                        ? "bg-surface-container-lowest text-primary shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">view_agenda</span>
                    <span className="hidden sm:inline">Split</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-all ${
                      viewMode === "list"
                        ? "bg-surface-container-lowest text-primary shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">view_list</span>
                    <span>List</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("map")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-all ${
                      viewMode === "map"
                        ? "bg-surface-container-lowest text-primary shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">map</span>
                    <span>Map</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Main Discovery Stage: Split View Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT COLUMN: Pharmacy Listings Pane (approx 58% -> 7 cols) */}
              {(viewMode === "split" || viewMode === "list") && (
                <section
                  className={`space-y-3.5 order-2 lg:order-1 ${
                    viewMode === "list" ? "lg:col-span-12" : "lg:col-span-7"
                  }`}
                >
                  {/* Summary Bar */}
                  <div className="flex items-center justify-between px-1 text-xs text-on-surface-variant">
                    <div>
                      Showing{" "}
                      <strong className="text-on-surface font-semibold">
                        {filteredPharmacies.length} verified pharmacies
                      </strong>{" "}
                      within {radiusKm} km of Koramangala (560034)
                    </div>
                    <div className="flex items-center gap-1 text-secondary font-medium">
                      <span className="material-symbols-outlined text-[16px]">sync</span>
                      <span>Live inventory sync</span>
                    </div>
                  </div>

                  {/* Loading Skeleton (State 6) */}
                  {qaState === "skeleton" && (
                    <div className="space-y-3.5 animate-pulse">
                      <div className="bg-surface-container-lowest p-4 sm:p-5 rounded-xl space-y-2.5 shadow-sm border border-surface-container">
                        <div className="h-4 bg-surface-container rounded w-1/3" />
                        <div className="h-6 bg-surface-container rounded w-2/3" />
                        <div className="h-4 bg-surface-container rounded w-1/2" />
                        <div className="h-12 bg-surface-container rounded w-full mt-2" />
                      </div>
                      <div className="bg-surface-container-lowest p-4 sm:p-5 rounded-xl space-y-2.5 shadow-sm border border-surface-container">
                        <div className="h-4 bg-surface-container rounded w-1/4" />
                        <div className="h-6 bg-surface-container rounded w-3/4" />
                        <div className="h-4 bg-surface-container rounded w-1/3" />
                        <div className="h-12 bg-surface-container rounded w-full mt-2" />
                      </div>
                    </div>
                  )}

                  {/* Empty State: No Pharmacies (State 4) */}
                  {qaState === "empty" && (
                    <div className="bg-surface-container-lowest p-8 sm:p-12 rounded-xl text-center space-y-3 shadow-sm border border-surface-container">
                      <div className="w-16 h-16 rounded-full bg-surface-container-high mx-auto flex items-center justify-center text-on-surface-variant">
                        <span className="material-symbols-outlined text-[32px]">article_shortcut</span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-on-surface">No chemists found in this radius</h2>
                      <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                        We haven&apos;t indexed participating chemist stores within {radiusKm} km of this specific pin code yet. Try expanding the search radius to 10 km or search near Jayanagar / HSR Layout.
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setRadiusKm("10");
                            setQaState("active");
                          }}
                          className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-xs sm:text-sm font-semibold shadow-sm"
                        >
                          Expand Radius to 10 km
                        </button>
                      </div>
                    </div>
                  )}

                  {/* State 5: No Stock Offers Reported */}
                  {qaState === "no-offers" && (
                    <div className="bg-surface-container-lowest p-8 sm:p-12 rounded-xl text-center space-y-3 shadow-sm border border-surface-container">
                      <div className="w-14 h-14 rounded-full bg-tertiary-container/20 text-tertiary mx-auto flex items-center justify-center">
                        <span className="material-symbols-outlined text-[30px]">receipt_long</span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-on-surface">No recent medicine stocks reported</h2>
                      <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                        Pharmacies are active in this locality, but no crowdsourced or chemist POS updates were recorded in the past 24 hours. Call stores directly to check specific formulations.
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setQaState("active")}
                          className="px-4 py-2 rounded-lg bg-surface-container text-primary font-semibold text-xs"
                        >
                          Reset Filter View
                        </button>
                      </div>
                    </div>
                  )}

                  {/* REAL CARDS CONTAINER (Active State 1) */}
                  {qaState !== "skeleton" && qaState !== "empty" && qaState !== "no-offers" && (
                    <div className="space-y-3.5">
                      {filteredPharmacies.map((pharmacy) => {
                        const isSelected = selectedPharmacyId === pharmacy.id;
                        return (
                          <article
                            key={pharmacy.id}
                            onClick={() => setSelectedPharmacyId(pharmacy.id)}
                            className={`bg-surface-container-lowest p-4 sm:p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group border cursor-pointer ${
                              isSelected
                                ? "border-primary ring-2 ring-primary/20"
                                : "border-surface-container"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              {/* Pin Number Badge */}
                              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                                {pharmacy.pinNumber}
                              </div>

                              {/* Main Details */}
                              <div className="flex-1 space-y-2 min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                      pharmacy.typeCategory === "jan-aushadhi"
                                        ? "bg-secondary text-on-secondary"
                                        : "bg-surface-container-high text-on-surface"
                                    }`}
                                  >
                                    {pharmacy.typeTag}
                                  </span>
                                  {pharmacy.is24x7 && (
                                    <span className="px-2 py-0.5 rounded text-[11px] bg-secondary/15 text-secondary font-semibold flex items-center gap-1">
                                      <span className="material-symbols-outlined text-[13px]">lock_clock</span>
                                      <span>24x7 Emergency Service</span>
                                    </span>
                                  )}
                                  <span className="px-2 py-0.5 rounded text-[11px] bg-surface-container text-on-surface-variant font-mono">
                                    {pharmacy.licenseBadge}
                                  </span>
                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                                  <h2 className="text-base sm:text-lg font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors">
                                    <Link href={`/pharmacies/${pharmacy.id}`}>{pharmacy.name}</Link>
                                  </h2>
                                  <span className="text-xs font-bold text-secondary shrink-0">
                                    {pharmacy.distanceKm} km away
                                  </span>
                                </div>

                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                  {pharmacy.address}
                                </p>

                                {/* Timings & Phone Status */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs text-on-surface">
                                  <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[16px] text-secondary">
                                      schedule
                                    </span>
                                    <span>
                                      Open today: <strong>{pharmacy.timings}</strong>
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[16px] text-secondary">
                                      verified
                                    </span>
                                    <span>{pharmacy.phoneLabel}</span>
                                  </div>
                                </div>

                                {/* Stock Report Pill Box */}
                                <div className="p-2 sm:p-2.5 rounded-lg bg-surface-container-low text-on-surface-variant text-xs space-y-1 border border-surface-container">
                                  <div className="flex items-center justify-between text-[11px]">
                                    <span
                                      className={`font-semibold flex items-center gap-1 ${
                                        pharmacy.stockFresh ? "text-secondary" : "text-outline"
                                      }`}
                                    >
                                      <span
                                        className={`w-2 h-2 rounded-full ${
                                          pharmacy.stockFresh ? "bg-secondary" : "bg-outline"
                                        }`}
                                      />
                                      <span>{pharmacy.stockUpdatedText}</span>
                                    </span>
                                    {pharmacy.savingsTag && (
                                      <span className="text-primary font-bold">{pharmacy.savingsTag}</span>
                                    )}
                                  </div>
                                  <div className="text-[11px] sm:text-xs truncate">
                                    {pharmacy.hasOutdatedWarning ? (
                                      <span className="text-error font-medium flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[14px]">info</span>
                                        <span>{pharmacy.reportedStockSnippets}</span>
                                      </span>
                                    ) : (
                                      <span>
                                        <strong className="text-on-surface">Reported Stock: </strong>
                                        {pharmacy.reportedStockSnippets}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap items-center gap-2 pt-2">
                                  <a
                                    href={`tel:${pharmacy.phone.replace(/[^+\d]/g, "")}`}
                                    className="h-9 px-3.5 rounded-lg bg-secondary hover:bg-secondary/90 text-on-secondary text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">call</span>
                                    <span>
                                      {pharmacy.typeCategory === "jan-aushadhi"
                                        ? "Call Kendra"
                                        : pharmacy.hasOutdatedWarning
                                        ? "Call to Confirm"
                                        : "Call Store"}
                                    </span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      alert(`Opening directions to ${pharmacy.name}...`);
                                    }}
                                    className="h-9 px-3.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-on-surface text-xs font-semibold flex items-center gap-1.5 transition-colors"
                                  >
                                    <span className="material-symbols-outlined text-[16px] text-primary">
                                      directions
                                    </span>
                                    <span>Get Directions</span>
                                  </button>
                                  <Link
                                    href={`/pharmacies/${pharmacy.id}`}
                                    className="h-9 px-3 rounded-lg text-primary hover:bg-surface-container-high text-xs font-semibold ml-auto flex items-center gap-1"
                                  >
                                    <span>
                                      {pharmacy.typeCategory === "jan-aushadhi"
                                        ? "View Kendra Inventory"
                                        : "Details"}
                                    </span>
                                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}

                  {/* Pagination / Load More */}
                  {qaState !== "skeleton" && qaState !== "empty" && qaState !== "no-offers" && (
                    <div className="p-4 bg-surface-container-lowest rounded-xl flex items-center justify-between text-xs shadow-sm border border-surface-container">
                      <span className="text-on-surface-variant">Showing 5 of 8 matching chemist locations</span>
                      <button
                        type="button"
                        onClick={() => alert("Showing all 8 indexed stores across Koramangala.")}
                        className="px-3.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary font-semibold transition-colors"
                      >
                        Load Remaining 3 Pharmacies
                      </button>
                    </div>
                  )}
                </section>
              )}

              {/* RIGHT COLUMN: Sticky OpenStreetMap Stage (approx 42% -> 5 cols) */}
              {(viewMode === "split" || viewMode === "map") && (
                <section
                  className={`order-1 lg:order-2 ${
                    viewMode === "map" ? "lg:col-span-12" : "lg:col-span-5 lg:sticky lg:top-24"
                  }`}
                  id="pharmacy-map-pane"
                >
                  <div
                    className="relative w-full h-[380px] sm:h-[460px] lg:h-[620px] rounded-2xl overflow-hidden shadow-md bg-surface-container-high border border-surface-container"
                    id="map-canvas-container"
                  >
                    {/* State 7: Offline OSM Tiles Container */}
                    {qaState === "map-fail" ? (
                      <div className="absolute inset-0 bg-surface-container z-20 flex flex-col items-center justify-center p-6 text-center space-y-3">
                        <span className="material-symbols-outlined text-[48px] text-on-surface-variant">
                          cloud_off
                        </span>
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-on-surface">Offline Map Mode</h3>
                          <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
                            OpenStreetMap tile server is temporarily unreachable. Coordinates and directions links remain fully functional.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setQaState("active")}
                          className="px-4 py-2 rounded-lg bg-primary text-on-primary font-semibold text-xs shadow-sm"
                        >
                          Retry Connection
                        </button>
                      </div>
                    ) : (
                      <>
                        {/* Map Background SVG Tiles */}
                        <div className="absolute inset-0 bg-[#e5ece8] overflow-hidden">
                          <svg className="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                              <pattern id="grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#005149" strokeWidth="0.8" />
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                            {/* Road Arteries */}
                            <path d="M -50 180 Q 220 140 550 320" stroke="#ffffff" strokeWidth="10" fill="none" />
                            <path d="M 140 -40 L 220 620" stroke="#ffffff" strokeWidth="8" fill="none" />
                            <path d="M 320 -20 Q 340 300 480 620" stroke="#ffffff" strokeWidth="9" fill="none" />
                          </svg>

                          {/* User Location Pulse Center Pin */}
                          <div
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 pointer-events-none"
                            style={{ top: "50%", left: "48%" }}
                          >
                            <div className="relative flex items-center justify-center">
                              <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-primary opacity-40" />
                              <div className="w-5 h-5 rounded-full bg-primary border-2 border-white shadow-md flex items-center justify-center text-white">
                                <div className="w-2 h-2 rounded-full bg-white" />
                              </div>
                            </div>
                            <span className="mt-1 px-2 py-0.5 rounded bg-surface-container-lowest/95 backdrop-blur-sm text-[10px] font-bold text-primary shadow-xs">
                              You (Koramangala)
                            </span>
                          </div>

                          {/* Pharmacy Map Pins */}
                          {filteredPharmacies.map((pharmacy) => {
                            const isSelected = selectedPharmacyId === pharmacy.id;
                            return (
                              <div
                                key={pharmacy.id}
                                onClick={() => setSelectedPharmacyId(pharmacy.id)}
                                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                                style={{ top: pharmacy.mapTop, left: pharmacy.mapLeft }}
                              >
                                <div
                                  className={`w-7 h-7 rounded-full shadow-md flex items-center justify-center font-bold text-xs transition-transform transform group-hover:scale-125 ${
                                    isSelected
                                      ? "bg-primary text-on-primary ring-2 ring-white scale-110"
                                      : pharmacy.typeCategory === "jan-aushadhi"
                                      ? "bg-secondary text-on-secondary"
                                      : "bg-surface-container-lowest text-primary border border-primary/40"
                                  }`}
                                >
                                  {pharmacy.pinNumber}
                                </div>
                                <span
                                  className={`mt-1 px-1.5 py-0.2 rounded text-[9px] font-bold shadow-xs whitespace-nowrap block max-w-[100px] truncate ${
                                    isSelected
                                      ? "bg-primary text-on-primary"
                                      : "bg-surface-container-lowest/90 text-on-surface"
                                  }`}
                                >
                                  {pharmacy.name.split("-")[0].replace("Pradhan Mantri ", "")}
                                </span>
                              </div>
                            );
                          })}

                          {/* Floating Active Pharmacy Summary Card */}
                          {selectedPharmacy && (
                            <div className="absolute bottom-3 left-3 right-3 bg-surface-container-lowest/95 backdrop-blur-sm p-3.5 rounded-xl shadow-lg border border-surface-container z-30">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <span
                                    className={`text-[10px] font-bold px-1.5 py-0.2 rounded uppercase ${
                                      selectedPharmacy.typeCategory === "jan-aushadhi"
                                        ? "bg-secondary text-on-secondary"
                                        : "bg-surface-container text-on-surface-variant"
                                    }`}
                                  >
                                    {selectedPharmacy.typeTag}
                                  </span>
                                  <h4 className="text-sm font-bold text-on-surface mt-1 truncate">
                                    {selectedPharmacy.name}
                                  </h4>
                                  <p className="text-xs text-on-surface-variant truncate">
                                    {selectedPharmacy.address}
                                  </p>
                                </div>
                                <span className="text-xs font-bold text-secondary shrink-0">
                                  {selectedPharmacy.distanceKm} km
                                </span>
                              </div>

                              <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-surface-container/60">
                                <a
                                  href={`tel:${selectedPharmacy.phone.replace(/[^+\d]/g, "")}`}
                                  className="px-3 py-1 bg-primary text-on-primary rounded text-xs font-semibold flex items-center gap-1 shadow-xs"
                                >
                                  <span className="material-symbols-outlined text-[14px]">call</span>
                                  <span>Call</span>
                                </a>
                                <Link
                                  href={`/pharmacies/${selectedPharmacy.id}`}
                                  className="text-xs text-primary font-bold hover:underline flex items-center gap-0.5"
                                >
                                  <span>Open Full Details</span>
                                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                </Link>
                              </div>
                            </div>
                          )}

                          {/* Map Control Buttons */}
                          <div className="absolute top-3 right-3 flex flex-col gap-1 z-20">
                            <button
                              type="button"
                              onClick={() => alert("Zoom in simulation")}
                              className="w-8 h-8 rounded-lg bg-surface-container-lowest text-on-surface shadow-md flex items-center justify-center font-bold text-sm hover:bg-surface-container"
                              title="Zoom in"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => alert("Zoom out simulation")}
                              className="w-8 h-8 rounded-lg bg-surface-container-lowest text-on-surface shadow-md flex items-center justify-center font-bold text-sm hover:bg-surface-container"
                              title="Zoom out"
                            >
                              −
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
