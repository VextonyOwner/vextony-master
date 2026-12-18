"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { ICatalogArticleItem, IVaultSectorFile } from "../../types/content-library";
import DigitalShowcaseScreen from "../../commerce-growth/ads/digital-showcase-screen";

// ============================================================================
// VEXTONY EXECUTIVE ARTICLE READER & STUDY MODAL
// Path: src/components/dynamic-grid/Executive_Article_Reader.tsx
// Standards: 3-Paragraph Glass Preview, Bionic Reading, Native TTS & Zero-Distraction Paid Mode
// ============================================================================

export interface ExecutiveArticleReaderProps {
  readonly article: ICatalogArticleItem | null;
  readonly parentFile: IVaultSectorFile | null;
  readonly isUnlocked: boolean;
  readonly isBookmarked: boolean;
  readonly activeCredits: number;
  readonly fullMarkdownBody?: string;
  readonly isLoadingBody?: boolean;
  readonly onUnlockArticle: (fileKey: string, articleId: string) => void;
  readonly onToggleBookmark: (articleId: string) => void;
  readonly onOpenWallet: () => void;
  readonly onClose: () => void;
}

export default function ExecutiveArticleReader({
  article,
  parentFile,
  isUnlocked,
  isBookmarked,
  activeCredits,
  fullMarkdownBody = "",
  isLoadingBody = false,
  onUnlockArticle,
  onToggleBookmark,
  onOpenWallet,
  onClose
}: ExecutiveArticleReaderProps) {
  const [bionicMode, setBionicMode] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<"NORMAL" | "LARGE" | "XLARGE">("NORMAL");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [citationCopied, setCitationCopied] = useState<boolean>(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Stop speech synthesis cleanly on unmount or article switch
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [article?.id]);

  // Close modal on Escape key press for desktop keyboard users
  useEffect(() => {
    if (!article) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [article, onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
    setScrollProgress(pct);
  };

  // Prepare displayable content paragraphs
  const contentParagraphs = useMemo(() => {
    if (!article) return [];
    const sourceText =
      fullMarkdownBody && fullMarkdownBody.trim().length > 0
        ? fullMarkdownBody
        : `${article.previewExcerpt}\n\nExecutive Synthesis: This verified research brief outlines architectural benchmarks, quantitative trade-offs, and compliance standards within ${
            parentFile?.displayName || "Vextony Intelligence"
          }.\n\nKey Implementation Framework: Systems designed under zero-latency and verifiable provenance rules outperform legacy pipelines across enterprise workloads.`;

    return sourceText
      .split(/\n\n+/)
      .map(p => p.trim())
      .filter(Boolean);
  }, [article, fullMarkdownBody, parentFile]);

  const canReadFull = Boolean(article && (article.accessTier === "FREE" || isUnlocked));
  const visibleParagraphs = canReadFull ? contentParagraphs : contentParagraphs.slice(0, 3);

  // Native Browser Text-to-Speech Toggle
  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !article) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const spokenText = `${article.topic}. ${visibleParagraphs.join(" ")}`;
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyAcademicCitation = () => {
    if (!article) return;
    const year = new Date().getFullYear();
    const citationString = `Vextony Research Intelligence. (${year}). ${article.topic}. Retrieved from Vextony ${
      parentFile?.displayName || "Knowledge Archive"
    } (${article.id}).`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(citationString).catch(() => {});
    }
    setCitationCopied(true);
    setTimeout(() => setCitationCopied(false), 2500);
  };

  // Helper to render Bionic Reading bold initial letters safely
  const renderFormattedParagraph = (text: string, idx: number) => {
    const cleanText = text.replace(/^#+\s*/g, "");
    if (!bionicMode) {
      return (
        <p key={idx} className="mb-4 text-slate-200 leading-relaxed">
          {cleanText}
        </p>
      );
    }

    const words = cleanText.split(" ");
    return (
      <p key={idx} className="mb-4 text-slate-200 leading-relaxed">
        {words.map((word, wIdx) => {
          const splitPoint = Math.ceil(word.length * 0.45);
          const boldPart = word.slice(0, splitPoint);
          const restPart = word.slice(splitPoint);
          return (
            <React.Fragment key={wIdx}>
              <strong className="font-extrabold text-white">{boldPart}</strong>
              <span>{restPart} </span>
            </React.Fragment>
          );
        })}
      </p>
    );
  };

  if (!article) return null;

  const fontSizeClass =
    fontScale === "XLARGE"
      ? "text-lg sm:text-xl"
      : fontScale === "LARGE"
      ? "text-base sm:text-lg"
      : "text-sm sm:text-base";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.topic}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-2xl"
    >
      {/* Top Reading Progress Bar */}
      <div className="w-full h-1 bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-amber-400 to-emerald-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Executive Reader Toolbar (Mobile & Desktop Ergonomic) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-3 border-b border-white/10 bg-black/60">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 active:scale-95 transition"
          >
            ← Back
          </button>
          <span className="truncate text-xs text-slate-400 hidden sm:inline">
            {parentFile?.displayName || "Intelligence Brief"} • #{article.id}
          </span>
        </div>

        {/* Reader Utility Controls: Bionic Reading, Audio TTS, Font Size, Bookmark */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBionicMode(prev => !prev)}
            title="Toggle Bionic Reading"
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
              bionicMode
                ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            Bo<span className="font-normal">ld</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSpeech}
            title="Listen with Native Audio Reader"
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              isSpeaking
                ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {isSpeaking ? "⏹ Stop" : "🔊 Listen"}
          </button>

          <button
            type="button"
            onClick={() =>
              setFontScale(prev =>
                prev === "NORMAL" ? "LARGE" : prev === "LARGE" ? "XLARGE" : "NORMAL"
              )
            }
            title="Adjust Font Size"
            className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-bold text-slate-300 hover:bg-white/10"
          >
            A±
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(article.id)}
            aria-label="Bookmark article"
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
              isBookmarked
                ? "border-amber-400/50 bg-amber-500/20 text-amber-300"
                : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {isBookmarked ? "★" : "☆"}
          </button>
        </div>
      </div>

      {/* Scrollable Reading Viewport */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-3 sm:px-6 py-6"
      >
        <article className="max-w-3xl mx-auto">
          {/* Placement Rule: Show Showcase Screen at TOP ONLY for FREE articles */}
          {article.accessTier === "FREE" && (
            <div className="mb-6">
              <DigitalShowcaseScreen placementContext="FREE_ARTICLE_TOP" />
            </div>
          )}

          {/* Article Header Metadata */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className={`rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                article.accessTier === "PREMIUM"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-400/40"
                  : "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
              }`}
            >
              {article.accessTier === "PREMIUM" ? "👑 EXECUTIVE INTELLIGENCE" : "🌐 OPEN ACCESS BRIEF"}
            </span>
            {article.category && (
              <span className="rounded-md bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-slate-300">
                {article.category}
              </span>
            )}
            <span className="text-[11px] font-mono text-slate-400">
              • {article.citations.length} Verified Sources
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-5">
            {article.topic}
          </h1>

          {/* Article Body Content */}
          {isLoadingBody ? (
            <div className="space-y-3 py-8">
              <div className="h-4 w-3/4 rounded bg-white/10 animate-pulse" />
              <div className="h-4 w-full rounded bg-white/10 animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-white/10 animate-pulse" />
            </div>
          ) : (
            <div className={fontSizeClass}>
              {visibleParagraphs.map((para, idx) => renderFormattedParagraph(para, idx))}
            </div>
          )}

          {/* 3-Paragraph Glass Preview Paywall Gate for Locked Premium Articles */}
          {!canReadFull && (
            <div className="relative mt-4 rounded-2xl border border-amber-400/40 bg-gradient-to-b from-slate-900/90 via-amber-950/25 to-black p-6 text-center shadow-2xl">
              <div className="inline-flex items-center rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200 mb-3">
                🔒 Executive Brief Locked • Free 3-Paragraph Preview Ended
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                Unlock Full Research & Verified Citations Permanently
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mb-5">
                Once unlocked, this intelligence brief remains in your permanent library forever—even after your wallet period expires.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {activeCredits >= article.creditCost ? (
                  <button
                    type="button"
                    onClick={() => onUnlockArticle(article.fileKey, article.id)}
                    className="rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 active:scale-95 transition"
                  >
                    Unlock Now ({article.creditCost} Credit • Balance: {activeCredits})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenWallet}
                    className="rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 active:scale-95 transition"
                  >
                    Top Up Zero-Loss Wallet ({article.creditCost} Credit Needed)
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Verified Citations & Utility Footer (Visible when unlocked or free) */}
          {canReadFull && (
            <div className="mt-8 pt-6 border-t border-white/15">
              {article.citations.length > 0 && (
                <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">
                    Verified Primary References
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {article.citations.map((cite, idx) => (
                      <li key={idx} className="truncate">
                        [{idx + 1}] {cite}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleCopyAcademicCitation}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 active:scale-95 transition"
                >
                  {citationCopied ? "✓ Citation Copied (APA)" : "📋 Copy Academic Citation"}
                </button>

                <button
                  type="button"
                  onClick={() => typeof window !== "undefined" && window.print()}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 active:scale-95 transition"
                >
                  🖨️ Print / Save PDF
                </button>
              </div>
            </div>
          )}

          {/* Placement Rule: Show Showcase Screen at the VERY END for PAID articles */}
          {article.accessTier === "PREMIUM" && (
            <div className="mt-8">
              <DigitalShowcaseScreen placementContext="PAID_ARTICLE_FOOTER" />
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
