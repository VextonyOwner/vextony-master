"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  IVaultSectorFile,
  ICatalogArticleItem,
  ISpecialToolCard,
  IDigitalScreenSlide,
  TopPriorityTab,
  ReaderThemeMode
} from "../types/content-library";
import DigitalShowcaseScreen from "../commerce-growth/ads/digital-showcase-screen";
import VaultExplorerPanel from "../content-hub/catalog/open-archive-panel";
import SuperVaultExecutivePanel from "../content-hub/catalog/executive-vault-panel";
import ExecutiveArticleReader from "../reading-studio/reader/article-reader";
import UserWalletAndDrawer from "../billing-wallet/wallet/wallet-dashboard";

// ============================================================================
// VEXTONY MASTER GRID ORCHESTRATOR (PLUGIN-READY OS & INFINITE DISCOVERY FEED)
// Path: src/components/dynamic-grid/Master_Grid_Orchestrator.tsx 
// Standards: Zero-Modification Plugin Slots, Mobile Bottom Dock & 4-Way Access
// ============================================================================

export interface MasterGridOrchestratorProps {
  readonly initialVaultFiles?: readonly IVaultSectorFile[];
  readonly initialSpecialTools?: readonly ISpecialToolCard[];
  readonly showcaseSlides?: readonly IDigitalScreenSlide[];
  readonly customExtensionSlots?: readonly React.ReactNode[]; // Future plugins render here without touching this file
}

type ActiveWorkspaceView = "HOME_DASHBOARD" | "CORE_VAULT_VIEW" | "SUPER_VAULT_VIEW";

const STORAGE_KEYS = {
  USAGE: "vextony_os_usage_telemetry_v1",
  UNLOCKED: "vextony_os_unlocked_assets_v1",
  BOOKMARKS: "vextony_os_bookmarks_v1",
  WALLET: "vextony_os_wallet_state_v1",
  THEME: "vextony_os_theme_mode_v1"
} as const;

const FALLBACK_CATALOG_PREVIEW: readonly IVaultSectorFile[] = Object.freeze([
  {
    fileKey: "academy-inventory.ts",
    displayName: "Academy & Pedagogy",
    subtitle: "First-principles STEM, AI systems & mastery curricula",
    vaultType: "VAULT",
    accessTier: "FREE",
    itemCount: 2,
    isPublicDisplay: true,
    items: [
      {
        id: "ACD-001",
        fileKey: "academy-inventory.ts",
        topic: "First-Principles Architecture for Autonomous Multi-Agent Systems",
        category: "Multi-Agent Swarm Engineering",
        vaultType: "VAULT",
        accessTier: "FREE",
        creditCost: 0,
        previewExcerpt:
          "Modern autonomous agent swarms require deterministic state machines, bounded tool execution budgets, and cryptographic audit trails to operate safely in production.",
        citations: ["IEEE Transactions on Autonomous Systems (2025)", "MIT CSAIL Technical Report"],
        isTrending: true,
        isPublicDisplay: true
      },
      {
        id: "ACD-002",
        fileKey: "academy-inventory.ts",
        topic: "Zero-Latency Vector Retrieval & Semantic Indexing at Scale",
        category: "Neural RAG & Vector Databases",
        vaultType: "VAULT",
        accessTier: "FREE",
        creditCost: 0,
        previewExcerpt:
          "Hybrid lexical and dense vector search pipelines eliminate hallucination drift when grounded against primary peer-reviewed repositories.",
        citations: ["ACM SIGIR Conference Proceedings", "Stanford NLP Lab Benchmark"],
        isTrending: false,
        isPublicDisplay: true
      }
    ]
  },
  {
    fileKey: "finance_banking_paid.ts",
    displayName: "Islamic Fintech & Banking",
    subtitle: "Zero-riba Sukuk engineering, Murabaha automation & trade finance",
    vaultType: "SUPER_VAULT",
    accessTier: "PREMIUM",
    itemCount: 2,
    isPublicDisplay: true,
    items: [
      {
        id: "FIN-P01",
        fileKey: "finance_banking_paid.ts",
        topic: "Asset-Backed Sovereign Sukuk Structuring & Smart Ledger Settlement",
        category: "Islamic Capital Markets",
        vaultType: "SUPER_VAULT",
        accessTier: "PREMIUM",
        creditCost: 1,
        previewExcerpt:
          "Institutional Sukuk issuances require verifiable underlying tangible assets, transparent profit-sharing ratios, and complete elimination of compounding debt penalties.",
        citations: ["AAOIFI Shariah Standards", "Islamic Financial Services Board (IFSB)"],
        isTrending: true,
        isPublicDisplay: true
      },
      {
        id: "FIN-P02",
        fileKey: "finance_banking_paid.ts",
        topic: "Cross-Border Murabaha Supply Chain Automation Protocol",
        category: "Trade Finance",
        vaultType: "SUPER_VAULT",
        accessTier: "PREMIUM",
        creditCost: 1,
        previewExcerpt:
          "Automating commodity title transfer prior to deferred-payment resale ensures strict Shariah compliance across international trade corridors.",
        citations: ["Journal of Islamic Accounting & Business Research"],
        isTrending: true,
        isPublicDisplay: true
      }
    ]
  }
]);

const DEFAULT_SPECIAL_TOOLS: readonly ISpecialToolCard[] = Object.freeze([
  {
    toolId: "tool-zakat-calc",
    title: "Shariah Wealth & Zakat Engine",
    description: "Calculate Nisab thresholds and asset-backed Zakat obligations accurately.",
    badge: "FREE TOOL",
    accessTier: "FREE",
    creditCost: 0,
    routePath: "#tool-zakat",
    isPublicDisplay: true
  },
  {
    toolId: "tool-ai-research",
    title: "Autonomous Research Synthesizer",
    description: "Generate peer-reviewed technical briefs with verified primary citations.",
    badge: "PRO SUITE",
    accessTier: "PREMIUM",
    creditCost: 1,
    routePath: "#tool-synthesizer",
    isPublicDisplay: true
  }
]);

export default function MasterGridOrchestrator({
  initialVaultFiles,
  initialSpecialTools = DEFAULT_SPECIAL_TOOLS,
  showcaseSlides,
  customExtensionSlots = []
}: MasterGridOrchestratorProps) {
  // Catalog & Tools State (Strict isPublicDisplay === true guard)
  const [catalogFiles, setCatalogFiles] = useState<readonly IVaultSectorFile[]>(() =>
    initialVaultFiles && initialVaultFiles.length > 0
      ? initialVaultFiles.filter(f => f && f.isPublicDisplay === true)
      : FALLBACK_CATALOG_PREVIEW
  );
  const [specialTools] = useState<readonly ISpecialToolCard[]>(() =>
    initialSpecialTools.filter(t => t && t.isPublicDisplay === true)
  );

  // Workspace & Priority Feed Filter State
  const [activeView, setActiveView] = useState<ActiveWorkspaceView>("HOME_DASHBOARD");
  const [priorityTab, setPriorityTab] = useState<TopPriorityTab>("TOP_TRENDING");
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>("");
  const [visibleFeedLimit, setVisibleFeedLimit] = useState<number>(12);

  // Smart Usage Telemetry ("Most Used" auto-ranking)
  const [usageCounts, setUsageCounts] = useState<Record<string, number>>({});

  // Zero-Loss Wallet, Permanent Unlocked Library & Bookmarks
  const [activeCredits, setActiveCredits] = useState<number>(0);
  const [frozenCredits, setFrozenCredits] = useState<number>(0);
  const [isLifetimePass, setIsLifetimePass] = useState<boolean>(false);
  const [unlockedAssetIds, setUnlockedAssetIds] = useState<Set<string>>(new Set());
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  // Theme & Network Data-Saver Preferences
  const [themeMode, setThemeMode] = useState<ReaderThemeMode>("OBSIDIAN_GLASS");
  const [dataSaverMode, setDataSaverMode] = useState<boolean>(false);

  // Active Reader Modal & Slide-Over Wallet/Settings Drawer
  const [readerState, setReaderState] = useState<{
    article: ICatalogArticleItem;
    parentFile: IVaultSectorFile;
  } | null>(null);
  const [drawerState, setDrawerState] = useState<{
    isOpen: boolean;
    tab: "WALLET" | "LIBRARY" | "SETTINGS";
  }>({ isOpen: false, tab: "WALLET" });

  const searchInputRef = React.useRef<HTMLInputElement | null>(null);

  // Hydrate persisted user state safely on mount
  useEffect(() => {
    try {
      const rawUsage = localStorage.getItem(STORAGE_KEYS.USAGE);
      if (rawUsage) setUsageCounts(JSON.parse(rawUsage) as Record<string, number>);

      const rawUnlocked = localStorage.getItem(STORAGE_KEYS.UNLOCKED);
      if (rawUnlocked) setUnlockedAssetIds(new Set(JSON.parse(rawUnlocked) as string[]));

      const rawBookmarks = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      if (rawBookmarks) setBookmarkedIds(new Set(JSON.parse(rawBookmarks) as string[]));

      const rawWallet = localStorage.getItem(STORAGE_KEYS.WALLET);
      if (rawWallet) {
        const parsed = JSON.parse(rawWallet) as {
          activeCredits?: number;
          frozenCredits?: number;
          isLifetimePass?: boolean;
        };
        if (typeof parsed.activeCredits === "number") setActiveCredits(parsed.activeCredits);
        if (typeof parsed.frozenCredits === "number") setFrozenCredits(parsed.frozenCredits);
        if (typeof parsed.isLifetimePass === "boolean") setIsLifetimePass(parsed.isLifetimePass);
      }

      const rawTheme = localStorage.getItem(STORAGE_KEYS.THEME) as ReaderThemeMode | null;
      if (rawTheme) setThemeMode(rawTheme);
    } catch {
      // Ignore storage access errors in private browsing modes
    }
  }, []);

  // Fetch live catalog from API if available
  useEffect(() => {
    if (initialVaultFiles && initialVaultFiles.length > 0) return;
    let isMounted = true;
    async function syncLiveCatalog() {
      try {
        const res = await fetch("/api/catalog");
        if (!res.ok) return;
        const payload = (await res.json()) as { files?: IVaultSectorFile[] };
        if (isMounted && Array.isArray(payload.files) && payload.files.length > 0) {
          setCatalogFiles(payload.files.filter(f => f && f.isPublicDisplay === true));
        }
      } catch {
        // Keep clean fallback catalog on network error
      }
    }
    syncLiveCatalog();
    return () => {
      isMounted = false;
    };
  }, [initialVaultFiles]);

  // Global Ctrl+K / Cmd+K shortcut to focus search bar instantly
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setActiveView("HOME_DASHBOARD");
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  const recordUsage = useCallback((entityKey: string) => {
    setUsageCounts(prev => {
      const next = { ...prev, [entityKey]: (prev[entityKey] || 0) + 1 };
      try {
        localStorage.setItem(STORAGE_KEYS.USAGE, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const handlePurchasePackage = (tierId: string, creditsToAdd: number) => {
    const isUnlimited = tierId === "SOVEREIGN_LIFETIME_PASS" || creditsToAdd >= 999999;
    const restoredFrozen = frozenCredits;
    const nextActive = isUnlimited ? activeCredits + restoredFrozen : activeCredits + restoredFrozen + creditsToAdd;
    const nextLifetime = isLifetimePass || isUnlimited;

    setActiveCredits(nextActive);
    setFrozenCredits(0);
    setIsLifetimePass(nextLifetime);

    try {
      localStorage.setItem(
        STORAGE_KEYS.WALLET,
        JSON.stringify({
          activeCredits: nextActive,
          frozenCredits: 0,
          isLifetimePass: nextLifetime
        })
      );
    } catch {}
  };

  const handleUnlockArticle = (fileKey: string, articleId: string) => {
    const ownershipKey = `${fileKey}:${articleId}`;
    if (unlockedAssetIds.has(ownershipKey)) return;

    if (!isLifetimePass) {
      if (activeCredits < 1) {
        setDrawerState({ isOpen: true, tab: "WALLET" });
        return;
      }
      const nextCredits = activeCredits - 1;
      setActiveCredits(nextCredits);
      try {
        localStorage.setItem(
          STORAGE_KEYS.WALLET,
          JSON.stringify({ activeCredits: nextCredits, frozenCredits, isLifetimePass })
        );
      } catch {}
    }

    setUnlockedAssetIds(prev => {
      const next = new Set(prev);
      next.add(ownershipKey);
      try {
        localStorage.setItem(STORAGE_KEYS.UNLOCKED, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const handleToggleBookmark = (articleId: string) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(articleId)) {
        next.delete(articleId);
      } else {
        next.add(articleId);
      }
      try {
        localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const handleChangeTheme = (mode: ReaderThemeMode) => {
    setThemeMode(mode);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, mode);
    } catch {}
  };

  // Flatten all approved articles for the Direct Root Infinite Scroll Waterfall
  const allFlattenedArticles = useMemo(() => {
    const list: Array<{ article: ICatalogArticleItem; parentFile: IVaultSectorFile }> = [];
    catalogFiles.forEach(file => {
      file.items
        .filter(item => item && item.isPublicDisplay === true)
        .forEach(article => {
          list.push({ article, parentFile: file });
        });
    });
    return list;
  }, [catalogFiles]);

  // Filter & Rank Waterfall Feed based on Top 3 Priority Buttons + Global Search
  const waterfallFeedItems = useMemo(() => {
    const q = globalSearchQuery.toLowerCase().trim();
    return allFlattenedArticles
      .filter(({ article, parentFile }) => {
        if (q) {
          const matchesQuery =
            article.topic.toLowerCase().includes(q) ||
            article.previewExcerpt.toLowerCase().includes(q) ||
            (article.category || "").toLowerCase().includes(q) ||
            parentFile.displayName.toLowerCase().includes(q);
          if (!matchesQuery) return false;
        }
        if (priorityTab === "PREMIUM_INTEL") return article.accessTier === "PREMIUM";
        if (priorityTab === "OPEN_ACCESS") return article.accessTier === "FREE";
        return true; // TOP_TRENDING shows best across all zones
      })
      .sort((a, b) => {
        const scoreA = (usageCounts[`article:${a.article.id}`] || 0) + (a.article.isTrending ? 5 : 0);
        const scoreB = (usageCounts[`article:${b.article.id}`] || 0) + (b.article.isTrending ? 5 : 0);
        return scoreB - scoreA;
      });
  }, [allFlattenedArticles, globalSearchQuery, priorityTab, usageCounts]);

  // Resolve buyer's permanently unlocked articles for "My Library"
  const unlockedArticlesList = useMemo(
    () =>
      allFlattenedArticles.filter(
        ({ article, parentFile }) =>
          unlockedAssetIds.has(`${parentFile.fileKey}:${article.id}`) ||
          unlockedAssetIds.has(parentFile.fileKey)
      ),
    [allFlattenedArticles, unlockedAssetIds]
  );

  const coreVaultFiles = useMemo(
    () => catalogFiles.filter(f => f.vaultType === "VAULT"),
    [catalogFiles]
  );
  const superVaultFiles = useMemo(
    () => catalogFiles.filter(f => f.vaultType === "SUPER_VAULT"),
    [catalogFiles]
  );

  const rootThemeClass =
    themeMode === "OLED_PURE_BLACK"
      ? "bg-black text-white"
      : themeMode === "DAYLIGHT_CLEAN"
      ? "bg-slate-900 text-white"
      : "bg-[#050811] text-white";

  return (
    <div className={`min-h-screen w-full ${rootThemeClass} selection:bg-cyan-500/30 selection:text-cyan-100`}>
      {/* 1. TOP COMMAND & GLOBAL SEARCH HEADER (FIXED ON ALL VIEWS) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-2.5">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveView("HOME_DASHBOARD");
              setGlobalSearchQuery("");
            }}
            className="shrink-0 flex items-center gap-2 text-left group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-amber-400 text-sm font-black text-slate-950 shadow">
              V
            </span>
            <span className="hidden sm:inline text-base font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition">
              Vextony
            </span>
          </button>

          {/* Universal Search Bar (Ctrl+K) */}
          <div className="relative flex-1">
            <input
              ref={searchInputRef}
              type="text"
              value={globalSearchQuery}
              onChange={e => {
                setGlobalSearchQuery(e.target.value);
                if (activeView !== "HOME_DASHBOARD") setActiveView("HOME_DASHBOARD");
              }}
              placeholder="Search all 50 vaults, research titles, or tools... (Ctrl+K)"
              className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
            />
            {globalSearchQuery && (
              <button
                type="button"
                onClick={() => setGlobalSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-slate-300 hover:bg-white/20"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Wallet & Library Triggers */}
          <button
            type="button"
            onClick={() => setDrawerState({ isOpen: true, tab: "LIBRARY" })}
            className="hidden md:inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/20 transition"
          >
            <span>📚 Library</span>
            <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 text-[10px]">
              {unlockedArticlesList.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerState({ isOpen: true, tab: "WALLET" })}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/20 px-3 py-2 text-xs font-extrabold text-amber-200 hover:bg-amber-500/30 active:scale-95 transition"
          >
            <span>💳 {isLifetimePass ? "∞" : activeCredits}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerState({ isOpen: true, tab: "SETTINGS" })}
            aria-label="Open OS Settings"
            className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm text-slate-200 hover:bg-white/15 transition"
          >
            ⚙️
          </button>
        </div>
      </header>

      {/* WORKSPACE ROUTER: HOME DASHBOARD vs CORE VAULT vs SUPER VAULT */}
      {activeView === "CORE_VAULT_VIEW" && (
        <VaultExplorerPanel
          vaultFiles={coreVaultFiles}
          unlockedAssetIds={unlockedAssetIds}
          usageCounts={usageCounts}
          onSelectArticle={(article, parentFile) => setReaderState({ article, parentFile })}
          onRecordUsage={recordUsage}
          onBackToHome={() => setActiveView("HOME_DASHBOARD")}
        />
      )}

      {activeView === "SUPER_VAULT_VIEW" && (
        <SuperVaultExecutivePanel
          superVaultFiles={superVaultFiles}
          unlockedAssetIds={unlockedAssetIds}
          usageCounts={usageCounts}
          onSelectArticle={(article, parentFile) => setReaderState({ article, parentFile })}
          onRecordUsage={recordUsage}
          onBackToHome={() => setActiveView("HOME_DASHBOARD")}
        />
      )}

      {activeView === "HOME_DASHBOARD" && (
        <main className="pb-28">
          {/* 2. DIGITAL CINEMA SHOWCASE SCREEN (BELOW SEARCH BAR, ABOVE BUTTONS) */}
          <DigitalShowcaseScreen
            slides={showcaseSlides}
            placementContext="HOME_TOP"
            dataSaverMode={dataSaverMode}
            onActionClick={slide => {
              if (slide.targetUrl === "#wallet-packages") {
                setDrawerState({ isOpen: true, tab: "WALLET" });
              } else if (slide.targetUrl === "#super-vault") {
                setActiveView("SUPER_VAULT_VIEW");
              }
            }}
          />

          {/* 3. TOP 3 PRIORITY BUTTONS (ALWAYS FIRST BELOW SHOWCASE SCREEN) */}
          <section className="max-w-6xl mx-auto px-3 sm:px-4 mt-4">
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/[0.04] p-1.5 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setPriorityTab("TOP_TRENDING")}
                className={`rounded-xl py-2.5 px-2 text-xs sm:text-sm font-extrabold transition ${
                  priorityTab === "TOP_TRENDING"
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-white border border-cyan-400/50 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🔥 Top Trending
              </button>
              <button
                type="button"
                onClick={() => setPriorityTab("PREMIUM_INTEL")}
                className={`rounded-xl py-2.5 px-2 text-xs sm:text-sm font-extrabold transition ${
                  priorityTab === "PREMIUM_INTEL"
                    ? "bg-gradient-to-r from-amber-500/30 to-yellow-600/25 text-amber-200 border border-amber-400/50 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                💎 Premium Intel
              </button>
              <button
                type="button"
                onClick={() => setPriorityTab("OPEN_ACCESS")}
                className={`rounded-xl py-2.5 px-2 text-xs sm:text-sm font-extrabold transition ${
                  priorityTab === "OPEN_ACCESS"
                    ? "bg-gradient-to-r from-emerald-500/30 to-teal-500/25 text-emerald-200 border border-emerald-400/50 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🌐 Open Access
              </button>
            </div>
          </section>

          {/* 4. MEGA VAULT CARDS & SPECIAL TOOLS DECK */}
          <section className="max-w-6xl mx-auto px-3 sm:px-4 mt-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Core Vault Card */}
              <button
                type="button"
                onClick={() => {
                  recordUsage("mega:core_vault");
                  setActiveView("CORE_VAULT_VIEW");
                }}
                className="group text-left rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/35 via-slate-900/90 to-black p-5 hover:border-cyan-300/70 transition active:scale-[0.99]"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="rounded-md bg-cyan-500/20 border border-cyan-400/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                    23 SECTOR REPOSITORIES
                  </span>
                  <span className="text-xs font-bold text-cyan-300 group-hover:translate-x-1 transition-transform">
                    Open Vault →
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Core Knowledge Vault
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Open Knowledge &amp; Premium Sectors organized with grouped cluster headers and instant jump pills.
                </p>
              </button>

              {/* Super Vault Card */}
              <button
                type="button"
                onClick={() => {
                  recordUsage("mega:super_vault");
                  setActiveView("SUPER_VAULT_VIEW");
                }}
                className="group text-left rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-950/35 via-slate-900/90 to-black p-5 hover:border-amber-300/70 transition active:scale-[0.99]"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="rounded-md bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    27 EXECUTIVE SECTORS
                  </span>
                  <span className="text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
                    Enter Suite →
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Super Vault Executive Suite
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Dual-zone intelligence: Open Research Hub (Free) &amp; Enterprise Executive Suite (Paid) with direct title search.
                </p>
              </button>
            </div>

            {/* Direct Home Special Tools & Services Row */}
            {specialTools.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {specialTools.map(tool => (
                  <div
                    key={tool.toolId}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/25 bg-white/[0.03] p-4 backdrop-blur-xl"
                  >
                    <div className="min-w-0">
                      <span className="inline-block rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300 mb-1">
                        ⚡ {tool.badge}
                      </span>
                      <h3 className="text-sm font-bold text-white truncate">
                        {tool.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                        {tool.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        recordUsage(`tool:${tool.toolId}`);
                        if (
                          tool.accessTier === "PREMIUM" &&
                          !isLifetimePass &&
                          activeCredits < tool.creditCost
                        ) {
                          setDrawerState({ isOpen: true, tab: "WALLET" });
                        }
                      }}
                      className="shrink-0 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 active:scale-95 transition"
                    >
                      Launch
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Plug-and-Play Future Extension Slots (Zero-Modification Expansion) */}
            {customExtensionSlots.length > 0 && (
              <div className="mt-4 space-y-3">{customExtensionSlots}</div>
            )}
          </section>

          {/* 5. DIRECT DISCOVERY WATERFALL FEED (INFINITE SCROLL STYLE, ZERO MID-FEED ADS) */}
          <section className="max-w-6xl mx-auto px-3 sm:px-4 mt-7">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                {priorityTab === "TOP_TRENDING"
                  ? "🔥 Top Trending Across All Vaults"
                  : priorityTab === "PREMIUM_INTEL"
                  ? "💎 All Premium Intelligence Briefs"
                  : "🌐 All Open Access Briefs"}
              </h3>
              <span className="text-xs font-mono text-slate-400">
                {waterfallFeedItems.length} Briefs
              </span>
            </div>

            {waterfallFeedItems.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
                No intelligence briefs matched &ldquo;{globalSearchQuery}&rdquo;.
              </div>
            ) : (
              <div className="space-y-3">
                {waterfallFeedItems
                  .slice(0, visibleFeedLimit)
                  .map(({ article, parentFile }) => {
                    const ownershipKey = `${parentFile.fileKey}:${article.id}`;
                    const isOwned =
                      article.accessTier === "FREE" ||
                      isLifetimePass ||
                      unlockedAssetIds.has(ownershipKey) ||
                      unlockedAssetIds.has(parentFile.fileKey);

                    return (
                      <button
                        key={ownershipKey}
                        type="button"
                        onClick={() => {
                          recordUsage(`article:${article.id}`);
                          setReaderState({ article, parentFile });
                        }}
                        className="w-full text-left rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-cyan-400/40 p-4 sm:p-5 transition group active:scale-[0.99]"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold text-cyan-300 truncate">
                            {parentFile.displayName}
                            {article.category ? ` • ${article.category}` : ""}
                          </span>
                          {isOwned ? (
                            <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                              {article.accessTier === "FREE" ? "Read Free" : "✓ Owned"}
                            </span>
                          ) : (
                            <span className="shrink-0 rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                              🔒 {article.creditCost} Credit
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-200 transition leading-snug">
                          {article.topic}
                        </h4>
                        <p className="mt-1 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {article.previewExcerpt}
                        </p>
                      </button>
                    );
                  })}

                {visibleFeedLimit < waterfallFeedItems.length && (
                  <div className="pt-3 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleFeedLimit(prev => prev + 12)}
                      className="rounded-xl border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 active:scale-95 transition"
                    >
                      Load More Intelligence Briefs ↓
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        </main>
      )}

      {/* 6. MOBILE-FIRST BOTTOM THUMB NAVIGATION DOCK (ANDROID & iOS ERGONOMICS) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-white/15 bg-black/90 backdrop-blur-2xl px-2 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1">
          <button
            type="button"
            onClick={() => setActiveView("HOME_DASHBOARD")}
            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold ${
              activeView === "HOME_DASHBOARD" ? "text-cyan-300 bg-white/10" : "text-slate-400"
            }`}
          >
            <span className="text-sm">🏠</span>
            <span>Home</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView("CORE_VAULT_VIEW")}
            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold ${
              activeView === "CORE_VAULT_VIEW" ? "text-cyan-300 bg-white/10" : "text-slate-400"
            }`}
          >
            <span className="text-sm">🗄️</span>
            <span>Vault</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView("SUPER_VAULT_VIEW")}
            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold ${
              activeView === "SUPER_VAULT_VIEW" ? "text-amber-300 bg-white/10" : "text-slate-400"
            }`}
          >
            <span className="text-sm">👑</span>
            <span>Super</span>
          </button>
          <button
            type="button"
            onClick={() => setDrawerState({ isOpen: true, tab: "LIBRARY" })}
            className="flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold text-slate-400"
          >
                        <span className="text-sm">📚</span>
            <span>Library</span>
          </button>
          <button
            type="button"
            onClick={() => setDrawerState({ isOpen: true, tab: "WALLET" })}
            className="flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold text-amber-300"
          >
            <span className="text-sm">💳</span>
            <span>{isLifetimePass ? "∞" : activeCredits}</span>
          </button>
        </div>
      </nav>

      {/* 7. EXECUTIVE ARTICLE READER MODAL */}
      <ExecutiveArticleReader
        article={readerState?.article || null}
        parentFile={readerState?.parentFile || null}
        isUnlocked={
          readerState
            ? isLifetimePass ||
              unlockedAssetIds.has(
                `${readerState.parentFile.fileKey}:${readerState.article.id}`
              ) ||
              unlockedAssetIds.has(readerState.parentFile.fileKey)
            : false
        }
        isBookmarked={
          readerState ? bookmarkedIds.has(readerState.article.id) : false
        }
        activeCredits={isLifetimePass ? 999999 : activeCredits}
        onUnlockArticle={handleUnlockArticle}
        onToggleBookmark={handleToggleBookmark}
        onOpenWallet={() => {
          setReaderState(null);
          setDrawerState({ isOpen: true, tab: "WALLET" });
        }}
        onClose={() => setReaderState(null)}
      />

      {/* 8. ZERO-LOSS WALLET, LIBRARY & SETTINGS SLIDE-OVER DRAWER */}
      <UserWalletAndDrawer
        isOpen={drawerState.isOpen}
        initialTab={drawerState.tab}
        activeCredits={activeCredits}
        frozenCredits={frozenCredits}
        isLifetimePass={isLifetimePass}
        unlockedArticles={unlockedArticlesList}
        bookmarkedIds={bookmarkedIds}
        themeMode={themeMode}
        dataSaverMode={dataSaverMode}
        onPurchasePackage={handlePurchasePackage}
        onOpenArticle={(article, parentFile) =>
          setReaderState({ article, parentFile })
        }
        onChangeTheme={handleChangeTheme}
        onToggleDataSaver={() => setDataSaverMode(prev => !prev)}
        onClose={() => setDrawerState(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
