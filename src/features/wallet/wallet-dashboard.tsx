"use client";

import React, { useState, useEffect } from "react";
import { ICatalogArticleItem, IVaultSectorFile, ReaderThemeMode } from "../../types/content-library";

// ============================================================================
// VEXTONY ZERO-LOSS WALLET, UNLOCKED LIBRARY & OS SETTINGS DRAWER 
// Path: src/components/dynamic-grid/User_Wallet_And_Drawer.tsx
// Standards: Amanah Rollover Ledger, Permanent Buyer Library & Mobile-First Drawer
// ============================================================================

export interface IWalletPackageDisplay {
  readonly tierId: string;
  readonly displayName: string;
  readonly priceLabel: string;
  readonly creditsLabel: string;
  readonly durationLabel: string;
  readonly badge?: string;
  readonly includesTools: boolean;
}

export interface UserWalletAndDrawerProps {
  readonly isOpen: boolean;
  readonly initialTab?: "WALLET" | "LIBRARY" | "SETTINGS";
  readonly activeCredits: number;
  readonly frozenCredits: number;
  readonly isLifetimePass: boolean;
  readonly unlockedArticles: readonly { readonly article: ICatalogArticleItem; readonly parentFile: IVaultSectorFile }[];
  readonly bookmarkedIds: ReadonlySet<string>;
  readonly themeMode: ReaderThemeMode;
  readonly dataSaverMode: boolean;
  readonly onPurchasePackage: (tierId: string, creditsToAdd: number) => void;
  readonly onOpenArticle: (article: ICatalogArticleItem, parentFile: IVaultSectorFile) => void;
  readonly onChangeTheme: (mode: ReaderThemeMode) => void;
  readonly onToggleDataSaver: () => void;
  readonly onClose: () => void;
}

const WALLET_PACKAGES_LIST: readonly IWalletPackageDisplay[] = Object.freeze([
  {
    tierId: "SINGLE_INTEL_PASS",
    displayName: "Single Intel Unlock",
    priceLabel: "$9.99",
    creditsLabel: "1 Credit",
    durationLabel: "Lifetime (1 Brief)",
    includesTools: false
  },
  {
    tierId: "MOMENTUM_WALLET_30D",
    displayName: "Momentum Wallet",
    priceLabel: "$29.99",
    creditsLabel: "10 Credits",
    durationLabel: "30 Days + Zero-Loss Rollover",
    badge: "POPULAR",
    includesTools: false
  },
  {
    tierId: "PRO_SCALE_WALLET_180D",
    displayName: "Pro Scale Wallet",
    priceLabel: "$79.99",
    creditsLabel: "40 Credits",
    durationLabel: "180 Days + AI Tools Access",
    badge: "BEST VALUE",
    includesTools: true
  },
  {
    tierId: "ENTERPRISE_VAULT_365D",
    displayName: "Enterprise Vault",
    priceLabel: "$149.99",
    creditsLabel: "120 Credits",
    durationLabel: "365 Days + Full Suite",
    includesTools: true
  },
  {
    tierId: "SOVEREIGN_LIFETIME_PASS",
    displayName: "Sovereign Lifetime Pass",
    priceLabel: "$499.99",
    creditsLabel: "Unlimited",
    durationLabel: "Forever (All Present & Future)",
    badge: "ELITE",
    includesTools: true
  }
]);

export default function UserWalletAndDrawer({
  isOpen,
  initialTab = "WALLET",
  activeCredits,
  frozenCredits,
  isLifetimePass,
  unlockedArticles,
  bookmarkedIds,
  themeMode,
  dataSaverMode,
  onPurchasePackage,
  onOpenArticle,
  onChangeTheme,
  onToggleDataSaver,
  onClose
}: UserWalletAndDrawerProps) {
  const [activeTab, setActiveTab] = useState<"WALLET" | "LIBRARY" | "SETTINGS">(initialTab);
  const [librarySearch, setLibrarySearch] = useState<string>("");

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredLibrary = unlockedArticles.filter(({ article, parentFile }) => {
    const q = librarySearch.toLowerCase().trim();
    if (!q) return true;
    return (
      article.topic.toLowerCase().includes(q) ||
      parentFile.displayName.toLowerCase().includes(q) ||
      (article.category || "").toLowerCase().includes(q)
    );
  });

  const resolveCreditsNumeric = (tierId: string): number => {
    if (tierId === "SINGLE_INTEL_PASS") return 1;
    if (tierId === "MOMENTUM_WALLET_30D") return 10;
    if (tierId === "PRO_SCALE_WALLET_180D") return 40;
    if (tierId === "ENTERPRISE_VAULT_365D") return 120;
    if (tierId === "SOVEREIGN_LIFETIME_PASS") return 999999;
    return 0;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="User Wallet and Settings Drawer"
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md"
    >
      {/* Slide-Over Panel (Full width on mobile, sleek drawer on desktop) */}
      <div className="relative flex flex-col w-full max-w-lg h-full border-l border-white/15 bg-slate-950 text-white shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/10 bg-black/50">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
              Vextony Account &amp; Vault
            </h2>
            <p className="text-[11px] text-slate-400">
              Zero-Loss Amanah Credit System • Permanent Library
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-bold text-slate-300 hover:bg-white/15 active:scale-95 transition"
          >
            ✕
          </button>
        </div>

        {/* Navigation Tabs: Wallet | My Library | OS Settings */}
        <div className="grid grid-cols-3 gap-1 p-2 border-b border-white/10 bg-black/30">
          <button
            type="button"
            onClick={() => setActiveTab("WALLET")}
            className={`rounded-xl py-2 text-xs font-bold transition ${
              activeTab === "WALLET"
                ? "bg-amber-500/20 text-amber-200 border border-amber-400/40"
                : "text-slate-400 hover:text-white"
            }`}
          >
            💳 Wallet ({isLifetimePass ? "∞" : activeCredits})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("LIBRARY")}
            className={`rounded-xl py-2 text-xs font-bold transition ${
              activeTab === "LIBRARY"
                ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                : "text-slate-400 hover:text-white"
            }`}
          >
            📚 My Library ({unlockedArticles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("SETTINGS")}
            className={`rounded-xl py-2 text-xs font-bold transition ${
              activeTab === "SETTINGS"
                ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ⚙️ Settings
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* TAB 1: ZERO-LOSS CREDIT WALLET */}
          {activeTab === "WALLET" && (
            <div className="space-y-4">
              {/* Balance Card */}
              <div className="rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-950/40 via-slate-900 to-black p-5 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Active Credit Balance
                  </span>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    ✓ Zero-Loss Protected
                  </span>
                </div>
                <div className="text-3xl font-black text-white">
                  {isLifetimePass ? "UNLIMITED ∞" : `${activeCredits} Credits`}
                </div>

                {frozenCredits > 0 && !isLifetimePass && (
                  <div className="mt-3 rounded-xl border border-cyan-400/30 bg-cyan-950/30 p-3 text-xs text-cyan-200">
                    <strong>❄ {frozenCredits} Frozen Rollover Credits Saved:</strong> Top up any wallet package below to automatically unlock and merge these credits into your active balance.
                  </div>
                )}
              </div>

              {/* Unified Credit Packages */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Unified Credit Wallet Packages (No Button Subscriptions)
                </h3>
                <div className="space-y-2.5">
                  {WALLET_PACKAGES_LIST.map(pkg => (
                    <div
                      key={pkg.tierId}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-400/40 p-3.5 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">
                            {pkg.displayName}
                          </span>
                          {pkg.badge && (
                            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-300">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {pkg.creditsLabel} • {pkg.durationLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onPurchasePackage(pkg.tierId, resolveCreditsNumeric(pkg.tierId))
                        }
                        className="shrink-0 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 active:scale-95 transition"
                      >
                        {pkg.priceLabel}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

                    {/* TAB 2: PERMANENT UNLOCKED LIBRARY */}
          {activeTab === "LIBRARY" && (
            <div className="space-y-4">
              <input
                type="text"
                value={librarySearch}
                onChange={e => setLibrarySearch(e.target.value)}
                placeholder="Search your unlocked briefs & saved assets..."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:border-cyan-400/60 focus:outline-none"
              />

              {filteredLibrary.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">
                  <p className="text-sm font-semibold text-slate-300">
                    Your Unlocked Library is ready
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Any premium research brief you unlock will stay here permanently for instant access.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredLibrary.map(({ article, parentFile }) => (
                    <button
                      key={`${parentFile.fileKey}:${article.id}`}
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenArticle(article, parentFile);
                      }}
                      className="w-full text-left rounded-xl border border-white/10 bg-white/[0.04] hover:border-cyan-400/50 p-3.5 transition"
                    >
                      <div className="flex items-center justify-between text-[10px] text-cyan-300 font-semibold mb-1">
                        <span>{parentFile.displayName}</span>
                        <span>✓ Owned Forever</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-white line-clamp-2">
                        {article.topic}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DEVICE OS & DISPLAY SETTINGS */}
          {activeTab === "SETTINGS" && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Display Theme (Mobile Battery &amp; Eye Comfort)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "OBSIDIAN_GLASS", label: "Obsidian Glass" },
                      { id: "OLED_PURE_BLACK", label: "OLED Black" },
                      { id: "DAYLIGHT_CLEAN", label: "Daylight" }
                    ] as const
                  ).map(theme => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onChangeTheme(theme.id)}
                      className={`rounded-xl border py-2.5 px-2 text-xs font-bold transition ${
                        themeMode === theme.id
                          ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                          : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="pr-3">
                  <p className="text-sm font-bold text-white">
                    Network Data-Saver Mode
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Pauses showcase auto-loops and minimizes animations on slow mobile connections.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleDataSaver}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    dataSaverMode
                      ? "bg-emerald-500 text-slate-950"
                      : "border border-white/20 bg-white/10 text-slate-300"
                  }`}
                >
                  {dataSaverMode ? "ON" : "OFF"}
                </button>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400 space-y-1">
                <p>
                  <strong className="text-slate-200">Saved Bookmarks:</strong>{" "}
                  {bookmarkedIds.size} items
                </p>
                <p>
                  <strong className="text-slate-200">Cross-Platform OS Engine:</strong>{" "}
                  Android, iOS, Windows, macOS &amp; Linux Ready.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
