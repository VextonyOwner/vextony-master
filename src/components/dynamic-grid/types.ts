// ============================================================================
// VEXTONY MODULAR DYNAMIC GRID & OS NAVIGATION CONTRACTS
// Path: src/components/dynamic-grid/types.ts
// Standard: Zero-Hardcoding, Strict Display Guard & Cross-Platform OS Types
// ============================================================================

export type AccessTier = "FREE" | "PREMIUM";
export type VaultCategoryType = "VAULT" | "SUPER_VAULT" | "TOOL_SERVICE";
export type TopPriorityTab = "TOP_TRENDING" | "PREMIUM_INTEL" | "OPEN_ACCESS";
export type ReaderThemeMode = "OBSIDIAN_GLASS" | "OLED_PURE_BLACK" | "DAYLIGHT_CLEAN";

export interface IDigitalScreenSlide {
  readonly slideId: string;
  readonly sponsorTag: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly badgeText: string;
  readonly accentGradient: string;
  readonly ctaButtonLabel: string;
  readonly targetUrl: string;
  readonly isShariahVerified: true;
}

export interface ICatalogArticleItem {
  readonly id: string;
  readonly fileKey: string;
  readonly topic: string;
  readonly category?: string;
  readonly vaultType: VaultCategoryType;
  readonly accessTier: AccessTier;
  readonly creditCost: number;
  readonly previewExcerpt: string;
  readonly citations: readonly string[];
  readonly isTrending?: boolean;
  readonly isPublicDisplay: true;
}

export interface IVaultSectorFile {
  readonly fileKey: string;
  readonly displayName: string;
  readonly subtitle: string;
  readonly vaultType: VaultCategoryType;
  readonly accessTier: AccessTier;
  readonly itemCount: number;
  readonly isPublicDisplay: true;
  readonly items: readonly ICatalogArticleItem[];
}

export interface ISpecialToolCard {
  readonly toolId: string;
  readonly title: string;
  readonly description: string;
  readonly badge: string;
  readonly accessTier: AccessTier;
  readonly creditCost: number;
  readonly routePath: string;
  readonly isPublicDisplay: true;
}

export interface IReaderPreferences {
  readonly themeMode: ReaderThemeMode;
  readonly bionicReadingEnabled: boolean;
  readonly fontSizeScale: "NORMAL" | "LARGE" | "XLARGE";
  readonly dataSaverMode: boolean;
  readonly activeLocale: string;
  readonly isRtlLayout: boolean;
}
