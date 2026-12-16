"use client";

import React, { useState, useMemo } from "react";
import { IVaultSectorFile, ICatalogArticleItem, AccessTier } from "../../../types/content-library";

// ============================================================================
// VEXTONY CORE VAULT EXPLORER PANEL (23 VAULT FILES + CLUSTER SECTION HEADERS)
// Path: src/components/dynamic-grid/Vault_Explorer_Panel.tsx [PART 1 OF 2]
// Standards: Mobile-First Thumb UX, Grouped Cluster Headers & Most-Used Ranking
// ============================================================================

export interface VaultExplorerPanelProps {
  readonly vaultFiles: readonly IVaultSectorFile[];
  readonly unlockedAssetIds: ReadonlySet<string>;
  readonly usageCounts: Readonly<Record<string, number>>;
  readonly onSelectArticle: (article: ICatalogArticleItem, parentFile: IVaultSectorFile) => void;
  readonly onRecordUsage: (entityKey: string) => void;
  readonly onBackToHome: () => void;
}

export default function VaultExplorerPanel({
  vaultFiles,
  unlockedAssetIds,
  usageCounts,
  onSelectArticle,
  onRecordUsage,
  onBackToHome
}: VaultExplorerPanelProps) {
  // Active Zone inside Vault: FREE (15 files) vs PREMIUM (8 files)
  const [activeZone, setActiveZone] = useState<AccessTier>("FREE");
  const [selectedFile, setSelectedFile] = useState<IVaultSectorFile | null>(null);
  const [selectedClusterFilter, setSelectedClusterFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Strictly filter only verified VAULT files
  const verifiedVaultFiles = useMemo(
    () =>
      vaultFiles.filter(
        file => file && file.isPublicDisplay === true && file.vaultType === "VAULT"
      ),
    [vaultFiles]
  );

  // Filter files by active zone (FREE vs PREMIUM), search query, and sort by Most Used
  const filteredZoneFiles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return verifiedVaultFiles
      .filter(file => file.accessTier === activeZone)
      .filter(
        file =>
          !q ||
          file.displayName.toLowerCase().includes(q) ||
          file.subtitle.toLowerCase().includes(q) ||
          file.items.some(
            item =>
              item.isPublicDisplay === true &&
              (item.topic.toLowerCase().includes(q) ||
                (item.category || "").toLowerCase().includes(q))
          )
      )
      .sort(
        (a, b) =>
          (usageCounts[`vault_file:${b.fileKey}`] || 0) -
          (usageCounts[`vault_file:${a.fileKey}`] || 0)
      );
  }, [verifiedVaultFiles, activeZone, searchQuery, usageCounts]);

  // Group items inside the selected file by Cluster (Section Headers instead of extra sub-buttons)
  const groupedClusters = useMemo(() => {
    if (!selectedFile) return [];
    const q = searchQuery.toLowerCase().trim();
    const clusterMap = new Map<string, ICatalogArticleItem[]>();

    selectedFile.items
      .filter(item => item && item.isPublicDisplay === true)
      .filter(
        item =>
          !q ||
          item.topic.toLowerCase().includes(q) ||
          (item.category || "").toLowerCase().includes(q)
      )
      .forEach(item => {
        const clusterTitle = item.category && item.category.trim() ? item.category.trim() : "General Intelligence";
        const existing = clusterMap.get(clusterTitle) || [];
        existing.push(item);
        clusterMap.set(clusterTitle, existing);
      });

    // Sort articles inside each cluster by usage frequency
    const sections = Array.from(clusterMap.entries()).map(([clusterName, items]) => {
      const sortedItems = [...items].sort(
        (a, b) => (usageCounts[`article:${b.id}`] || 0) - (usageCounts[`article:${a.id}`] || 0)
      );
      const totalClusterClicks = sortedItems.reduce(
        (sum, item) => sum + (usageCounts[`article:${item.id}`] || 0),
        0
      );
      return {
        clusterName,
        items: sortedItems,
        totalClusterClicks
      };
    });

    // Most-used clusters automatically rise to the top
    return sections.sort((a, b) => b.totalClusterClicks - a.totalClusterClicks);
  }, [selectedFile, searchQuery, usageCounts]);

  const visibleClusterSections = useMemo(() => {
    if (selectedClusterFilter === "ALL") return groupedClusters;
    return groupedClusters.filter(sec => sec.clusterName === selectedClusterFilter);
  }, [groupedClusters, selectedClusterFilter]);

  const handleOpenFile = (file: IVaultSectorFile) => {
    onRecordUsage(`vault_file:${file.fileKey}`);
    setSelectedFile(file);
    setSelectedClusterFilter("ALL");
    setSearchQuery("");
  };

  const handleBackFromFile = () => {
    setSelectedFile(null);
    setSelectedClusterFilter("ALL");
    setSearchQuery("");
  };

  const freeCount = verifiedVaultFiles.filter(f => f.accessTier === "FREE").length;
  const paidCount = verifiedVaultFiles.filter(f => f.accessTier === "PREMIUM").length;

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 pb-24">
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-b border-white/10">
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
            onClick={handleBackFromFile}
            className={`font-semibold transition ${
              selectedFile ? "text-cyan-400 hover:underline" : "text-white"
            }`}
          >
            Core Vault ({verifiedVaultFiles.length})
          </button>
          {selectedFile && (
            <>
              <span className="text-slate-600">/</span>
              <span className="font-bold text-amber-300 truncate max-w-[160px] sm:max-w-xs">
                {selectedFile.displayName}
              </span>
            </>
          )}
        </div>

        {/* Zone Switcher Tabs (Visible when browsing Vault files) */}
        {!selectedFile && (
          <div className="flex items-center rounded-xl border border-white/15 bg-black/40 p-1">
            <button
              type="button"
              onClick={() => {
                setActiveZone("FREE");
                setSearchQuery("");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeZone === "FREE"
                  ? "bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              🌐 Open Knowledge ({freeCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveZone("PREMIUM");
                setSearchQuery("");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeZone === "PREMIUM"
                  ? "bg-amber-500/25 text-amber-200 border border-amber-400/40 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              💎 Premium Vault ({paidCount})
            </button>
          </div>
        )}
      </div>

      {/* Dedicated Search Bar for Current Level */}
      <div className="my-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={
              selectedFile
                ? `Search clusters or article titles inside ${selectedFile.displayName}...`
                : `Search ${activeZone === "FREE" ? "Open Knowledge" : "Premium Vault"} sectors...`
            }
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 pr-10 text-sm text-white placeholder-slate-400 backdrop-blur-xl focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-white/10 px-2 py-0.5 text-xs text-slate-300 hover:bg-white/20"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* LEVEL A: FILE SECTOR CARDS GRID */}
      {!selectedFile && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredZoneFiles.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
              No matching vault sectors found for &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredZoneFiles.map(file => {
              const clicks = usageCounts[`vault_file:${file.fileKey}`] || 0;
              const isPaidFile = file.accessTier === "PREMIUM";

              return (
                <button
                  key={file.fileKey}
                  type="button"
                  onClick={() => handleOpenFile(file)}
                  className={`group text-left rounded-2xl border p-4 backdrop-blur-xl transition-all duration-200 active:scale-[0.98] ${
                    isPaidFile
                      ? "border-amber-500/25 bg-gradient-to-br from-amber-950/25 via-slate-900/80 to-black hover:border-amber-400/60"
                      : "border-cyan-500/20 bg-gradient-to-br from-cyan-950/20 via-slate-900/80 to-black hover:border-cyan-400/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isPaidFile
                          ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                          : "bg-cyan-500/15 text-cyan-300 border border-cyan-400/25"
                      }`}
                    >
                      {isPaidFile ? "💎 PREMIUM SECTOR" : "🌐 OPEN ACCESS"}
                    </span>
                    {clicks > 0 && (
                      <span className="rounded-full bg-orange-500/15 border border-orange-400/30 px-2 py-0.5 text-[10px] font-semibold text-orange-300">
                        🔥 Most Used
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                    {file.displayName}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                    {file.subtitle}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{file.itemCount} Research Briefs</span>
                    <span className="font-semibold text-slate-200 group-hover:translate-x-0.5 transition-transform">
                      Open Clusters →
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      {/* LEVEL B: GROUPED CLUSTER SECTION HEADERS + ARTICLE TITLES */}
      {selectedFile && (
        <div>
          {/* Mobile Thumb-Friendly Horizontal Quick-Jump Pills */}
          {groupedClusters.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedClusterFilter("ALL")}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedClusterFilter === "ALL"
                    ? "bg-white text-slate-950 shadow"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                All Clusters ({groupedClusters.length})
              </button>
              {groupedClusters.map(sec => (
                <button
                  key={sec.clusterName}
                  type="button"
                  onClick={() => setSelectedClusterFilter(sec.clusterName)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedClusterFilter === sec.clusterName
                      ? "bg-cyan-400 text-slate-950 shadow"
                      : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {sec.clusterName} ({sec.items.length})
                </button>
              ))}
            </div>
          )}

          {/* Cluster Sections & Article Title Rows */}
          {visibleClusterSections.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
              No articles match &ldquo;{searchQuery}&rdquo; in this sector.
            </div>
          ) : (
            <div className="space-y-6">
              {visibleClusterSections.map(section => (
                <div
                  key={section.clusterName}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
                >
                  {/* Bold Cluster Section Header */}
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                    <h3 className="text-sm sm:text-base font-extrabold tracking-wide text-cyan-300 uppercase">
                      {section.clusterName}
                    </h3>
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                      {section.items.length} Topics
                    </span>
                  </div>

                  {/* Direct Clickable Article Titles */}
                  <div className="divide-y divide-white/10">
                    {section.items.map(article => {
                      const ownershipKey = `${selectedFile.fileKey}:${article.id}`;
                      const isOwned =
                        article.accessTier === "FREE" ||
                        unlockedAssetIds.has(ownershipKey) ||
                        unlockedAssetIds.has(selectedFile.fileKey);
                      const articleClicks = usageCounts[`article:${article.id}`] || 0;

                      return (
                        <button
                          key={article.id}
                          type="button"
                          onClick={() => {
                            onRecordUsage(`article:${article.id}`);
                            onSelectArticle(article, selectedFile);
                          }}
                          className="w-full py-3 flex items-start sm:items-center justify-between gap-3 text-left hover:bg-white/5 px-2 rounded-lg transition group"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-0.5">
                              <span className="font-mono text-slate-500">#{article.id}</span>
                              {articleClicks > 0 && (
                                <span className="text-orange-300 font-semibold">• 🔥 Popular</span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition leading-snug">
                              {article.topic}
                            </p>
                          </div>

                          <div className="shrink-0">
                            {isOwned ? (
                              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                                {article.accessTier === "FREE" ? "Read Free" : "✓ Owned"}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-200">
                                🔒 {article.creditCost} Credit
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
