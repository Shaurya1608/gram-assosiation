"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

const SOCIABLEKIT_EMBED_ID = "25735903";
const LINKEDIN_COMPANY_URL = "https://www.linkedin.com/company/associationgram/";

export default function LinkedInFeedSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://widgets.sociablekit.com/linkedin-page-posts/widget.js"]'
    );
    if (existingScript && containerRef.current && containerRef.current.children.length === 0) {
      const s = document.createElement("script");
      s.src = "https://widgets.sociablekit.com/linkedin-page-posts/widget.js";
      s.async = true;
      s.defer = true;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <section
      id="linkedin-updates"
      className="relative w-full scroll-mt-24 bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#1F2B1A]/10 overflow-hidden"
    >
      {/* Unified Bento Box Mosaic Framing the Live LinkedIn Feed */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* LEFT WING (4 cols): Top Dark Rectangle + Bottom Square & Metric Box */}
        <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5">
          {/* Rectangle Card */}
          <div className="flex-1 bg-[#153D26] text-white p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex flex-col items-start gap-3">
              <span className="px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[10.5px] font-medium uppercase tracking-wider text-white/85">
                Community &amp; Dispatches
              </span>
              <h2 className="font-sans font-light text-2xl sm:text-3xl leading-[1.18] tracking-[-0.02em] text-white">
                Follow Our Journey From the Field
              </h2>
              <p className="text-xs sm:text-[13px] font-light text-white/75 leading-relaxed max-w-sm">
                Real-time project milestones, youth fellowships, and community-led hydrology stories from across India.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={LINKEDIN_COMPANY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF4E8] text-[#153D26] text-xs font-semibold transition-all shadow-2xs"
              >
                <span>Connect on LinkedIn</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Bottom Pair: 1 Photo Square + 1 Small Community Box */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 h-[180px] shrink-0">
            {/* Square Field Photo */}
            <div className="relative overflow-hidden bg-[#151D1A] ring-1 ring-[#1F2B1A]/10 group">
              <Image
                src="/images/programs/rasabeda-impact-wall.jpg"
                alt="Rasabeda Drinking Water Project village community"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 50vw, 18vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3.5 right-3 text-[11px] font-medium text-white truncate">
                Rasabeda, Jharkhand
              </span>
            </div>

            {/* Small Stat Box */}
            <div className="bg-[#EFF4E8] border border-[#1F2B1A]/10 p-5 flex flex-col justify-between">
              <span className="w-8 h-8 bg-white text-[#153D26] ring-1 ring-[#1F2B1A]/10 flex items-center justify-center text-xs font-bold">
                in
              </span>
              <div>
                <div className="font-sans font-light text-2xl sm:text-3xl text-[#153D26] leading-none tracking-tight">
                  250+
                </div>
                <p className="text-[11px] text-[#5C6B55] mt-1.5 leading-snug">
                  Allies &amp; Partners
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (4 cols): Strictly Bounded Scrollable LinkedIn Feed */}
        <div className="lg:col-span-4 bg-[#F8FAF6] border border-[#1F2B1A]/12 shadow-xs p-5 sm:p-6 flex flex-col justify-between gap-3.5 overflow-hidden">
          <div className="text-center flex flex-col items-center gap-0.5 shrink-0">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#526639]">
              Connect With Us
            </span>
            <h3 className="font-sans text-xl sm:text-2xl font-light text-[#1F2B1A] tracking-tight">
              Latest Updates
            </h3>
          </div>

          <div className="w-full h-[380px] max-h-[380px] overflow-y-auto overflow-x-hidden bg-white ring-1 ring-[#1F2B1A]/8 p-2 shrink-0">
            <div
              ref={containerRef}
              className="sk-ww-linkedin-page-post"
              data-embed-id={SOCIABLEKIT_EMBED_ID}
            />
          </div>

          <a
            href={LINKEDIN_COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto text-xs font-semibold text-[#153D26] hover:text-[#526639] transition-colors inline-flex items-center gap-1 shrink-0"
          >
            <span>Follow GRAM on LinkedIn</span>
            <span>↗</span>
          </a>
        </div>

        {/* RIGHT WING (4 cols): Top Small Rect + Photo Square & Bottom Institutional Box */}
        <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5">
          {/* Top Pair: Small Dark Rectangle + Photo Square */}
          <div className="grid grid-cols-5 gap-4 sm:gap-5 h-[200px] shrink-0">
            {/* Small Dark Rectangle */}
            <div className="col-span-2 bg-[#153D26] text-white p-5 flex flex-col justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#A9B689]">
                Est. 2019
              </span>
              <div>
                <div className="font-sans font-light text-2xl sm:text-3xl text-white leading-none">
                  9 States
                </div>
                <p className="text-[11px] text-white/65 mt-1.5 leading-snug">
                  Expedition Footprint
                </p>
              </div>
            </div>

            {/* Crisp Reservoir Photo Box */}
            <div className="col-span-3 relative overflow-hidden bg-[#151D1A] ring-1 ring-[#1F2B1A]/10 group">
              <Image
                src="/images/programs/kherwatikra-pond-full.jpg"
                alt="Gudibandh Talab rejuvenated village pond"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 60vw, 22vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3.5 right-3 text-[11px] font-medium text-white truncate">
                Gudibandh Talab · Kherwatikra
              </span>
            </div>
          </div>

          {/* Bottom Wide Rectangle */}
          <div className="flex-1 bg-[#F8FAF6] border border-[#1F2B1A]/10 p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-white text-[#153D26] ring-1 ring-[#1F2B1A]/10 text-[10.5px] font-semibold">
                80G &amp; 12A Certified
              </span>
              <span className="text-[11px] text-[#5C6B55]">Jaipur · Ranchi</span>
            </div>

            <p className="font-sans font-light text-xl sm:text-[1.4rem] leading-snug tracking-[-0.015em] text-[#151D1A]">
              Co-creating decentralized water sovereignty and self-governed rural institutions from within.
            </p>

            <div className="pt-3 border-t border-[#1F2B1A]/10 flex items-center justify-between gap-3 text-xs">
              <Link
                href="/about-us"
                className="font-medium text-[#153D26] hover:text-[#1F2B1A] inline-flex items-center gap-1.5 transition-colors group"
              >
                <span>Our Story &amp; Team</span>
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/water-ride"
                className="font-medium text-[#5C6B55] hover:text-[#153D26] transition-colors"
              >
                Water Ride ↗
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Script
        src="https://widgets.sociablekit.com/linkedin-page-posts/widget.js"
        strategy="afterInteractive"
      />
    </section>
  );
}
