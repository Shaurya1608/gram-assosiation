"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface ImpactStory {
  id: string;
  year: string;
  title: string;
  tagline: string;
  location: string;
  partners: string[];
  excerpt: string;
  fullStory: string[];
  metrics: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
  image: string;
  imageAlt: string;
}

const IMPACT_STORIES: ImpactStory[] = [
  {
    id: "rasabeda",
    year: "2019",
    title: "Rasabeda Spring Water Management Project",
    tagline: "Ending Chronic Drinking Water Crisis in High-Altitude Tribal Hamlets",
    location: "Chota Nagpur Plateau, Jharkhand",
    partners: ["DEEKSHA NGO", "IBM Ranchi", "Unnat Bharat Abhiyan"],
    excerpt:
      "In the remote village of Rasabeda, nestled in the rugged terrain of the Chota Nagpur plateau, access to clean drinking water was once a harsh daily struggle. GRAM Association partnered with DEEKSHA NGO and IBM Ranchi under the Unnat Bharat Abhiyan to co-create a decentralized zero-power gravity spring network, permanently securing potable water for over 100 mountain families.",
    fullStory: [
      "For generations, women and young girls of Rasabeda spent over three hours every morning trekking down treacherous rock cliffs to fetch murky water from unprotected seepage pits. During the dry summer months, even these meager sources would dry up, causing severe seasonal dehydration and waterborne illnesses.",
      "In 2019, GRAM engineers, working side-by-side with Santhal community elders, mapped an untouched perennial mountain spring higher up the ridge. By constructing a stone-masonry catchment chamber and laying 1.8 kilometers of gravity-fed HDPE pipeline, pure mountain water now flows directly to communal standposts in the village courtyard with zero electrical pumps or grid dependency.",
      "A democratic village Jal Samiti was trained to handle basic pipe maintenance, chlorination, and equitable distribution, ensuring 100% community ownership that has operated without interruption for over five years.",
    ],
    metrics: [
      { value: "2,500+ L", label: "Clean Spring Water / Day" },
      { value: "100+ Families", label: "Santhal Tribal Households" },
      { value: "0 kWh", label: "Grid Power (100% Gravity)" },
    ],
    quote: {
      text: "Before this gravity pipeline, our mornings were consumed by fear and steep climbs. Today, pure mountain water flows right outside our front door, and our children are healthy.",
      author: "Somra Marandi",
      role: "Rasabeda Village Jal Samiti Leader",
    },
    image: "/images/programs/rasabeda-impact-wall.jpg",
    imageAlt: "Rasabeda Drinking Water Project village community standing before painted project wall",
  },
  {
    id: "kherwatikra",
    year: "2020",
    title: "Restoring Hope Through Water : Pond Rejuvenation",
    tagline: "Reviving Gudibandh Talab & Recharging Depleted Tribal Farmlands",
    location: "Kherwatikra, Ranchi District, Jharkhand",
    partners: ["Barefoot College, Tilonia", "Kherwatikra Gram Panchayat"],
    excerpt:
      "In 2020, amid the acute socio-economic disruptions of the COVID-19 pandemic, GRAM Association partnered with Barefoot College, Tilonia to bring new life to Kherwatikra. Despite heavy monsoon downpours, 38 Munda tribal families faced crippling summer droughts. GRAM revived the centuries-old silted Gudibandh Talab, recharging 40+ dried borewells and securing multi-crop food self-reliance.",
    fullStory: [
      "Kherwatikra is a peaceful tribal hamlet surrounded by sal and mahua forests, yet its sandy loam topsoil could not hold rainwater due to rampant runoff. The village's ancestral water reservoir, Gudibandh Talab, had fallen into utter disrepair over four decades, choked by dense silt, breached embankments, and incapable of holding water past February.",
      "Mobilizing village youth who had returned home during the 2020 lockdowns, GRAM led a community excavation effort. Over 18,000 cubic meters of fertile silt were desilted and spread across 60 acres of barren farmland as natural fertilizer. Earthen bunds were reinforced with vetiver grass, and spillways were re-engineered with local stone.",
      "Today, Gudibandh Talab holds water through peak May heat. Over 40 agricultural borewells across a 3-kilometer radius have seen water tables rise by 12 to 18 feet, enabling farmers to cultivate mustard, wheat, and seasonal vegetables after the kharif rice harvest.",
    ],
    metrics: [
      { value: "500+ Acres", label: "Farmland Protected" },
      { value: "40+ Wells", label: "Aquifer Recharged" },
      { value: "38 Families", label: "Distress Migration Ended" },
    ],
    quote: {
      text: "When our pond was empty, our young men were forced to leave for low-wage labor in brick kilns. Now that the talab is full year-round, our fields produce two crops and our families stay together.",
      author: "Budhram Munda",
      role: "Kherwatikra Elder & Gram Pradhan",
    },
    image: "/images/programs/kherwatikra-pond-full.jpg",
    imageAlt: "Gudibandh Talab peaceful green pond surrounded by trees in Kherwatikra",
  },
];

export default function LastingImpactSection({
  onPartnerClick,
}: {
  onPartnerClick?: (projectTitle: string) => void;
}) {
  const [selectedStory, setSelectedStory] = useState<ImpactStory | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === 0 ? IMPACT_STORIES.length - 1 : prev - 1
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === IMPACT_STORIES.length - 1 ? 0 : prev + 1
    );
  }, []);

  // Auto-advance slides every 5.5s unless hovered or modal is open
  useEffect(() => {
    if (isPaused || selectedStory) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, selectedStory, handleNext]);

  // Close case study modal on Escape and lock background scroll
  useEffect(() => {
    if (!selectedStory) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStory(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedStory]);

  const activeStory = IMPACT_STORIES[activeIndex];

  return (
    <section
      id="impact"
      className="w-full scroll-mt-24 bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#1F2B1A]/10"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-6 sm:gap-7">
        {/* Clean Institutional Header Row (Matching WEF Section Header) */}
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-sans font-light text-[#151D1A] tracking-tight">
            Making a Lasting Impact
          </h2>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous case study"
                className="w-7 h-7 flex items-center justify-center text-[#5C6B55] hover:text-[#153D26] transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next case study"
                className="w-7 h-7 flex items-center justify-center text-[#5C6B55] hover:text-[#153D26] transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSelectedStory(activeStory)}
              className="text-xs sm:text-sm font-medium text-[#151D1A] hover:text-[#153D26] transition-colors cursor-pointer"
            >
              View more
            </button>
          </div>
        </div>

        {/* Sharp 50/50 Institutional Case Study Split */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onClick={() => setSelectedStory(activeStory)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedStory(activeStory);
            }
          }}
          className="grid grid-cols-1 lg:grid-cols-2 w-full bg-[#153D26] overflow-hidden cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-[#153D26]/60"
        >
          {/* Left 50% Solid Institutional Forest Panel */}
          <div className="bg-[#153D26] text-white flex flex-col justify-between p-8 sm:p-10 lg:p-14 min-h-[300px] sm:min-h-[360px] lg:h-[470px]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-medium uppercase tracking-widest text-white/60">
                {activeStory.title}
              </span>
            </div>

            <div className="flex flex-col gap-5 mt-auto">
              <h3
                key={`impact-title-${activeStory.id}`}
                className="font-sans font-light text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.3] tracking-[-0.01em] text-white max-w-md group-hover:underline decoration-white/40 underline-offset-4 animate-gram-pillar-enter"
              >
                {activeStory.tagline}
              </h3>

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-xs sm:text-sm font-light text-white/80">
                  Case Study · {activeStory.location} · {activeStory.year}
                </span>

                <div
                  className="flex items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {IMPACT_STORIES.map((story, idx) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${story.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIndex === idx
                          ? "w-6 bg-white"
                          : "w-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 50% Full-Bleed Sharp-Edged Photography */}
          <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:h-[470px] bg-[#151D1A] overflow-hidden">
            {IMPACT_STORIES.map((story, idx) => (
              <div
                key={`impact-photo-${story.id}`}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  activeIndex === idx
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-103"
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none z-20" />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* EDITORIAL CASE STUDY MODAL (Minimal, Non-Techy)          */}
      {/* ======================================================== */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedStory(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#DDE5D4] overflow-hidden flex flex-col max-h-[90vh] animate-gram-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 sm:p-7 border-b border-[#DDE5D4] bg-[#F8FAF6] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#A9B689] text-[#1F2B1A]">
                    {selectedStory.year} Case Study
                  </span>
                  <span className="text-xs text-[#5C6B55]">
                    📍 {selectedStory.location}
                  </span>
                </div>
                <h3 className="font-sans font-light text-xl sm:text-2xl text-[#1F2B1A] leading-snug">
                  {selectedStory.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedStory(null)}
                className="w-8 h-8 rounded-full bg-white border border-[#DDE5D4] flex items-center justify-center text-sm font-bold text-[#1F2B1A] hover:bg-[#EFF4E8] transition-colors cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 sm:p-7 overflow-y-auto space-y-5 text-sm sm:text-base text-[#5C6B55] leading-relaxed">
              <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden mb-4">
                <Image
                  src={selectedStory.image}
                  alt={selectedStory.imageAlt}
                  fill
                  className="object-cover object-center"
                />
              </div>

              {selectedStory.fullStory.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}

              {/* Verified Quote Box */}
              <div className="p-5 rounded-2xl bg-[#EFF4E8] border border-[#A9B689]/40 mt-4">
                <p className="font-serif italic text-sm sm:text-base text-[#1F2B1A] leading-relaxed">
                  &ldquo;{selectedStory.quote.text}&rdquo;
                </p>
                <div className="mt-3 text-xs font-semibold text-[#829461]">
                  - {selectedStory.quote.author},{" "}
                  <span className="text-[#5C6B55] font-normal">
                    {selectedStory.quote.role}
                  </span>
                </div>
              </div>

              {/* Partners Banner */}
              <div className="pt-4 border-t border-[#DDE5D4] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-bold text-[#1F2B1A]">
                  Institutional Partners:
                </span>
                <span className="text-[#5C6B55]">
                  {selectedStory.partners.join(" · ")}
                </span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 sm:p-6 border-t border-[#DDE5D4] bg-[#F8FAF6] flex items-center justify-between gap-4">
              <button
                onClick={() => setSelectedStory(null)}
                className="text-xs font-semibold text-[#5C6B55] hover:text-[#1F2B1A] transition-colors cursor-pointer"
              >
                Close Case Study
              </button>

              <button
                onClick={() => {
                  const title = selectedStory.title;
                  setSelectedStory(null);
                  if (onPartnerClick) {
                    onPartnerClick(title);
                  } else {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="px-5 py-2.5 rounded-full bg-[#153D26] hover:bg-[#1F2B1A] text-white text-xs font-bold tracking-wide transition-all shadow-xs hover:scale-102 active:scale-98 cursor-pointer"
              >
                Sponsor Similar Hamlet →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

