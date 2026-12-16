"use client";

import React, { useState, useMemo } from "react";
import { IVaultSectorFile, ICatalogArticleItem, AccessTier } from "../../../types/content-library";

// ============================================================================
// VEXTONY SUPER VAULT EXECUTIVE PANEL (27 FILES: OPEN HUB & EXECUTIVE SUITE)
// Path: src/components/dynamic-grid/SuperVault_Executive_Panel.tsx [PART 1 OF 2]
// Standards: 2-Zone Architecture, Direct Title Feed, Glass Preview & Most-Used
// ============================================================================

export interface SuperVaultExecutivePanelProps {
  readonly superVaultFiles: readonly IVaultSectorFile[];
  readonly unlockedAssetIds: ReadonlySet<string>;
  readonly usageCounts: Readonly<Record<string, number>>;
  readonly onSelectArticle: (article: ICatalogArticleItem, parentFile: IVaultSectorFile) => void;
  readonly onRecordUsage: (entityKey: string) => void;
  readonly onBackToHome: () => void;
}

export default function SuperVaultExecutivePanel({
  superVaultFiles,
  unlockedAssetIds,
  usageCounts,
  onSelectArticle,
  onRecordUsage,
  onBackToHome
}: SuperVaultExecutivePanelProps) {
  // Two Distinct Zones: "FREE" -> Open Research Hub (17 files), "PREMIUM" -> Enterprise Executive Suite (10 files)
  const [activeZone, setActiveZone] = useState<AccessTier>("FREE");
  const [selectedSectorFile, setSelectedSectorFile] = useState<IVaultSectorFile | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Strictly filter only verified SUPER_VAULT files
  const verifiedSuperVaultFiles = useMemo(
    () =>
      superVaultFiles.filter(
        file => file && file.isPublicDisplay === true && file.vaultType === "SUPER_VAULT"
      ),
    [superVaultFiles]
  );

  // Filter sector buttons by active zone, search query, and sort by Most Used
  const filteredZoneSectors = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return verifiedSuperVaultFiles
      .filter(file => file.accessTier === activeZone)
      .filter(
        file =>
          !q ||
          file.displayName.toLowerCase().includes(q) ||
          file.subtitle.toLowerCase().includes(q) ||
          file.items.some(
            item => item.isPublicDisplay === true && item.topic.toLowerCase().includes(q)
          )
      )
      .sort(
        (a, b) =>
          (usageCounts[`super_vault_file:${b.fileKey}`] || 0) -
          (usageCounts[`super_vault_file:${a.fileKey}`] || 0)
      );
  }, [verifiedSuperVaultFiles, activeZone, searchQuery, usageCounts]);

  // Direct Article Title Feed inside the selected sector (No intermediate cluster step)
  const directSectorArticles = useMemo(() => {
    if (!selectedSectorFile) return [];
    const q = searchQuery.toLowerCase().trim();
    return selectedSectorFile.items
      .filter(item => item && item.isPublicDisplay === true)
      .filter(
        item =>
          !q ||
          item.topic.toLowerCase().includes(q) ||
          item.previewExcerpt.toLowerCase().includes(q)
      )
      .sort((a, b) => (usageCounts[`article:${b.id}`] || 0) - (usageCounts[`article:${a.id}`] || 0));
  }, [selectedSectorFile, searchQuery, usageCounts]);

  const handleOpenSector = (file: IVaultSectorFile) => {
    onRecordUsage(`super_vault_file:${file.fileKey}`);
    setSelectedSectorFile(file);
    setSearchQuery("");
  };

  const handleBackToZones = () => {
    setSelectedSectorFile(null);
    setSearchQuery("");
  };

  const openHubCount = verifiedSuperVaultFiles.filter(f => f.accessTier === "FREE").length;
  const executiveSuiteCount = verifiedSuperVaultFiles.filter(f => f.accessTier === "PREMIUM").length;
  
  return (
    <div id="super-vault" className="w-full max-w-6xl mx-auto px-3 sm:px-4 pb-24">
      {/* Top Executive Breadcrumb & Zone Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 py-3 border-b border-amber-500/20">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <button
            type="button"
            onClick={onBackToHome}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-slate-300 hover:bg-white/10 active:scale-95 transition"
          >
            ← Home
          </button>
          <span className="text-slate-600">/</span>
          <button
            type="button"
            onClick={handleBackToZones}
            className={`font-bold transition ${
              selectedSectorFile ? "text-amber-300 hover:underline" : "text-white"
            }`}
          >
            Super Vault ({verifiedSuperVaultFiles.length})
          </button>
          {selectedSectorFile && (
            <>
              <span className="text-slate-600">/</span>
              <span className="font-bold text-amber-200 truncate max-w-[160px] sm:max-w-xs">
                {selectedSectorFile.displayName}
              </span>
            </>
          )}
        </div>

        {/* Two-Zone Switcher: Open Research Hub (Free) vs Enterprise Executive Suite (Paid) */}
        {!selectedSectorFile && (
          <div className="flex items-center rounded-xl border border-amber-500/25 bg-black/50 p-1">
            <button
              type="button"
              onClick={() => {
                setActiveZone("FREE");
                setSearchQuery("");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeZone === "FREE"
                  ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              🌐 Open Research Hub ({openHubCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveZone("PREMIUM");
                setSearchQuery("");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeZone === "PREMIUM"
                  ? "bg-gradient-to-r from-amber-500/30 to-yellow-600/25 text-amber-200 border border-amber-400/50 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              👑 Executive Suite ({executiveSuiteCount})
            </button>
          </div>
        )}
      </div>

      {/* Dedicated In-Zone / In-Sector Instant Search Bar */}
      <div className="my-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={
              selectedSectorFile
                ? `Search research titles inside ${selectedSectorFile.displayName}...`
                : `Search ${
                    activeZone === "FREE" ? "Open Research Hub" : "Enterprise Executive Suite"
                  } sectors...`
            }
            className="w-full rounded-xl border border-amber-500/25 bg-white/[0.04] px-4 py-3 pr-10 text-sm text-white placeholder-slate-400 backdrop-blur-xl focus:border-amber-400/60 focus:outline-none focus:ring-1 focus:ring-amber-400/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-white/10 px-2 py-0.5 text-xs text-slate-300 hover:bg-white/20"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* STEP 1: SECTOR CARDS GRID (17 FREE OR 10 PAID SECTORS) */}
      {!selectedSectorFile && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredZoneSectors.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
              No Super Vault sectors matched &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredZoneSectors.map(sector => {
              const clicks = usageCounts[`super_vault_file:${sector.fileKey}`] || 0;
              const isExecutivePaid = sector.accessTier === "PREMIUM";

              return (
                <button
                  key={sector.fileKey}
                  type="button"
                  onClick={() => handleOpenSector(sector)}
                  className={`group text-left rounded-2xl border p-4 backdrop-blur-2xl transition-all duration-200 active:scale-[0.98] ${
                    isExecutivePaid
                      ? "border-amber-400/30 bg-gradient-to-br from-amber-950/35 via-slate-950 to-black hover:border-amber-300/70 shadow-[0_10px_30px_rgba(245,158,11,0.08)]"
                      : "border-emerald-400/25 bg-gradient-to-br from-emerald-950/25 via-slate-950 to-black hover:border-emerald-300/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isExecutivePaid
                          ? "bg-amber-500/20 text-amber-200 border border-amber-400/40"
                          : "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                      }`}
                    >
                      {isExecutivePaid ? "👑 EXECUTIVE SUITE" : "🌐 OPEN RESEARCH"}
                    </span>
                    {clicks > 0 && (
                      <span className="rounded-full bg-orange-500/15 border border-orange-400/30 px-2 py-0.5 text-[10px] font-semibold text-orange-300">
                        🔥 Most Used
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-extrabold text-white group-hover:text-amber-200 transition">
                    {sector.displayName}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                    {sector.subtitle}
                  </p>

                  <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{sector.itemCount} Executive Briefs</span>
                    <span className="font-semibold text-amber-200/90 group-hover:translate-x-0.5 transition-transform">
                      Browse Titles →
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      {/* STEP 2: DIRECT ARTICLE TITLES & GLASS PREVIEW FEED (NO CLUSTER LAYER) */}
      {selectedSectorFile && (
        <div className="space-y-3">
          {directSectorArticles.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
              No research titles found for &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            directSectorArticles.map(article => {
              const ownershipKey = `${selectedSectorFile.fileKey}:${article.id}`;
              const isOwned =
                article.accessTier === "FREE" ||
                unlockedAssetIds.has(ownershipKey) ||
                unlockedAssetIds.has(selectedSectorFile.fileKey);
              const clicks = usageCounts[`article:${article.id}`] || 0;

              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => {
                    onRecordUsage(`article:${article.id}`);
                    onSelectArticle(article, selectedSectorFile);
                  }}
                  className="w-full text-left rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-amber-400/40 p-4 sm:p-5 transition group active:scale-[0.99]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-mono text-slate-500">#{article.id}</span>
                      <span className="text-slate-400">
                        • {article.citations.length} Verified Citations
                      </span>
                      {clicks > 0 && (
                        <span className="rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] font-semibold text-orange-300">
                          🔥 Trending
                        </span>
                      )}
                    </div>

                    {isOwned ? (
                      <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                        {article.accessTier === "FREE" ? "Read Open Brief" : "✓ Owned Permanently"}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-200">
                        🔒 Preview & Unlock ({article.creditCost} Credit)
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-200 transition leading-snug">
                    {article.topic}
                  </h4>

                  <p className="mt-1.5 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {article.previewExcerpt}
                  </p>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
