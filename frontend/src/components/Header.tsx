"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderProps {
  currentLocality?: string;
  onEditLocality?: () => void;
}

export default function Header({
  currentLocality = "Koramangala, Bengaluru",
  onEditLocality,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Medicine Search", href: "/" },
    { label: "Nearby Pharmacies", href: "/nearby-pharmacies" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "For Pharmacies", href: "/for-pharmacies" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 max-w-7xl mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop flex items-center justify-between gap-space-md">
        {/* Brand & Desktop Navigation */}
        <div className="flex items-center gap-space-lg">
          <Link href="/" className="flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-on-primary font-bold text-lg shadow-sm">
              <span className="material-symbols-outlined text-[20px]">medication</span>
            </div>
            <span className="flex items-baseline">
              <span className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
                Medi
              </span>
              <span className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
                Compare
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-space-xs">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-space-md py-space-sm rounded-lg transition-colors font-label-lg text-label-lg ${
                    isActive
                      ? "bg-primary-container text-on-primary font-semibold shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section: Locality, Sign In, Profile, Mobile Menu */}
        <div className="flex items-center gap-space-md">
          <button
            onClick={onEditLocality}
            className="hidden sm:flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-surface-container-low hover:bg-surface-container-high transition-colors"
            type="button"
            title="Change selected locality"
          >
            <span className="material-symbols-outlined text-primary text-[18px]">
              location_on
            </span>
            <span className="font-label-md text-label-md text-on-surface font-medium truncate max-w-[160px]">
              {currentLocality}
            </span>
            <span className="font-label-sm text-label-sm text-primary underline ml-space-xs">
              Edit
            </span>
          </button>

          <Link
            href="/sign-in"
            className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors hidden md:inline-block"
          >
            Sign In
          </Link>

          <Link
            href="/sign-in"
            aria-label="User account"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-on-primary text-[18px]">
              person
            </span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            aria-label="Open navigation menu"
            className="lg:hidden flex items-center justify-center p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-low"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-b border-outline-variant/30 px-margin sm:px-margin-tablet py-space-md flex flex-col gap-space-sm shadow-lg">
          <div className="sm:hidden flex items-center justify-between pb-space-sm border-b border-outline-variant/20">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-primary text-[18px]">
                location_on
              </span>
              <span className="font-label-md text-label-md text-on-surface font-medium">
                {currentLocality}
              </span>
            </div>
            <button
              onClick={onEditLocality}
              className="font-label-sm text-label-sm text-primary underline"
            >
              Edit
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-space-md py-2.5 rounded-lg font-label-lg text-label-lg transition-colors ${
                    isActive
                      ? "bg-primary-container text-on-primary font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/sign-in"
              onClick={() => setMobileMenuOpen(false)}
              className="px-space-md py-2.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
            >
              Sign In / Chemist Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
