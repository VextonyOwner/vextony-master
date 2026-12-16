// ============================================================================
// VEXTONY ZERO-LOSS ROLLOVER CREDIT WALLET & IMMUTABLE LEDGER ENGINE
// Path: src/lib/monetization/pricing/rollover-wallet.engine.ts
// Standard: Financial-Grade Idempotency, Zero-Loss Amanah Vault & Audit Trail
// ============================================================================

import {
  WalletTierId,
  UNIFIED_WALLET_PACKAGES,
  MASTER_VAULT_ASSETS_CATALOG,
  IRegisteredCatalogAsset
} from "../../billing/config/package-catalog";

export interface IWalletLedgerEntry {
  readonly transactionId: string;
  readonly timestampUtc: string;
  readonly action:
    | "PACKAGE_TOPUP_WITH_ROLLOVER"
    | "CREDITS_FROZEN_ON_EXPIRY"
    | "ASSET_UNLOCKED"
    | "LIFETIME_PASS_GRANTED";
  readonly creditsDelta: number;
  readonly activeBalanceAfter: number;
  readonly frozenBalanceAfter: number;
  readonly referenceNote: string;
}

export interface IUserCreditWalletState {
  readonly userId: string;
  readonly activeTierId: WalletTierId;
  readonly activeCredits: number;
  readonly frozenCredits: number; // Never deleted; safely preserved until next top-up
  readonly isLifetimeUnlimited: boolean;
  readonly includesToolsAndServices: boolean;
  readonly expiresAtEpochMs: number | null; // null means non-expiring
  readonly unlockedAssetIds: readonly string[]; // Permanent ownership of unlocked items
  readonly ledgerHistory: readonly IWalletLedgerEntry[];
}

export interface IUnlockOutcome {
  readonly permitted: boolean;
  readonly reasonCode:
    | "FREE_PUBLIC_ACCESS"
    | "ALREADY_OWNED_PERMANENTLY"
    | "UNLOCKED_VIA_LIFETIME_PASS"
    | "UNLOCKED_WITH_CREDITS"
    | "INSUFFICIENT_ACTIVE_CREDITS"
    | "UPGRADE_REQUIRED_FOR_TOOLS";
  readonly updatedWallet: IUserCreditWalletState;
}

const MS_PER_DAY = 86_400_000;

export class ZeroLossRolloverWalletEngine {
  private static instance: ZeroLossRolloverWalletEngine | null = null;
  private readonly processedTransactionIds: Set<string>;

  private constructor() {
    this.processedTransactionIds = new Set();
  }

  public static getInstance(): ZeroLossRolloverWalletEngine {
    if (!ZeroLossRolloverWalletEngine.instance) {
      ZeroLossRolloverWalletEngine.instance = new ZeroLossRolloverWalletEngine();
    }
    return ZeroLossRolloverWalletEngine.instance;
  }

  // Create a clean initial Free Explorer wallet for a new user
  public createInitialFreeWallet(userId: string): IUserCreditWalletState {
    return Object.freeze({
      userId,
      activeTierId: "OPEN_EXPLORER_FREE",
      activeCredits: 0,
      frozenCredits: 0,
      isLifetimeUnlimited: false,
      includesToolsAndServices: false,
      expiresAtEpochMs: null,
      unlockedAssetIds: Object.freeze([]),
      ledgerHistory: Object.freeze([])
    });
  }

  // Evaluate expiration safely: move unused credits to frozen vault (never delete)
  public evaluateWalletExpiration(
    wallet: IUserCreditWalletState,
    nowEpochMs: number = Date.now()
  ): IUserCreditWalletState {
    if (wallet.isLifetimeUnlimited || wallet.expiresAtEpochMs === null) {
      return wallet;
    }

    if (nowEpochMs <= wallet.expiresAtEpochMs) {
      return wallet;
    }

    // Period ended: preserve every single unused credit in frozenCredits
    if (wallet.activeCredits > 0) {
      const preservedAmount = wallet.activeCredits;
      const newFrozenTotal = wallet.frozenCredits + preservedAmount;

      const freezeEntry: IWalletLedgerEntry = Object.freeze({
        transactionId: `FRZ_${nowEpochMs}_${wallet.userId.slice(0, 6)}`,
        timestampUtc: new Date(nowEpochMs).toISOString(),
        action: "CREDITS_FROZEN_ON_EXPIRY",
        creditsDelta: 0,
        activeBalanceAfter: 0,
        frozenBalanceAfter: newFrozenTotal,
        referenceNote: `${preservedAmount} unused credits safely preserved in Amanah Freeze Vault. Will auto-merge upon next top-up.`
      });

      return Object.freeze({
        ...wallet,
        activeCredits: 0,
        frozenCredits: newFrozenTotal,
        expiresAtEpochMs: null,
        ledgerHistory: Object.freeze([...wallet.ledgerHistory, freezeEntry])
      });
    }

    return Object.freeze({
      ...wallet,
      expiresAtEpochMs: null
    });
  }

  // Process new package purchase and automatically restore & merge all frozen credits
  public processPackagePurchaseWithRollover(
    currentWallet: IUserCreditWalletState,
    purchasedTierId: WalletTierId,
    idempotencyTxId: string,
    nowEpochMs: number = Date.now()
  ): IUserCreditWalletState {
    // Prevent duplicate credit grants if webhook retries
    if (this.processedTransactionIds.has(idempotencyTxId)) {
      return currentWallet;
    }

    const evaluatedWallet = this.evaluateWalletExpiration(currentWallet, nowEpochMs);
    const packageSpec = UNIFIED_WALLET_PACKAGES[purchasedTierId];

    if (!packageSpec || purchasedTierId === "OPEN_EXPLORER_FREE") {
      return evaluatedWallet;
    }

    this.processedTransactionIds.add(idempotencyTxId);

    // Handle Sovereign Lifetime Pass
    if (packageSpec.creditsGranted === -1) {
      const lifetimeEntry: IWalletLedgerEntry = Object.freeze({
        transactionId: idempotencyTxId,
        timestampUtc: new Date(nowEpochMs).toISOString(),
        action: "LIFETIME_PASS_GRANTED",
        creditsDelta: 0,
        activeBalanceAfter: evaluatedWallet.activeCredits + evaluatedWallet.frozenCredits,
        frozenBalanceAfter: 0,
        referenceNote: `Activated ${packageSpec.displayName} with unlimited lifetime access.`
      });

      return Object.freeze({
        ...evaluatedWallet,
        activeTierId: purchasedTierId,
        activeCredits: evaluatedWallet.activeCredits + evaluatedWallet.frozenCredits,
        frozenCredits: 0,
        isLifetimeUnlimited: true,
        includesToolsAndServices: true,
        expiresAtEpochMs: null,
        ledgerHistory: Object.freeze([...evaluatedWallet.ledgerHistory, lifetimeEntry])
      });
    }

    // Merge new credits + active credits + all previously frozen credits
    const restoredFrozen = evaluatedWallet.frozenCredits;
    const mergedActiveCredits =
      evaluatedWallet.activeCredits + restoredFrozen + packageSpec.creditsGranted;

    const newExpiryMs =
      packageSpec.activeDurationDays > 0
        ? nowEpochMs + packageSpec.activeDurationDays * MS_PER_DAY
        : evaluatedWallet.expiresAtEpochMs;

    const topupEntry: IWalletLedgerEntry = Object.freeze({
      transactionId: idempotencyTxId,
      timestampUtc: new Date(nowEpochMs).toISOString(),
      action: "PACKAGE_TOPUP_WITH_ROLLOVER",
      creditsDelta: packageSpec.creditsGranted + restoredFrozen,
      activeBalanceAfter: mergedActiveCredits,
      frozenBalanceAfter: 0,
      referenceNote:
        restoredFrozen > 0
          ? `Purchased ${packageSpec.displayName} (+${packageSpec.creditsGranted}) and restored ${restoredFrozen} frozen rollover credits.`
          : `Purchased ${packageSpec.displayName} (+${packageSpec.creditsGranted} credits).`
    });

    return Object.freeze({
      ...evaluatedWallet,
      activeTierId: purchasedTierId,
      activeCredits: mergedActiveCredits,
      frozenCredits: 0,
      includesToolsAndServices:
        evaluatedWallet.includesToolsAndServices || packageSpec.includesToolsAndServices,
      expiresAtEpochMs: newExpiryMs,
      ledgerHistory: Object.freeze([...evaluatedWallet.ledgerHistory, topupEntry])
    });
  }

  // Safely unlock an article, tool, or service with permanent ownership guarantee
  public spendCreditsToUnlockAsset(
    currentWallet: IUserCreditWalletState,
    fileKey: string,
    specificItemId: string,
    nowEpochMs: number = Date.now()
  ): IUnlockOutcome {
    const wallet = this.evaluateWalletExpiration(currentWallet, nowEpochMs);
    const catalogSpec: IRegisteredCatalogAsset | undefined = MASTER_VAULT_ASSETS_CATALOG.find(
      item => item.fileKey === fileKey
    );

    // 1. Free public file check
    if (!catalogSpec || catalogSpec.accessType === "FREE" || catalogSpec.creditCost <= 0) {
      return Object.freeze({
        permitted: true,
        reasonCode: "FREE_PUBLIC_ACCESS",
        updatedWallet: wallet
      });
    }

    const ownershipKey = catalogSpec.allowGranularIdUnlock
      ? `${fileKey}:${specificItemId}`
      : fileKey;

    // 2. Permanent ownership check (never charge twice for an already unlocked item)
    if (wallet.unlockedAssetIds.includes(ownershipKey)) {
      return Object.freeze({
        permitted: true,
        reasonCode: "ALREADY_OWNED_PERMANENTLY",
        updatedWallet: wallet
      });
    }

    // 3. Tools & Services tier eligibility check
    const isToolOrService =
      catalogSpec.classification === "AI_TOOL_ASSET" ||
      catalogSpec.classification === "SERVICE_ASSET";

    if (isToolOrService && !wallet.includesToolsAndServices && !wallet.isLifetimeUnlimited) {
      return Object.freeze({
        permitted: false,
        reasonCode: "UPGRADE_REQUIRED_FOR_TOOLS",
        updatedWallet: wallet
      });
    }

    // 4. Lifetime pass check
    if (wallet.isLifetimeUnlimited) {
      const updatedOwned = Object.freeze([...wallet.unlockedAssetIds, ownershipKey]);
      return Object.freeze({
        permitted: true,
        reasonCode: "UNLOCKED_VIA_LIFETIME_PASS",
        updatedWallet: Object.freeze({ ...wallet, unlockedAssetIds: updatedOwned })
      });
    }

    // 5. Active credit balance check
    if (wallet.activeCredits < catalogSpec.creditCost) {
      return Object.freeze({
        permitted: false,
        reasonCode: "INSUFFICIENT_ACTIVE_CREDITS",
        updatedWallet: wallet
      });
    }

       const remainingCredits = wallet.activeCredits - catalogSpec.creditCost;
    const updatedOwnedIds = Object.freeze([...wallet.unlockedAssetIds, ownershipKey]);

    const spendEntry: IWalletLedgerEntry = Object.freeze({
      transactionId: `UNL_${nowEpochMs}_${ownershipKey.slice(0, 12)}`,
      timestampUtc: new Date(nowEpochMs).toISOString(),
      action: "ASSET_UNLOCKED",
      creditsDelta: -catalogSpec.creditCost,
      activeBalanceAfter: remainingCredits,
      frozenBalanceAfter: wallet.frozenCredits,
      referenceNote: `Unlocked ${ownershipKey} permanently (${catalogSpec.creditCost} credit used).`
    });

    const nextWallet: IUserCreditWalletState = Object.freeze({
      ...wallet,
      activeCredits: remainingCredits,
      unlockedAssetIds: updatedOwnedIds,
      ledgerHistory: Object.freeze([...wallet.ledgerHistory, spendEntry])
    });

    return Object.freeze({
      permitted: true,
      reasonCode: "UNLOCKED_WITH_CREDITS",
      updatedWallet: nextWallet
    });
  }
}

export const VextonyRolloverWallet = ZeroLossRolloverWalletEngine.getInstance();
