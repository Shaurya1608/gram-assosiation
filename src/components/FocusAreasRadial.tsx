"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";

interface FocusPillar {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  sdg: string;
  metric: string;
  accentColor: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  href: string;
  ctaLabel: string;
  svgIcon: React.ReactNode;
}

const PILLARS: FocusPillar[] = [
  {
    id: "water",
    number: "01",
    title: "Water & Ecological Security",
    shortTitle: "Water Security",
    description: "Perennial spring protection & gravity pipeline grids",
    detail:
      "Reviving hilltop springs, silted village ponds (Talabs), and community aquifers using zero-power gravity engineering and rainwater harvesting.",
    sdg: "SDG 6",
    metric: "2,500+ L/Day",
    accentColor: "#4E7882",
    iconBg: "#EBF2F4",
    iconBorder: "#D0DFE3",
    iconColor: "#4E7882",
    href: "/programs",
    ctaLabel: "Explore Water Programs",
    svgIcon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    id: "governance",
    number: "02",
    title: "Enhanced Governance",
    shortTitle: "Governance",
    description: "100% community-led Gram Panchayats & Jal Samitis",
    detail:
      "Strengthening local village water committees and participatory Gram Sabhas so rural families govern, maintain, and protect every commons asset.",
    sdg: "SDG 16",
    metric: "100% Community-Led",
    accentColor: "#6E824F",
    iconBg: "#EFF4E8",
    iconBorder: "#D5E0C6",
    iconColor: "#6E824F",
    href: "/about-us",
    ctaLabel: "Read Our Governance Story",
    svgIcon: (
      <svg className="w-5 h-5 fill-none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: "livelihood",
    number: "03",
    title: "Sustainable Livelihood",
    shortTitle: "Livelihoods",
    description: "Tribal women's SHGs & biodegradable Sal tableware",
    detail:
      "Equipping women's Self-Help Groups and smallholder farmers with green enterprises, ecotourism, and FPO collectives to triple household incomes.",
    sdg: "SDG 8",
    metric: "3x Household Income",
    accentColor: "#8A7340",
    iconBg: "#F7F3E9",
    iconBorder: "#E7DFC9",
    iconColor: "#8A7340",
    href: "/programs",
    ctaLabel: "Explore Livelihood Programs",
    svgIcon: (
      <svg className="w-5 h-5 fill-none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
  },
  {
    id: "healthcare",
    number: "04",
    title: "Healthcare",
    shortTitle: "Healthcare",
    description: "Zero fluorosis initiative & preventative health camps",
    detail:
      "Combating endemic dental and skeletal fluorosis through grassroots water-quality testing, adsorption filtration, and preventive village health camps.",
    sdg: "SDG 3",
    metric: "Zero Fluorosis Target",
    accentColor: "#8A5559",
    iconBg: "#F7EDEE",
    iconBorder: "#E6D3D5",
    iconColor: "#8A5559",
    href: "/programs",
    ctaLabel: "See Health Initiatives",
    svgIcon: (
      <svg className="w-5 h-5 fill-none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
  {
    id: "education",
    number: "05",
    title: "Education",
    shortTitle: "Education",
    description: "Mobile Chaupal classrooms & youth water labs",
    detail:
      "Bridging the rural learning gap through Digital Bridge Schools, IIM Shodhyatra immersions, and hands-on youth water conservation labs.",
    sdg: "SDG 4",
    metric: "12,000+ Students",
    accentColor: "#487A4F",
    iconBg: "#ECF4EE",
    iconBorder: "#D1E3D5",
    iconColor: "#487A4F",
    href: "/water-ride",
    ctaLabel: "Explore The Water Ride",
    svgIcon: (
      <svg className="w-5 h-5 fill-none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
];

export default function FocusAreasRadial({
  onNavigate: _onNavigate,
}: {
  onNavigate?: (id: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [inView, setInView] = useState<boolean>(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const currentPillar = PILLARS[activeIdx];

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev === 0 ? PILLARS.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev === PILLARS.length - 1 ? 0 : prev + 1));
  }, []);

  // Scroll-into-view reveal
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth 5s auto-transition across the 5 pillars (pauses on hover/focus)
  useEffect(() => {
    if (!inView || isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [inView, isPaused, handleNext]);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full max-w-7xl mx-auto flex flex-col gap-8 sm:gap-10"
    >
      {/* Clean Centered Editorial Header */}
      <div
        className={`flex flex-col items-center text-center max-w-2xl mx-auto gap-3 transition-all duration-700 ease-out ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-sans font-light text-[#1F2B1A] tracking-[-0.02em] leading-[1.14]">
          Holistic Pillars of Village Self-Reliance
        </h2>
        <p className="text-sm sm:text-base text-[#5C6B55] max-w-xl leading-relaxed">
          At the core of every GRAM initiative is the rural family and land, surrounded by five interconnected pathways to lifelong dignity.
        </p>
      </div>

      {/* ======================================================== */}
      {/* TOP STAGE: THE HUMAN CORE + ANIMATED PILLAR SPOTLIGHT    */}
      {/* ======================================================== */}
      <div
        className={`relative overflow-hidden bg-[#153D26] text-white ring-1 ring-[#1F2B1A]/15 p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-700 ease-out delay-100 ${
          inView
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-5 scale-[0.985]"
        }`}
      >
        {/* Subtle Ambient Glow */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-20 bg-[#A9B689]"
        />

        {/* Left (5 Cols): Floating Human Core Visual on White Medallion */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative z-10">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Concentric Halos */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/25" />
            <div className="absolute inset-4 rounded-full border border-white/15 bg-white/5" />
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden bg-white p-1.5 shadow-xl animate-gram-float-a">
              <Image
                src="/images/focus-areas-family.png"
                alt="Rural Mother & Child — Heart of GRAM Community Development"
                fill
                sizes="(max-width: 640px) 176px, 208px"
                className="object-contain object-center transition-transform duration-500 hover:scale-103"
                priority
              />
            </div>
          </div>

          <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 ring-1 ring-white/20 text-[11px] font-medium text-white">
            <span className="w-2 h-2 rounded-full bg-[#A9B689] animate-pulse" />
            <span>The Human Core · 100+ Hamlets</span>
          </div>
        </div>

        {/* Right (7 Cols): Animated Pillar Content Swap */}
        <div
          key={currentPillar.id}
          className="lg:col-span-7 flex flex-col justify-between gap-5 relative z-10 animate-gram-pillar-enter"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 border border-white/15 text-[#A9B689]">
                {currentPillar.svgIcon}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#A9B689]">
                  PILLAR {currentPillar.number}
                </span>
                <span className="text-white/30">/</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 ring-1 ring-white/20 text-[11px] font-medium text-white">
                  {currentPillar.sdg}
                </span>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/12 text-[#D4E2C1] border border-white/20">
              {currentPillar.metric}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-light text-white tracking-[-0.02em] leading-snug">
              {currentPillar.title}
            </h3>
            <p className="text-sm sm:text-base font-light text-white/80 leading-relaxed max-w-2xl">
              {currentPillar.detail}
            </p>
          </div>

          {/* Spotlight Action & Step Controls */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={currentPillar.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF4E8] text-[#153D26] text-xs font-bold tracking-wider uppercase transition-all shadow-2xs hover:scale-102 active:scale-98 group"
            >
              <span>{currentPillar.ctaLabel}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-mono text-white/70 hidden sm:inline">
                0{activeIdx + 1} / 0{PILLARS.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous focus area"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white ring-1 ring-white/20 flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next focus area"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white ring-1 ring-white/20 flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* BOTTOM DOCK: TRANSITIONABLE 5-PILLAR SELECTOR ROW        */}
      {/* ======================================================== */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 transition-all duration-700 ease-out delay-200 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        {PILLARS.map((pillar, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={pillar.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className={`relative text-left p-4 sm:p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between gap-3 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#526639] overflow-hidden ${
                isActive
                  ? "bg-white shadow-sm -translate-y-1 border-2"
                  : "bg-[#F8FAF6] hover:bg-white hover:-translate-y-0.5 border border-[#1F2B1A]/10 hover:border-[#A9B689]/60"
              }`}
              style={{
                borderColor: isActive ? pillar.accentColor : undefined,
                boxShadow: isActive
                  ? `0 10px 24px -8px ${pillar.accentColor}30`
                  : undefined,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300"
                  style={{
                    backgroundColor: pillar.iconBg,
                    border: `1px solid ${pillar.iconBorder}`,
                    color: pillar.iconColor,
                    transform: isActive ? "scale(1.06)" : "scale(1)",
                  }}
                >
                  {pillar.svgIcon}
                </div>
                <span
                  className="text-[11px] font-mono font-bold transition-colors duration-300"
                  style={{ color: isActive ? pillar.accentColor : "#5C6B55" }}
                >
                  {pillar.number}
                </span>
              </div>

              <div>
                <h4 className="font-sans text-sm sm:text-[15px] font-medium text-[#1F2B1A] leading-snug">
                  {pillar.title}
                </h4>
                <p className="text-[11px] text-[#5C6B55] mt-1 leading-relaxed line-clamp-2">
                  {pillar.description}
                </p>
              </div>

              {/* Smooth Animated Auto-Progress / Active Bar */}
              <div className="w-full h-1 rounded-full bg-[#E5ECD9] overflow-hidden">
                {isActive && !isPaused ? (
                  <div
                    key={`prog-${pillar.id}-${activeIdx}`}
                    className="w-full h-full rounded-full animate-gram-progress-fill"
                    style={{ backgroundColor: pillar.accentColor }}
                  />
                ) : (
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? "100%" : "0%",
                      backgroundColor: pillar.accentColor,
                    }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
