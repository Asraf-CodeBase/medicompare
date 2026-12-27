import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/30 py-space-xl">
      <div className="max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-desktop mb-space-xl">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-xs">
              <div className="w-6 h-6 rounded-md bg-primary-container flex items-center justify-center text-on-primary font-bold text-xs shadow-sm">
                <span className="material-symbols-outlined text-[16px]">medication</span>
              </div>
              <span className="font-headline-sm text-headline-sm text-primary font-bold">
                Medi
              </span>
              <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Compare
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md leading-relaxed">
              MediCompare is an informational price discovery directory. We do not
              sell pharmaceuticals directly or replace certified medical advice.
            </p>
            <div className="flex items-center gap-space-xs text-on-surface-variant pt-space-xs">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                verified
              </span>
              <span className="font-label-sm text-label-sm">
                Compliant with Indian Drugs &amp; Cosmetics Act guidelines for health directories
              </span>
            </div>
          </div>

          {/* Quick Directory Col */}
          <div className="md:col-span-4">
            <h4 className="font-label-lg text-label-lg text-on-surface font-semibold mb-space-md">
              Quick Directory
            </h4>
            <div className="grid grid-cols-2 gap-space-sm">
              <Link
                href="/about-us"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                About
              </Link>
              <Link
                href="/privacy-policy"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/terms-of-service"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/faqs"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                FAQs
              </Link>
              <Link
                href="/contact#feedback"
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Feedback
              </Link>
            </div>
          </div>

          {/* Chemist Network Col */}
          <div className="md:col-span-3 flex flex-col gap-space-sm">
            <h4 className="font-label-lg text-label-lg text-on-surface font-semibold mb-space-xs">
              Chemist Network
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Are you a licensed chemist? Partner with MediCompare to list inventory
              and serve neighborhood patients.
            </p>
            <Link
              href="/for-pharmacies"
              className="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold hover:underline mt-space-xs"
            >
              <span>Register Pharmacy Partner</span>
              <span className="material-symbols-outlined text-[14px]">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-space-md border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2025 MediCompare India. All rights reserved.
          </p>
          <div className="flex items-center gap-space-lg text-on-surface-variant font-label-sm text-label-sm">
            <span>National Health Stack Ready</span>
            <span>Govt. Verified Chemist Database</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
