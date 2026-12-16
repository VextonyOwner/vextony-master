"use client";

import React, { useState, useEffect, useCallback } from "react";
import { IDigitalScreenSlide } from "../../../types/content-library";

// ============================================================================
// VEXTONY SMART DIGITAL SHOWCASE SCREEN (TOP 0.1% ELITE ARCHITECTURE)
// Path: src/components/dynamic-grid/Digital_Showcase_Screen.tsx
// Standards: Zero-Accidental-Click Shield, 3.5s Precision Loop, A11y & Data-Saver
// ============================================================================

export interface DigitalShowcaseScreenProps {
  readonly slides?: readonly IDigitalScreenSlide[];
  readonly placementContext?: "HOME_TOP" | "FREE_ARTICLE_TOP" | "PAID_ARTICLE_FOOTER";
  readonly dataSaverMode?: boolean;
  readonly onActionClick?: (slide: IDigitalScreenSlide) => void;
}

const DEFAULT_HALAL_SHOWCASE_SLIDES: readonly IDigitalScreenSlide[] = Object.freeze([
  {
    slideId: "vxt-showcase-01",
    sponsorTag: "VEXTONY AMANAH WALLET",
    headline: "Zero-Loss Rollover Credit Architecture",
    subheadline:
      "Your unused credits never expire into thin air. They freeze safely in your vault and auto-merge on your next recharge.",
    badgeText: "100% SHARIAH VERIFIED",
    accentGradient: "from-amber-500/20 via-slate-950 to-cyan-950/40",
    ctaButtonLabel: "Explore Wallet",
    targetUrl: "#wallet-packages",
    isShariahVerified: true
  },
  {
    slideId: "vxt-showcase-02",
    sponsorTag: "SUPER VAULT EXECUTIVE SUITE",
    headline: "Quantum Web4 & Islamic Fintech Intelligence",
    subheadline:
      "Peer-reviewed engineering briefs, primary citations, and asset-backed financial research across 264 global locales.",
    badgeText: "VERIFIED RESEARCH",
    accentGradient: "from-cyan-500/20 via-slate-950 to-emerald-950/40",
    ctaButtonLabel: "Open Super Vault",
    targetUrl: "#super-vault",
    isShariahVerified: true
  },
  {
    slideId: "vxt-showcase-03",
    sponsorTag: "AUTONOMOUS TOOLS DECK",
    headline: "Enterprise AI Agents & Zero-Riba Calculators",
    subheadline:
      "Execute Shariah-compliant financial models and multi-agent research pipelines directly from your mobile or desktop OS.",
    badgeText: "PRO SUITE",
    accentGradient: "from-emerald-500/20 via-slate-950 to-indigo-950/40",
    ctaButtonLabel: "Launch Tools",
    targetUrl: "#tools-deck",
    isShariahVerified: true
  }
]);

const AUTO_LOOP_INTERVAL_MS = 3500;

export default function DigitalShowcaseScreen({
  slides = DEFAULT_HALAL_SHOWCASE_SLIDES,
  placementContext = "HOME_TOP",
  dataSaverMode = false,
  onActionClick
}: DigitalShowcaseScreenProps) {
  // Enforce strict Shariah & safety whitelist before rendering any slide
  const verifiedSlides = React.useMemo(
    () => slides.filter(slide => slide && slide.isShariahVerified === true),
    [slides]
  );

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(dataSaverMode);

  const totalSlides = verifiedSlides.length;

  useEffect(() => {
    setIsPaused(dataSaverMode);
  }, [dataSaverMode]);

  const goToNextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex(prev => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex(prev => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Precision 3.5-Second Auto-Loop Controller
  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(goToNextSlide, AUTO_LOOP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides, goToNextSlide]);

  if (totalSlides === 0) return null;

  const safeIndex = activeIndex >= totalSlides ? 0 : activeIndex;
  const activeSlide = verifiedSlides[safeIndex];

  const handleManualStep = (direction: "PREV" | "NEXT") => {
    setIsPaused(true);
    if (direction === "NEXT") {
      goToNextSlide();
    } else {
      goToPrevSlide();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleManualStep("NEXT");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleManualStep("PREV");
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Vextony Digital Showcase Screen"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="w-full max-w-6xl mx-auto my-3 px-3 sm:px-4 select-none focus:outline-none"
    >
      {/* Outer Obsidian Glass Cinema Frame */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${activeSlide.accentGradient} shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition-all duration-500`}
      >
        {/* Top Control Header: Manual Controls (Left) + Dedicated Action Pill (Right) */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 sm:px-5 pt-3 pb-2.5 border-b border-white/10 bg-black/40">
          {/* Top-Left: Thumb-Friendly Slide Controls & Counter */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleManualStep("PREV")}
              aria-label="Previous showcase slide"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sm font-bold text-slate-200 hover:bg-white/15 active:scale-95 transition"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setIsPaused(prev => !prev)}
              aria-label={isPaused ? "Resume auto-loop" : "Pause auto-loop"}
              className="flex h-8 px-2.5 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[11px] font-semibold text-slate-300 hover:bg-white/15 active:scale-95 transition"
            >
              {isPaused ? "▶" : "❚❚"}
            </button>
            <button
              type="button"
              onClick={() => handleManualStep("NEXT")}
              aria-label="Next showcase slide"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sm font-bold text-slate-200 hover:bg-white/15 active:scale-95 transition"
            >
              ›
            </button>
            <span className="ml-1.5 text-[11px] font-mono tracking-wider text-slate-400">
              {String(safeIndex + 1).padStart(2, "0")}/{String(totalSlides).padStart(2, "0")}
            </span>
          </div>

          {/* Top-Right: ONLY Interactive Destination Button (Zero Accidental Touch Redirects) */}
          <a
            href={activeSlide.targetUrl}
            onClick={() => onActionClick?.(activeSlide)}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-gradient-to-r from-amber-500/25 to-amber-600/20 px-3.5 py-1.5 text-xs font-semibold text-amber-200 shadow-sm hover:border-amber-300/70 hover:bg-amber-500/35 active:scale-95 transition"
          >
            <span>{activeSlide.ctaButtonLabel}</span>
            <span aria-hidden="true" className="text-[11px]">
              ↗
            </span>
          </a>
        </div>

        {/* Non-Clickable Screen Body: Safe for Mobile Scrolling & Touch Rest */}
        <div
          aria-live="polite"
          className="px-4 py-5 sm:px-6 sm:py-6 pointer-events-none"
        >
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
              {activeSlide.sponsorTag}
            </span>
            <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              ✓ {activeSlide.badgeText}
            </span>
            {placementContext === "PAID_ARTICLE_FOOTER" && (
              <span className="text-[10px] font-medium text-slate-400">
                • Curated Next Step
              </span>
            )}
          </div>

          <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
            {activeSlide.headline}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
            {activeSlide.subheadline}
          </p>
        </div>

        {/* Bottom Slide Segment Indicators */}
        <div className="flex items-center justify-between px-4 sm:px-6 pb-3.5">
          <div className="flex items-center gap-1.5">
            {verifiedSlides.map((slide, idx) => (
              <button
                key={slide.slideId}
                type="button"
                aria-label={`Jump to slide ${idx + 1}`}
                onClick={() => {
                  setIsPaused(true);
                  setActiveIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === safeIndex
                    ? "w-7 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <span className="text-[10px] font-medium tracking-wide text-slate-500 uppercase">
            Touch-Shielded Display
          </span>
        </div>
      </div>
    </section>
  );
}
