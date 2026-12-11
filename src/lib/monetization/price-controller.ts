// ============================================================================
// VEXTONY ENTERPRISE PRICE CONTROLLER & FINTECH REVENUE ENGINE 
// Path: src/lib/monetization/price-controller.ts
// Standard: Integer Cents Math, HMAC Quote Sealing, ISO PPP & Zero-Riba Audit
// ============================================================================

import { createHash, randomBytes } from "crypto";
import {
  WalletTierId,
  AssetClassification,
  VaultZoneType,
  UNIFIED_WALLET_PACKAGES,
  MASTER_VAULT_ASSETS_CATALOG,
  PPP_ECONOMIC_TIERS,
  IWalletPackageSpec
} from "./pricing/pricing-catalog.config";
import {
  VextonyRolloverWallet,
  IUserCreditWalletState,
  IUnlockOutcome
} from "./pricing/rollover-wallet.engine";

export interface SubscriptionTierConfig {
  readonly tierId: string;
  readonly basePriceUsd: number;
  readonly allowedArticleQuota: number;
  readonly validityDurationDays: number;
}

export interface ButtonAccessSpecification {
  readonly isQueryResolved: boolean;
  readonly resolvedAccessType: "FREE" | "PREMIUM";
  readonly vaultZone: VaultZoneType;
  readonly creditCost: number;
  readonly basePriceUsd: number;
  readonly basePriceCents: number;
  readonly productClassificationContext: AssetClassification;
  readonly isGranularIdTrackingEnforced: boolean;
}

export interface ResolvedGeoPricing {
  readonly targetPriceUsd: number;
  readonly targetPriceCents: number;
  readonly originalPriceCents: number;
  readonly discountSavedCents: number;
  readonly appliedPppMultiplier: number;
  readonly economicTierLabel: "TIER_A_FULL" | "TIER_B_MODERATE" | "TIER_C_EMERGING";
  readonly isAccessPermitted: boolean;
  readonly cryptographicQuoteSeal: string;
  readonly expiresAtIso: string;
}

export interface IPackageComparisonQuote {
  readonly tierId: WalletTierId;
  readonly displayName: string;
  readonly finalPriceUsd: number;
  readonly creditsGranted: number;
  readonly effectivePerCreditUsd: number;
  readonly savingsPercentageVsSingle: number;
  readonly includesToolsAndServices: boolean;
  readonly quoteSeal: string;
}

const HIGH_INCOME_ISO_CODES = new Set([
  "US", "GB", "CA", "AU", "NZ", "DE", "FR", "NL", "SE", "NO", "DK", "CH",
  "FI", "IE", "AT", "BE", "LU", "SG", "JP", "KR", "AE", "SA", "QA", "KW", "BH", "OM"
]);

const MODERATE_INCOME_ISO_CODES = new Set([
  "MY", "TR", "BR", "MX", "PL", "TH", "CL", "AR", "ZA", "RO", "HU", "CZ",
  "PT", "GR", "ES", "IT", "CN", "RU", "KZ", "JO", "LB"
]);

export class UltimateVextonyPriceControllerEngine {
  private static instance: UltimateVextonyPriceControllerEngine | null = null;
  protected isPriceControllerArmed: boolean = true;
  protected appIdentifier: string = "vextony";
  private readonly quoteSigningSecret: string;
  private readonly activePromoCodes: Map<string, { discountPercent: number; minPurchaseCents: number }>;

  public constructor() {
    this.quoteSigningSecret = process.env.VEXTONY_PRICE_SIGNING_SECRET || randomBytes(32).toString("hex");
    this.activePromoCodes = new Map([
      ["RAMADAN20", { discountPercent: 20, minPurchaseCents: 2500 }],
      ["SCHOLAR15", { discountPercent: 15, minPurchaseCents: 1500 }],
      ["WELCOME10", { discountPercent: 10, minPurchaseCents: 999 }]
    ]);
  }

  public static getInstance(): UltimateVextonyPriceControllerEngine {
    if (!UltimateVextonyPriceControllerEngine.instance) {
      UltimateVextonyPriceControllerEngine.instance = new UltimateVextonyPriceControllerEngine();
    }
    return UltimateVextonyPriceControllerEngine.instance;
  }

  // --------------------------------------------------------------------------
  // 1. RESOLVE ANY OF THE 50 VAULT / SUPER_VAULT FILES INSTANTLY
  // --------------------------------------------------------------------------
  public resolveTargetButtonAccessSpecification(incomingAssetId: string): ButtonAccessSpecification {
    const cleanButtonKey = incomingAssetId ? incomingAssetId.trim() : "";

    if (!this.isPriceControllerArmed || !cleanButtonKey) {
      return this.generateDefaultFallbackSpecs();
    }

    const registeredRecord = MASTER_VAULT_ASSETS_CATALOG.find(
      item => item.fileKey === cleanButtonKey
    );

    if (!registeredRecord) {
      return this.generateDefaultFallbackSpecs();
    }

    return Object.freeze({
      isQueryResolved: true,
      resolvedAccessType: registeredRecord.accessType,
      vaultZone: registeredRecord.vaultZone,
      creditCost: registeredRecord.creditCost,
      basePriceUsd: Number((registeredRecord.standalonePriceCents / 100).toFixed(2)),
      basePriceCents: registeredRecord.standalonePriceCents,
      productClassificationContext: registeredRecord.classification,
      isGranularIdTrackingEnforced: registeredRecord.allowGranularIdUnlock
    });
  }

  // --------------------------------------------------------------------------
  // 2. RESOLVE PPP MULTIPLIER FROM COUNTRY ISO CODE (264 SUBDOMAINS SUPPORTED)
  // --------------------------------------------------------------------------
  public resolveEconomicTierFromCountry(countryIsoCode?: string): {
    tierLabel: "TIER_A_FULL" | "TIER_B_MODERATE" | "TIER_C_EMERGING";
    multiplier: number;
  } {
    const iso = (countryIsoCode || "US").toUpperCase().trim();

    if (HIGH_INCOME_ISO_CODES.has(iso)) {
      return { tierLabel: "TIER_A_FULL", multiplier: PPP_ECONOMIC_TIERS.TIER_A_FULL };
    }
    if (MODERATE_INCOME_ISO_CODES.has(iso)) {
      return { tierLabel: "TIER_B_MODERATE", multiplier: PPP_ECONOMIC_TIERS.TIER_B_MODERATE };
    }
    return { tierLabel: "TIER_C_EMERGING", multiplier: PPP_ECONOMIC_TIERS.TIER_C_EMERGING };
  }

  // --------------------------------------------------------------------------
  // 3. INTEGER-CENTS PPP CALCULATOR & CRYPTOGRAPHIC QUOTE SEALING
  // --------------------------------------------------------------------------
  public calculateDynamicGeoParityPricing(targetBasePriceUsd: number, regionalMultiplier: number): number {
    const verifiedMultiplier = regionalMultiplier > 0 && regionalMultiplier <= 1 ? regionalMultiplier : 1.0;
    const baseCents = Math.round(targetBasePriceUsd * 100);
    const discountedCents = Math.round(baseCents * verifiedMultiplier);
    return Number((discountedCents / 100).toFixed(2));
  }

  private signPriceQuoteSeal(
    assetOrTierKey: string,
    finalCents: number,
    countryIso: string,
    expiresAtIso: string
  ): string {
    const payload = `${this.appIdentifier}|${assetOrTierKey}|${finalCents}|${countryIso}|${expiresAtIso}`;
    return createHash("sha256")
      .update(payload + this.quoteSigningSecret)
      .digest("hex")
      .substring(0, 32)
      .toUpperCase();
  }

  // --------------------------------------------------------------------------
  // 4. ANTI-VPN FRAUD DEFLECTION & PROMO STACKING AUTHORIZATION
  // --------------------------------------------------------------------------
  public processSovereignTransactionAuthorization(
    baseAssetPrice: number,
    vpnFlagActive: boolean,
    geographicPppFactor: number,
    options?: {
      readonly assetOrTierKey?: string;
      readonly countryIso?: string;
      readonly promoCode?: string;
    }
  ): ResolvedGeoPricing {
    const originalCents = Math.round(baseAssetPrice * 100);
    const countryIso = (options?.countryIso || "US").toUpperCase();
    const assetKey = options?.assetOrTierKey || "GENERIC_ASSET";
    const expiresAtIso = new Date(Date.now() + 15 * 60 * 1000).toISOString(); // 15-min locked quote

    if (vpnFlagActive) {
      const fullSeal = this.signPriceQuoteSeal(assetKey, originalCents, "VPN_BLOCKED", expiresAtIso);
      return Object.freeze({
        targetPriceUsd: Number((originalCents / 100).toFixed(2)),
        targetPriceCents: originalCents,
        originalPriceCents: originalCents,
        discountSavedCents: 0,
        appliedPppMultiplier: 1.0,
        economicTierLabel: "TIER_A_FULL",
        isAccessPermitted: false,
        cryptographicQuoteSeal: fullSeal,
        expiresAtIso
      });
    }

    const safeMultiplier = geographicPppFactor > 0 && geographicPppFactor <= 1 ? geographicPppFactor : 1.0;
    let finalCents = Math.round(originalCents * safeMultiplier);

    // Apply verified promotional discount if eligible
    if (options?.promoCode) {
      const promo = this.activePromoCodes.get(options.promoCode.toUpperCase().trim());
      if (promo && finalCents >= promo.minPurchaseCents) {
        finalCents = Math.round(finalCents * ((100 - promo.discountPercent) / 100));
      }
    }

    const tierLabel: "TIER_A_FULL" | "TIER_B_MODERATE" | "TIER_C_EMERGING" =
      safeMultiplier >= 0.99 ? "TIER_A_FULL" : safeMultiplier >= 0.6 ? "TIER_B_MODERATE" : "TIER_C_EMERGING";

    const quoteSeal = this.signPriceQuoteSeal(assetKey, finalCents, countryIso, expiresAtIso);

    return Object.freeze({
      targetPriceUsd: Number((finalCents / 100).toFixed(2)),
      targetPriceCents: finalCents,
      originalPriceCents: originalCents,
      discountSavedCents: Math.max(0, originalCents - finalCents),
      appliedPppMultiplier: safeMultiplier,
      economicTierLabel: tierLabel,
      isAccessPermitted: true,
      cryptographicQuoteSeal: quoteSeal,
      expiresAtIso
    });
  }

  // --------------------------------------------------------------------------
  // 5. TRANSPARENT PACKAGE SAVINGS & VALUE COMPARISON QUOTES
  // --------------------------------------------------------------------------
  public generateAllWalletQuotesForRegion(
    countryIso: string,
    vpnFlagActive: boolean = false,
    promoCode?: string
  ): readonly IPackageComparisonQuote[] {
    const { multiplier } = this.resolveEconomicTierFromCountry(countryIso);
    const singlePassSpec = UNIFIED_WALLET_PACKAGES.SINGLE_INTEL_PASS;
    const singleQuote = this.processSovereignTransactionAuthorization(
      singlePassSpec.basePriceCents / 100,
      vpnFlagActive,
      multiplier,
      { assetOrTierKey: singlePassSpec.tierId, countryIso, promoCode }
    );

    const tierOrder: WalletTierId[] = [
      "OPEN_EXPLORER_FREE",
      "SINGLE_INTEL_PASS",
      "MOMENTUM_WALLET_30D",
      "PRO_SCALE_WALLET_180D",
      "ENTERPRISE_VAULT_365D",
      "SOVEREIGN_LIFETIME_PASS"
    ];

    return Object.freeze(
      tierOrder.map(tierId => {
        const spec: IWalletPackageSpec = UNIFIED_WALLET_PACKAGES[tierId];
        const quote = this.processSovereignTransactionAuthorization(
          spec.basePriceCents / 100,
          vpnFlagActive,
          multiplier,
          { assetOrTierKey: spec.tierId, countryIso, promoCode }
        );

        const perCreditUsd =
          spec.creditsGranted > 0
            ? Number((quote.targetPriceUsd / spec.creditsGranted).toFixed(2))
            : 0;

        const savingsPct =
          spec.creditsGranted > 1 && singleQuote.targetPriceUsd > 0
            ? Math.max(0, Math.round(((singleQuote.targetPriceUsd - perCreditUsd) / singleQuote.targetPriceUsd) * 100))
            : 0;

        return Object.freeze({
          tierId: spec.tierId,
          displayName: spec.displayName,
          finalPriceUsd: quote.targetPriceUsd,
          creditsGranted: spec.creditsGranted,
          effectivePerCreditUsd: perCreditUsd,
          savingsPercentageVsSingle: savingsPct,
          includesToolsAndServices: spec.includesToolsAndServices,
          quoteSeal: quote.cryptographicQuoteSeal
        });
      })
    );
  }

  // --------------------------------------------------------------------------
  // 6. SHARIAH ZERO-RIBA & TRANSPARENT COMMERCE GATE
  // --------------------------------------------------------------------------
  public verifyZeroRibaTransparentCheckout(description: string, interestOrLateFeeCents: number): boolean {
    if (interestOrLateFeeCents > 0) {
      return false;
    }
    const normalized = (description || "").toLowerCase();
    const prohibitedTerms = ["interest", "usury", "riba", "late fee", "compounding penalty", "gambling"];
    return !prohibitedTerms.some(term => normalized.includes(term));
  }

  // --------------------------------------------------------------------------
  // 7. DIRECT BRIDGE TO ZERO-LOSS ROLLOVER WALLET ENGINE
  // --------------------------------------------------------------------------
  public executeWalletTopup(
    wallet: IUserCreditWalletState,
    purchasedTierId: WalletTierId,
    transactionId: string
  ): IUserCreditWalletState {
    return VextonyRolloverWallet.processPackagePurchaseWithRollover(wallet, purchasedTierId, transactionId);
  }

  public unlockContentAsset(
    wallet: IUserCreditWalletState,
    fileKey: string,
    itemId: string
  ): IUnlockOutcome {
    return VextonyRolloverWallet.spendCreditsToUnlockAsset(wallet, fileKey, itemId);
  }

  // --------------------------------------------------------------------------
  // 8. LEGACY COMPATIBILITY ADAPTERS (ZERO BREAKING CHANGES)
  // --------------------------------------------------------------------------
  public getSubscriptionTierConfiguration(tierToken: string): SubscriptionTierConfig | null {
    const cleanToken = (tierToken || "").trim() as WalletTierId;
    const spec = UNIFIED_WALLET_PACKAGES[cleanToken];
    if (!spec) return null;

    return Object.freeze({
      tierId: spec.tierId,
      basePriceUsd: Number((spec.basePriceCents / 100).toFixed(2)),
      allowedArticleQuota: spec.creditsGranted === -1 ? 999999 : spec.creditsGranted,
      validityDurationDays: spec.activeDurationDays === -1 ? 99999 : spec.activeDurationDays
    });
  }

  private generateDefaultFallbackSpecs(): ButtonAccessSpecification {
    return Object.freeze({
      isQueryResolved: false,
      resolvedAccessType: "PREMIUM",
      vaultZone: "VAULT_PAID",
      creditCost: 1,
      basePriceUsd: 9.99,
      basePriceCents: 999,
      productClassificationContext: "ARTICLE_ASSET",
      isGranularIdTrackingEnforced: true
    });
  }
}

export const GlobalPriceController = UltimateVextonyPriceControllerEngine.getInstance();
