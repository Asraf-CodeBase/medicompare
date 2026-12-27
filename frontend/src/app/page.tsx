"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [locality, setLocality] = useState("Bengaluru, 560034");
  const [isGpsDetecting, setIsGpsDetecting] = useState(false);
  const [hasInputError, setHasInputError] = useState(false);

  const quickChips = [
    "Paracetamol 650mg",
    "Azithromycin 500mg",
    "Pantoprazole 40mg",
    "Metformin 500mg",
    "Montelukast 10mg",
  ];

  const handleChipClick = (medName: string) => {
    setSearchQuery(medName);
    setHasInputError(false);
  };

  const handleGpsDetect = () => {
    setIsGpsDetecting(true);
    setLocality("Detecting GPS...");
    setTimeout(() => {
      setIsGpsDetecting(false);
      setLocality("Indiranagar, 560038");
    }, 600);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      setHasInputError(true);
      setTimeout(() => {
        setHasInputError(false);
      }, 1400);
      return;
    }
    router.push(`/search?q=${encodeURIComponent(query)}&locality=${encodeURIComponent(locality)}`);
  };

  return (
    <>
      <Header currentLocality={locality} onEditLocality={handleGpsDetect} />

      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* SECTION 1: HERO & CORE SEARCH DISCOVERY */}
          <section className="w-full relative overflow-hidden bg-surface py-space-xl lg:py-24">
            {/* Architectural dot background accents */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#116b61_0.75px,transparent_0.75px)] [background-size:24px_24px]"
              aria-hidden="true"
            />

            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop relative z-10">
              <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
                {/* Regulatory & Context Pre-badge */}
                <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-surface-container-high text-primary mb-space-md shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    verified_user
                  </span>
                  <span className="font-label-md text-label-md tracking-tight font-semibold">
                    Civic Health Directory • Pan-India Medicine Discovery
                  </span>
                </div>

                {/* Headline & Value Proposition */}
                <h1 className="font-display-lg text-display-lg md:text-[48px] md:leading-[56px] text-on-surface tracking-tight font-extrabold max-w-3xl">
                  Compare medicine prices. Find nearby pharmacies.
                </h1>

                <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl leading-relaxed">
                  Compare reported prices for matching medicines and check participating
                  licensed pharmacies and Jan Aushadhi Kendras near you.
                </p>

                {/* Search Bar Core Component */}
                <div className="w-full mt-space-xl bg-surface-container-lowest p-space-sm md:p-space-md rounded-xl shadow-md flex flex-col gap-space-sm">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex flex-col lg:flex-row items-stretch gap-space-sm"
                    id="medicineSearchForm"
                  >
                    {/* Medicine Input */}
                    <div
                      className={`flex-1 relative flex items-center bg-surface-container-low rounded-lg transition-all ${
                        hasInputError
                          ? "ring-2 ring-error bg-surface-container-lowest"
                          : "focus-within:ring-2 focus-within:ring-primary focus-within:bg-surface-container-lowest"
                      }`}
                    >
                      <span className="material-symbols-outlined text-outline ml-space-md text-[22px]">
                        search
                      </span>
                      <input
                        id="medicineInput"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          if (hasInputError) setHasInputError(false);
                        }}
                        aria-label="Search medicine name or brand"
                        placeholder="Search medicine name or brand (e.g., Paracetamol 650mg, Telmisartan 40mg)"
                        className="w-full bg-transparent px-space-md py-3.5 text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none"
                      />
                      {searchQuery.length > 0 && (
                        <button
                          type="button"
                          aria-label="Clear input"
                          onClick={() => setSearchQuery("")}
                          className="pr-space-md text-outline hover:text-on-surface"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            close
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Locality Selector */}
                    <div className="w-full lg:w-72 relative flex items-center justify-between bg-surface-container-low rounded-lg px-space-md py-2.5 focus-within:ring-2 focus-within:ring-primary focus-within:bg-surface-container-lowest transition-all">
                      <div className="flex items-center gap-space-xs text-left min-w-0">
                        <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                          location_on
                        </span>
                        <div className="truncate">
                          <span className="block font-label-sm text-label-sm text-outline">
                            Selected Locality
                          </span>
                          <span className="block font-label-lg text-label-lg text-on-surface truncate">
                            {locality}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        id="gpsDetectBtn"
                        title="Detect current location"
                        aria-label="Use current location"
                        onClick={handleGpsDetect}
                        className={`p-1.5 rounded-full hover:bg-surface-container-high text-primary shrink-0 transition-colors ${
                          isGpsDetecting ? "animate-spin" : ""
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          my_location
                        </span>
                      </button>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full lg:w-auto px-space-xl py-3.5 bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-bold rounded-lg shadow-sm flex items-center justify-center gap-space-xs transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        search
                      </span>
                      <span>Compare Prices</span>
                    </button>
                  </form>

                  {/* Quick Discovery Chips */}
                  <div className="pt-space-xs flex flex-wrap items-center gap-space-xs text-left">
                    <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold mr-space-xs">
                      Frequently Compared:
                    </span>
                    {quickChips.map((med) => (
                      <button
                        key={med}
                        type="button"
                        onClick={() => handleChipClick(med)}
                        className={`px-space-md py-1 font-label-md text-label-md rounded-full transition-colors cursor-pointer ${
                          searchQuery === med
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container hover:bg-primary hover:text-on-primary text-on-surface-variant"
                        }`}
                      >
                        {med}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trust & Compliance Micro-copy */}
                <div className="mt-space-md flex flex-wrap items-center justify-center gap-y-2 gap-x-space-md text-outline font-label-md text-label-md">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Free public access</span>
                  </div>
                  <span className="hidden sm:inline opacity-40">•</span>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      lock_open
                    </span>
                    <span>No sign-in required to search</span>
                  </div>
                  <span className="hidden sm:inline opacity-40">•</span>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      storefront
                    </span>
                    <span>Prices reported by licensed pharmacies</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: LIVE DISCOVERY PREVIEW / PRICE SNAPSHOT */}
          <section className="w-full bg-surface-container-low py-space-xl">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg gap-space-sm">
                <div>
                  <div className="flex items-center gap-space-xs text-primary font-label-md text-label-md font-semibold mb-1">
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    <span>LIVE LOCAL VERIFICATION</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    Recent Locality Price Discoveries
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Real pricing submissions captured in Koramangala &amp; Indiranagar within
                    the last 12 hours.
                  </p>
                </div>
                <div className="flex items-center gap-space-xs text-outline font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  <span>Prices include applicable GST</span>
                </div>
              </div>

              {/* Price Comparison Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop">
                {/* Card 1: Dolo / Paracetamol */}
                <article className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                      <div>
                        <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">
                          Salt: Paracetamol 650mg
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
                          Dolo 650 Tablet
                        </h3>
                        <p className="font-body-sm text-body-sm text-outline">
                          Strip of 15 Tablets • Micro Labs Ltd
                        </p>
                      </div>
                      <span className="px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold shrink-0">
                        In Stock
                      </span>
                    </div>

                    {/* Pharmacy details */}
                    <div className="bg-surface-container-low p-space-sm rounded-lg mb-space-md">
                      <div className="flex items-center justify-between text-on-surface">
                        <span className="font-label-md text-label-md font-semibold">
                          Apollo Pharmacy
                        </span>
                        <span className="font-label-sm text-label-sm text-outline">
                          0.4 km away
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        5th Block, Koramangala
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-secondary mt-1">
                        <span className="material-symbols-outlined text-[14px]">
                          schedule
                        </span>
                        <span>Verified 1 hr ago by chemist</span>
                      </div>
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="flex items-baseline justify-between py-space-xs">
                      <div>
                        <span className="font-label-sm text-label-sm text-outline line-through">
                          MRP ₹34.15
                        </span>
                        <div className="font-price-hero text-price-hero text-on-surface font-extrabold">
                          ₹30.50
                        </div>
                      </div>
                      <span className="text-secondary font-label-lg text-label-lg font-bold">
                        11% Below MRP
                      </span>
                    </div>
                  </div>

                  <div className="mt-space-md pt-space-sm flex items-center gap-space-sm">
                    <a
                      href="tel:+918025530111"
                      className="flex-1 py-2.5 px-space-md bg-secondary text-on-secondary font-label-md text-label-md font-semibold rounded-lg flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
                    >
                      <span className="material-symbols-outlined text-[16px]">call</span>
                      <span>Call Chemist</span>
                    </a>
                    <button
                      type="button"
                      title="View Directions"
                      className="p-2.5 bg-surface-container hover:bg-surface-container-high rounded-lg text-primary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        directions
                      </span>
                    </button>
                  </div>
                </article>

                {/* Card 2: Telmisartan Generic (Jan Aushadhi) */}
                <article className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                      <div>
                        <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">
                          Salt: Telmisartan 40mg
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
                          Telmisartan 40mg (BPPI)
                        </h3>
                        <p className="font-body-sm text-body-sm text-outline">
                          Strip of 10 Tablets • Pradhan Mantri Jan Aushadhi
                        </p>
                      </div>
                      <span className="px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold shrink-0">
                        In Stock
                      </span>
                    </div>

                    <div className="bg-surface-container-low p-space-sm rounded-lg mb-space-md">
                      <div className="flex items-center justify-between text-on-surface">
                        <span className="font-label-md text-label-md font-semibold">
                          Jan Aushadhi Kendra #412
                        </span>
                        <span className="font-label-sm text-label-sm text-outline">
                          1.2 km away
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Near Sony World Signal, 4th Block
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-secondary mt-1">
                        <span className="material-symbols-outlined text-[14px]">
                          schedule
                        </span>
                        <span>Verified 3 hrs ago</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between py-space-xs">
                      <div>
                        <span className="font-label-sm text-label-sm text-outline line-through">
                          Brand MRP ₹110.00
                        </span>
                        <div className="font-price-hero text-price-hero text-on-surface font-extrabold">
                          ₹14.00
                        </div>
                      </div>
                      <span className="text-secondary font-label-lg text-label-lg font-bold">
                        87% Savings
                      </span>
                    </div>
                  </div>

                  <div className="mt-space-md pt-space-sm flex items-center gap-space-sm">
                    <a
                      href="tel:+918025530222"
                      className="flex-1 py-2.5 px-space-md bg-secondary text-on-secondary font-label-md text-label-md font-semibold rounded-lg flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
                    >
                      <span className="material-symbols-outlined text-[16px]">call</span>
                      <span>Call Chemist</span>
                    </a>
                    <button
                      type="button"
                      title="View Directions"
                      className="p-2.5 bg-surface-container hover:bg-surface-container-high rounded-lg text-primary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        directions
                      </span>
                    </button>
                  </div>
                </article>

                {/* Card 3: Pantocid / Pantoprazole */}
                <article className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                      <div>
                        <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">
                          Salt: Pantoprazole 40mg
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
                          Pantocid 40 Tablet
                        </h3>
                        <p className="font-body-sm text-body-sm text-outline">
                          Strip of 15 Tablets • Sun Pharma
                        </p>
                      </div>
                      <span className="px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold shrink-0">
                        In Stock
                      </span>
                    </div>

                    <div className="bg-surface-container-low p-space-sm rounded-lg mb-space-md">
                      <div className="flex items-center justify-between text-on-surface">
                        <span className="font-label-md text-label-md font-semibold">
                          MedPlus Pharmacy
                        </span>
                        <span className="font-label-sm text-label-sm text-outline">
                          0.8 km away
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Near BDA Complex, 7th Block
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-secondary mt-1">
                        <span className="material-symbols-outlined text-[14px]">
                          schedule
                        </span>
                        <span>Verified 45 mins ago</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between py-space-xs">
                      <div>
                        <span className="font-label-sm text-label-sm text-outline line-through">
                          MRP ₹168.00
                        </span>
                        <div className="font-price-hero text-price-hero text-on-surface font-extrabold">
                          ₹142.80
                        </div>
                      </div>
                      <span className="text-secondary font-label-lg text-label-lg font-bold">
                        15% Savings
                      </span>
                    </div>
                  </div>

                  <div className="mt-space-md pt-space-sm flex items-center gap-space-sm">
                    <a
                      href="tel:+918025530333"
                      className="flex-1 py-2.5 px-space-md bg-secondary text-on-secondary font-label-md text-label-md font-semibold rounded-lg flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
                    >
                      <span className="material-symbols-outlined text-[16px]">call</span>
                      <span>Call Chemist</span>
                    </a>
                    <button
                      type="button"
                      title="View Directions"
                      className="p-2.5 bg-surface-container hover:bg-surface-container-high rounded-lg text-primary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        directions
                      </span>
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* SECTION 3: HOW IT WORKS */}
          <section className="w-full bg-surface py-space-xl lg:py-24">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
              <div className="max-w-3xl mb-space-xl">
                <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">
                  Simple, Verified Process
                </span>
                <h2 className="font-display-lg text-display-lg text-on-surface font-bold tracking-tight mt-1">
                  How MediCompare Works
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs">
                  A transparent price discovery directory for prescription and OTC medicines
                  across neighbourhood retail outlets.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop">
                {/* Step 1 */}
                <article className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary font-headline-md font-bold mb-space-md">
                      01
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      Search Your Exact Medicine
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Enter the brand or active salt name. Specify strength (mg/mcg),
                      formulation (tablet, capsule, syrup), and strip size for an exact price match.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
                    <span className="material-symbols-outlined text-[18px]">
                      format_list_bulleted
                    </span>
                    <span>Filters for generic equivalents</span>
                  </div>
                </article>

                {/* Step 2 */}
                <article className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary font-headline-md font-bold mb-space-md">
                      02
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      Review Reported Pharmacy Prices
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Compare reported retail discounts and ceiling prices from verified
                      independent chemists, chain pharmacies, and subsidized Jan Aushadhi
                      outlets in your pin code.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
                    <span className="material-symbols-outlined text-[18px]">
                      currency_rupee
                    </span>
                    <span>Unbiased MRP vs. Net cost</span>
                  </div>
                </article>

                {/* Step 3 */}
                <article className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary font-headline-md font-bold mb-space-md">
                      03
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      Verify &amp; Purchase Locally
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Check the listing timestamp, view verified chemist phone numbers and
                      physical store hours, and confirm stock availability directly before making
                      your visit.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-sm flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
                    <span className="material-symbols-outlined text-[18px]">
                      call_quality
                    </span>
                    <span>Direct chemist phone line</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* SECTION 4: CLINICAL SEARCH GUIDANCE */}
          <section className="w-full bg-surface-container-low py-space-xl lg:py-24">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
              <div className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Left Info Column */}
                  <div className="lg:col-span-5 p-space-lg lg:p-space-xl bg-surface-container flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-tertiary-container font-label-md text-label-md font-bold mb-space-xs">
                        <span className="material-symbols-outlined text-[18px]">
                          medical_services
                        </span>
                        <span>CLINICAL PRICING GUIDANCE</span>
                      </div>
                      <h2 className="font-headline-lg text-headline-lg text-on-surface font-extrabold tracking-tight">
                        Why Salt, Formulation &amp; Pack Size Matter
                      </h2>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                        Small variations in dosage notation or delivery mechanisms can cause
                        drastic price and therapeutic disparities. Review these critical
                        parameters before evaluating costs.
                      </p>
                    </div>

                    {/* Prescription Reminder Callout */}
                    <div className="mt-space-xl bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
                      <div className="flex items-start gap-space-sm">
                        <span className="material-symbols-outlined text-tertiary text-[20px] shrink-0 mt-0.5">
                          prescriptions
                        </span>
                        <div>
                          <h4 className="font-label-lg text-label-lg font-bold text-on-surface">
                            Doctor&apos;s Prescription Rule
                          </h4>
                          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                            Always confirm the active compound, release profile, and dosage
                            strength strictly as prescribed on your doctor&apos;s official script.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Structured Matrix Column */}
                  <div className="lg:col-span-7 p-space-lg lg:p-space-xl flex flex-col justify-between gap-space-lg">
                    <div className="space-y-space-md">
                      {/* Item 1 */}
                      <div className="bg-surface p-space-md rounded-lg shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-label-lg text-label-lg text-on-surface font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[18px]">
                              science
                            </span>
                            Active Chemical (Salt) vs. Proprietary Brand
                          </span>
                          <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">
                            Equivalence
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                          <strong>Paracetamol</strong> is the active clinical salt.{" "}
                          <strong>Dolo-650</strong>, <strong>Calpol-650</strong>, and{" "}
                          <strong>P-650</strong> are brand trademarks. While the active ingredient
                          is identical, retail brand prices often vary based on manufacturer
                          branding.
                        </p>
                      </div>

                      {/* Item 2 */}
                      <div className="bg-surface p-space-md rounded-lg shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-label-lg text-label-lg text-on-surface font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[18px]">
                              medication
                            </span>
                            Formulation &amp; Release Profile
                          </span>
                          <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">
                            Crucial
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                          A standard <strong>Plain Tablet</strong> differs biochemically from{" "}
                          <strong>Sustained Release (SR)</strong>,{" "}
                          <strong>Controlled Release (CR)</strong>, or{" "}
                          <strong>Dispersible (DT)</strong> formats. These variations affect body
                          absorption and are not interchangeable without physician consent.
                        </p>
                      </div>

                      {/* Item 3 */}
                      <div className="bg-surface p-space-md rounded-lg shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-label-lg text-label-lg text-on-surface font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[18px]">
                              inventory_2
                            </span>
                            Pack &amp; Packaging Units
                          </span>
                          <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">
                            Cost Normalization
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                          Indian pharmaceutical strips are manufactured in packs of 10, 15, or 20
                          units. MediCompare always provides an automated{" "}
                          <strong>Per-Unit (Per Tablet/ml)</strong> breakdown so you never
                          misinterpret strip price differences.
                        </p>
                      </div>
                    </div>

                    {/* Regulatory Note */}
                    <div className="flex items-center gap-space-sm pt-space-xs text-outline font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px] text-tertiary">
                        warning
                      </span>
                      <span>
                        Schedule H / H1 drugs strictly require physical prescription presentation at
                        the counter.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: RESTRAINED TRUST & TRANSPARENCY METRICS */}
          <section className="w-full bg-surface py-space-xl lg:py-24">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
              <div className="text-center max-w-2xl mx-auto mb-space-xl">
                <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">
                  Uncompromising Objectivity
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight mt-1">
                  Transparency &amp; Information Standards
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                  Built according to public healthcare directory principles. We do not operate
                  an online pharmacy or fulfill medical orders.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop">
                {/* Metric 1 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-surface-container-high text-primary flex items-center justify-center mb-space-md">
                      <span className="material-symbols-outlined text-[20px]">
                        history_toggle_off
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      Timestamped Price Reports
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Every listed price reveals the exact time it was submitted or verified by the
                      dispensing chemist. We retire listings that exceed 48 hours without fresh
                      verification.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-sm text-primary font-label-sm text-label-sm font-semibold">
                    Max 48h Listing Freshness Window
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-surface-container-high text-primary flex items-center justify-center mb-space-md">
                      <span className="material-symbols-outlined text-[20px]">
                        verified
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      Stock Confirmation Policy
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      MediCompare does not guarantee inventory hold. Patients are explicitly
                      prompted to initiate a quick phone check with the chemist via direct dial
                      before traveling.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-sm text-primary font-label-sm text-label-sm font-semibold">
                    Mandatory Call-Chemist Guidance
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-surface-container-high text-primary flex items-center justify-center mb-space-md">
                      <span className="material-symbols-outlined text-[20px]">
                        balance
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-xs">
                      Strictly Independent Directory
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      We collect zero sales commissions and accept zero fees to prioritize search
                      rankings. Every certified neighborhood retail chemist holds equal algorithmic
                      priority.
                    </p>
                  </div>
                  <div className="mt-space-md pt-space-sm text-primary font-label-sm text-label-sm font-semibold">
                    Zero Preferred Pharmacy Placement
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 6: PHARMACY PARTNER CALLOUT */}
          <section className="w-full bg-surface-container-low py-space-xl">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
              <div className="bg-surface-container-lowest rounded-xl p-space-lg md:p-space-xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
                  <div className="lg:col-span-8 flex flex-col gap-space-xs">
                    <div className="inline-flex items-center gap-1.5 text-primary font-label-md text-label-md font-bold">
                      <span className="material-symbols-outlined text-[18px]">
                        add_business
                      </span>
                      <span>FOR LICENSED RETAIL CHEMISTS &amp; DRUGGISTS</span>
                    </div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                      Are you a licensed retail pharmacy or chemist?
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
                      List your store on MediCompare to connect with patients in your immediate
                      neighborhood looking for specific medicine availability and honest prices.
                      Registration is free for chemists holding valid Drug Licenses (Form 20/21)
                      under the Drugs &amp; Cosmetics Rules.
                    </p>
                    <div className="flex flex-wrap items-center gap-space-md mt-space-xs text-on-surface font-label-sm text-label-sm">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check
                        </span>
                        Direct customer telephone calls
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check
                        </span>
                        Zero intermediary billing fees
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-secondary text-[16px]">
                          check
                        </span>
                        Verified badge upon license audit
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm items-stretch">
                    <Link
                      href="/for-pharmacies"
                      className="px-space-lg py-3.5 bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-bold rounded-lg text-center shadow-sm transition-colors focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                      Register Pharmacy Store
                    </Link>
                    <Link
                      href="/terms-of-service"
                      className="px-space-lg py-3 bg-surface-container hover:bg-surface-container-high text-primary font-label-lg text-label-lg font-semibold rounded-lg text-center transition-colors"
                    >
                      Listing Guidelines &amp; FAQ
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 7: EDITORIAL STATUTORY HEALTH NOTICE */}
          <section className="w-full bg-surface py-space-lg border-t border-outline-variant/20">
            <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
              <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
                <div className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined text-tertiary text-[20px] shrink-0 mt-0.5">
                    report_problem
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant max-w-4xl leading-relaxed">
                    <strong>Statutory Health Disclaimer:</strong> MediCompare is an independent
                    price discovery platform and does not offer medical advice, diagnosis, or
                    commercial distribution of pharmaceutical products. Consumers must consult a
                    certified medical practitioner prior to starting any therapeutic treatment.
                    Medicines classified under Schedule H, H1, or X require a physical
                    prescription signed by a registered doctor upon physical pharmacy purchase.
                  </p>
                </div>
                <div className="shrink-0">
                  <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                    CDSCO Norms Compliant
                  </span>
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
