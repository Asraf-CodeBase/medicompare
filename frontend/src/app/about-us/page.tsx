import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutUsPage() {
  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* Top Document Identity Ribbon & Breadcrumb */}
          <section className="w-full bg-surface-container-low py-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  Home
                </Link>
                <span className="text-outline">/</span>
                <span className="text-on-surface font-semibold">About MediCompare</span>
              </nav>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-primary-container text-on-primary text-[11px] tracking-wider uppercase font-semibold">
                  Civic Healthcare Directory
                </span>
                <span className="text-[11px] text-outline tracking-wider font-mono">
                  DOCUMENT ID: MC-DOC-ABOUT-2025
                </span>
              </div>
            </div>
          </section>

          {/* Editorial Hero Header */}
          <section className="w-full py-8 lg:py-16 bg-surface-container-lowest border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 flex flex-col gap-4">
                  <div className="inline-flex items-center gap-1.5 text-primary text-xs font-semibold tracking-wide uppercase">
                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                    <span>Public Health Transparency Initiative</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-on-surface tracking-tight leading-tight">
                    Making medicine price information easier to compare
                  </h1>
                  <p className="text-base text-on-surface-variant leading-relaxed max-w-3xl">
                    In India, out-of-pocket spending on essential pharmaceuticals accounts for a substantial share of household healthcare expenses. Fragmented retail pricing, variation across strip packaging sizes, and limited visibility into government-regulated Pradhan Mantri Jan Aushadhi alternatives create severe information asymmetry for families. MediCompare organizes publicly available and chemist-reported price signals into an open, accessible reference directory so consumers can verify information before stepping out to neighborhood counters.
                  </p>

                  {/* Core Pillar Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-medium border border-surface-container-high">
                      <span className="material-symbols-outlined text-[16px] text-primary">balance</span>
                      <span>Non-Commercial Civic Utility</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-medium border border-surface-container-high">
                      <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                      <span>Indian Pharmacopoeia Formulations</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-medium border border-surface-container-high">
                      <span className="material-symbols-outlined text-[16px] text-primary">storefront</span>
                      <span>Direct Counter Dispensation</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-medium border border-surface-container-high">
                      <span className="material-symbols-outlined text-[16px] text-primary">compare_arrows</span>
                      <span>Strict Pharmacological Equivalence</span>
                    </div>
                  </div>
                </div>

                {/* Hero Side Editorial Callout */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="bg-surface-container-low p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                    <span className="material-symbols-outlined text-primary text-[28px]">format_quote</span>
                    <blockquote className="text-base text-on-surface font-semibold leading-snug">
                      &quot;Access to transparent medicine pricing is not a consumer convenience—it is foundational to household financial security and treatment adherence.&quot;
                    </blockquote>
                    <p className="text-xs text-on-surface-variant">
                      Operational Mandate, Standards &amp; Verification Board
                    </p>
                    <div className="pt-2 flex items-center gap-1.5 text-xs text-secondary font-semibold border-t border-surface-container">
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      <span>Open Reference Directory • Updated Daily</span>
                    </div>
                  </div>

                  {/* Quick Stat Badge Group */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-lg bg-surface-container flex flex-col border border-surface-container-high">
                      <span className="text-2xl font-bold text-primary">100%</span>
                      <span className="text-xs text-on-surface-variant mt-0.5">Neutral Ranking</span>
                    </div>
                    <div className="p-4 rounded-lg bg-surface-container flex flex-col border border-surface-container-high">
                      <span className="text-2xl font-bold text-secondary">0 ₹</span>
                      <span className="text-xs text-on-surface-variant mt-0.5">Listing Fees for Chemists</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Problem & Context Analysis */}
          <section className="w-full py-10 lg:py-16 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col gap-1 mb-8 max-w-2xl">
                <span className="text-xs text-primary font-semibold uppercase tracking-wider">National Context</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">
                  The Challenge of Medicine Price Asymmetry in India
                </h2>
                <p className="text-sm text-on-surface-variant">
                  Structural fragmentation in retail drug markets forces consumers to navigate complex variables with minimal comparative context.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Challenge 1 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">tune</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Price Variations &amp; Pack Confusion
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Identical active chemical salts often retail under dozens of proprietary trade names, differing formulations, and varying strip pack sizes (10s, 15s, 30s). This makes unit-cost calculation virtually impossible for elderly patients and families managing long-term chronic prescriptions.
                  </p>
                  <div className="mt-auto pt-2 text-xs text-primary font-semibold border-t border-surface-container">
                    → Standardized per-unit metric calculation applied
                  </div>
                </div>

                {/* Challenge 2 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">domain_disabled</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Fragmented Digital Visibility
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Physical neighborhood chemists and government-run Pradhan Mantri Jan Aushadhi Kendras account for over 85% of physical fulfillment, yet lack unified digital visibility. Consumers are often unaware of high-quality, ceiling-regulated options located within walking distance.
                  </p>
                  <div className="mt-auto pt-2 text-xs text-primary font-semibold border-t border-surface-container">
                    → Hyperlocal chemist and Kendra directory integration
                  </div>
                </div>

                {/* Challenge 3 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">route</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Stock Uncertainty &amp; Inconvenience
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Patients frequently travel across congested urban clusters or between multiple rural taluk pharmacies to find prescribed formulations, without verified indicators of inventory availability or bioequivalent salt substitutes.
                  </p>
                  <div className="mt-auto pt-2 text-xs text-primary font-semibold border-t border-surface-container">
                    → Timestamped availability and direct telephone confirmation
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Platform Purpose and Scope */}
          <section className="w-full py-10 lg:py-16 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <span className="text-xs text-primary font-semibold uppercase tracking-wider">Mission &amp; Objective</span>
                  <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">
                    Designed for clarity, equity, and instant verification
                  </h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    MediCompare operates strictly as a discovery directory and comparison engine. We do not participate in commercial distribution, trade transactions, or brand promotion. Our sole metric of success is whether a patient finds legitimate pricing transparency before purchasing medication.
                  </p>
                  <div className="p-4 rounded-xl bg-surface-container-lowest shadow-xs border border-surface-container flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                      <span className="material-symbols-outlined text-[28px]">policy</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">DPCO Aligned</h4>
                      <p className="text-xs text-on-surface-variant">
                        Ceiling prices calibrated against National Pharmaceutical Pricing Authority (NPPA) Drug Price Control Orders.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]">search</span>
                        <h4 className="text-sm font-semibold text-on-surface">Search-First Directory</h4>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Unbiased, search-first public index indexing brand medicines alongside generic pharmacopoeial formulations.
                      </p>
                    </div>

                    <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]">calculate</span>
                        <h4 className="text-sm font-semibold text-on-surface">Normalized Unit Cost</h4>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Automated per-tablet, per-capsule, and per-ml price standardization removes packaging distortion across manufacturers.
                      </p>
                    </div>

                    <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]">store</span>
                        <h4 className="text-sm font-semibold text-on-surface">Neighborhood &amp; Jan Aushadhi</h4>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Highlighting certified independent neighborhood counters and authorized Pradhan Mantri Bhartiya Janaushadhi Pariyojana outlets.
                      </p>
                    </div>

                    <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-surface-container flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-[20px]">schedule</span>
                        <h4 className="text-sm font-semibold text-on-surface">Freshness Timestamps</h4>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Stock freshness metrics paired with verified store direct-dial actions to prevent wasted transit journeys.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How Participating Pharmacies Contribute Information */}
          <section className="w-full py-10 lg:py-16 bg-surface-container-lowest border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col gap-1 max-w-3xl mb-8">
                <span className="text-xs text-primary font-semibold uppercase tracking-wider">Data Pipeline</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">
                  A Transparent, Multi-Channel Contribution Model
                </h2>
                <p className="text-sm text-on-surface-variant">
                  MediCompare combines automated data synchronization, regulated coordinator feeds, and audited pharmacist self-reporting to maintain reliable geographic inventory maps.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Contribution Channel 1 */}
                <div className="p-6 rounded-xl bg-surface-container-low flex flex-col gap-3 border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-primary font-bold">PIPELINE 01</span>
                    <span className="material-symbols-outlined text-primary text-[22px]">point_of_sale</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Verified POS Integration
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Participating licensed chemists securely sync periodic price catalog lists. Price points are automatically cross-checked against national ceiling standards mandated by the Drugs Prices Control Order (DPCO).
                  </p>
                </div>

                {/* Contribution Channel 2 */}
                <div className="p-6 rounded-xl bg-surface-container-low flex flex-col gap-3 border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-secondary font-bold">PIPELINE 02</span>
                    <span className="material-symbols-outlined text-secondary text-[22px]">hub</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Kendra Coordinator Updates
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Designated operators of Pradhan Mantri Jan Aushadhi Kendras report stock status directly through authenticated government-recognized coordinator channels, ensuring generic inventory visibility.
                  </p>
                </div>

                {/* Contribution Channel 3 */}
                <div className="p-6 rounded-xl bg-surface-container-low flex flex-col gap-3 border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-on-surface-variant font-bold">PIPELINE 03</span>
                    <span className="material-symbols-outlined text-on-surface-variant text-[22px]">rate_review</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Moderated Pharmacist Reporting
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Community pharmacists submit real-time adjustments regarding localized supply interruptions or inventory depletion. Submissions are audited against state Drug Control Administration licenses.
                  </p>
                </div>
              </div>

              {/* Neutrality Principle Notice */}
              <div className="p-4 rounded-xl bg-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-surface-container-high">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[28px] shrink-0">shield</span>
                  <div>
                    <h4 className="text-sm font-semibold text-on-surface">Our Policy on Commercial Neutrality</h4>
                    <p className="text-xs text-on-surface-variant">
                      No pharmacy, retail chain, or pharmaceutical manufacturer can purchase sponsored search ranking, banner placement, or preferential result ordering. Distance and price transparency dictate all listings.
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest text-xs text-on-surface font-semibold shrink-0 border border-surface-container">
                  Zero Commercial Sponsorship
                </span>
              </div>
            </div>
          </section>

          {/* Commitment to Data Integrity & Operational Transparency */}
          <section className="w-full py-10 lg:py-16 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col gap-1 max-w-2xl mb-8">
                <span className="text-xs text-primary font-semibold uppercase tracking-wider">Methodology</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">
                  Commitment to Data Integrity &amp; Verification
                </h2>
                <p className="text-sm text-on-surface-variant">
                  Strict verification protocols govern every formulation pairing and inventory timestamp shown across the platform.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Commitment 1 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[24px]">history</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Transparent Timestamps
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Every price quote and stock signal displays an explicit temporal label—such as <span className="font-semibold text-on-surface">&quot;Updated 45 mins ago&quot;</span> or <span className="font-semibold text-error">&quot;Information outdated &gt;48 hrs&quot;</span>. We never mask stale data as current.
                  </p>
                </div>

                {/* Commitment 2 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[24px]">biotech</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Rigorous Formulation Matching
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    We strictly match active chemical salts, exact strength (e.g., 650mg vs 500mg), dosage form (Tablet, Syrup, Injection), and release kinetics (Immediate Release vs Sustained/Extended Release). We never substitute differing chemical compounds.
                  </p>
                </div>

                {/* Commitment 3 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[24px]">warning_amber</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">
                    Transparent Limitations
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Physical retail counter inventory moves constantly during peak hours. MediCompare explicitly advises all users to execute counter-level telephonic verification using the direct call button before undertaking a transit trip.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Explicit Non-Scope & Regulatory Boundaries */}
          <section className="w-full py-10 lg:py-16 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="p-6 sm:p-8 rounded-2xl bg-error-container/30 border border-error/20 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-error text-[28px]">gavel</span>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-bold text-error">
                      Statutory Disclaimers &amp; Regulatory Non-Scope
                    </span>
                    <h2 className="text-2xl font-bold text-on-surface">
                      What MediCompare Does Not Do
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-on-surface-variant max-w-3xl">
                  To maintain absolute compliance with the Drugs and Cosmetics Act, 1940 and Medical Council of India guidelines, MediCompare maintains unambiguous operational boundaries:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">do_not_disturb</span>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">No Medical Diagnoses or Consultations</h4>
                      <p className="text-xs text-on-surface-variant">We do not provide clinical diagnostics, symptom analysis, treatment triage, or medical advice of any kind.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">do_not_disturb</span>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">No Prescription Alteration</h4>
                      <p className="text-xs text-on-surface-variant">We do not prescribe medications or alter dosage plans prescribed by registered medical practitioners.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">do_not_disturb</span>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">No Pharmaceutical Warehousing or E-commerce</h4>
                      <p className="text-xs text-on-surface-variant">We do not stock, pack, warehouse, fulfill, or courier pharmaceutical products directly to patient doorsteps.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">do_not_disturb</span>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">No Substitution for Registered Doctors</h4>
                      <p className="text-xs text-on-surface-variant">Information presented here serves informational price awareness and cannot replace the judgment of licensed physicians or certified dispensing pharmacists.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-2 p-3 rounded-lg bg-surface-container-lowest/80 border border-surface-container flex items-center gap-2 text-on-surface-variant text-xs">
                  <span className="material-symbols-outlined text-[18px] text-tertiary">priority_high</span>
                  <span><strong>Schedule H, H1 &amp; X Notice:</strong> All controlled medications require an authentic, signed physical prescription presented to the licensed dispensing pharmacist at pickup.</span>
                </div>
              </div>
            </div>
          </section>

          {/* Dual Call-to-Action Section */}
          <section className="w-full py-10 lg:py-16 bg-surface-container-lowest border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Consumer CTA Card */}
                <div className="p-6 rounded-xl bg-surface-container-low flex flex-col justify-between gap-4 border border-surface-container">
                  <div className="flex flex-col gap-2">
                    <div className="w-12 h-12 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[26px]">manage_search</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface">
                      Looking for a medicine or neighborhood chemist?
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Verify fair pricing, discover Jan Aushadhi generic alternatives, and locate licensed retail chemist counters across your PIN code.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-xs sm:text-sm font-semibold hover:bg-primary transition-colors flex items-center gap-1.5 shadow-sm"
                      href="/search"
                    >
                      <span className="material-symbols-outlined text-[18px]">search</span>
                      <span>Search medicines</span>
                    </Link>
                    <Link
                      className="px-4 py-2.5 rounded-lg bg-surface-container-lowest text-primary text-xs sm:text-sm font-semibold hover:bg-surface-container transition-colors flex items-center gap-1.5 shadow-xs border border-surface-container"
                      href="/nearby-pharmacies"
                    >
                      <span className="material-symbols-outlined text-[18px]">location_on</span>
                      <span>Find nearby pharmacies</span>
                    </Link>
                  </div>
                </div>

                {/* Chemist Partner CTA Card */}
                <div className="p-6 rounded-xl bg-surface-container-low flex flex-col justify-between gap-4 border border-surface-container">
                  <div className="flex flex-col gap-2">
                    <div className="w-12 h-12 rounded-lg bg-secondary text-on-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[26px]">storefront</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface">
                      Are you a licensed chemist or Jan Aushadhi operator?
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      Help neighborhood patients discover your counter. List your verified inventory with zero listing fees and contribute to civic healthcare transparency.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-xs sm:text-sm font-semibold hover:bg-primary transition-colors flex items-center gap-1.5 shadow-sm"
                      href="/contact"
                    >
                      <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
                      <span>Register Pharmacy Partner</span>
                    </Link>
                    <Link
                      className="px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface text-xs sm:text-sm font-semibold hover:bg-surface-container transition-colors flex items-center gap-1.5 shadow-xs border border-surface-container"
                      href="/how-it-works"
                    >
                      <span className="material-symbols-outlined text-[18px]">description</span>
                      <span>View Chemist Guidelines</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact, Feedback & Governance Details */}
          <section className="w-full py-10 lg:py-16 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col gap-1 max-w-2xl mb-8">
                <span className="text-xs text-primary font-semibold uppercase tracking-wider">Governance Registry</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-on-surface">
                  Operational Metadata &amp; Public Inquiries
                </h2>
                <p className="text-sm text-on-surface-variant">
                  Public directory records, nodal governance contacts, and citizen grievance escalation lines.
                </p>
              </div>

              {/* Structured Metadata Grid */}
              <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-xs border border-surface-container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Operational Entity */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-outline uppercase font-semibold">Operational Entity</span>
                    <p className="text-sm text-on-surface font-medium">
                      MediCompare Technologies India Pvt. Ltd. / Civic Health Initiative
                    </p>
                    <span className="text-xs text-on-surface-variant">CIN: U72900KA2024PTC189201</span>
                  </div>

                  {/* Office Location */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-outline uppercase font-semibold">Registered Office &amp; Hub</span>
                    <p className="text-sm text-on-surface font-medium">
                      Bengaluru, Karnataka, India - 560034
                    </p>
                    <span className="text-xs text-on-surface-variant">Operations &amp; Registry Verification Desk</span>
                  </div>

                  {/* Public Support */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-outline uppercase font-semibold">Public Contact &amp; Support</span>
                    <p className="text-sm text-primary font-medium">
                      info@medicompare.in
                    </p>
                    <span className="text-xs text-on-surface-variant">grievance@medicompare.in</span>
                  </div>

                  {/* Regulatory & Standards Lead */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-outline uppercase font-semibold">Regulatory &amp; Standards Desk</span>
                    <p className="text-sm text-on-surface font-medium">
                      Designated Officer: Pharmacovigilance &amp; Data Compliance Desk
                    </p>
                    <span className="text-xs text-on-surface-variant">Standards Code: ISO/IEC 27001 &amp; DPCO Audit Aligned</span>
                  </div>

                  {/* Citizen Helplines */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-outline uppercase font-semibold">Citizen Helplines</span>
                    <p className="text-sm text-on-surface font-medium">
                      1800-180-8080 <span className="text-xs text-on-surface-variant font-normal">(National PMBJP Desk)</span>
                    </p>
                    <span className="text-xs text-on-surface-variant">080-4921-8200 (MediCompare Directory Queries)</span>
                  </div>

                  {/* Grievance & Inaccuracy Redressal */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-outline uppercase font-semibold">Corrections &amp; Audit Reporting</span>
                    <Link
                      className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
                      href="/contact"
                    >
                      <span>Public Grievance &amp; Correction Form</span>
                      <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                    </Link>
                    <span className="text-xs text-on-surface-variant">Response window: Within 24-48 business hours</span>
                  </div>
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
