// ============================================================================
// VEXTONY ENTERPRISE MASTER CATALOG & UNIFIED PRICING REGISTRY (ALL 50 FILES)
// Path: src/lib/monetization/pricing/pricing-catalog.config.ts
// Standard: 100% Exact GitHub Filename Match + Integer Cents Math
// ============================================================================

export type WalletTierId =
  | "OPEN_EXPLORER_FREE"
  | "SINGLE_INTEL_PASS"
  | "MOMENTUM_WALLET_30D"
  | "PRO_SCALE_WALLET_180D"
  | "ENTERPRISE_VAULT_365D"
  | "SOVEREIGN_LIFETIME_PASS";

export type AssetClassification =
  | "ARTICLE_ASSET"
  | "SERVICE_ASSET"
  | "VIDEO_ASSET"
  | "AI_TOOL_ASSET";

export type VaultZoneType =
  | "VAULT_FREE"
  | "VAULT_PAID"
  | "SUPER_VAULT_FREE"
  | "SUPER_VAULT_PAID";

export interface IWalletPackageSpec {
  readonly tierId: WalletTierId;
  readonly displayName: string;
  readonly basePriceCents: number; // Integer cents to prevent floating-point drift
  readonly creditsGranted: number; // -1 represents unlimited lifetime access
  readonly activeDurationDays: number; // -1 represents non-expiring lifetime access
  readonly rolloverPolicy: "NONE" | "FREEZE_AND_MERGE_ON_TOPUP" | "UNLIMITED_LIFETIME";
  readonly includesToolsAndServices: boolean;
}

export interface IRegisteredCatalogAsset {
  readonly fileKey: string;
  readonly vaultZone: VaultZoneType;
  readonly accessType: "FREE" | "PREMIUM";
  readonly creditCost: number;
  readonly standalonePriceCents: number;
  readonly classification: AssetClassification;
  readonly allowGranularIdUnlock: boolean;
}

// ----------------------------------------------------------------------------
// 1. UNIFIED CREDIT WALLET PACKAGES (NO BUTTON-LEVEL SUBSCRIPTIONS)
// ----------------------------------------------------------------------------

export const UNIFIED_WALLET_PACKAGES: Readonly<Record<WalletTierId, IWalletPackageSpec>> = Object.freeze({
  OPEN_EXPLORER_FREE: {
    tierId: "OPEN_EXPLORER_FREE",
    displayName: "Open Explorer (Free)",
    basePriceCents: 0,
    creditsGranted: 0,
    activeDurationDays: -1,
    rolloverPolicy: "NONE",
    includesToolsAndServices: false
  },
  SINGLE_INTEL_PASS: {
    tierId: "SINGLE_INTEL_PASS",
    displayName: "Single Intel Unlock",
    basePriceCents: 999, // $9.99
    creditsGranted: 1,
    activeDurationDays: -1,
    rolloverPolicy: "UNLIMITED_LIFETIME",
    includesToolsAndServices: false
  },
  MOMENTUM_WALLET_30D: {
    tierId: "MOMENTUM_WALLET_30D",
    displayName: "Momentum Wallet (10 Credits)",
    basePriceCents: 2999, // $29.99 ($2.99 per credit)
    creditsGranted: 10,
    activeDurationDays: 30,
    rolloverPolicy: "FREEZE_AND_MERGE_ON_TOPUP",
    includesToolsAndServices: false
  },
  PRO_SCALE_WALLET_180D: {
    tierId: "PRO_SCALE_WALLET_180D",
    displayName: "Pro Scale Wallet (40 Credits)",
    basePriceCents: 7999, // $79.99 ($1.99 per credit)
    creditsGranted: 40,
    activeDurationDays: 180,
    rolloverPolicy: "FREEZE_AND_MERGE_ON_TOPUP",
    includesToolsAndServices: true
  },
  ENTERPRISE_VAULT_365D: {
    tierId: "ENTERPRISE_VAULT_365D",
    displayName: "Enterprise Vault (120 Credits)",
    basePriceCents: 14999, // $149.99 ($1.25 per credit)
    creditsGranted: 120,
    activeDurationDays: 365,
    rolloverPolicy: "FREEZE_AND_MERGE_ON_TOPUP",
    includesToolsAndServices: true
  },
  SOVEREIGN_LIFETIME_PASS: {
    tierId: "SOVEREIGN_LIFETIME_PASS",
    displayName: "Sovereign Lifetime Pass",
    basePriceCents: 49999, // $499.99
    creditsGranted: -1,
    activeDurationDays: -1,
    rolloverPolicy: "UNLIMITED_LIFETIME",
    includesToolsAndServices: true
  }
});

// ----------------------------------------------------------------------------
// 2. COMPLETE 50-FILE REGISTRY (23 VAULT + 27 SUPER_VAULT)
// ----------------------------------------------------------------------------

export const MASTER_VAULT_ASSETS_CATALOG: readonly IRegisteredCatalogAsset[] = Object.freeze([
  // === VAULT FREE ZONE (15 EXACT GITHUB FILES) ===
  { fileKey: "academy-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "armory-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "astral-gate-pillars.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "citizen-hall.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "dashboard-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "ecoserve-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "future-lab-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "olympus-pillars.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "omega-archive-pillars.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "os-core-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "pulse-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "tech-skills-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "truth-invader-pillars.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "universe-pillars.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "veritas-inventory.ts", vaultZone: "VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },

  // === VAULT PAID ZONE (8 EXACT GITHUB FILES) ===
  { fileKey: "sovereign-law-pillars.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "arbitrage-weapons.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "solvex-inventory.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "genesis-inventory.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "networking-inventory.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "royal-vault.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "vortex-inventory.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "VIDEO_ASSET", allowGranularIdUnlock: true },
  { fileKey: "ai-agents-inventory.ts", vaultZone: "VAULT_PAID", accessType: "PREMIUM", creditCost: 10, standalonePriceCents: 9999, classification: "SERVICE_ASSET", allowGranularIdUnlock: false },

  // === SUPER_VAULT FREE ZONE (17 EXACT GITHUB FILES) ===
  { fileKey: "aerospace_space_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "agriculture_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "bio_neuro_tech_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "education_research_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "energy_power_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "finance_banking_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "government_defense_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "healthcare_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "it_ai_software_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "legal_justice_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "manufacturing_heavy_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "media_arts_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "quantum_web4_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "real_estate_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "synthetic_assets_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "transport_tourism_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },
  { fileKey: "wholesale_retail_free.ts", vaultZone: "SUPER_VAULT_FREE", accessType: "FREE", creditCost: 0, standalonePriceCents: 0, classification: "ARTICLE_ASSET", allowGranularIdUnlock: false },

  // === SUPER_VAULT PAID ZONE (10 EXACT GITHUB FILES) ===
  { fileKey: "bio_neuro_tech_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "education_research_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "finance_banking_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "healthcare_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "it_ai_software_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "legal_justice_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "quantum_web4_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "real_estate_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "synthetic_assets_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true },
  { fileKey: "wholesale_retail_paid.ts", vaultZone: "SUPER_VAULT_PAID", accessType: "PREMIUM", creditCost: 1, standalonePriceCents: 999, classification: "ARTICLE_ASSET", allowGranularIdUnlock: true }
]);

// ----------------------------------------------------------------------------
// 3. GLOBAL 264-SUBDOMAIN & COUNTRY ECONOMIC PPP TIERS
// ----------------------------------------------------------------------------

export const PPP_ECONOMIC_TIERS: Readonly<Record<"TIER_A_FULL" | "TIER_B_MODERATE" | "TIER_C_EMERGING", number>> = Object.freeze({
  TIER_A_FULL: 1.0,      // High-income economies (US, UK, EU, GCC, SG, JP, AU, CA)
  TIER_B_MODERATE: 0.65, // Upper-middle income economies (MY, TR, BR, MX, PL, TH)
  TIER_C_EMERGING: 0.45  // Emerging & developing economies (BD, IN, PK, ID, NG, EG)
});
