"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface SiteNavbarProps {
  activePage: "home" | "about" | "programs" | "water-ride";
  overlayHero?: boolean;
  onScrollToSection?: (id: string) => void;
  onScrollToTop?: () => void;
}

export default function SiteNavbar({
  activePage,
  overlayHero = false,
  onScrollToSection,
  onScrollToTop,
}: SiteNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const updateScroll = () => {
      rafId = null;
      setIsScrolled(window.scrollY > 50);
    };
    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

  const showFloatingPill = !overlayHero || isScrolled;

  const handleHomeClick = (e: React.MouseEvent) => {
    if (activePage === "home" && onScrollToTop) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onScrollToTop();
    } else {
      setMobileMenuOpen(false);
    }
  };

  const handleAnchorClick = (e: React.MouseEvent, id: string) => {
    if (activePage === "home" && onScrollToSection) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onScrollToSection(id);
    } else {
      setMobileMenuOpen(false);
    }
  };

  const navLinkClass = (isActive: boolean) => {
    if (!showFloatingPill) {
      return `text-[13px] transition-colors whitespace-nowrap px-2.5 py-1.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#6BA336]/50 ${
        isActive
          ? "font-semibold text-[#153D26] underline decoration-[#6BA336] decoration-2 underline-offset-8"
          : "font-medium text-[#243120] hover:text-[#153D26]"
      }`;
    }
    if (isActive) {
      return "text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#153D26] text-white shadow-2xs transition-all whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#153D26]/40";
    }
    return "text-xs font-medium px-3 py-1.5 rounded-full text-[#42503B] hover:bg-[#EFF4E8] hover:text-[#153D26] transition-all whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#6BA336]/50";
  };

  return (
    <>
      <header
        className={`${
          overlayHero
            ? isScrolled
              ? "fixed top-3.5 sm:top-4 inset-x-0 px-3 sm:px-6 md:px-10"
              : "fixed top-0 inset-x-0 px-0"
            : "sticky top-3 sm:top-4 px-3 sm:px-6 md:px-10"
        } z-50 w-full pointer-events-none transition-all duration-300`}
      >
        <div
          className={`pointer-events-auto transform-gpu flex items-center justify-between gap-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showFloatingPill
              ? "max-w-7xl mx-auto rounded-full bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(20,40,25,0.12)] ring-1 ring-[#1F2B1A]/10 py-1.5 pl-4 sm:pl-6 pr-1.5"
              : "relative w-full bg-white border-b border-[#1F2B1A]/10 py-3 px-4 sm:px-8 lg:px-10"
          }`}
        >
          {/* Left: Center-positioned Logo when floating, or Institutional Text Nav when at Hero Top */}
          {!showFloatingPill ? (
            <>
              <nav className="hidden lg:flex items-center gap-2 xl:gap-3">
                <Link
                  href="/about-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(activePage === "about")}
                >
                  About us
                </Link>
                <Link
                  href="/programs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(activePage === "programs")}
                >
                  Programs
                </Link>
                <Link
                  href="/water-ride"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(activePage === "water-ride")}
                >
                  Water Ride
                </Link>
              </nav>

              {/* Center Brand Mark on Hero Institutional Header */}
              <Link
                href="/"
                onClick={handleHomeClick}
                className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex items-center gap-2 shrink-0 group transition-transform hover:scale-102"
              >
                <Image
                  src="/images/gram-logo.png"
                  alt="GRAM Association"
                  width={150}
                  height={48}
                  priority
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>
            </>
          ) : (
            <>
              {/* Floating Pill Left Logo */}
              <Link
                href="/"
                onClick={handleHomeClick}
                className="flex items-center gap-2 shrink-0 group transition-transform hover:scale-102"
              >
                <Image
                  src="/images/gram-logo.png"
                  alt="GRAM Association"
                  width={140}
                  height={46}
                  priority
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>

              {/* Floating Pill Center Nav */}
              <nav className="hidden lg:flex items-center gap-1 transition-all duration-300">
                <Link
                  href="/"
                  onClick={handleHomeClick}
                  className={navLinkClass(activePage === "home")}
                >
                  Home
                </Link>
                <Link
                  href="/about-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(activePage === "about")}
                >
                  About Us
                </Link>
                <Link
                  href="/programs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(activePage === "programs")}
                >
                  Programs
                </Link>
                <Link
                  href="/water-ride"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(activePage === "water-ride")}
                >
                  Water Ride
                </Link>
              </nav>
            </>
          )}

          {/* Right: Institutional Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            {!showFloatingPill && (
              <Link
                href="/programs"
                className="hidden sm:inline-flex items-center rounded-full bg-white hover:bg-[#EFF4E8] text-[#153D26] ring-1 ring-[#153D26]/25 text-xs font-semibold px-4 py-2 transition-all hover:scale-102 active:scale-98"
              >
                Programs
              </Link>
            )}
            <Link
              href="/#contact"
              onClick={(e) => handleAnchorClick(e, "contact")}
              className={`hidden sm:inline-flex items-center rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-semibold tracking-wide transition-all duration-300 hover:scale-102 active:scale-98 shadow-xs group ${
                showFloatingPill ? "gap-3 pl-5 pr-1.5 py-1.5" : "gap-2 px-4 py-2"
              }`}
            >
              <span>Contact Us</span>
              {showFloatingPill && (
                <span className="w-7 h-7 rounded-full bg-white text-[#153D26] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6l6 6-6 6"
                    />
                  </svg>
                </span>
              )}
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-[#EFF4E8] hover:bg-[#E4ECE0] text-[#153D26] flex items-center justify-center transition-transform active:scale-95 cursor-pointer shadow-2xs"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer + Dismissible Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <div className="lg:hidden fixed top-20 left-4 right-4 z-50 p-5 rounded-3xl bg-white/98 backdrop-blur-xl ring-1 ring-[#1F2B1A]/10 shadow-2xl flex flex-col gap-2 text-center text-[#1F2B1A] animate-gram-modal-enter">
          <Link
            href="/"
            onClick={handleHomeClick}
            className={`text-sm py-2 rounded-xl ${
              activePage === "home" ? "font-bold bg-[#EFF4E8] text-[#153D26]" : "font-medium text-[#42503B]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-sm py-2 rounded-xl ${
              activePage === "about" ? "font-bold bg-[#EFF4E8] text-[#153D26]" : "font-medium text-[#42503B]"
            }`}
          >
            About Us
          </Link>
          <Link
            href="/programs"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-sm py-2 rounded-xl ${
              activePage === "programs" ? "font-bold bg-[#EFF4E8] text-[#153D26]" : "font-medium text-[#42503B]"
            }`}
          >
            Programs
          </Link>
          <Link
            href="/water-ride"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-sm py-2 rounded-xl ${
              activePage === "water-ride" ? "font-bold bg-[#EFF4E8] text-[#153D26]" : "font-medium text-[#42503B]"
            }`}
          >
            Water Ride
          </Link>
          <Link
            href="/#contact"
            onClick={(e) => handleAnchorClick(e, "contact")}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#153D26] text-white py-2.5 text-xs font-bold tracking-wider uppercase"
          >
            <span>Contact Us</span>
            <span>→</span>
          </Link>
        </div>
        </>
      )}
    </>
  );
}
