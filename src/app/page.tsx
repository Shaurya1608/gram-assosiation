"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import FocusAreasRadial from "@/components/FocusAreasRadial";
import LastingImpactSection from "@/components/LastingImpactSection";
import LinkedInFeedSection from "@/components/LinkedInFeedSection";
import SiteNavbar from "@/components/SiteNavbar";

// Plays once per browser page load / refresh; skips during client-side route changes
let hasPlayedPreloaderInMemory = false;

// ============================================================
// GRAM PILL HERO - WEBSITE LOADING SCREEN PRELOADER
// ============================================================
function GramPillLoader({
  onComplete,
  onSkip,
}: {
  onComplete: () => void;
  onSkip: () => void;
}) {
  const [isLeaving, setIsLeaving] = useState(false);
  const grRef = useRef<HTMLSpanElement | null>(null);
  const amRef = useRef<HTMLSpanElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onSkipRef = useRef(onSkip);
  onCompleteRef.current = onComplete;
  onSkipRef.current = onSkip;

  const handleSkip = useCallback(() => {
    setIsLeaving(true);
    setTimeout(() => {
      onSkipRef.current();
    }, 450);
  }, []);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 1200; // Crisp 60fps ref-driven load (zero React re-renders per frame)
    let rafId: number;
    let timer1: NodeJS.Timeout | null = null;
    let timer2: NodeJS.Timeout | null = null;
    let isFinished = false;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);

      // Vertical draw-in (0..14%), then smooth cubic ease-out horizontal expansion (14%..100%)
      const clipY = p <= 0.14 ? 50 * (1 - p / 0.14) : 0;
      const expandT = p <= 0.14 ? 0 : (p - 0.14) / 0.86;
      const easedExpand = 1 - Math.pow(1 - expandT, 3);

      // Horizontal clip inset from narrow pill (48% each side) to full stadium pill (0%)
      const clipX = 48 * (1 - easedExpand);
      // Slide GR & AM outward on GPU translate3d without layout gap reflow
      const letterShiftEm = 1.56 * (1 - easedExpand);
      const overlayOpacity =
        p <= 0.14 ? 1 : p <= 0.34 ? 1 - (p - 0.14) / 0.2 : 0;
      const percent = Math.min(100, Math.floor(p * 100));

      if (pillRef.current) {
        pillRef.current.style.clipPath = `inset(${clipY}% ${clipX}% round 9999px)`;
      }
      if (grRef.current) {
        grRef.current.style.transform = `translate3d(${letterShiftEm}em, 0, 0)`;
      }
      if (amRef.current) {
        amRef.current.style.transform = `translate3d(${-letterShiftEm}em, 0, 0)`;
      }
      if (overlayRef.current) {
        overlayRef.current.style.opacity = `${overlayOpacity}`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`;
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${percent}%`;
      }

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!isFinished) {
        isFinished = true;
        timer1 = setTimeout(() => {
          setIsLeaving(true);
          timer2 = setTimeout(() => {
            onCompleteRef.current();
          }, 550);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (timer1) clearTimeout(timer1);
      if (timer2) clearTimeout(timer2);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#153D26] text-white flex flex-col justify-between items-center transition-transform duration-600 transform-gpu will-change-transform select-none overflow-hidden ${
        isLeaving ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      {/* Subtle Radial Forest Depth */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(169,182,137,0.14)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      {/* Top Bar with White Brand Logo & Skip Pill */}
      <div className="relative z-10 w-full px-6 py-5 sm:px-12 flex items-center justify-between">
        <Image
          src="/images/gram-logo-white.png"
          alt="GRAM Association"
          width={150}
          height={52}
          priority
          className="h-8 sm:h-9 w-auto object-contain"
        />
        <button
          onClick={handleSkip}
          className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[11px] font-medium tracking-wider transition-all cursor-pointer backdrop-blur-sm"
        >
          SKIP →
        </button>
      </div>

      {/* Center Word & Expanding Motorcycle Stadium Pill (Zero Layout Reflow) */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto px-4">
        <div
          className="flex items-center justify-center font-sans font-light text-white tracking-[-0.04em] leading-[0.8]"
          style={{
            fontSize: "min(19vh, 13vw)",
            gap: "0.08em",
          }}
        >
          <span
            ref={grRef}
            className="inline-block leading-[0.8] select-none will-change-transform"
            style={{ transform: "translate3d(1.56em, 0, 0)" }}
          >
            GR
          </span>

          {/* Fixed-Bounds Stadium Pill Clipped on GPU */}
          <div
            ref={pillRef}
            className="relative overflow-hidden bg-[#0E2B1A] ring-1 ring-white/25 rounded-full flex-shrink-0 shadow-2xl will-change-[clip-path]"
            style={{
              height: "1.68em",
              width: "3.45em",
              clipPath: "inset(50% 48% round 9999px)",
            }}
          >
            <Image
              src="/images/loader-motorcycle.jpg"
              alt="GRAM The Water Ride Expedition Motorcycle"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center pointer-events-none select-none"
            />
            {/* Institutional Green Reveal Overlay */}
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-[#153D26] pointer-events-none will-change-[opacity]"
              style={{ opacity: 1 }}
            />
          </div>

          <span
            ref={amRef}
            className="inline-block leading-[0.8] select-none will-change-transform"
            style={{ transform: "translate3d(-1.56em, 0, 0)" }}
          >
            AM
          </span>
        </div>

        {/* Sleek GPU-Composited Progress Bar & Counter */}
        <div className="mt-9 sm:mt-11 flex flex-col items-center gap-3">
          <div className="w-44 sm:w-64 h-[3px] bg-white/15 rounded-full overflow-hidden">
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#A9B689] to-white rounded-full will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span className="text-[11px] font-mono tracking-[0.2em] text-white/65">
            HARVESTING THE HEAVEN ·{" "}
            <span ref={percentRef} className="text-[#D4E2C1] font-semibold">
              0%
            </span>
          </span>
        </div>
      </div>

      {/* Bottom Institutional Bar */}
      <div className="relative z-10 w-full px-6 py-5 sm:px-12 border-t border-white/10 flex items-center justify-between text-[10.5px] text-white/60 tracking-[0.18em] font-medium">
        <span>GRAM ASSOCIATION · EST. 2019</span>
        <span>BUILDING SELF-RELIANT VILLAGES</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Play once on initial load or full browser refresh; skip during in-app client navigation
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || hasPlayedPreloaderInMemory) {
      setShowPreloader(false);
    }
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    hasPlayedPreloaderInMemory = true;
    setShowPreloader(false);
  }, []);

  const [selectedProgram, setSelectedProgram] = useState(0);
  const [contactInterest, setContactInterest] = useState("CSR Partnership");
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const aboutSectionRef = useRef<HTMLElement | null>(null);
  const [aboutInView, setAboutInView] = useState(false);

  // Curated institutional hero slides matching 50/50 WEF-style architectural split
  const heroSlides = [
    {
      image: "/images/hero/hero-community-empowerment.jpg",
      shortTag: "Communities",
      tag: "Grassroots Stewardship · Est. 2019",
      statement:
        "Empowering rural communities to reclaim water sovereignty and move grassroots India forward together",
      actionLabel: "Explore Programs",
      href: "/programs",
    },
    {
      image: "/images/hero/hero-slide-2.jpg",
      shortTag: "Watersheds",
      tag: "Community Hydrology · Kherwatikra",
      statement:
        "Restoring dried village aquifers and building lasting drought resilience across tribal heartlands together",
      actionLabel: "View Watershed Programs",
      href: "/programs",
    },
    {
      image: "/images/hero/hero-springs-waterfall.jpg",
      shortTag: "Springsheds",
      tag: "Gravity Systems · Rasabeda",
      statement:
        "Protecting perennial mountain springs to bring zero-power clean water to remote village families",
      actionLabel: "See Spring Initiatives",
      href: "/programs",
    },
    {
      image: "/images/hero/hero-slide-4.jpg",
      shortTag: "Fellowships",
      tag: "Rural Cadre · 80G & 12A Certified",
      statement:
        "Cultivating barefoot rural engineers and village institutions that steward community commons for generations",
      actionLabel: "Read Our Origin Story",
      href: "/about-us",
    },
  ];

  // Auto-advance hero slides every 5.5s unless paused or modal open
  useEffect(() => {
    if (heroPaused || showContactModal || showQuoteModal) return;
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % 4);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroPaused, showContactModal, showQuoteModal]);

  // Escape key & scroll lock for modals
  useEffect(() => {
    if (!showQuoteModal && !showContactModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowQuoteModal(false);
        setShowContactModal(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [showQuoteModal, showContactModal]);

  // Zero-re-render 60fps scroll listener driving GPU progress bar & About parallax variables
  useEffect(() => {
    const el = aboutSectionRef.current;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let observer: IntersectionObserver | null = null;
    if (el) {
      if (prefersReducedMotion) {
        setAboutInView(true);
      } else {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setAboutInView(true);
          },
          { threshold: 0.12 }
        );
        observer.observe(el);
      }
    }

    let rafId: number | null = null;
    const updateScrollEffects = () => {
      rafId = null;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && progressBarRef.current) {
        const ratio = Math.min(1, Math.max(0, window.scrollY / totalHeight));
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (aboutSectionRef.current && !prefersReducedMotion) {
        const rect = aboutSectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.min(
          1,
          Math.max(0, (vh - rect.top) / (vh + rect.height * 0.5))
        );
        const scale = 0.97 + progress * 0.04;
        const parallax = (progress - 0.5) * 18;
        aboutSectionRef.current.style.setProperty("--about-scale", `${scale}`);
        aboutSectionRef.current.style.setProperty("--about-parallax", `${parallax}px`);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollEffects();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Programs details (5 Core Programs for 2+1 / 1+1+1 Bento Showcase)
  const programs = [
    {
      id: "rasabeda",
      title: "Rasabeda Spring Water Project",
      location: "Jharkhand",
      year: "Est. 2019",
      navLabel: "Spring Water",
      tag: "Gravity-Fed Clean Water",
      stat: "2,500+ L/Day",
      shortStat: "2,500+ L",
      image: "/images/programs/rasabeda.jpg",
      keywords: ["Spring Catchment", "Gravity Pipeline", "Zero Electricity", "Jal Samiti"],
      desc: "Harnessing natural perennial mountain springs through community gravity-fed pipelines and storage tanks, solving acute drinking water scarcity across high-elevation tribal hamlets without electric pumps.",
      quote: "Before this gravity pipeline, our women spent three hours each morning climbing treacherous slopes. Today, pure mountain water flows directly into our village courtyard.",
      quoteAuthor: "Rasabeda Village Jal Samiti",
      partner: "Village Jal Samiti & Santhal Panchayats",
      metrics: [
        { label: "Daily Spring Water", val: "2,500+ L" },
        { label: "Tribal Families", val: "100+ Families" },
        { label: "Grid Electricity", val: "0 kWh (Gravity)" },
      ],
    },
    {
      id: "gudibandh",
      title: "Gudibandh Talab Rejuvenation",
      location: "Kherwatikra, Jharkhand",
      year: "Est. 2020",
      navLabel: "Pond Restoration",
      tag: "Aquifer & Pond Restoration",
      stat: "500+ Acres",
      shortStat: "500+ Acres",
      image: "/images/programs/gudibandh.jpg",
      keywords: ["Deep Desilting", "Earthen Bunds", "Recharge Wells", "Monsoon Capture"],
      desc: "Community-led deep desilting, earthen embankment reinforcement, and catchment trenches to capture monsoon runoff, recharging dried borewells and securing multi-crop irrigation.",
      quote: "When the talab holds water through the peak summer heat, our cattle have water to drink, our wells stay alive, and our youth don't need to migrate for seasonal labor.",
      quoteAuthor: "Kherwatikra Farmers Collective",
      partner: "Kherwatikra Gram Panchayat & Farmers Collective",
      metrics: [
        { label: "Farmland Protected", val: "500+ Acres" },
        { label: "Borewells Recharged", val: "40+ Wells" },
        { label: "Water Storage", val: "3x Capacity" },
      ],
    },
    {
      id: "birbhum",
      title: "Birbhum Fluoride Mitigation",
      location: "Birbhum, West Bengal",
      year: "Est. 2021",
      navLabel: "Fluoride Safety",
      tag: "Safe Water & Health",
      stat: "3,200+ Children",
      shortStat: "3,200+ Lives",
      image: "/images/programs/birbhum.jpg",
      keywords: ["Adsorption Filters", "Water Testing", "School Clinics", "Safe Potability"],
      desc: "Implementing community-managed low-cost adsorption filtration systems and grassroots health camps to prevent skeletal and dental fluorosis in severely affected rural regions.",
      quote: "Clean water isn't a luxury; it is the right of every child. By purifying drinking water at the source, we are preventing irreversible skeletal fluorosis in the next generation.",
      quoteAuthor: "Birbhum Rural Health Action Team",
      partner: "Local Health Workers & School Committees",
      metrics: [
        { label: "Safe Fluoride Level", val: "< 1.0 ppm" },
        { label: "School Centers", val: "18 Schools" },
        { label: "Children Protected", val: "3,200+" },
      ],
    },
    {
      id: "leafplate",
      title: "Sal Leaf Plate Initiative",
      location: "Forest Fringe Villages",
      year: "Est. 2021",
      navLabel: "Women Livelihood",
      tag: "Women SHG Livelihood",
      stat: "3x Household Income",
      shortStat: "3x Income",
      image: "/images/programs/leafplate.jpg",
      keywords: ["Women SHGs", "Biodegradable", "Heat Press Tech", "Zero Plastic"],
      desc: "Training tribal women's Self-Help Groups with semi-automated heat press machines to produce biodegradable leaf tableware, replacing single-use plastic while creating decentralized income.",
      quote: "Gathering and pressing Sal leaves was something we did for survival. Now, with our own cooperative machines, we manage orders, set prices, and run our own bank accounts.",
      quoteAuthor: "Forest SHG Cooperative Leader",
      partner: "Tribal Women Self-Help Groups & SHG Federations",
      metrics: [
        { label: "Household Income", val: "Up to 3x" },
        { label: "Women Artisans", val: "50+ Artisans" },
        { label: "Plastic Displaced", val: "250K+ Units" },
      ],
    },
    {
      id: "foodforest",
      title: "Community Food Forest",
      location: "Rural Jharkhand",
      year: "Est. 2020",
      navLabel: "Food Forests",
      tag: "Agro-Ecological Restoration",
      stat: "Native Biodiversity",
      shortStat: "Commons Rebuilt",
      image: encodeURI(
        "/images/GRAM_photos -20261121T180535Z-1-001/GRAM_photos/Photos/Program_Project Photos/10. Food Forest/Shortlist 1.jpg"
      ),
      keywords: ["Native Trees", "Soil Moisture", "Contour Trenches", "Nutrition"],
      desc: "Cultivating multi-layered native food forests on degraded village commons alongside contour moisture trenches to restore biodiversity, groundwater retention, and nutritional security.",
      quote: "Rebuilding native tree cover around our village commons protects topsoil and keeps local micro-watersheds fertile year after year.",
      quoteAuthor: "Village Commons Committee",
      partner: "Gram Sabha & Youth Environment Volunteers",
      metrics: [
        { label: "Restoration Focus", val: "Soil & Canopy" },
        { label: "Community Plot", val: "Multi-Layer" },
        { label: "Ecology Impact", val: "Year-Round" },
      ],
    },
  ];

  const renderWhatDrivesUsContent = () => {
    return (
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN (4 cols): Staggered Text Scroll Animations */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <span
              className={`text-xs font-bold tracking-wide text-[#2E6B38] transition-all duration-700 ease-out ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              About GRAM Association
            </span>

            <h2
              className={`font-sans text-[#1F2B1A] font-light text-2xl sm:text-3xl lg:text-[2.2rem] leading-[1.18] tracking-[-0.02em] transition-all duration-700 ease-out delay-100 ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Rooted in India&apos;s Villages.{" "}
              <span className="text-[#526639] font-normal">
                Empowering Self-Reliant Communities.
              </span>
            </h2>

            <p
              className={`text-sm text-[#5C6B55] leading-[1.7] transition-all duration-700 ease-out delay-150 ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Inspired by Mahatma Gandhi&apos;s conviction that &ldquo;the soul of India lives in its villages,&rdquo; GRAM Association partners with tribal and marginalized communities to co-create decentralized water sovereignty and self-governed rural institutions.
            </p>
          </div>

          {/* CENTER COLUMN (4 cols): Floating Collage Cards + Scroll Scale & Parallax */}
          <div
            className={`lg:col-span-4 transition-all duration-700 ease-out delay-150 ${
              aboutInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div
              className="relative mx-auto w-full max-w-[380px] lg:max-w-none h-[390px] sm:h-[430px] will-change-transform transition-transform duration-300 ease-out"
              style={{ transform: "scale(var(--about-scale, 0.99))" }}
            >
              {/* Center Backdrop Photo */}
              <div className="absolute right-3 sm:right-4 top-10 bottom-10 left-10 sm:left-12 overflow-hidden shadow-md ring-1 ring-[#1F2B1A]/10 bg-[#EFF4E8]">
                <Image
                  src="/images/section2-village-water.jpg"
                  alt="Community-Owned Water Commons in Chota Nagpur"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2B1A]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-[48%] right-3 text-right">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#A9B689]">
                    Chota Nagpur &amp; Beyond
                  </span>
                  <span className="block font-serif text-[11px] leading-tight font-semibold text-white">
                    Water Commons
                  </span>
                </div>
              </div>

              {/* Top-Left Floating Photo */}
              <div
                className="absolute top-0 left-0 w-[56%] h-[132px] sm:h-[146px] z-10 will-change-transform transition-transform duration-300 ease-out"
                style={{ transform: "translateY(calc(var(--about-parallax, 0px) * -1))" }}
              >
                <div className="relative w-full h-full overflow-hidden border-4 border-white shadow-lg bg-[#EFF4E8] animate-gram-float-a">
                  <Image
                    src="/images/programs/kherwatikra-pond-full.jpg"
                    alt="Rejuvenated village reservoir in Kherwatikra"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Bottom-Left Floating Photo */}
              <div
                className="absolute bottom-0 left-0 w-[56%] h-[132px] sm:h-[146px] z-10 will-change-transform transition-transform duration-300 ease-out"
                style={{ transform: "translateY(var(--about-parallax, 0px))" }}
              >
                <div className="relative w-full h-full overflow-hidden border-4 border-white shadow-lg bg-[#EFF4E8] animate-gram-float-b">
                  <Image
                    src={encodeURI(
                      "/images/drive-download-20261110T180217Z-1-001/Fellowship 1.JPG"
                    )}
                    alt="Community working together on village water tank"
                    fill
                    unoptimized
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Floating Solid Green Feature Card (Right Overlap) */}
              <div className="absolute right-0 top-1/2 z-20 w-[138px] sm:w-[148px] bg-[#153D26] text-white p-4 sm:p-5 shadow-xl border-4 border-white flex flex-col items-start gap-2.5 animate-gram-float-badge">
                <svg
                  className="w-7 h-7 text-[#EFF4E8]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21c-4.5-3.5-7-7.5-7-11.5C5 5.9 8.1 3 12 3s7 2.9 7 6.5c0 4-2.5 8-7 11.5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21V9m0 5c1.8-1.2 3.2-2.7 4-4.2M12 12.5c-1.5-1-2.8-2.3-3.5-3.7"
                  />
                </svg>
                <p className="text-xs sm:text-[13px] font-semibold leading-snug text-white">
                  Change From Within
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (4 cols): Staggered Text Scroll Animations */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <span
              className={`text-xs font-bold uppercase tracking-wider text-[#2E6B38] transition-all duration-700 ease-out delay-100 ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              Change From Within
            </span>

            <h3
              className={`font-sans font-light text-2xl sm:text-[1.75rem] text-[#1F2B1A] leading-[1.22] tracking-[-0.02em] transition-all duration-700 ease-out delay-150 ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Institutions That Outlast Any Single Project
            </h3>

            <p
              className={`text-xs sm:text-sm text-[#5C6B55] leading-relaxed transition-all duration-700 ease-out delay-200 ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              By establishing village water user committees and training local barefoot caretakers, GRAM ensures communities retain full stewardship of their ecological resources.
            </p>

            {/* Guiding Philosophy Quote */}
            <blockquote
              className={`pl-4 border-l-2 border-[#2E6B38] py-1 flex flex-col gap-1 transition-all duration-700 ease-out delay-300 ${
                aboutInView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-3"
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#6C7D51]">
                Guiding Philosophy
              </span>
              <p className="font-serif italic text-xs sm:text-[13px] text-[#1F2B1A] leading-relaxed">
                &ldquo;Real, lasting transformation cannot be delivered from above, it must blossom from within through community ownership, traditional wisdom, and dignity.&rdquo;
              </p>
            </blockquote>

            {/* Actions */}
            <div
              className={`pt-3 border-t border-[#1F2B1A]/10 w-full flex flex-wrap items-center justify-between gap-3 transition-all duration-700 ease-out delay-300 ${
                aboutInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <Link
                href="/programs"
                className="text-xs font-bold text-[#2E6B38] hover:text-[#1F2B1A] transition-colors"
              >
                Our Programs →
              </Link>
              <button
                onClick={() => {
                  setContactInterest("CSR Partnership");
                  scrollToAnchor("contact");
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-semibold transition-all cursor-pointer"
              >
                <span>Partner</span>
                <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  

  return (
    <div className="w-full min-h-screen bg-[#F8FAF6] font-sans text-[#1B2418] relative">
      {/* Preloader Screen */}
      {showPreloader && (
        <GramPillLoader
          onComplete={handlePreloaderComplete}
          onSkip={handlePreloaderComplete}
        />
      )}

      {/* Precision Scroll Reading Progress Line at Top (GPU-composited scaleX) */}
      <div className="fixed top-0 inset-x-0 h-[2.5px] z-[60] bg-transparent pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#829461] via-[#153D26] to-[#829461] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Floating Pill Navbar */}
      <SiteNavbar
        activePage="home"
        overlayHero
        onScrollToSection={scrollToAnchor}
        onScrollToTop={scrollToTop}
      />

      {/* ============================================================ */}
      {/* HERO SECTION: 50/50 Institutional Architectural Split        */}
      {/* ============================================================ */}
      <section
        id="hero"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative w-full bg-white pt-[57px] sm:pt-[61px] border-b border-[#1F2B1A]/10 overflow-hidden z-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-[calc(100vh-61px)] lg:min-h-[540px]">
          {/* LEFT 50% SOLID INSTITUTIONAL FOREST PANEL */}
          <div className="bg-[#153D26] text-white flex flex-col justify-between p-8 sm:p-12 lg:p-12 xl:px-16 xl:py-12 min-h-[350px] lg:min-h-full">
            <div className="max-w-xl w-full mx-auto my-auto">
              <h1
                key={`h1-${currentHeroSlide}`}
                className="font-sans font-light text-3xl sm:text-4xl lg:text-[2.45rem] xl:text-[2.85rem] leading-[1.16] tracking-[-0.02em] text-white animate-gram-pillar-enter"
              >
                {heroSlides[currentHeroSlide].statement}
              </h1>
            </div>

            {/* Bottom Institutional Action Row */}
            <div className="max-w-xl w-full mx-auto pt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#A9B689] transition-colors group"
              >
                <span>More about GRAM</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>

              {/* Subtle Interactive Chapter Bars */}
              <div className="flex items-center gap-2" aria-label="Hero slides">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.tag}
                    type="button"
                    onClick={() => setCurrentHeroSlide(idx)}
                    aria-label={slide.shortTag}
                    title={slide.shortTag}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentHeroSlide === idx
                        ? "w-7 bg-white"
                        : "w-2.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 50% FULL-BLEED FIELD PHOTOGRAPHY PANEL */}
          <div className="relative w-full min-h-[300px] sm:min-h-[370px] lg:min-h-full bg-[#151D1A] overflow-hidden">
            {heroSlides.map((slide, idx) => (
              <div
                key={`hero-split-${slide.image}`}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  currentHeroSlide === idx
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.tag}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            ))}

            {/* Subtle Edge-to-Edge Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10 pointer-events-none z-20" />

            {/* Bottom Photo Footer: Caption Left + Play/Explore Action Right */}
            <div className="absolute bottom-6 sm:bottom-8 inset-x-6 sm:inset-x-10 z-30 flex items-center justify-between gap-4">
              <span className="text-[11px] font-medium tracking-wide text-white/80">
                0{currentHeroSlide + 1} / 04 · {heroSlides[currentHeroSlide].tag}
              </span>

              <Link
                href={heroSlides[currentHeroSlide].href}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white hover:text-[#A9B689] transition-colors group"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <polygon points="6 4 20 12 6 20 6 4" strokeLinejoin="round" />
                </svg>
                <span>{heroSlides[currentHeroSlide].actionLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: ABOUT US (Exact Bento Layout Matching Reference)  */}
      {/* ============================================================ */}
      <section
        ref={aboutSectionRef}
        id="about"
        className="w-full scroll-mt-24 bg-white py-14 sm:py-20 lg:py-24 px-4 sm:px-8 md:px-12 border-b border-[#1F2B1A]/10 overflow-hidden"
      >
        {renderWhatDrivesUsContent()}
      </section>

      {/* ============================================================ */}
      {/* IMPACT STATS HORIZONTAL STRIP (Directly Below About Us)      */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F8FAF6] py-7 sm:py-8 px-4 sm:px-8 md:px-12 border-b border-[#1F2B1A]/10">
        <div
          className={`max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 transition-all duration-700 ease-out ${
            aboutInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 flex-1 divide-x-0 sm:divide-x divide-[#1F2B1A]/10 gap-y-5 sm:gap-y-0">
            {[
              { value: "7,200+", label: "KM Water Ride" },
              { value: "38+", label: "Hamlets Reached" },
              { value: "13,500 L", label: "Gravity Storage" },
              { value: "15,000+", label: "Lives Empowered" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col ${idx > 0 ? "sm:pl-6 lg:pl-8" : ""} sm:pr-6`}
              >
                <span className="font-sans text-2xl sm:text-[1.9rem] font-light text-[#2E6B38] leading-none tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-[#5C6B55] mt-1.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="lg:pl-6 lg:border-l lg:border-[#1F2B1A]/10 flex items-center shrink-0">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-bold tracking-wide transition-all shadow-xs hover:scale-102 active:scale-98 group"
            >
              <span>Read Our Story</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: OUR FOCUS AREAS (5 Pillars Radial Arc Hub)          */}
      {/* ============================================================ */}
      <section
        id="focus-areas"
        className="w-full scroll-mt-24 bg-white py-16 sm:py-24 px-5 sm:px-8 md:px-12 border-b border-[#1F2B1A]/10"
      >
        <FocusAreasRadial onNavigate={scrollToAnchor} />
      </section>

      {/* ============================================================ */}
      {/* SECTION 2: OUR PROGRAMS (5-Card Bento Showcase Layout)       */}
      {/* ============================================================ */}
      <section id="programs" className="w-full scroll-mt-24 bg-[#F8FAF6] py-16 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#1F2B1A]/10">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-10 sm:gap-12">
          {/* Clean Centered Header */}
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-sans font-light text-[#151D1A] tracking-[-0.02em]">
              Our Programs
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C6B55] font-light leading-relaxed">
              Turning indigenous wisdom into scalable water, ecological, and livelihood resilience across Eastern India.
            </p>
          </div>

          {/* 3-Column Bento Grid: Featured 2-Col Split Card + 4 Portrait Cards */}
          {(() => {
            const featured = programs[selectedProgram] ?? programs[0];
            const secondaryPrograms = programs
              .map((prog, idx) => ({ prog, idx }))
              .filter(({ idx }) => idx !== selectedProgram);

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                {/* SLOT 1 (2 Columns Wide): Active Featured Split Card */}
                <div className="md:col-span-2 bg-white ring-1 ring-[#1F2B1A]/10 shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-2 min-h-[320px] sm:min-h-[350px]">
                  {/* Left Half: Featured Photo + Interactive Switch Dots */}
                  <div className="relative min-h-[240px] sm:min-h-full bg-[#151D1A] overflow-hidden">
                    <Image
                      key={`feat-img-${featured.id}`}
                      src={featured.image}
                      alt={featured.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover object-center transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />

                    {/* Top-Right Subtle Indicator Badge */}
                    <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#153D26] shadow-xs">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                      </svg>
                    </span>

                    {/* Bottom Carousel Dots */}
                    <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
                      {programs.map((prog, idx) => (
                        <button
                          key={`dot-${prog.id}`}
                          type="button"
                          onClick={() => setSelectedProgram(idx)}
                          aria-label={`Feature ${prog.title}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            selectedProgram === idx
                              ? "w-5 bg-white"
                              : "w-1.5 bg-white/50 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right Half: Program Summary, Tags & Action */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between gap-4 bg-white">
                    <div className="flex flex-col gap-3">
                      {/* Meta Row (Date / Type / Scale) */}
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#5C6B55]">
                        <span>{featured.year}</span>
                        <span>·</span>
                        <span>{featured.tag}</span>
                        <span>·</span>
                        <span>{featured.metrics[1]?.val}</span>
                      </div>

                      <div>
                        <h3 className="font-sans text-lg sm:text-xl font-medium text-[#151D1A] leading-snug">
                          {featured.title}
                        </h3>
                        <p className="text-xs text-[#5C6B55] mt-1 flex items-center gap-1">
                          <span>📍</span>
                          <span>{featured.location}</span>
                        </p>
                      </div>

                      <p className="text-xs text-[#5C6B55] leading-relaxed line-clamp-3">
                        {featured.desc}
                      </p>

                      {/* Crisp Deep Forest Keyword Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {featured.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="px-2.5 py-1 rounded-full bg-[#153D26] text-white text-[10px] font-medium"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Hairline Stat + Explore Action */}
                    <div className="pt-3.5 border-t border-[#1F2B1A]/10 flex items-center justify-between gap-3">
                      <span className="font-sans text-base sm:text-lg font-medium text-[#151D1A]">
                        {featured.stat}
                      </span>
                      <Link
                        href="/programs"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#153D26] hover:text-[#1F2B1A] transition-colors group"
                      >
                        <span>Explore</span>
                        <span className="transition-transform group-hover:translate-x-0.5">→</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* SLOTS 2–5 (1 Column Each): Clickable Compact Portrait Cards */}
                {secondaryPrograms.map(({ prog, idx }) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setSelectedProgram(idx)}
                    className="text-left bg-white ring-1 ring-[#1F2B1A]/10 shadow-2xs hover:shadow-md hover:ring-[#153D26]/30 transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="relative w-full h-56 sm:h-60 overflow-hidden bg-[#151D1A]">
                      <Image
                        src={prog.image}
                        alt={prog.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
                      />
                      <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center text-[#151D1A] opacity-85 group-hover:opacity-100 group-hover:bg-white transition-all shadow-2xs">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H9m8 0v8" />
                        </svg>
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex items-end justify-between gap-3 w-full bg-white">
                      <div className="min-w-0">
                        <h3 className="font-sans text-sm sm:text-[15px] font-medium text-[#151D1A] group-hover:text-[#153D26] transition-colors leading-snug truncate">
                          {prog.title}
                        </h3>
                        <p className="text-[11px] text-[#5C6B55] mt-0.5 flex items-center gap-1 truncate">
                          <span>📍</span>
                          <span>{prog.location}</span>
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-[#153D26] shrink-0 whitespace-nowrap">
                        {prog.shortStat}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            );
          })()}

          {/* Clean Bottom Banner */}
          <div className="p-5 sm:p-6 bg-white border border-[#1F2B1A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm font-medium text-[#1F2B1A]">
                Looking to support all core programs through institutional CSR?
              </p>
              <p className="text-xs text-[#5C6B55] mt-0.5">
                We partner with foundations and corporations on multi-village watershed and livelihood endowments.
              </p>
            </div>
            <button
              onClick={() => {
                setContactInterest("CSR Partnership");
                setShowContactModal(true);
              }}
              className="px-5 py-2.5 rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-xs hover:scale-102 active:scale-98 shrink-0"
            >
              Partner With Us →
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: MAKING A LASTING IMPACT (Flagship Case Studies)     */}
      {/* ============================================================ */}
      <LastingImpactSection
        onPartnerClick={(title) => {
          setContactInterest(title);
          scrollToAnchor("contact");
        }}
      />

      {/* ============================================================ */}
      {/* SECTION 3.5: LIVE LINKEDIN FEED (SociableKIT #25735903)      */}
      {/* ============================================================ */}
      <LinkedInFeedSection />

      {/* ============================================================ */}
      {/* SECTION 4: PARTNER & MISSION DUAL-CARD BENTO                 */}
      {/* ============================================================ */}
      <section id="contact" className="w-full scroll-mt-24 bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-10 border-b border-[#1F2B1A]/10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* LEFT CARD (4 cols): Sharp Institutional Dark Forest Card */}
          <div className="lg:col-span-4 bg-[#153D26] text-white relative overflow-hidden p-7 sm:p-9 flex flex-col justify-between min-h-[400px] sm:min-h-[460px] shadow-sm">
            {/* Decorative Looping Ribbon Stroke */}
            <svg
              className="absolute top-0 inset-x-0 w-full h-40 pointer-events-none"
              viewBox="0 0 360 150"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M-10 105 C 75 100, 125 65, 118 38 C 110 14, 64 20, 74 48 C 85 78, 210 68, 368 -6"
                stroke="#A9B689"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 mt-auto pt-20 flex flex-col items-start gap-4">
              <h2 className="font-sans font-light text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.08] tracking-[-0.025em] text-white">
                <span className="block">Let&apos;s build</span>
                <span className="block">impact that</span>
                <span className="block">matters!</span>
              </h2>

              <p className="text-xs sm:text-[13px] font-light text-white/75 leading-relaxed max-w-[280px]">
                GRAM partners with communities and allies to create clean water commons, living ecosystems, and lasting rural dignity.
              </p>

              {/* White CTA Pill + Detached Circular Arrow Button */}
              <div className="pt-2 w-full flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowContactModal(true)}
                  className="flex-1 py-3 px-6 rounded-full bg-white hover:bg-[#EFF4E8] text-[#153D26] text-xs font-semibold text-left transition-all shadow-xs cursor-pointer"
                >
                  Partner With Us
                </button>
                <button
                  type="button"
                  onClick={() => setShowContactModal(true)}
                  aria-label="Open partnership contact form"
                  className="w-10 h-10 rounded-full bg-[#A9B689] hover:bg-white text-[#153D26] flex items-center justify-center shrink-0 transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7m0 0H9m8 0v8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT CARD (8 cols): Sharp Unobstructed Full-Bleed Field Photography */}
          <div className="lg:col-span-8 overflow-hidden relative min-h-[300px] sm:min-h-[420px] lg:min-h-[460px] bg-[#151D1A] shadow-sm group">
            <Image
              src="/images/section2-village-water.jpg"
              alt="Village water commons and gram sabha stewardship in India"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
            />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FOOTER (Deep Forest Background)                              */}
      {/* ============================================================ */}
      <footer className="w-full bg-[#153D26] text-white py-12 px-6 sm:px-10 md:px-14">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <Image
              src="/images/gram-logo-white.png"
              alt="GRAM Association"
              width={160}
              height={55}
              className="h-9 sm:h-10 w-auto object-contain"
            />
            <span className="text-[#EFF4E8]/70 text-xs sm:text-sm border-t sm:border-t-0 sm:border-l border-[#EFF4E8]/20 pt-2 sm:pt-0 sm:pl-4">
              Groundwater & Reforestation Adaptive Management Association
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#F8FAF6]/80">
            <button onClick={scrollToTop} className="hover:text-[#A9B689] cursor-pointer transition-colors">
              Back to Hero ↑
            </button>
            <button onClick={() => scrollToAnchor("about")} className="hover:text-[#A9B689] cursor-pointer transition-colors">
              Vision & Mission
            </button>
            <button onClick={() => scrollToAnchor("programs")} className="hover:text-[#A9B689] cursor-pointer transition-colors">
              Programs
            </button>
            <Link href="/water-ride" className="hover:text-[#A9B689] cursor-pointer transition-colors">
              Water Ride
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EFF4E8]/60 gap-3">
          <p>© 2026 GRAM Association. All Rights Reserved.</p>
          <p className="italic font-serif">“The soul of India lives in its villages” - Mahatma Gandhi</p>
        </div>
      </footer>

      {/* Bunker Roy Quote Modal */}
        {showQuoteModal && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowQuoteModal(false)}
          >
            <div
              className="relative w-full max-w-lg rounded-3xl bg-white p-7 sm:p-9 shadow-2xl text-left border border-[#1F2B1A]/15 animate-gram-modal-enter"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowQuoteModal(false)}
                className="absolute top-5 right-5 text-[#5C6B55] hover:text-[#1F2B1A] w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#EFF4E8] transition-colors cursor-pointer"
              >
                ✕
              </button>
              <div className="w-10 h-10 rounded-xl bg-[#EFF4E8] text-[#1F2B1A] flex items-center justify-center text-xl font-serif mb-3">
                “
              </div>
              <p className="text-lg sm:text-xl font-serif text-[#1F2B1A] leading-relaxed tracking-tight">
                Listen to the people on the ground. They have all the solutions if
                you have the patience to hear.
              </p>
              <div className="mt-6 pt-4 border-t border-[#1F2B1A]/10 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#1F2B1A] text-sm">
                    Sanjit Bunker Roy
                  </p>
                  <p className="text-xs text-[#5C6B55]">
                    Founder, Barefoot College (Tilonia, Rajasthan)
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F8FAF6] text-[#829461] border border-[#829461]/25">
                  GRAM Philosophy
                </span>
              </div>
            </div>
          </div>
        )}

      {/* Partnership / Contact Inquiry Modal */}
      {showContactModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => {
            setShowContactModal(false);
            setContactSubmitted(false);
          }}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-white p-7 sm:p-9 shadow-2xl text-left border border-[#1F2B1A]/15 max-h-[90vh] overflow-y-auto animate-gram-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setShowContactModal(false);
                setContactSubmitted(false);
              }}
              aria-label="Close partnership modal"
              className="absolute top-5 right-5 text-[#5C6B55] hover:text-[#1F2B1A] w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#EFF4E8] transition-colors cursor-pointer"
            >
              ✕
            </button>

            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#526639]">
              Partner With GRAM Association
            </span>
            <h3 className="font-sans font-light text-2xl sm:text-3xl text-[#151D1A] tracking-[-0.02em] mt-1">
              Let&apos;s Build Impact Together
            </h3>
            <p className="text-xs text-[#5C6B55] mt-1.5">
              Jaipur &amp; Ranchi ·{" "}
              <a
                href="mailto:contact@gramassociation.org"
                className="underline hover:text-[#153D26]"
              >
                contact@gramassociation.org
              </a>
            </p>

            {contactSubmitted ? (
              <div className="mt-6 p-6 rounded-2xl bg-[#EFF4E8] border border-[#A9B689]/40 flex flex-col items-start gap-3 animate-gram-pillar-enter">
                <div className="w-9 h-9 rounded-full bg-[#153D26] text-white flex items-center justify-center text-sm font-bold">
                  ✓
                </div>
                <h4 className="font-sans font-medium text-lg text-[#151D1A]">
                  Inquiry Received
                </h4>
                <p className="text-xs sm:text-sm text-[#42503B] leading-relaxed">
                  Thank you for reaching out regarding <strong>{contactInterest}</strong>. Our Jaipur &amp; Ranchi teams will respond within 24–48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSubmitted(false);
                    setShowContactModal(false);
                  }}
                  className="mt-1 px-6 py-2.5 rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-semibold tracking-wide transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSubmitted(true);
              }}
              className="mt-6 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#5C6B55] mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-[#1F2B1A]/25 focus:border-[#153D26] py-2 text-sm text-[#1F2B1A] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#5C6B55] mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-[#1F2B1A]/25 focus:border-[#153D26] py-2 text-sm text-[#1F2B1A] outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#5C6B55] mb-1">
                  Focus Area
                </label>
                <select
                  value={contactInterest}
                  onChange={(e) => setContactInterest(e.target.value)}
                  className="w-full bg-transparent border-b border-[#1F2B1A]/25 focus:border-[#153D26] py-2 text-sm text-[#1F2B1A] outline-none transition-colors cursor-pointer"
                >
                  <option value="CSR Partnership">CSR &amp; Corporate Alliances</option>
                  <option value="Rural Fellowship">Fellowships &amp; Volunteering</option>
                  <option value="Hydrology & Research">Hydrology &amp; Policy Research</option>
                  <option value="Water Rejuvenation">Water Rejuvenation</option>
                  <option value="Women Livelihood">Women Livelihood</option>
                  <option value="The Water Ride Expedition">The Water Ride Expedition</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#5C6B55] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-[#1F2B1A]/25 focus:border-[#153D26] py-2 text-sm text-[#1F2B1A] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5C6B55] mb-1">
                  Collaboration description
                </label>
                <textarea
                  rows={3}
                  required
                  className="w-full bg-transparent border-b border-[#1F2B1A]/25 focus:border-[#153D26] py-2 text-sm text-[#1F2B1A] outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowContactModal(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-medium text-[#5C6B55] hover:text-[#1F2B1A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-xs"
                >
                  Submit Inquiry →
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      )}
      
    </div>
  );
}
