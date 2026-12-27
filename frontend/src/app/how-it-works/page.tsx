"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "Can I buy or order medicines directly on MediCompare?",
    answer:
      "No. MediCompare is an informational civic directory, not an online pharmacy. All medicines must be physically purchased and collected from licensed local chemists after verification of a valid doctor's prescription.",
  },
  {
    question: "Are generic medicines from Jan Aushadhi Kendras safe?",
    answer:
      "Yes. Subsidized medicines under the Pradhan Mantri Bharatiya Janaushadhi Pariyojana (PMBJP) scheme contain the exact same active pharmaceutical ingredients (APIs). Each batch is procured from WHO-GMP compliant manufacturers and tested in NABL-accredited national laboratories for therapeutic bioequivalence.",
  },
  {
    question: "Why might the store price differ from what is shown online?",
    answer:
      "While we verify data frequently, pharmaceutical manufacturers periodically revise Maximum Retail Prices (MRP) across new manufacturing batches. Furthermore, some chemists offer special local store discounts. The physical price printed on the pack at the chemist counter is always the official final transaction price.",
  },
  {
    question: "Do I have to grant GPS location access to use the service?",
    answer:
      "No. Your privacy is paramount. You can freely search by typing your neighborhood name, nearby landmark, or 6-digit Indian Postal PIN code (e.g. 560034) without granting device location permissions.",
  },
  {
    question: "Is MediCompare free for patients?",
    answer:
      "Yes, MediCompare is completely free for all citizens, patients, and families across India. We never charge subscription fees, browsing charges, or referral fees.",
  },
];

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-4rem)]">
        <div className="flex flex-col w-full">
          {/* Top Breadcrumb & Indicator */}
          <section className="w-full bg-surface-container-low py-2">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium">
                <Link
                  className="text-primary hover:underline flex items-center gap-1"
                  href="/"
                >
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  Home
                </Link>
                <span className="text-outline-variant font-bold">/</span>
                <span aria-current="page" className="text-on-surface font-semibold">
                  How It Works
                </span>
              </nav>
            </div>
          </section>

          {/* Hero Section */}
          <section className="w-full bg-surface py-8 lg:py-16">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 self-start bg-primary-fixed/40 px-3 py-1.5 rounded-full text-on-primary-fixed">
                <span className="material-symbols-outlined text-[18px] text-primary">verified_user</span>
                <span className="text-[11px] uppercase tracking-wider font-semibold">Civic Health Transparency</span>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-3xl flex flex-col gap-4">
                  <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-on-surface tracking-tight leading-tight">
                    A simpler way to compare medicine prices
                  </h1>
                  <p className="text-base text-on-surface-variant leading-relaxed">
                    MediCompare is a free public directory that helps you check medicine prices across local licensed pharmacies and Pradhan Mantri Jan Aushadhi Kendras before leaving home. No hidden subscriptions, no middlemen, and no online deliveries.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <Link
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-semibold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors"
                    href="/search"
                  >
                    <span className="material-symbols-outlined text-[20px]">search</span>
                    Search medicines
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container text-primary font-semibold text-sm px-6 py-3.5 rounded-xl shadow-xs transition-colors border border-surface-container"
                    href="/nearby-pharmacies"
                  >
                    <span className="material-symbols-outlined text-[20px]">location_on</span>
                    Find nearby pharmacies
                  </Link>
                </div>
              </div>

              {/* Trust Badges Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
                <div className="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-secondary-container text-[22px]">currency_rupee_circle</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-semibold text-on-surface">100% Free Resource</span>
                    <span className="text-xs text-on-surface-variant">Zero hidden convenience fees or paywalls</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-primary-fixed text-[22px]">menu_book</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-semibold text-on-surface">Indian Pharmacopoeia</span>
                    <span className="text-xs text-on-surface-variant">Standardized chemical nomenclature (IP)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-tertiary-fixed text-[22px]">storefront</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-semibold text-on-surface">Local Chemist Focus</span>
                    <span className="text-xs text-on-surface-variant">Direct physical dispensation only</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Photographic Trust Feature: Pharmacist & Community */}
          <section className="w-full bg-surface-container-low py-6">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-md bg-surface-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-64 md:h-80 object-cover"
                  alt="An experienced Indian pharmacist in a clean white coat standing behind a neighborhood pharmacy dispensary counter in Bangalore, carefully reading a doctor prescription for an elderly couple with neatly arranged medicine shelves in warm natural lighting."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM-5TJMKkfyH09IWBqfGjprWFp5nFa78gYTWyIGRege2synwQuLNMF0DVfE8lHXsOz6cQWbxuZdW69Rm6JIoMERoU8_-mhJyScX4DMffbGiVMYG7NJqwtNyyYi7-Co9eSoFTpJK2PWtf3PYWvjOiuBnMMqm57upx0vyUhJzDEggQBq-2bMRl-l1eas0tdYZAGYfNMVmjB9xkCakIw6vFkl3j_dH6Lv_OwoxbnAAdNi"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/40 to-transparent flex flex-col justify-end p-6 md:p-8">
                  <div className="max-w-2xl text-inverse-on-surface flex flex-col gap-1">
                    <span className="text-[11px] uppercase tracking-widest text-primary-fixed font-semibold">Civic Responsibility</span>
                    <h2 className="text-2xl md:text-3xl font-bold">Empowering neighborhood healthcare counters</h2>
                    <p className="text-sm md:text-base text-surface-variant">
                      Every year, Indian households spend an unnecessary 40% to 75% on daily chronic care medicines due to asymmetric pricing. We bridge that gap with open data.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Three Numbered Core Steps */}
          <section className="w-full bg-surface py-8 lg:py-12">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
              <div className="flex flex-col gap-1 text-center max-w-2xl mx-auto">
                <span className="text-xs text-primary font-bold tracking-wider uppercase">Simple User Guide</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">How to use MediCompare in 3 simple steps</h2>
                <p className="text-sm text-on-surface-variant">Designed with high legibility for senior citizens, caregivers, and first-time digital users.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Step 1 */}
                <div className="flex flex-col bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-primary text-on-primary text-sm font-semibold rounded-full">Step 1</span>
                    <span className="material-symbols-outlined text-[32px] text-primary">search_insights</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface mb-2">Search by medicine name or salt</h3>
                  <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                    Type your tablet name (e.g. <strong>Dolo 650</strong>) or generic salt composition (<strong>Paracetamol 650mg</strong>) and enter your locality or 6-digit PIN code.
                  </p>
                  <div className="mt-auto bg-surface-container p-3 rounded-xl flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-[18px]">pin_drop</span>
                    <span className="text-xs font-medium">Auto-matches within 3km to 10km radius</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-primary text-on-primary text-sm font-semibold rounded-full">Step 2</span>
                    <span className="material-symbols-outlined text-[32px] text-primary">compare_arrows</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface mb-2">Compare transparent local prices</h3>
                  <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                    See what nearby licensed retail chemists and government Pradhan Mantri Jan Aushadhi Kendras report for the exact same formulation and strip packaging.
                  </p>
                  <div className="mt-auto bg-surface-container p-3 rounded-xl flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                    <span className="text-xs font-medium">Standardized per-tablet unit pricing</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-primary text-on-primary text-sm font-semibold rounded-full">Step 3</span>
                    <span className="material-symbols-outlined text-[32px] text-primary">directions_walk</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface mb-2">Confirm &amp; visit your local chemist</h3>
                  <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                    Give the chemist a quick call to ensure immediate stock on hand, carry your physical prescription, and pick up your medicines directly at counter price.
                  </p>
                  <div className="mt-auto bg-surface-container p-3 rounded-xl flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-tertiary text-[18px]">call</span>
                    <span className="text-xs font-medium">One-tap direct chemist telephone calling</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Deep-Dive: How Exact Medicine Matching Works */}
          <section className="w-full bg-surface-container-low py-10 lg:py-16">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-primary font-bold tracking-wider uppercase">Clinical Safety Architecture</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">How exact medicine matching works</h2>
                <p className="text-base text-on-surface-variant max-w-3xl">
                  To protect patient health, medicine substitution must adhere to rigorous pharmacological standards. We never merge look-alike dosages or approximate strengths.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Explanations Left Column (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[24px]">scale</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-base font-semibold text-on-surface">1. Active Salt &amp; Strength Precision</h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        We match exact milligrams. For example, 650 mg vs 500 mg tablets are strictly isolated and never grouped together as interchangeable.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[24px]">medication</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-base font-semibold text-on-surface">2. Exact Pharmaceutical Form</h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Tablets, oral suspensions, syrups, topical ointments, and nasal drops are indexed independently. A liquid syrup is never suggested as an alternative to an oral tablet.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[24px]">timelapse</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-base font-semibold text-on-surface">3. Release Mechanism Classification</h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        We strictly isolate Plain / Immediate Release from Sustained Release (SR) or Extended Release (PR/ER/CR) formulations. Substituting these without a doctor&apos;s guidance can lead to dangerous dosage spikes.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[24px]">calculate</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-base font-semibold text-on-surface">4. Unit Price Normalization</h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Pharmaceutical manufacturers sell in strips of 10, 15, or bottles of 100ml. We compute transparent per-tablet and per-ml costs so you compare real economic value.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[24px]">handshake</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-base font-semibold text-on-surface">5. Prescribed Brand vs. PMBJP Generic Choice</h3>
                      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                        We always display the exact branded formulation prescribed by your clinician, while highlighting bioequivalent Jan Aushadhi alternatives so you can consult your doctor with confidence.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Comparison Box Right Column (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20">
                  <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-md border border-surface-container">
                    <div className="flex items-center justify-between pb-3 border-b border-surface-container">
                      <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold">Live Unit Price Normalization</span>
                      <span className="bg-secondary-container text-on-secondary-container px-2.5 py-0.5 rounded text-xs font-bold">68% Savings</span>
                    </div>

                    <div className="flex flex-col gap-4 mt-4">
                      {/* Item 1: Branded */}
                      <div className="bg-surface p-4 rounded-xl border border-surface-container">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs text-primary font-bold">Prescribed Branded</span>
                            <h4 className="text-base font-bold text-on-surface">Dolo 650 Tablet</h4>
                            <p className="text-xs text-on-surface-variant">Paracetamol 650 mg • Immediate Release</p>
                          </div>
                          <span className="text-on-surface-variant text-xs font-medium">Strip of 15</span>
                        </div>
                        <div className="flex items-baseline justify-between mt-3 pt-2 border-t border-surface-container-high">
                          <span className="text-xs text-on-surface-variant">Total Pack MRP: ₹33.60</span>
                          <div className="text-right">
                            <span className="text-base font-extrabold text-on-surface">₹2.24</span>
                            <span className="text-xs text-on-surface-variant"> / tablet</span>
                          </div>
                        </div>
                      </div>

                      {/* Inline Arrow Divider */}
                      <div className="flex items-center justify-center gap-2 text-primary text-xs font-semibold">
                        <span className="material-symbols-outlined text-[18px]">swap_vert</span>
                        <span>Bioequivalent generic formulation</span>
                      </div>

                      {/* Item 2: Jan Aushadhi Generic */}
                      <div className="bg-surface-container-high p-4 rounded-xl border border-secondary/20">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs text-secondary font-bold">PM Jan Aushadhi Kendra</span>
                              <span className="material-symbols-outlined text-[14px] text-secondary">verified</span>
                            </div>
                            <h4 className="text-base font-bold text-on-surface">Paracetamol 650mg</h4>
                            <p className="text-xs text-on-surface-variant">Paracetamol 650 mg • Immediate Release</p>
                          </div>
                          <span className="text-on-surface-variant text-xs font-medium">Strip of 10</span>
                        </div>
                        <div className="flex items-baseline justify-between mt-3 pt-2 border-t border-surface-container">
                          <span className="text-xs text-on-surface-variant">Total Pack MRP: ₹7.00</span>
                          <div className="text-right">
                            <span className="text-lg font-extrabold text-secondary">₹0.70</span>
                            <span className="text-xs text-on-surface-variant"> / tablet</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Clarification Notice */}
                    <div className="mt-4 p-3 bg-surface rounded-lg flex items-start gap-2 border border-surface-container">
                      <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">info</span>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Unit pricing removes confusion between 10-tablet and 15-tablet pack sizes while maintaining strict chemical parity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Reported Price vs Verified Current Availability */}
          <section className="w-full bg-surface py-10 lg:py-16">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
              <div className="text-center max-w-2xl mx-auto flex flex-col gap-1">
                <span className="text-xs text-tertiary font-bold tracking-wider uppercase">Data Integrity Standard</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">Reported price vs. Verified current availability</h2>
                <p className="text-sm text-on-surface-variant">
                  Knowing how we distinguish regulated price listings from rapid retail shelf movement helps you plan store visits without surprises.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Col A: Reported Price */}
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[28px]">price_check</span>
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-primary font-bold">Parameter A</span>
                      <h3 className="text-lg font-bold text-on-surface">Reported Price</h3>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    The selling price last officially reported by the chemist or Jan Aushadhi coordinator, cross-referenced with national regulatory mandates.
                  </p>
                  <div className="flex flex-col gap-2.5 bg-surface-container-low p-4 rounded-xl border border-surface-container">
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">check_circle</span>
                      <p className="text-xs text-on-surface"><strong>DPCO Compliance:</strong> Matches National Pharmaceutical Pricing Authority (NPPA) ceiling caps.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">check_circle</span>
                      <p className="text-xs text-on-surface"><strong>Discount Transparency:</strong> Discloses flat retail concessions (e.g. 10%–20% off branded strips).</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">check_circle</span>
                      <p className="text-xs text-on-surface"><strong>No Surcharges:</strong> Offline counter prices carry zero delivery charges or online handling marks.</p>
                    </div>
                  </div>
                  <div className="mt-auto bg-surface-container p-3 rounded-lg flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[18px]">gavel</span>
                    <span className="text-xs text-on-surface-variant">Enforced under Drugs (Prices Control) Order, 2013</span>
                  </div>
                </div>

                {/* Col B: Verified Stock & Freshness */}
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-[28px]">schedule</span>
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-secondary font-bold">Parameter B</span>
                      <h3 className="text-lg font-bold text-on-surface">Verified Stock &amp; Freshness</h3>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Physical chemist inventory shifts minute-by-minute with walk-in footfall. We provide explicit verification timestamps to guide your journey.
                  </p>
                  <div className="flex flex-col gap-2.5 bg-surface-container-low p-4 rounded-xl border border-surface-container">
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">history_toggle_off</span>
                      <p className="text-xs text-on-surface"><strong>Recent Confirmation:</strong> Look for <em className="text-secondary font-semibold">&quot;Updated 45 mins ago&quot;</em> for high immediate confidence.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-tertiary text-[20px] shrink-0">warning</span>
                      <p className="text-xs text-on-surface"><strong>Stale Indicator (&gt;48 hrs):</strong> Flags <em className="text-tertiary font-semibold">&quot;Availability needs confirmation&quot;</em>. Always telephone first.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px] shrink-0">call</span>
                      <p className="text-xs text-on-surface"><strong>Pre-trip Confirmation:</strong> Tap the phone button directly from the chemist card before traveling long distances.</p>
                    </div>
                  </div>
                  <div className="mt-auto bg-surface-container p-3 rounded-lg flex items-center gap-2">
                    <span className="material-symbols-outlined text-tertiary text-[18px]">verified</span>
                    <span className="text-xs text-on-surface-variant">Stock logs synced via Point-of-Sale or chemist confirmation</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Photographic Trust Feature: Pharmacist Verifying Stock */}
          <section className="w-full bg-surface-container-low py-6">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container">
                <div className="rounded-xl overflow-hidden h-64 md:h-72">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover"
                    alt="Close up shot of a certified Indian pharmacist in a clean medical apron using a barcode scanner to check medication batches and drug license records against a desktop terminal in an organized retail pharmacy in Mumbai."
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4Y8m5SSLFqYyDv_LYkfqtBA8iNkcxXuZbGjLFDykCKAZtGi-TIDNZj6PGc0e0phpK5umo0oIhNxqSt7lQ-15L3ZyUCj_SYGUBIAKfmb39Tr1-jlL7UhW0HlBmHtkGRVCMYqNzUeyXT7Vs_0CCKtpb-B0Jcx4aphYzJsnDItYmLshkihwm6VlFNZSmRC1hu09nQxszEFCWWAcJ2qQZ1xL6AUeWg4vZ-bstVdoVIGHV"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-xs uppercase tracking-wider text-primary font-bold">Strict Licensing Standards</span>
                  <h3 className="text-2xl font-bold text-on-surface">Only licensed retail chemists are cataloged</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Every store on MediCompare has its state Drug Control Administration retail license (Form 20 and Form 21) verified before being listed. We verify physical existence so you never visit an unverified dispenser.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-secondary">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[18px]">verified</span>
                      State FDA License Checks
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[18px]">pin_drop</span>
                      Physical Geo-Verification
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: Transparency Section */}
          <section className="w-full bg-surface py-10 lg:py-16">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
              <div className="max-w-2xl flex flex-col gap-1">
                <span className="text-xs text-primary font-bold tracking-wider uppercase">Operating Ethics</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">How participating pharmacies contribute their information</h2>
                <p className="text-sm text-on-surface-variant">
                  We operate as an uncompromised civic utility with zero commercial conflict of interest.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-3 border border-surface-container">
                  <span className="material-symbols-outlined text-primary text-[32px]">point_of_sale</span>
                  <h3 className="text-lg font-bold text-on-surface">Direct POS &amp; Self-Reporting</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Chemist inventory is fed through three channels: opt-in billing software sync (POS), daily updates by Pradhan Mantri Jan Aushadhi coordinators, and verified pharmacist updates.
                  </p>
                </div>

                <div className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-3 border border-surface-container">
                  <span className="material-symbols-outlined text-secondary text-[32px]">security</span>
                  <h3 className="text-lg font-bold text-on-surface">Statutory Drug Licenses</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Retail chemists must submit valid Form 20 and Form 21 licenses under the Drugs and Cosmetics Act. Expired or unverified counters are removed immediately from public listings.
                  </p>
                </div>

                <div className="bg-surface-container-low p-6 rounded-xl flex flex-col gap-3 border border-surface-container">
                  <span className="material-symbols-outlined text-tertiary text-[32px]">do_not_disturb_on</span>
                  <h3 className="text-lg font-bold text-on-surface">Zero Paid Rankings</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    No pharmacy can buy prominent rank, badge of approval, or top-listing positions. Results are sorted strictly by lowest unit price, closest physical distance, or latest verified stock freshness.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 7: Patient Checklist Section */}
          <section className="w-full bg-surface-container-low py-10 lg:py-16">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
              <div className="flex flex-col gap-1 text-center max-w-2xl mx-auto">
                <span className="text-xs text-primary font-bold tracking-wider uppercase">Practical Advice</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">What to check before visiting a pharmacy</h2>
                <p className="text-sm text-on-surface-variant">
                  Follow these 4 safety precautions to ensure a seamless experience at the dispensing counter.
                </p>
              </div>

              <div className="max-w-3xl mx-auto w-full flex flex-col gap-3">
                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-semibold text-on-surface">1. Call ahead for urgent or rare medications</h3>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                      For insulin, oncology drugs, cardiac formulations, or rare pediatric suspensions, always use the direct phone number shown on the pharmacy card to ask the pharmacist to hold the pack.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[18px]">description</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-semibold text-on-surface">2. Carry your physical or valid digital prescription</h3>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                      Indian drug laws (Schedule H, H1, and X) strictly prohibit dispensing antibiotics, hypertension pills, and psychiatric medicines without a registered medical practitioner&apos;s signature.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[18px]">access_time</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-semibold text-on-surface">3. Check store operating hours &amp; lunch breaks</h3>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                      Many standalone Indian chemist shops close for afternoon restocking or lunch intervals (typically 2:00 PM – 4:30 PM). View verified operating hours before starting your trip.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[18px]">health_and_safety</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-semibold text-on-surface">4. Inspect expiration dates and intact seals</h3>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                      At the billing counter, always confirm the Expiry Date (Exp. Date), Manufacturing Batch Number, and ensure that the foil or blister packaging has not been punctured.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 8: Interactive FAQ Section */}
          <section className="w-full bg-surface py-10 lg:py-16">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
              <div className="flex flex-col gap-1 text-center max-w-2xl mx-auto">
                <span className="text-xs text-primary font-bold tracking-wider uppercase">Frequently Asked Questions</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">Frequently asked questions</h2>
                <p className="text-sm text-on-surface-variant">Clear, plain answers about using MediCompare safely and effectively.</p>
              </div>

              <div className="max-w-3xl mx-auto w-full flex flex-col gap-3" id="faq-accordion">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={index}
                      className="bg-surface-container-lowest rounded-xl shadow-xs border border-surface-container overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(index)}
                        className="w-full p-4 flex items-center justify-between text-left focus:outline-hidden hover:bg-surface-container-low transition-colors"
                      >
                        <span className="text-sm sm:text-base text-on-surface font-semibold pr-4">
                          {faq.question}
                        </span>
                        <span
                          className={`material-symbols-outlined text-primary text-[24px] shrink-0 transform transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-on-surface-variant text-sm leading-relaxed border-t border-surface-container pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 9: Bottom Action Banner / Re-engagement */}
          <section className="w-full bg-surface-container-high py-10 lg:py-14">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-primary text-on-primary rounded-2xl p-6 md:p-10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-2 max-w-xl text-left">
                  <span className="text-xs uppercase tracking-wider text-primary-fixed font-semibold">Ready to start?</span>
                  <h2 className="text-2xl md:text-3xl font-bold">Ready to check your medicine prices?</h2>
                  <p className="text-sm text-on-primary/90 leading-relaxed">
                    Search active salts, find verified Jan Aushadhi alternatives, and know counter prices before walking down your neighborhood lane.
                  </p>
                  <div className="flex items-center gap-1.5 text-on-primary-container text-xs mt-1">
                    <span className="material-symbols-outlined text-[16px]">support_agent</span>
                    <span>Citizen assistance helpline: 1800-180-8080 (National Health Portal)</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
                  <Link
                    className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container text-primary font-semibold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors"
                    href="/search"
                  >
                    <span className="material-symbols-outlined text-[20px]">search</span>
                    Search medicines
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary-container/80 text-on-primary font-semibold text-sm px-6 py-3.5 rounded-xl shadow-xs transition-colors"
                    href="/nearby-pharmacies"
                  >
                    <span className="material-symbols-outlined text-[20px]">map</span>
                    Find nearby pharmacies
                  </Link>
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
