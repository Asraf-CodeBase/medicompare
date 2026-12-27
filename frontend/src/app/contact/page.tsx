"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type FormState = "default" | "error" | "loading" | "success" | "failed";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("default");
  const [name, setName] = useState("");
  const [responseNeeded, setResponseNeeded] = useState(true);
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [relatedEntity, setRelatedEntity] = useState("");
  const [message, setMessage] = useState("");
  const [privacyConfirmed, setPrivacyConfirmed] = useState(false);
  const [docketId, setDocketId] = useState("MC-2025-7842");
  const [copied, setCopied] = useState(false);

  // Field validation error states
  const [errors, setErrors] = useState<{
    email?: boolean;
    category?: boolean;
    message?: boolean;
    privacy?: boolean;
  }>({});

  const validate = () => {
    const newErrors: {
      email?: boolean;
      category?: boolean;
      message?: boolean;
      privacy?: boolean;
    } = {};

    if (responseNeeded && (!email || !email.includes("@"))) {
      newErrors.email = true;
    }
    if (!category) {
      newErrors.category = true;
    }
    if (!message || message.trim().length < 15) {
      newErrors.message = true;
    }
    if (!privacyConfirmed) {
      newErrors.privacy = true;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setFormState("error");
      return;
    }

    setFormState("loading");
    setTimeout(() => {
      setDocketId(`MC-2025-${Math.floor(1000 + Math.random() * 9000)}`);
      setFormState("success");
    }, 1200);
  };

  const handleStateSelect = (state: FormState) => {
    setFormState(state);
    if (state === "error") {
      setErrors({
        email: true,
        category: true,
        message: true,
        privacy: true,
      });
    } else {
      setErrors({});
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setCategory("");
    setRelatedEntity("");
    setMessage("");
    setPrivacyConfirmed(false);
    setResponseNeeded(true);
    setErrors({});
    setFormState("default");
  };

  const copyDocket = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(docketId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const simulateRetry = () => {
    setFormState("loading");
    setTimeout(() => {
      setDocketId(`MC-2025-${Math.floor(1000 + Math.random() * 9000)}`);
      setFormState("success");
    }, 1400);
  };

  return (
    <>
      <Header />

      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* Subtle Header Aura */}
          <div className="w-full bg-gradient-to-b from-primary/5 via-surface to-surface pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-4">
              {/* 1. Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-on-surface-variant mb-4 text-xs font-medium">
                <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  <span>Home</span>
                </Link>
                <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
                <span className="text-on-surface font-semibold">Contact &amp; Feedback</span>
              </nav>

              {/* 2. Page Header */}
              <div className="flex flex-col max-w-3xl gap-2 mb-6">
                <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-surface-container-high text-primary text-xs font-semibold tracking-wide border border-surface-container-high">
                  <span className="material-symbols-outlined text-[14px]">assured_workload</span>
                  <span>CITIZEN &amp; CHEMIST SUPPORT DESK</span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight">
                  Contact &amp; Feedback
                </h1>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Help us keep public medicine price information accurate. Report pricing discrepancies, pharmacy data updates, or share platform feedback. Our civic verification desk reviews submissions within 24 to 48 hours.
                </p>
              </div>

              {/* 3. Strict Health Privacy Warning Banner */}
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 mb-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-tertiary-container/20 flex-shrink-0 flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined text-[24px]">gavel</span>
                </div>
                <div className="flex flex-col gap-1 text-on-surface">
                  <span className="text-sm sm:text-base font-bold text-tertiary flex items-center gap-1.5">
                    Do Not Submit Personal Health Information
                  </span>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    MediCompare is a civic drug price transparency directory. For your personal privacy and legal compliance under the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> and CDSCO guidelines, do not attach or paste doctor prescriptions, patient pathology reports, clinical history, or medical treatment queries. This portal is strictly for directory data integrity and chemist catalog audits.
                  </p>
                </div>
              </div>

              {/* 4. Interactive State Switcher Bar (QA Simulation) */}
              <div className="bg-surface-container-lowest p-2.5 rounded-xl shadow-xs border border-surface-container mb-8 flex flex-col md:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-[20px]">tune</span>
                  <span className="text-xs font-bold uppercase tracking-wider">State Simulation:</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => handleStateSelect("default")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      formState === "default"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    1. Default Form
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStateSelect("error")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      formState === "error"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    2. Validation Error
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStateSelect("loading")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      formState === "loading"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    3. Submitting...
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStateSelect("success")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      formState === "success"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    4. Success Confirmation
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStateSelect("failed")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      formState === "failed"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    5. Network Error (Retry)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Two-Column Form & Reference Body */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT COLUMN: 60% Width (col-span-7) */}
              <section className="lg:col-span-7 flex flex-col gap-6">
                {/* CARD CONTAINER FOR MAIN FORM & ALTERNATIVE STATES */}
                <div className="bg-surface-container-lowest rounded-xl p-4 sm:p-6 shadow-xs border border-surface-container relative">
                  {/* STATE 4: SUCCESS VIEW */}
                  {formState === "success" && (
                    <div className="flex flex-col items-center text-center py-8 px-4">
                      <div className="w-16 h-16 rounded-full bg-secondary-container/30 text-secondary flex items-center justify-center mb-4">
                        <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          check_circle
                        </span>
                      </div>
                      <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary-container/40 px-3 py-1 rounded-full mb-2">
                        Grievance Docket Registered
                      </span>
                      <h2 className="text-2xl font-bold text-on-surface">Report Submitted Successfully</h2>
                      <div className="bg-surface-container-low px-4 py-2 rounded-lg my-4 inline-flex items-center gap-3 border border-surface-container">
                        <span className="text-xs text-on-surface-variant font-medium">Tracking Docket:</span>
                        <span className="text-base font-bold text-primary tracking-wide">{docketId}</span>
                        <button
                          type="button"
                          onClick={copyDocket}
                          className="text-on-surface-variant hover:text-primary p-1 transition-colors"
                          title="Copy Docket ID"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            {copied ? "done" : "content_copy"}
                          </span>
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mb-6 leading-relaxed">
                        Thank you for contributing to public healthcare transparency. Our pharmaceutical field audit team has logged this issue. A verification snapshot will be initiated against DPCO schedules within <strong>24 to 48 hours</strong>.
                      </p>
                      <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                        <button
                          type="button"
                          onClick={() => handleStateSelect("default")}
                          className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors shadow-xs"
                        >
                          Submit Another Report
                        </button>
                        <Link
                          href="/search"
                          className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-semibold text-center hover:bg-surface-container-high transition-colors border border-surface-container"
                        >
                          Return to Search Directory
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* STATE 5: NETWORK ERROR VIEW */}
                  {formState === "failed" && (
                    <div className="mb-6 rounded-xl bg-error-container/40 border border-error/20 p-4 text-on-surface">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-error/10 text-error flex-shrink-0 flex items-center justify-center">
                          <span className="material-symbols-outlined text-[24px]">cloud_off</span>
                        </div>
                        <div className="flex flex-col gap-1 flex-1">
                          <h3 className="text-base font-bold text-error">Network Submission Interrupted</h3>
                          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                            We were unable to reach the Grievance Dispatch Server (Error 504: Gateway Timeout). Your filled draft and pricing attachments have been preserved locally.
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={simulateRetry}
                              className="px-4 py-2 rounded-lg bg-error text-on-error text-xs font-semibold hover:opacity-90 flex items-center gap-1.5 shadow-xs"
                            >
                              <span className="material-symbols-outlined text-[16px]">refresh</span>
                              <span>Retry Dispatch Now</span>
                            </button>
                            <span className="text-[11px] text-on-surface-variant">Saved 1 min ago in local browser buffer</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PRIMARY FORM (Shown in default, error, and failed states) */}
                  {formState !== "success" && (
                    <form className="flex flex-col gap-6" onSubmit={handleFormSubmit}>
                      {/* Field 1: Name (Optional) */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-baseline">
                          <label className="text-sm text-on-surface font-bold" htmlFor="reporter-name">
                            Your Full Name <span className="font-normal text-on-surface-variant text-xs">(Optional)</span>
                          </label>
                          <span className="text-xs text-on-surface-variant">Max 60 chars</span>
                        </div>
                        <div className="relative">
                          <input
                            id="reporter-name"
                            type="text"
                            maxLength={60}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Ramesh Kumar"
                            className="w-full h-11 px-4 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline-variant text-sm focus:bg-surface border border-surface-container transition-all outline-hidden shadow-xs focus:shadow-md"
                          />
                        </div>
                        <p className="text-xs text-on-surface-variant">Reports may be made anonymously if you prefer not to share personal identity.</p>
                      </div>

                      {/* Field 2: Response Opt-in & Email Address */}
                      <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container flex flex-col gap-3">
                        <label className="flex items-start gap-3 cursor-pointer select-none">
                          <input
                            id="chk-response-needed"
                            type="checkbox"
                            checked={responseNeeded}
                            onChange={(e) => setResponseNeeded(e.target.checked)}
                            className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary focus:ring-offset-0 transition-colors accent-primary cursor-pointer"
                          />
                          <div className="flex flex-col">
                            <span className="text-sm text-on-surface font-semibold">I would like a direct status response regarding this discrepancy report</span>
                            <span className="text-xs text-on-surface-variant">Our audit team will send resolution updates and verification timelines to your email.</span>
                          </div>
                        </label>

                        {responseNeeded && (
                          <div className="flex flex-col gap-1.5 pt-1">
                            <div className="flex justify-between items-baseline">
                              <label className="text-xs text-on-surface font-bold" htmlFor="reporter-email">
                                Email Address <span className="text-error">*</span>
                              </label>
                              {errors.email && (
                                <span className="text-xs text-error font-medium">Valid email required for replies</span>
                              )}
                            </div>
                            <div className="relative">
                              <input
                                id="reporter-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@domain.com"
                                className={`w-full h-11 px-4 pr-10 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline-variant text-sm focus:bg-surface transition-all outline-hidden shadow-xs focus:shadow-md ${
                                  errors.email
                                    ? "ring-2 ring-error bg-error-container/20 border-error"
                                    : "border border-surface-container"
                                }`}
                              />
                              <span className="material-symbols-outlined absolute right-3 top-3 text-outline-variant text-[20px] pointer-events-none">
                                mail
                              </span>
                            </div>
                            <span className="text-xs text-on-surface-variant">We never share your email with retail chemists or marketing third parties.</span>
                          </div>
                        )}
                      </div>

                      {/* Field 3: Category Select */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-baseline">
                          <label className="text-sm text-on-surface font-bold" htmlFor="category-select">
                            Inquiry / Feedback Category <span className="text-error">*</span>
                          </label>
                          {errors.category && (
                            <span className="text-xs text-error font-medium">Please select a reason</span>
                          )}
                        </div>
                        <div className="relative">
                          <select
                            id="category-select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={`w-full h-11 px-4 pr-10 rounded-lg bg-surface-container-lowest text-on-surface text-sm appearance-none focus:bg-surface transition-all outline-hidden shadow-xs focus:shadow-md cursor-pointer ${
                              errors.category
                                ? "ring-2 ring-error bg-error-container/20 border-error"
                                : "border border-surface-container"
                            }`}
                          >
                            <option value="">Select an inquiry or discrepancy type...</option>
                            <option value="price-diff">Incorrect price (e.g., store counter price higher than app quote)</option>
                            <option value="pharmacy-details">Incorrect pharmacy details (e.g., wrong phone, address, operating hours)</option>
                            <option value="product-mismatch">Product mismatch (e.g., salt composition or pack unit disparity)</option>
                            <option value="stock-accuracy">Stock information (e.g., indicated in-stock but reported unavailable)</option>
                            <option value="tech-bug">Technical platform issue (e.g., search filter bug or map rendering)</option>
                            <option value="chemist-onboard">Pharmacy partnership (e.g., onboarding retail chemist license Form 20/21)</option>
                            <option value="other">Other general citizen or caregiver inquiry</option>
                          </select>
                          <span className="material-symbols-outlined absolute right-3 top-2.5 text-on-surface-variant pointer-events-none text-[22px]">
                            expand_more
                          </span>
                        </div>
                      </div>

                      {/* Field 4: Related Pharmacy or Medicine (Optional) */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-baseline">
                          <label className="text-sm text-on-surface font-bold" htmlFor="related-entity">
                            Related Pharmacy or Medicine <span className="font-normal text-on-surface-variant text-xs">(Optional)</span>
                          </label>
                          <span className="text-xs text-outline">Search directory tags</span>
                        </div>
                        <div className="relative">
                          <input
                            id="related-entity"
                            type="text"
                            value={relatedEntity}
                            onChange={(e) => setRelatedEntity(e.target.value)}
                            placeholder="e.g. Jan Aushadhi Kendra #412 or Paracetamol 650mg"
                            className="w-full h-11 px-4 pl-10 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline-variant text-sm focus:bg-surface border border-surface-container transition-all outline-hidden shadow-xs focus:shadow-md"
                          />
                          <span className="material-symbols-outlined absolute left-3 top-2.5 text-outline-variant text-[20px] pointer-events-none">
                            local_pharmacy
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant">Adding the exact pharmacy license name or brand helps our verification agents locate the record instantly.</p>
                      </div>

                      {/* Field 5: Detailed Message */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-baseline">
                          <label className="text-sm text-on-surface font-bold" htmlFor="detailed-message">
                            Detailed Message &amp; Context <span className="text-error">*</span>
                          </label>
                          <span className="text-xs text-on-surface-variant font-medium">
                            {message.length} / 1000
                          </span>
                        </div>
                        <textarea
                          id="detailed-message"
                          maxLength={1000}
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={`Please describe the discrepancy clearly. Help us by including:\n1. Date and approximate time of your store visit or quote\n2. Quoted counter price vs price shown on MediCompare\n3. Specific batch or manufacturer if known...`}
                          className={`w-full p-4 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline-variant text-sm focus:bg-surface transition-all outline-hidden shadow-xs focus:shadow-md resize-none leading-relaxed ${
                            errors.message
                              ? "ring-2 ring-error bg-error-container/20 border-error"
                              : "border border-surface-container"
                          }`}
                        />
                        {errors.message && (
                          <span className="text-xs text-error font-medium">Please provide at least 15 characters explaining the situation</span>
                        )}
                      </div>

                      {/* Field 6: Acknowledgement Checkbox */}
                      <div className="p-3 rounded-lg bg-surface-container/50 border border-surface-container">
                        <label className="flex items-start gap-3 cursor-pointer select-none">
                          <input
                            id="chk-privacy-confirm"
                            type="checkbox"
                            checked={privacyConfirmed}
                            onChange={(e) => setPrivacyConfirmed(e.target.checked)}
                            className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary focus:ring-offset-0 transition-colors accent-primary cursor-pointer"
                          />
                          <span className="text-xs sm:text-sm text-on-surface leading-snug">
                            I confirm that this report contains <strong>no confidential patient medical records</strong>, diagnostic laboratory scans, or doctor&apos;s private patient sheets, complying with Indian DPDP Act provisions.
                          </span>
                        </label>
                        {errors.privacy && (
                          <span className="mt-1 text-xs text-error font-semibold block pl-7">
                            You must confirm compliance before submitting.
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <button
                          id="btn-submit-form"
                          type="submit"
                          className="w-full sm:w-auto px-8 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                        >
                          <span>Submit Feedback / Report</span>
                          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="text-xs text-on-surface-variant hover:text-primary transition-colors underline py-2 cursor-pointer"
                        >
                          Clear form entries
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STATE 3: SUBMITTING / LOADING OVERLAY */}
                  {formState === "loading" && (
                    <div className="absolute inset-0 bg-surface/90 backdrop-blur-xs rounded-xl flex flex-col items-center justify-center z-20">
                      <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4" />
                      <p className="text-base font-bold text-on-surface">Validating &amp; Routing Docket...</p>
                      <p className="text-xs text-on-surface-variant mt-1">Connecting to MediCompare National Health Stack Gateway</p>
                    </div>
                  )}
                </div>

                {/* Verification Commitment Strip */}
                <div className="rounded-xl bg-surface-container-low p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-surface-container">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">Civic Open Data Guarantee</span>
                      <span className="text-xs text-on-surface-variant">Reports result in physical or telephonic chemist reconciliation within 48 hours.</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary px-3 py-1 bg-surface-container rounded self-start sm:self-auto border border-surface-container-high">
                    ISO 27001 Security Standard
                  </span>
                </div>
              </section>

              {/* RIGHT COLUMN: 40% Width (col-span-5) */}
              <aside className="lg:col-span-5 flex flex-col gap-4">
                {/* Card: Official Nodal Contacts & Desks */}
                <div className="bg-surface-container-lowest rounded-xl p-4 sm:p-6 shadow-xs border border-surface-container flex flex-col gap-4">
                  <div className="flex items-center gap-1.5 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-[22px]">contact_support</span>
                    <h2 className="text-base font-bold">Official Nodal Desks</h2>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    For structured escalations, institutional partnerships, or regulatory inquiries, contact our specialized nodal desks:
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {/* Citizen Grievance */}
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col gap-0.5 border border-surface-container">
                      <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">Citizen Grievance Desk</span>
                      <a
                        className="text-xs text-primary font-semibold hover:underline flex items-center justify-between"
                        href="mailto:grievance@medicompare.in"
                      >
                        <span>grievance@medicompare.in</span>
                        <span className="material-symbols-outlined text-[16px]">mail</span>
                      </a>
                      <span className="text-[11px] text-on-surface-variant">Turnaround: &lt; 24 business hours</span>
                    </div>

                    {/* Chemist Onboarding */}
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col gap-0.5 border border-surface-container">
                      <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">Chemist Partner Onboarding</span>
                      <a
                        className="text-xs text-primary font-semibold hover:underline flex items-center justify-between"
                        href="mailto:partners@medicompare.in"
                      >
                        <span>partners@medicompare.in</span>
                        <span className="material-symbols-outlined text-[16px]">storefront</span>
                      </a>
                      <span className="text-[11px] text-on-surface-variant">Catalog updates &amp; API synchronization</span>
                    </div>

                    {/* Regulatory & Pharmacovigilance */}
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col gap-0.5 border border-surface-container">
                      <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">Regulatory &amp; Legal Compliance</span>
                      <a
                        className="text-xs text-primary font-semibold hover:underline flex items-center justify-between"
                        href="mailto:compliance@medicompare.in"
                      >
                        <span>compliance@medicompare.in</span>
                        <span className="material-symbols-outlined text-[16px]">shield</span>
                      </a>
                      <span className="text-[11px] text-on-surface-variant">NPPA &amp; CDSCO gazette alignments</span>
                    </div>

                    {/* Phone helpline */}
                    <div className="p-3 rounded-lg bg-surface-container flex flex-col gap-0.5 border border-surface-container-high">
                      <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">Toll-Free Public Directory Helpline</span>
                      <div className="flex items-center justify-between">
                        <span className="text-base font-extrabold text-secondary">1800-11-2025</span>
                        <span className="material-symbols-outlined text-secondary text-[20px]">call</span>
                      </div>
                      <span className="text-[11px] text-on-surface-variant">Mon – Sat, 09:30 AM – 06:30 PM IST</span>
                    </div>
                  </div>
                </div>

                {/* Card: Common Inquiries & Instant Links */}
                <div className="bg-surface-container-lowest rounded-xl p-4 sm:p-6 shadow-xs border border-surface-container flex flex-col gap-3">
                  <div className="flex items-center gap-1.5 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-[20px]">quick_reference</span>
                    <h3 className="text-base font-bold">Common Inquiries</h3>
                  </div>
                  <div className="divide-y divide-surface-container flex flex-col">
                    <Link
                      className="py-2.5 flex items-center justify-between group text-on-surface hover:text-primary transition-colors"
                      href="/faqs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline-variant group-hover:text-primary text-[18px]">help_outline</span>
                        <span className="text-xs font-semibold">Frequently Asked Questions (FAQs)</span>
                      </div>
                      <span className="material-symbols-outlined text-[16px] text-outline-variant group-hover:translate-x-0.5 transition-transform">
                        arrow_forward
                      </span>
                    </Link>
                    <Link
                      className="py-2.5 flex items-center justify-between group text-on-surface hover:text-primary transition-colors"
                      href="/how-it-works"
                    >
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline-variant group-hover:text-primary text-[18px]">account_tree</span>
                        <span className="text-xs font-semibold">How It Works: Our Verification Model</span>
                      </div>
                      <span className="material-symbols-outlined text-[16px] text-outline-variant group-hover:translate-x-0.5 transition-transform">
                        arrow_forward
                      </span>
                    </Link>
                    <Link
                      className="py-2.5 flex items-center justify-between group text-on-surface hover:text-primary transition-colors"
                      href="/how-it-works"
                    >
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline-variant group-hover:text-primary text-[18px]">receipt_long</span>
                        <span className="text-xs font-semibold">Chemist Self-Reporting Guidelines</span>
                      </div>
                      <span className="material-symbols-outlined text-[16px] text-outline-variant group-hover:translate-x-0.5 transition-transform">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Card: DPCO Statutory Discrepancy Protocol */}
                <div className="bg-gradient-to-br from-surface-container-high to-surface-container rounded-xl p-4 shadow-xs border border-surface-container flex flex-col gap-1.5 text-on-surface">
                  <div className="flex items-center gap-1.5 text-primary font-bold">
                    <span className="material-symbols-outlined text-[20px]">policy</span>
                    <span className="text-xs uppercase tracking-wider">DPCO Statutory Protocol</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    All price discrepancies involving scheduled formulations are cross-referenced with the <strong>National Pharmaceutical Pricing Authority (NPPA)</strong> ceiling price gazette. When a retail pharmacy is verified to consistently charge above the statutory Maximum Retail Price (MRP), an automated report summary is flagged for citizen guidance.
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-primary text-xs font-semibold">
                    <span>Drugs (Prices Control) Order Compliant</span>
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
