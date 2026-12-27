"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function LegalContent() {
  const searchParams = useSearchParams();
  const tabFromQuery = searchParams.get("tab") === "terms" ? "terms" : "privacy";
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">(tabFromQuery);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>("");

  // Handle hash anchor detection on load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      if (hash.startsWith("#tou-sec")) {
        const timer = setTimeout(() => {
          setActiveTab("terms");
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return () => clearTimeout(timer);
      } else if (hash.startsWith("#pp-sec")) {
        const timer = setTimeout(() => {
          setActiveTab("privacy");
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  // Reading progress and scrollspy
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setReadingProgress(Math.min(100, Math.max(0, scrolled)));

      // Find active section
      const prefix = activeTab === "privacy" ? "pp-sec" : "tou-sec";
      const articles = document.querySelectorAll(`[id^="${prefix}-"]`);
      let currentId = "";
      articles.forEach((art) => {
        const rect = art.getBoundingClientRect();
        if (rect.top <= 180) {
          currentId = art.id;
        }
      });
      if (currentId) {
        setActiveSectionId(currentId);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const copySectionLink = (sectionId: string) => {
    const url = `${window.location.origin}${window.location.pathname}?tab=${activeTab}#${sectionId}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        showToast("Section permalink copied to clipboard");
      });
    } else {
      window.prompt("Copy section link:", url);
    }
  };

  const copyGrievanceEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("grievance@medicompare.in").then(() => {
        showToast("Grievance email copied to clipboard");
      });
    }
  };

  const triggerDownloadDraft = () => {
    showToast("Generating official PDF draft package...");
    setTimeout(() => {
      window.print();
    }, 600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const privacyTOC = [
    { id: "pp-sec-1", title: "1. Introduction & Platform Scope" },
    { id: "pp-sec-2", title: "2. Data Collection & Use" },
    { id: "pp-sec-3", title: "3. Account & Location Data" },
    { id: "pp-sec-4", title: "4. Sensitive Health Data Exclusion" },
    { id: "pp-sec-5", title: "5. Data Sharing & Third Parties" },
    { id: "pp-sec-6", title: "6. Data Security & Storage" },
    { id: "pp-sec-7", title: "7. Retention & Deletion Rights" },
    { id: "pp-sec-8", title: "8. User Choices & Grievance Redressal" },
  ];

  const termsTOC = [
    { id: "tou-sec-1", title: "1. Acceptance & Platform Scope" },
    { id: "tou-sec-2", title: "2. Pharmacy-Submitted Price & Stock Data" },
    { id: "tou-sec-3", title: "3. Limitations of Reported Information" },
    { id: "tou-sec-4", title: "4. User Responsibilities & Conduct" },
    { id: "tou-sec-5", title: "5. Pharmacy Partner Participation Terms" },
    { id: "tou-sec-6", title: "6. Intellectual Property & Civic Data" },
    { id: "tou-sec-7", title: "7. Liability, Disclaimers & Indemnity" },
    { id: "tou-sec-8", title: "8. Governing Law & Dispute Resolution" },
    { id: "tou-sec-9", title: "9. Grievance Officer & Official Inquiries" },
  ];

  const currentTOC = activeTab === "privacy" ? privacyTOC : termsTOC;

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-16rem)]">
        <div className="flex flex-col w-full">
          {/* Toast Notification */}
          {toastMessage && (
            <div className="fixed bottom-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-semibold animate-fade-in">
              <span className="material-symbols-outlined text-[18px] text-secondary-fixed">check_circle</span>
              <span>{toastMessage}</span>
            </div>
          )}

          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col gap-6">
            {/* 1. Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
              <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                <span className="material-symbols-outlined text-[16px]">home</span>
                <span>Home</span>
              </Link>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-outline">Legal &amp; Policies</span>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-primary font-semibold">
                {activeTab === "privacy" ? "Privacy Policy" : "Terms of Use"}
              </span>
            </nav>

            {/* 2. Header, Legal Governance Metadata & Tabbed Mode Switcher */}
            <header className="bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-xl text-xs font-semibold tracking-wide uppercase">
                  <span className="material-symbols-outlined text-[15px]">verified_user</span>
                  <span>Statutory Citizen Transparency &amp; Governance</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary" />
                  <span className="text-xs text-on-surface-variant font-medium">DPDP Act (2023) Alignment Baseline</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight">
                    {activeTab === "privacy" ? "MediCompare Privacy Policy" : "MediCompare Terms of Use"}
                  </h1>
                  <p className="text-sm sm:text-base text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
                    {activeTab === "privacy"
                      ? "Statutory framework detailing civic search neutrality, non-retention of diagnostic data, and citizen privacy entitlements across India."
                      : "Operating terms governing public medicine index queries, retail chemist price contributions, and non-commercial disclaimer boundaries."}
                  </p>
                </div>

                {/* Quick Document Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="h-10 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold flex items-center gap-1.5 transition-colors border border-surface-container"
                  >
                    <span className="material-symbols-outlined text-[18px]">print</span>
                    <span>Print Document</span>
                  </button>
                  <button
                    type="button"
                    onClick={triggerDownloadDraft}
                    className="h-10 px-3 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    <span>Download PDF Draft</span>
                  </button>
                </div>
              </div>

              {/* Document Metadata Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-surface-container-low p-3 rounded-xl text-xs border border-surface-container">
                <div>
                  <span className="block text-outline text-[10px] uppercase font-semibold">Document Version</span>
                  <span className="font-semibold text-on-surface">Draft 2.4 (Pre-Counsel Review)</span>
                </div>
                <div>
                  <span className="block text-outline text-[10px] uppercase font-semibold">Last Updated</span>
                  <span className="font-semibold text-on-surface">18 October 2024</span>
                </div>
                <div>
                  <span className="block text-outline text-[10px] uppercase font-semibold">Effective Status</span>
                  <span className="font-semibold text-tertiary">Pending Legal Ratification</span>
                </div>
                <div>
                  <span className="block text-outline text-[10px] uppercase font-semibold">Jurisdiction</span>
                  <span className="font-semibold text-on-surface">Republic of India</span>
                </div>
              </div>

              {/* Prominent Legal Counsel Warning Notice */}
              <aside
                aria-label="Legal Counsel Advisory"
                className="bg-tertiary-fixed/30 border border-tertiary/20 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-tertiary text-[24px] shrink-0 mt-0.5">gavel</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-tertiary tracking-tight uppercase">
                      Statutory Draft &amp; Pre-Counsel Notice
                    </p>
                    <span className="bg-tertiary-fixed-dim/60 text-on-tertiary-fixed px-1.5 py-0.5 rounded-md text-[10px] font-semibold">
                      Mandatory Legal Notice
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    This document outlines platform technical operations, coarse geolocation safeguards, and data governance practices. Wording contains bracketed editable placeholders <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[Entity Legal Name Pvt. Ltd.]</span> and must be reviewed, tailored, and signed off by certified Indian advocate counsel prior to public deployment under the <strong className="text-on-surface">Digital Personal Data Protection (DPDP) Act, 2023</strong> and the <strong className="text-on-surface">Information Technology Act, 2000</strong>.
                  </p>
                </div>
              </aside>

              {/* Segmented High-Contrast Policy Tab Switcher */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                <div className="inline-flex bg-surface-container p-1 rounded-xl gap-1" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    id="tab-btn-privacy"
                    aria-selected={activeTab === "privacy"}
                    onClick={() => setActiveTab("privacy")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === "privacy"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">security</span>
                    <span>Privacy Policy</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="tab-btn-terms"
                    aria-selected={activeTab === "terms"}
                    onClick={() => setActiveTab("terms")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === "terms"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">gavel</span>
                    <span>Terms of Use</span>
                  </button>
                </div>

                <div className="flex items-center gap-3 text-outline text-xs">
                  <span className="flex items-center gap-1 text-secondary font-medium">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    NPPA Ceiling Aligned
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-primary font-medium">
                    <span className="material-symbols-outlined text-[16px]">encrypted</span>
                    Zero Prescription Retention
                  </span>
                </div>
              </div>
            </header>

            {/* Mobile Table of Contents Accordion Toggle */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen(!mobileTocOpen)}
                className="w-full bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between text-on-surface text-xs font-semibold shadow-xs border border-surface-container"
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">format_list_bulleted</span>
                  <span>Document Navigation &amp; Table of Contents</span>
                </span>
                <span
                  className={`material-symbols-outlined text-outline transition-transform duration-200 ${
                    mobileTocOpen ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              {mobileTocOpen && (
                <div className="mt-2 bg-surface-container-lowest rounded-xl p-4 shadow-xs border border-surface-container">
                  <div className="space-y-1">
                    {currentTOC.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setMobileTocOpen(false)}
                        className="block py-2 px-3 rounded-lg text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors"
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Two-Column Structural Layout (Sidebar + Long-Form Body) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Sticky Sidebar: Table of Contents & Redressal Desk */}
              <aside className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
                {/* Table of Contents Container */}
                <div className="bg-surface-container-lowest rounded-xl p-4 shadow-xs border border-surface-container space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-on-surface">Document Contents</h2>
                    <div className="flex items-center gap-1 text-[11px] text-outline bg-surface-container-low px-2 py-0.5 rounded-full border border-surface-container">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      <span>{activeTab === "privacy" ? "8 min read" : "11 min read"}</span>
                    </div>
                  </div>

                  {/* Reading Progress Meter */}
                  <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all duration-150"
                      style={{ width: `${readingProgress}%` }}
                    />
                  </div>

                  {/* Table of Contents Links */}
                  <nav aria-label="Table of Contents" className="space-y-1 pt-1">
                    {currentTOC.map((item) => {
                      const isActive = activeSectionId === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`block px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                            isActive
                              ? "bg-primary/10 text-primary font-semibold"
                              : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                          }`}
                        >
                          {item.title}
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* Statutory Nodal Grievance Contact Card */}
                <div className="bg-surface-container-low rounded-xl p-4 space-y-2 border border-surface-container shadow-xs">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined text-[20px]">contact_mail</span>
                    <h3 className="text-sm font-bold text-on-surface">Nodal Grievance Officer</h3>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Designated in compliance with the Digital Personal Data Protection Act, 2023 &amp; Information Technology Rules, 2021:
                  </p>
                  <div className="bg-surface-container-lowest p-3 rounded-lg space-y-1 text-xs border border-surface-container">
                    <p><strong className="text-on-surface">Officer:</strong> <span className="text-primary font-mono text-[12px]">[Nodal Grievance Officer Placeholder]</span></p>
                    <p><strong className="text-on-surface">Direct Email:</strong> <a className="text-primary underline font-medium" href="mailto:grievance@medicompare.in">grievance@medicompare.in</a></p>
                    <p><strong className="text-on-surface">Physical Office:</strong> <span className="text-on-surface-variant">[Registered Corporate Office, 80 Feet Rd, 4th Block, Koramangala, Bengaluru, Karnataka 560034]</span></p>
                    <p><strong className="text-on-surface">Statutory Response Window:</strong> <span className="text-secondary font-medium">Within 30 business days</span></p>
                  </div>
                  <button
                    type="button"
                    onClick={copyGrievanceEmail}
                    className="w-full mt-2 py-1.5 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors border border-surface-container-high"
                  >
                    <span className="material-symbols-outlined text-[15px]">content_copy</span>
                    <span>Copy Grievance Desk Address</span>
                  </button>
                </div>

                {/* Quick Summary Factoid */}
                <div className="bg-secondary-container/20 rounded-xl p-4 flex items-start gap-2 border border-secondary/20">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">verified</span>
                  <div>
                    <p className="text-xs font-bold text-on-surface">Zero-Login Price Transparency</p>
                    <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                      MediCompare does not gate medicine prices behind accounts, phone numbers, or OTP authentications.
                    </p>
                  </div>
                </div>
              </aside>

              {/* 4. Main Long-Form Content Area */}
              <div className="w-full lg:col-span-8 flex flex-col gap-6">
                {/* TAB 1: PRIVACY POLICY SECTION */}
                {activeTab === "privacy" && (
                  <div className="flex flex-col gap-6" id="panel-privacy">
                    {/* Section 1 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 01 // Baseline Scope</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-1")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                          title="Copy direct link to this section"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">1. Introduction &amp; Platform Scope</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          Welcome to <strong className="text-on-surface">MediCompare</strong> (referred to herein as &quot;the Platform&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), operated by <span className="bg-surface-container px-1.5 py-0.5 rounded font-mono text-[13px] text-primary">[Entity Legal Name Pvt. Ltd.]</span>, a registered company incorporated under the Companies Act, 2013, with its principal registered office at <span className="bg-surface-container px-1.5 py-0.5 rounded font-mono text-[13px] text-primary">[Registered Office Address, Koramangala, Bengaluru, Karnataka 560034]</span>.
                        </p>
                        <p>
                          MediCompare operates as an independent civic digital utility designed to empower Indian citizens with real-time, transparent medicine price indexing and verified neighborhood pharmacy inventory availability. Our explicit core philosophy is <em className="text-on-surface font-medium">data minimization by design</em>: we believe equitable access to life-saving pharmaceutical pricing should never be contingent upon surrendering personal health profiles, contact lists, or diagnostic documentation.
                        </p>
                        <p>
                          This Privacy Policy sets forth our clear, unambiguous commitments regarding the collection, processing, coarse localization, storage, and non-monetization of digital interactions when you visit or utilize the Platform.
                        </p>
                      </div>
                    </article>

                    {/* Section 2 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 02 // Telemetry &amp; Logs</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-2")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">2. Data Collection and Use</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          In order to serve rapid medicine comparisons and calculate geographical distance to physical pharmacies, we collect strictly scoped categories of operational data:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2">
                          <div className="bg-surface-container-low p-4 rounded-xl space-y-2 border border-surface-container">
                            <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                              <span className="material-symbols-outlined text-[20px]">search</span>
                              <span>What We Collect</span>
                            </div>
                            <ul className="text-xs text-on-surface-variant space-y-1.5 list-disc pl-5">
                              <li>Medicine salt queries (e.g., &quot;Paracetamol 650mg&quot;, &quot;Metformin 500mg&quot;).</li>
                              <li>Requested Postal Index Numbers (PIN Codes) or locality names.</li>
                              <li>Coarse telemetry (truncated IP addresses, browser user-agent, cache timings).</li>
                              <li>Voluntary feedback form text, submitted email address, and timestamp.</li>
                            </ul>
                          </div>

                          <div className="bg-surface-container-low p-4 rounded-xl space-y-2 border border-surface-container">
                            <div className="flex items-center gap-2 text-error font-semibold text-sm">
                              <span className="material-symbols-outlined text-[20px]">block</span>
                              <span>What We Never Collect</span>
                            </div>
                            <ul className="text-xs text-on-surface-variant space-y-1.5 list-disc pl-5">
                              <li>No patient clinical histories, symptoms, or diagnoses.</li>
                              <li>No physical doctor prescriptions or diagnostic PDFs.</li>
                              <li>No Aadhaar numbers, ABHA Health IDs, or national identifiers.</li>
                              <li>No financial credentials, UPI IDs, credit/debit card tokens, or bank links.</li>
                            </ul>
                          </div>
                        </div>
                        <p>
                          The limited technical query logs we retain are analyzed strictly in an aggregated, anonymized format to compute civic shortage alerts, observe seasonal price spikes under National Pharmaceutical Pricing Authority (NPPA) ceiling benchmarks, and optimize server response latency across 2G/3G mobile networks.
                        </p>
                      </div>
                    </article>

                    {/* Section 3 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 03 // Identity &amp; Geolocation</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-3")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">3. Account &amp; Location Data</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          <strong className="text-on-surface">No Mandatory User Registration:</strong> Accessing MediCompare&apos;s complete directory—including drug generic formulations, pharmacy telephone contacts, operating hours, and live inventory timestamps—does not require account creation, mobile OTP verification, or social media logins.
                        </p>
                        <p>
                          <strong className="text-on-surface">Ephemeral Client-Side Geolocation:</strong> If you elect to grant browser geolocation permission via your device, your precise latitude and longitude coordinates are processed purely within your device’s local browser memory to compute driving distances to nearby chemists. These precise coordinates are <strong className="text-on-surface">never recorded, stored, or indexed on our backend servers</strong>. Backend requests communicate only the generalized 6-digit PIN code or neighborhood cluster ID.
                        </p>
                      </div>
                    </article>

                    {/* Section 4 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 04 // Statutory Health Exclusion</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-4")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">4. Explicit Non-Collection of Sensitive Health Data</h2>
                      <div className="bg-tertiary-fixed/20 p-4 rounded-xl space-y-2 border border-tertiary/20">
                        <div className="flex items-center gap-2 text-tertiary font-bold text-sm">
                          <span className="material-symbols-outlined text-[24px]">health_and_safety</span>
                          <span>Critical DPDP Act (2023) Notice</span>
                        </div>
                        <p className="text-xs sm:text-sm text-on-surface leading-relaxed">
                          Under Section 2(t) of the Digital Personal Data Protection Act, 2023, health data constitutes sensitive personal data requiring specific fiduciary mandates. MediCompare operates solely as an index of retail commodity pricing and store availability.
                        </p>
                        <p className="text-xs sm:text-sm text-on-surface font-semibold leading-relaxed">
                          Do NOT send, upload, email, or transmit images of doctor prescriptions, hospital discharge summaries, laboratory pathology reports, or any medical diagnostic files through our feedback or contact forms. Any unsolicited medical files accidentally transmitted will be permanently deleted without examination.
                        </p>
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        When verifying Schedule H, H1, or X medications listed on MediCompare, the legal obligation to present, review, and validate physical or electronic doctor prescriptions rests exclusively between the individual consumer and the licensed retail chemist at the physical counter point-of-sale under the Drugs and Cosmetics Act, 1940.
                      </p>
                    </article>

                    {/* Section 5 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 05 // Commercial Neutrality</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-5")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">5. Data Sharing, Third Parties &amp; No Commercial Monetization</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          <strong className="text-on-surface">Absolute Prohibition Against Data Brokering:</strong> MediCompare does not sell, lease, rent, license, or monetize citizen search histories, medication queries, or geographic search vectors to pharmaceutical manufacturers, pharmacy chains, health insurance underwriters, or targeted ad networks.
                        </p>
                        <p>
                          <strong className="text-on-surface">Hosting Infrastructure:</strong> Platform servers, application containers, and databases are strictly hosted within sovereign data centers located within the Republic of India <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[MeitY-empaneled cloud service provider placeholder]</span> in complete accordance with domestic data residency standards.
                        </p>
                        <p>
                          <strong className="text-on-surface">Statutory Disclosures:</strong> We disclose logged data only when explicitly compelled by a lawful order, subpoena, or warrant issued by a competent Indian court of jurisdiction or authorized statutory officers of the State Drugs Control Administration or Central Drugs Standard Control Organisation (CDSCO).
                        </p>
                      </div>
                    </article>

                    {/* Section 6 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 06 // Encryption &amp; Security</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-6")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">6. Data Security &amp; Storage Standards</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          MediCompare implements robust technological and organizational security safeguards commensurate with ISO/IEC 27001 recommendations and Indian CERT-In directives:
                        </p>
                        <ul className="space-y-2 list-disc pl-6 text-xs sm:text-sm">
                          <li><strong className="text-on-surface">Encryption in Transit:</strong> All HTTP traffic is enforced over TLS 1.3 protocol utilizing high-grade RSA 2048-bit or ECDSA cipher suites, mitigating man-in-the-middle interception risks.</li>
                          <li><strong className="text-on-surface">Encryption at Rest:</strong> Encrypted volumes utilize AES-256 for persistent disk layers and backup snapshots.</li>
                          <li><strong className="text-on-surface">Role-Based Access Control (RBAC):</strong> Access to production deployment environments is restricted strictly to authorized engineering personnel through hardware security keys and multi-factor authentication (MFA).</li>
                          <li><strong className="text-on-surface">Periodic Vulnerability Audits:</strong> Independent vulnerability assessments and penetration testing (VAPT) are scheduled semi-annually.</li>
                        </ul>
                      </div>
                    </article>

                    {/* Section 7 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-7">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 07 // Retention Schedules</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-7")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">7. Retention &amp; Citizen Deletion Rights</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          <strong className="text-on-surface">Retention Pruning Schedule:</strong> Aggregated, non-personally identifiable search query telemetry is retained for a maximum duration of <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[90 calendar days placeholder]</span>, after which it is automatically culled and scrubbed via automated cron sanitization routines.
                        </p>
                        <p>
                          <strong className="text-on-surface">Right to Complete Deletion:</strong> Any citizen who has submitted a feedback communication, price dispute report, or support correspondence holds the full statutory entitlement to request the irreversible erasure of their submitted email and logs. Requests can be submitted directly to our Grievance Desk at <a className="text-primary font-semibold underline" href="mailto:privacy@medicompare.in">privacy@medicompare.in</a>.
                        </p>
                      </div>
                    </article>

                    {/* Section 8 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="pp-sec-8">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 08 // Citizen Redressal</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("pp-sec-8")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">8. User Choices &amp; Grievance Mechanism</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          In strict compliance with the Digital Personal Data Protection Act, 2023, every data principal interacting with MediCompare enjoys the following rights:
                        </p>
                        <ol className="space-y-2 list-decimal pl-6 text-xs sm:text-sm">
                          <li><strong className="text-on-surface">Right to Access Information:</strong> Summary of any personal data processed by the platform.</li>
                          <li><strong className="text-on-surface">Right to Correction and Erasure:</strong> Rectification of inaccurate contact data or irreversible purging of correspondence records.</li>
                          <li><strong className="text-on-surface">Right to Nominate:</strong> The ability to nominate an authorized representative in accordance with DPDP rules.</li>
                          <li><strong className="text-on-surface">Right to Grievance Redressal:</strong> Rapid escalation to our designated Nodal Grievance Officer.</li>
                        </ol>
                        <div className="bg-surface-container-low p-4 rounded-xl mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-surface-container">
                          <div>
                            <h4 className="text-sm font-bold text-on-surface">Need to file an official privacy inquiry?</h4>
                            <p className="text-xs text-on-surface-variant">Our legal compliance desk reviews submissions in strict order of receipt.</p>
                          </div>
                          <a
                            className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold shrink-0 transition-colors"
                            href="mailto:grievance@medicompare.in?subject=DPDP%20Data%20Request"
                          >
                            Contact Grievance Desk
                          </a>
                        </div>
                      </div>
                    </article>
                  </div>
                )}

                {/* TAB 2: TERMS OF USE SECTION */}
                {activeTab === "terms" && (
                  <div className="flex flex-col gap-6" id="panel-terms">
                    {/* Section 1 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 01 // Operating Baseline</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-1")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">1. Acceptance &amp; Platform Scope</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          These Terms of Use (&quot;Terms&quot;) govern your electronic access and civic utilization of the MediCompare web platform and associated API endpoints provided by <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[Entity Legal Name Pvt. Ltd.]</span>. By accessing, browsing, or referencing medicine price benchmarks on MediCompare, you express free, informed, and unconditional consent to these Terms.
                        </p>
                        <div className="bg-surface-container-low p-4 rounded-xl space-y-2 border border-surface-container">
                          <div className="flex items-center gap-2 text-primary font-bold text-sm">
                            <span className="material-symbols-outlined text-[20px]">info</span>
                            <span>Civic Directory Status Disclaimer</span>
                          </div>
                          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                            MediCompare is <strong className="text-on-surface">strictly an independent civic informational directory and indexing platform</strong>. MediCompare is NOT a registered online pharmacy, e-pharmacy distributor, pharmaceutical wholesaler, drug manufacturing facility, or registered medical diagnostic clinic. MediCompare does not warehouse, sell, dispense, ship, or process payments for any prescription or over-the-counter pharmaceuticals.
                          </p>
                        </div>
                      </div>
                    </article>

                    {/* Section 2 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 02 // Chemist Contributions</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-2")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">2. Pharmacy-Submitted Price &amp; Stock Data</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          Pharmaceutical pricing and live inventory statuses indexed on MediCompare are compiled through two primary mechanisms:
                        </p>
                        <ul className="space-y-2 list-disc pl-6 text-xs sm:text-sm">
                          <li><strong className="text-on-surface">Verified Chemist Network Updates:</strong> Direct inventory feeds submitted by independent licensed retail chemists and authorized Pradhan Mantri Bhartiya Janaushadhi Pariyojana (PMBJP) Kendras.</li>
                          <li><strong className="text-on-surface">Statutory Pricing Benchmarks:</strong> Published ceiling prices compiled by the National Pharmaceutical Pricing Authority (NPPA) under the Drugs (Prices Control) Order (DPCO), 2013.</li>
                        </ul>
                        <p>
                          Every listing explicitly features a verification timestamp (e.g., <em>&quot;Stock verified 2 hours ago&quot;</em>). Users acknowledge that pharmacy inventories fluctuate rapidly during peak business hours.
                        </p>
                      </div>
                    </article>

                    {/* Section 3 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 03 // Real-Time Limitations</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-3")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">3. Limitations of Reported Information</h2>
                      <div className="bg-tertiary-fixed/30 p-4 rounded-xl space-y-2 border border-tertiary/20">
                        <div className="flex items-center gap-2 text-tertiary font-bold text-sm">
                          <span className="material-symbols-outlined text-[24px]">warning</span>
                          <span>Indicative Pricing &amp; Inventory Variance</span>
                        </div>
                        <p className="text-xs sm:text-sm text-on-surface leading-relaxed">
                          Prices and availability figures displayed on this website are indicative references. While MediCompare uses stringent cross-validation heuristics, we cannot guarantee that a reported medicine brand or generic equivalent will remain un-dispensed on physical shelves at the precise moment a user visits a neighborhood pharmacy.
                        </p>
                        <p className="text-xs sm:text-sm text-on-surface font-semibold leading-relaxed">
                          Users are strongly advised to utilize the integrated one-tap &quot;Call Store&quot; action button to physically confirm formulation availability with the retail pharmacist prior to traveling to the dispensary.
                        </p>
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        MediCompare does not provide medical consultations, dosage prescriptions, pharmacological advice, or emergency triage. For any acute health symptoms, please contact the National Emergency Service (112) or consult a licensed physician immediately.
                      </p>
                    </article>

                    {/* Section 4 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 04 // User Standards</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-4")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">4. User Responsibilities &amp; Conduct</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>As a condition of using this public service, you explicitly agree not to:</p>
                        <ul className="space-y-2 list-disc pl-6 text-xs sm:text-sm">
                          <li>Deploy automated scrapers, headless crawlers, bots, or extraction scripts without express written API syndication agreements.</li>
                          <li>Submit false, misleading, defamatory, or fraudulent pharmacy reviews or stock verification flags.</li>
                          <li>Attempt to disrupt platform infrastructure, launch Distributed Denial of Service (DDoS) floods, or tamper with security headers.</li>
                          <li>Attempt to bypass statutory Indian pharmacy protocols; Schedule H, H1, and X drugs <strong className="text-on-surface">strictly mandate</strong> the presentation of a valid physical prescription at the retail dispensary counter.</li>
                        </ul>
                      </div>
                    </article>

                    {/* Section 5 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 05 // Chemist Participation</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-5")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">5. Pharmacy Partner Participation Terms</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          Retail chemists and standalone pharmacies seeking listing in the MediCompare directory must maintain valid retail drug licenses (Form 20 and Form 21) issued under the Drugs and Cosmetics Rules, 1945.
                        </p>
                        <p>
                          Chemists are explicitly prohibited from submitting misleading discounts, artificial bait pricing, or charging above the designated Maximum Retail Price (MRP). MediCompare reserves the immediate right to suspend, delist, or report offending pharmacy establishments to State Licensing Authorities upon repeated consumer price discrepancy reports.
                        </p>
                      </div>
                    </article>

                    {/* Section 6 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 06 // Open Data &amp; IP</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-6")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">6. Intellectual Property &amp; Civic Data</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          The MediCompare software framework, database architecture, design system, brand graphics, and search indexing algorithms are the proprietary intellectual property of <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[Entity Legal Name Pvt. Ltd.]</span> under the Indian Copyright Act, 1957.
                        </p>
                        <p>
                          Public national pharmaceutical schedules, generic formulation names, International Nonproprietary Names (INN), and statutory ceiling prices derived from NPPA gazettes are recognized as open civic public domain records.
                        </p>
                      </div>
                    </article>

                    {/* Section 7 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-7">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 07 // Warranty Disclaimers</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-7")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">7. Liability, Disclaimers &amp; Indemnity</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p className="uppercase text-[11px] text-outline font-semibold">Standard Statutory Disclaimer</p>
                        <p className="font-mono text-[13px] bg-surface-container-low p-4 rounded-xl text-on-surface-variant leading-relaxed border border-surface-container">
                          THE MEDICOMPARE CIVIC PORTAL AND ALL INDEXED DATA ARE PROVIDED STRICTLY ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY NATURE, WHETHER EXPRESSED OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR MEDICAL PURPOSE, OR CONTINUOUS UNINTERRUPTED OPERABILITY.
                        </p>
                        <p>
                          To the fullest extent permissible under Indian jurisprudence, MediCompare and its directors, volunteers, and officers shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages resulting from your use of the directory, delayed purchases, pharmacy closures, or medication substitutions made without consulting a licensed physician.
                        </p>
                      </div>
                    </article>

                    {/* Section 8 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-8">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 08 // Jurisdiction</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-8")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">8. Governing Law &amp; Dispute Resolution</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          These Terms shall be interpreted and governed in accordance with the substantive laws of the <strong className="text-on-surface">Republic of India</strong>.
                        </p>
                        <p>
                          Any controversy, dispute, or claim arising out of or relating to this agreement shall first undergo a mandatory informal dispute conciliation period of <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[30 calendar days placeholder]</span> upon written notice sent to <a className="text-primary underline font-medium" href="mailto:legal@medicompare.in">legal@medicompare.in</a>. Should conciliation fail, disputes shall be subject to the exclusive jurisdiction of the competent civil courts situated at <span className="bg-surface-container px-1 py-0.5 rounded font-mono text-[12px] text-primary">[Bengaluru, Karnataka, India placeholder]</span>.
                        </p>
                      </div>
                    </article>

                    {/* Section 9 */}
                    <article className="policy-article bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-surface-container space-y-4 scroll-mt-24" id="tou-sec-9">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-primary font-bold">Section 09 // Statutory Inquiries</span>
                        <button
                          type="button"
                          onClick={() => copySectionLink("tou-sec-9")}
                          className="p-1 rounded-lg text-outline hover:text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-xs"
                        >
                          <span className="material-symbols-outlined text-[18px]">link</span>
                          <span className="hidden sm:inline">Permalink</span>
                        </button>
                      </div>
                      <h2 className="text-xl font-bold text-on-surface">9. Grievance Officer &amp; Official Inquiries</h2>
                      <div className="text-sm text-on-surface-variant space-y-3 leading-relaxed">
                        <p>
                          For official communications, copyright take-down notices, or law enforcement verification inquiries, please direct notices to:
                        </p>
                        <div className="bg-surface-container-low p-4 rounded-xl space-y-1 text-xs sm:text-sm text-on-surface border border-surface-container">
                          <p><strong>Nodal Legal Office:</strong> <span className="text-primary font-mono text-[12px]">[Legal Counsel Department, MediCompare]</span></p>
                          <p><strong>Official Electronic Service:</strong> <a className="text-primary underline font-medium" href="mailto:legal@medicompare.in">legal@medicompare.in</a></p>
                          <p><strong>Registered Postal Notice:</strong> <span className="text-on-surface-variant">[Entity Legal Name Pvt. Ltd., 80 Feet Road, 4th Block, Koramangala, Bengaluru, Karnataka 560034, India]</span></p>
                        </div>
                      </div>
                    </article>
                  </div>
                )}

                {/* Statutory End-of-Policy Verification Footer Block */}
                <div className="bg-surface-container-lowest rounded-xl p-4 shadow-xs border border-surface-container flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold">
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
                    <span>Civic Integrity Seal — Independent Health Accessibility Initiative</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="text-primary hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                      <span>Back to Top</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default function LegalPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-surface flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      }
    >
      <LegalContent />
    </Suspense>
  );
}
