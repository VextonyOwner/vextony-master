# Source-file classification

এই নথিতে `src/`-এর ১৮৬টি ফাইলের export ও বাস্তব কাজ দেখে গন্তব্য ঠিক করা হয়েছে, তারপর ৫১০-feature blueprint-এর সঙ্গে মিলানো হয়েছে। নির্ভরযোগ্য মিল না থাকলে নম্বরের জায়গায় `মেলে না`; ডোমেইনও নিশ্চিত না হলে `অমীমাংসিত` লেখা হয়েছে। Next.js route, layout, page ও middleware entrypoint বর্তমান জায়গায় থাকবে।

## Route, UI, engine ও shared types

| বর্তমান ফাইল | গন্তব্য path | ফিচার নম্বর | প্রমাণ (export/মূল কাজ) | আত্মবিশ্বাস |
|---|---|---:|---|---|
| `src/app/api/cron/route.ts` | `src/app/api/cron/route.ts` (route entrypoint থাকবে); cron কাজ `src/infrastructure/cron/quota-cron.ts` | মেলে না | `GET`; cron route ও quota manager চালায় | উচ্চ |
| `src/app/api/search/route.ts` | `src/app/api/search/route.ts` (route entrypoint থাকবে) | 125, 126 | `GET`; request validation, search engine ও quota manager | উচ্চ |
| `src/app/layout.tsx` | `src/app/layout.tsx` (Next layout থাকবে) | 001 | `metadata`, `viewport`, `RootLayout` | উচ্চ |
| `src/app/page.tsx` | `src/app/page.tsx` (Next page থাকবে) | 001 | `SovereignRootHomePage`; main grid render | উচ্চ |
| `src/components/AmbientAudioEngine.js` | `src/media-learning/audio/ambient-audio-engine.js` | মেলে না | `GlobalAudioEngine`; Web Audio ambient/chime helper | কম |
| `src/components/DynamicFeed.tsx` | `src/features/discovery/components/reading-feed.tsx` | 142 | `DynamicFeed`; feed item rendering | মাঝারি |
| `src/components/Dynamic_Button_Grid.tsx` | `src/features/app-shell/components/main-grid.tsx` | 001 | `DynamicButtonGrid`; `MasterGridOrchestrator` wrapper | উচ্চ |
| `src/components/Holographic_Engine.ts` | `src/features/design-system/services/holographic-engine.ts` | মেলে না | `HolographicEngine`, `GlobalHolographicCore`, `getEngine` | মাঝারি |
| `src/components/HybridCheckout.tsx` | `src/features/payments/components/verified-checkout.tsx` | মেলে না | `HybridCheckoutGatewayCanvas`; checkout UI and settlement-result types, but no verified settlement evidence | কম |
| `src/components/LiquidInterface.js` | `src/features/design-system/services/liquid-interface.js` | মেলে না | `GlobalLiquidInterface`; pointer-driven visual effect | মাঝারি |
| `src/components/QuantumClock.tsx` | `src/features/utilities/components/quantum-clock.tsx` | মেলে না | `QuantumClock`; time display | কম |
| `src/components/dynamic-grid/Digital_Showcase_Screen.tsx` | `src/features/ads/components/digital-showcase.tsx` | 314, 315 | `DigitalShowcaseScreen`; slides, autoplay, placement | মাঝারি |
| `src/components/dynamic-grid/Executive_Article_Reader.tsx` | `src/features/reader/components/article-reader.tsx` | 157, 162, 166 | `ExecutiveArticleReader`; 392-line reader view split across reader, bionic mode and print modules | উচ্চ |
| `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `src/features/app-shell/components/application-layout.tsx` | 147, 151, 152, 157, 216 | `MasterGridOrchestrator`, `syncLiveCatalog`; 848-line composition/state module retained intact at the primary path for Phase 2 | উচ্চ |
| `src/components/dynamic-grid/SuperVault_Executive_Panel.tsx` | `src/features/content-catalog/components/executive-vault.tsx` | 151, 152 | `SuperVaultExecutivePanel`; 315-line sector/article UI retained intact at the primary path for Phase 2 | উচ্চ |
| `src/components/dynamic-grid/User_Wallet_And_Drawer.tsx` | `src/features/wallet/wallet-dashboard.tsx` | 216, 226 | `UserWalletAndDrawer`; 389-line wallet/package drawer retained intact at the primary path for Phase 2 | উচ্চ |
| `src/components/dynamic-grid/Vault_Explorer_Panel.tsx` | `src/features/content-catalog/components/vault-explorer.tsx` | 147, 148 | `VaultExplorerPanel`; 396-line browsing/filtering panel retained intact at the primary path for Phase 2 | উচ্চ |
| `src/components/dynamic-grid/types.ts` | `src/types/content-library.ts` | 147, 151, 157, 216 | `ICatalogArticleItem`, `IVaultSectorFile`, `IReaderPreferences`; imported by six grid components assigned to app-shell, ads, content-catalog, reader, and wallet | উচ্চ |
| `src/config/legal-trust-charter.ts` | `src/features/legal/config/trust-charter.ts` | 364, 366 | `LEGAL_TRUST_CHARTER_REGISTRY`, `SovereignLegalClause` | উচ্চ |
| `src/engine/AuthGate.js` | `src/features/permissions/services/auth-gate.js` | 111 | `IngressAuthGate`; invokes JWT and ZKP checks | উচ্চ |
| `src/engine/Emergency_Relocation.js` | `src/infrastructure/networking/region-failover.js` | মেলে না | `GlobalRelocationCore`; primary/secondary region decision | মাঝারি |
| `src/engine/Hybrid_Auth_Router.ts` | `src/features/permissions/services/tenant-auth-router.ts` | 109, 111 | `HybridAuthRouter`, `resolveAndAssignRoute` | উচ্চ |
| `src/engine/LiveLangManager.js` | `src/features/localization/services/language-manager.js` | 042, 049 | `GlobalLanguageManager`; locale/language state | মাঝারি |
| `src/engine/LocalGatewayRouter.js` | `src/infrastructure/payments/local-gateway-router.js` | মেলে না | `GlobalLocalGatewayRouter`; selects region/payment gateway; settlement is not established | মাঝারি |
| `src/engine/SovereignIntelligence.ts` | `src/features/intelligence/services/command-engine.ts` | মেলে না | `SovereignIntelligenceEngine`, `executeCoreCommand`; in-memory command filtering | মাঝারি |
| `src/engine/SovereignSearch.js` | `src/features/search/services/search-engine.js` | 125 | `GlobalSearchMagnet`; search index/results | উচ্চ |
| `src/engine/Sovereign_Search_Brain.ts` | `src/features/search/services/query-engine.ts` | 126, 127 | `SovereignSearchBrainEngine`, `processComplexSearchQuery` | উচ্চ |
| `src/engine/SubdomainRouter.ts` | `src/infrastructure/networking/subdomain-router.ts` | মেলে না | `SubdomainRouterCore`; host/subdomain route resolution, without a user preference lock | মাঝারি |

## Library ও runtime service

| বর্তমান ফাইল | গন্তব্য path | ফিচার নম্বর | প্রমাণ (export/মূল কাজ) | আত্মবিশ্বাস |
|---|---|---:|---|---|
| `src/lib/commerce-ops/Membership_Logic.js` | `src/features/account/services/membership-logic.js` | 088, 110 | `UltimateVextonyMembershipLogicEngine`, `UserAccountSessionProfile`, `GatekeeperResponsePayload` | মাঝারি |
| `src/lib/commerce-ops/offshore-setup-logic.ts` | `src/_unassigned/offshore-setup-logic.ts` | মেলে না | `VextonyOffshoreSetupLogic`; generic registry/payload helpers | কম |
| `src/lib/commerce-ops/quota-manager.ts` | `src/infrastructure/api/quota-meter.ts` | 119 | `QuotaManagerEngine`, `auditAndEnforceQuotaLimits`; used by cron and search routes | উচ্চ |
| `src/lib/commerce-ops/saas-builder-core.ts` | `src/_unassigned/saas-builder-core.ts` | মেলে না | `VextonySaasBuilderCore`; generic payload/registry builder | কম |
| `src/lib/commerce-ops/shipping-optimizer.ts` | `src/features/orders/services/shipping-optimizer.ts` | মেলে না | `VextonyShippingOptimizer`, `Optimization_Core`; string/payload formatting | কম |
| `src/lib/commerce-ops/supplier-blacklist.ts` | `src/features/marketplace/services/supplier-blacklist.ts` | 237 | `VextonySupplierBlacklist`; vendor marker and blacklist matrix | মাঝারি |
| `src/lib/commerce-ops/trade-regulations.ts` | `src/features/compliance/services/trade-regulations.ts` | মেলে না | `VextonyTradeRegulations`; regulation registry/payload without a matching ethical-finance check | কম |
| `src/lib/core-ai/Editorial_Humanization_Engine.ts` | `src/features/publishing/services/editorial-humanizer.ts` | 190 | `VextonyEditorialHumanizer`, `auditAndHumanizeDraft` | উচ্চ |
| `src/lib/core-ai/Live_AI_Execution_Engine.ts` | `src/features/publishing/services/editorial-workflow.ts` | 192 | `LiveAIExecutionEngine`, `executeAutonomousArticlePipeline`; 514-line generation/grounding engine split by pipeline and citations | মাঝারি |
| `src/lib/core-ai/Localization.brain.ts` | `src/features/localization/services/platform-language-router.ts` | 048 | `LocalizationBrainEngine`, `resolveAndEnforceStrictRoute` | মাঝারি |
| `src/lib/core-ai/Neural_Pulse_Reader.ts` | `src/features/analytics/services/intent-telemetry.ts` | মেলে না | `NeuralPulseReader`, `evaluateUserBehavioralIntent`; behavioral telemetry is not shown to be privacy-safe | কম |
| `src/lib/core-ai/Omega_Point_Logic.js` | `src/_unassigned/omega-point-logic.js` | মেলে না | No named export; no reliable blueprint behavior identified | কম |
| `src/lib/core-ai/Omni_Channel_Payload_Buffer.ts` | `src/infrastructure/messaging/payload-buffer.ts` | মেলে না | `OmniChannelPayloadBuffer`; 434-line priority queue/buffer and metrics code split into two modules | মাঝারি |
| `src/lib/core-ai/Socratic_Engine.ts` | `src/features/knowledge-hub/services/socratic-dialogue.ts` | মেলে না | `SocraticEngine`, `compileLogicalDialogue` | কম |
| `src/lib/core-ai/Solomon_Architect.js` | `src/_unassigned/solomon-architect.js` | মেলে না | No named export; no reliable blueprint behavior identified | কম |
| `src/lib/core-ai/Sovereign_Master_Constitution_Brain.ts` | `src/_unassigned/sovereign-master-constitution-brain.ts` | মেলে না | `SovereignMasterConstitutionBrain`; 758-line mix of policy, telemetry, SEO and threat-analysis responsibilities, no single supported destination | কম |
| `src/lib/core-ai/VEXTONY_Final_Command.js` | `src/_unassigned/vextony-final-command.js` | মেলে না | No named export; no reliable blueprint behavior identified | কম |
| `src/lib/core-ai/agent-constructor.ts` | `src/features/automation/services/agent-constructor.ts` | মেলে না | `VextonyAgentConstructor`, `hydrateUniversalAgentMatrix`; no matching scheduled-digest behavior | কম |
| `src/lib/core-ai/neural-core-injector.ts` | `src/features/intelligence/services/neural-stream-injector.ts` | মেলে না | `VextonyNeuralCoreInjector`, `interceptAndSanitizeNeuralStream` | কম |
| `src/lib/core-ai/vortex.brain.ts` | `src/features/discovery/services/vortex-router.ts` | মেলে না | `VortexDataBrainCoreEngine`, `executeParallelVortexStreamRouting`; no matching popularity-ranking behavior | কম |
| `src/lib/forensics/Truth_Verifier_V3.js` | `src/engines/truth-verifier-v3.js` | মেলে না | No named export; no verifiable matching feature established | কম |
| `src/lib/forensics/black-parser.ts` | `src/features/trust-safety/services/payload-sanitizer.ts` | 123 | `BlackParser`, `sanitizeAndParsePayload`, quarantine logs | মাঝারি |
| `src/lib/forensics/deception-detector.ts` | `src/features/trust-safety/services/deception-detection.ts` | 122 | `VextonyDeceptionDetector`, `hydrateUniversalDeceptionMatrix` | মাঝারি |
| `src/lib/forensics/deep-scan-tool.ts` | `src/features/security/services/deep-scan.ts` | মেলে না | `VextonyDeepScanTool`, `engageHeuristicSensors`; no matching blueprint feature | কম |
| `src/lib/forensics/digital-identity-shield.ts` | `src/features/auth/services/digital-identity-shield.ts` | মেলে না | `VextonyDigitalIdentityShield`, `verifyClientIdentityAuthenticity`; not a passkey implementation | মাঝারি |
| `src/lib/forensics/encrypted-commits.ts` | `src/features/security/services/commit-integrity.ts` | মেলে না | `VextonyEncryptedCommits`, `processAndValidateEncryptedCommit` | কম |
| `src/lib/forensics/encryption-core.ts` | `src/features/security/services/encryption-core.ts` | মেলে না | `VextonyEncryptionCore`, `generateSovereignPayloadHash` | কম |
| `src/lib/forensics/format-architect.ts` | `src/features/documents/services/format-architect.ts` | 202 | `VextonyFormatArchitect`, `compileSanitizedStructuralFormat` | মাঝারি |
| `src/lib/forensics/propaganda-detector.ts` | `src/features/compliance/services/content-safety-filter.ts` | 116 | `VextonyPropagandaDetector`, `analyzeTextInboundPropaganda` | মাঝারি |
| `src/lib/influence/brainwave-sync.ts` | `src/media-learning/audio/brainwave-sync.ts` | মেলে না | `VextonyBrainwaveSync`; sync registry with no matching blueprint feature | কম |
| `src/lib/influence/engagement-ghost.ts` | `src/_unassigned/engagement-ghost.ts` | মেলে না | `VextonyEngagementGhost`; robots/engagement matrix | কম |
| `src/lib/influence/influence-grid.ts` | `src/_unassigned/influence-grid.ts` | মেলে না | `VextonyInfluenceGrid`; regional influence matrix | কম |
| `src/lib/influence/mass-psychology-hack.ts` | `src/_unassigned/mass-psychology-hack.ts` | মেলে না | `VextonyMassPsychologyHack`; psychographic matrix | কম |
| `src/lib/influence/meditation-matrix.ts` | `src/community-tools/utilities/meditation-matrix.tsx` | মেলে না | `VextonyMeditationMatrix`; regional matrix; no matching feature identified | কম |
| `src/lib/influence/mental-shield.ts` | `src/features/compliance/services/content-protection.ts` | 116 | `VextonyMentalShield`; paid-zone protection registry | কম |
| `src/lib/influence/persuading-logic.ts` | `src/_unassigned/persuading-logic.ts` | মেলে না | `VextonyPersuadingLogic`; regional persuasion template | কম |
| `src/lib/marketing-growth/Automation_Logic.ts` | `src/features/automation/services/automation-logic.ts` | মেলে না | `AutomationLogicCoreEngine`, `triggerAutopilotMemoryDefragmentation` | কম |
| `src/lib/marketing-growth/Shadow_Crawl_Parasite.js` | `src/_unassigned/shadow-crawl-parasite.js` | মেলে না | No named export; crawler/parasite implementation has no blueprint match | কম |
| `src/lib/marketing-growth/auto-funnel-architect.ts` | `src/features/marketing/services/funnel-architect.ts` | 321 | `VextonyAutoFunnelArchitect`, `FunnelStepBlueprint` | মাঝারি |
| `src/lib/marketing-growth/direct-source-bot.ts` | `src/features/marketplace/services/direct-sourcing.ts` | 237 | `VextonyDirectSourceBot`, `SupplierInventoryContract` | কম |
| `src/lib/marketing-growth/fleet-commander.ts` | `src/infrastructure/fleet-commander.ts` | মেলে না | `VextonyFleetCommander`; fleet registry and integrity check | কম |
| `src/lib/marketing-growth/ghost-marketer.ts` | `src/features/marketing/services/campaign-planner.ts` | 320, 322 | `VextonyGhostMarketer`, `MarketingCampaignBlueprint` | কম |
| `src/lib/marketing-growth/shadow-influencer-network.ts` | `src/_unassigned/shadow-influencer-network.ts` | মেলে না | `VextonyShadowInfluencerNetwork`; network node verification | কম |
| `src/lib/marketing-growth/signal-distributor.ts` | `src/features/marketing/services/signal-distributor.ts` | মেলে না | `VextonySignalDistributor`, `SignalEventBlueprint` | কম |
| `src/lib/marketing-growth/stealth-post-bot.ts` | `src/_unassigned/stealth-post-bot.ts` | মেলে না | `VextonyStealthPostBot`; no matching blueprint feature identified | কম |
| `src/lib/media-content/Divine_Stories.ts` | `src/features/publishing/services/story-publisher.ts` | 190 | `DivineStories`, `streamAutomatedSeoNarrative` | মাঝারি |
| `src/lib/media-content/Viral_Lab.js` | `src/_unassigned/viral-lab.js` | মেলে না | `GlobalViralLab`; no named export or matching blueprint behavior established | কম |
| `src/lib/media-content/YouTube_Omega_Script.ts` | `src/features/video/services/video-data-pipeline.ts` | মেলে না | `YouTubeOmegaScriptCoreEngine`, `executeParallelVideoDataPiping`; data piping is not the embedded player | কম |
| `src/lib/media-content/image.engine.ts` | `src/features/creator-studio/services/image-engine.ts` | মেলে না | `VextonyUniversalImageEngine`, `generateLanguageAgnosticNeonCanvas`; no diagram-snapshot behavior established | কম |
| `src/lib/media-content/metadata-generator.ts` | `src/features/publishing/services/metadata-generator.ts` | মেলে না | `OmniChannelMetadataGenerator`, `compileOmniChannelMetaPayload`; metadata generation is not primary-source verification | কম |
| `src/lib/media-content/voice-cloner-shield.ts` | `src/features/audio/services/voice-clone-protection.ts` | মেলে না | `VextonyVoiceClonerShield`; voice registry/shield | কম |
| `src/lib/monetization/ShadowPay.js` | `src/features/payments/services/shadow-pay.js` | মেলে না | `GlobalShadowPayEngine`; payment-engine global initializer, no verified settlement path | কম |
| `src/lib/monetization/StripeGateway.ts` | `src/features/payments/services/stripe-gateway.ts` | মেলে না | `StripeGatewayMerchantCoreEngine`, `getInstance`; no verified checkout settlement path | কম |
| `src/lib/monetization/Tax_Calculator.ts` | `src/features/finance/services/tax-calculator.ts` | 242 | `TreasuryGateTaxCalculator`, `executeTaxOptimizationShield` | উচ্চ |
| `src/lib/monetization/WalletConnect.js` | `src/features/wallet/services/wallet-connect.js` | মেলে না | `GlobalWalletConnectEngine`; wallet global initializer, no confirmed wallet-connect flow | কম |
| `src/lib/monetization/adsense-sniper.ts` | `src/features/ads/services/ad-slot-manager.ts` | মেলে না | `VextonyAdSenseSniper`, `AdSlotConfiguration`; no sponsor-whitelist behavior established | কম |
| `src/lib/monetization/affiliate-funnel.ts` | `src/features/partnerships/services/affiliate-funnel.ts` | মেলে না | `VextonyAffiliateFunnel`, `HighTicketAffiliateProduct`; no partner-dashboard behavior established | কম |
| `src/lib/monetization/banking-shariah-shield.ts` | `src/features/finance/services/shariah-banking-shield.ts` | 244 | `VextonyBankingShariahShield`, `verifyBankingLedgerAuthenticity` | উচ্চ |
| `src/lib/monetization/crypto-signal-ai.ts` | `src/_unassigned/crypto-signal-ai.ts` | মেলে না | `VextonyCryptoSignalAI`; market signal matrix without matching feature | কম |
| `src/lib/monetization/decentralized-finance.ts` | `src/features/finance/services/decentralized-finance.ts` | মেলে না | `VextonyDecentralizedFinance`, `DefiLedgerContract`; no zero-riba audit behavior established | কম |
| `src/lib/monetization/dynamic-honeypot-trap.ts` | `src/features/trust-safety/services/honeypot-detection.ts` | 122 | `VextonyHoneyPotTrapEngine`, `verifyHoneypotRadarLattice` | কম |
| `src/lib/monetization/fiat-inflation-tracker.ts` | `src/features/finance/services/inflation-tracker.ts` | মেলে না | `VextonyFiatInflationTracker`, `InflationTrackerPayload`; no zakat-calculator behavior established | কম |
| `src/lib/monetization/halal-trade-validator.ts` | `src/features/finance/services/halal-trade-validator.ts` | 244 | `VextonyHalalTradeValidator`, `compileSanitizedTradeInvoice` | মাঝারি |
| `src/lib/monetization/price-controller.ts` | `src/features/billing/plan-comparison.ts` | 226, 229 | `GlobalPriceController`, `calculateDynamicGeoParityPricing`; 353-line plan/PPP engine retained intact at the primary path for Phase 2 | উচ্চ |
| `src/lib/monetization/pricing/pricing-catalog.config.ts` | `src/features/billing/config/package-catalog.ts` | 226 | `UNIFIED_WALLET_PACKAGES`, `MASTER_VAULT_ASSETS_CATALOG`; package/tier configuration | উচ্চ |
| `src/lib/monetization/pricing/rollover-wallet.engine.ts` | `src/features/wallet/services/rollover-freeze.ts` | 217, 218, 219, 220 | `ZeroLossRolloverWalletEngine`, `IUserCreditWalletState`; 302-line wallet engine retained intact at the primary path for Phase 2 | উচ্চ |
| `src/lib/monetization/riba-detector.ts` | `src/features/finance/services/riba-detector.ts` | 244 | `VextonyRibaDetector`, `analyzeTransactionRibaThreat` | উচ্চ |
| `src/lib/network-proxy/API_Rotator.js` | `src/infrastructure/networking/api-rotator.js` | মেলে না | `GlobalApiRotator`; API rotation | মাঝারি |
| `src/lib/network-proxy/api_router_cache.ts` | `src/infrastructure/networking/api-router-cache.ts` | মেলে না | `ApiRouterCache`, `triggerKeyRotation`, cache/metrics registry | উচ্চ |
| `src/lib/network-proxy/ghost-vpn-logic.ts` | `src/infrastructure/networking/device-network-risk.ts` | 122 | `CrossPlatformGhostVpnLogicEngine`, `evaluateDeviceFraudVerdict` | মাঝারি |
| `src/lib/network-proxy/ip-masker.ts` | `src/infrastructure/networking/ip-masker.ts` | মেলে না | `VextonyUniversalIpMasker`, `generateAnonymizedIpToken` | উচ্চ |
| `src/lib/network-proxy/omega-sub-gateway.ts` | `src/infrastructure/networking/sub-gateway.ts` | 221 | `VextonyOmegaSubGateway`, `compileSanitizedSubGatewayRoute` | উচ্চ |
| `src/lib/network-proxy/proxy-balancer.ts` | `src/infrastructure/networking/proxy-balancer.ts` | মেলে না | `VextonyProxyBalancer`, `compileSanitizedProxyFormat` | উচ্চ |
| `src/lib/network-proxy/proxy-rotator.ts` | `src/infrastructure/networking/proxy-rotator.ts` | মেলে না | `VextonyProxyRotator`, `initializeSovereignLatticeNodes` | উচ্চ |
| `src/lib/network-proxy/shadow-ingress.ts` | `src/infrastructure/networking/shadow-ingress.ts` | মেলে না | `VextonyShadowIngress`, `interceptAndSanitizeShadowIngress` | উচ্চ |
| `src/lib/network-proxy/vercel-gatekeeper.ts` | `src/infrastructure/networking/vercel-gatekeeper.ts` | 123 | `VercelGatekeeper`, `evaluateEdgeTrafficPayload` | মাঝারি |
| `src/lib/network-proxy/vortex-gatekeeper.ts` | `src/infrastructure/networking/vortex-gatekeeper.ts` | 123 | `VortexGatekeeper`, `interceptAndSiftPayload` | মাঝারি |
| `src/lib/system-state/Device_Detector.js` | `src/features/device-platform/services/device-detector.js` | মেলে না | `HardwareRadar`; device detection does not implement wide-screen layout | কম |
| `src/lib/system-state/GPU_Scaler.js` | `src/features/device-platform/services/gpu-scaler.js` | মেলে না | `GlobalGPUScaler`; GPU scaling helper | কম |
| `src/lib/system-state/Global_State_Hydrator.ts` | `src/features/app-shell/services/app-state-hydrator.ts` | 003 | `GlobalStateHydrator`, `executeLayoutHydration` | উচ্চ |
| `src/lib/system-state/MultiTenantDB.ts` | `src/infrastructure/database/multi-tenant-database.ts` | মেলে না | `MultiTenantDatabaseController`, `processMultiTenantQueryRoute` | উচ্চ |
| `src/lib/system-state/all-open-routes.ts` | `src/features/content-catalog/services/free-content-routes.ts` | মেলে না | `AllOpenRoutes`, `stageFreeContent`, `serveToSearchBots`; no per-vault search UI | কম |
| `src/lib/system-state/all-session-auth.ts` | `src/features/permissions/services/session-validator.ts` | 111 | `AllSessionAuth`, `generateSovereignSession`, `validateFingerprint` | উচ্চ |
| `src/lib/system-state/all-system-logs.ts` | `src/features/observability/services/system-logs.ts` | 358 | `AllSystemLogs`, `writeLog`, `exportAuditTrail` | উচ্চ |
| `src/lib/system-state/all-vault-guard.ts` | `src/features/permissions/services/vault-access-guard.ts` | 112 | `AllVaultGuard`, `verifyFolderAccess`, `interceptMainButtonRoute` | উচ্চ |
| `src/lib/system-state/env.d.ts` | `src/types/env.d.ts` | মেলে না | Global environment type declarations; no runtime export | উচ্চ |
| `src/lib/system-state/immutable_ledger.ts` | `src/infrastructure/storage/immutable-ledger.ts` | 219, 358 | `ImmutableLedger`, `appendSystemicTransaction`, `verifyLedgerChainIntegrity` | উচ্চ |
| `src/lib/system-state/interlock-trigger.ts` | `src/features/security/services/interlock-trigger.ts` | মেলে না | `VextonyInterlockTrigger`, `verifyInterlockStreamAuthenticity` | কম |
| `src/lib/system-state/node-validator.ts` | `src/features/observability/services/node-health.ts` | মেলে না | `NodeValidatorEngine`, `validateNodeLifecycle`; checks process memory, not database replica health | কম |
| `src/lib/system-state/ops-payload.ts` | `src/_unassigned/ops-payload.ts` | মেলে না | `VextonyOpsPayload`; generic ops payload formatter | কম |
| `src/lib/ui-bridge/button-matrix.ts` | `src/features/app-shell/services/button-registry.ts` | 002 | `VextonyButtonMatrix`, `hydrateDynamicButtonRegistry` | মাঝারি |

## Middleware ও security

| বর্তমান ফাইল | গন্তব্য path | ফিচার নম্বর | প্রমাণ (export/মূল কাজ) | আত্মবিশ্বাস |
|---|---|---:|---|---|
| `src/middleware.ts` | `src/middleware.ts` (Next middleware থাকবে) | 398 | `middleware`, `config`; host/referrer response routing | মাঝারি |
| `src/security/Intrusion_Alert_System.js` | `src/features/security/services/intrusion-alerts.js` | মেলে না | `GlobalIntrusionAlarm`; alert initializer, not the recent-account-activity UI | কম |
| `src/security/JWT_Shield.ts` | `src/features/permissions/services/jwt-session.ts` | 111 | `JWTSecurityShield`, `generateSessionToken`, `verifySessionToken` | উচ্চ |
| `src/security/Kill_Switch_01.js` | `src/features/security/services/kill-switch.js` | מেলে না | `MasterKillSwitch`; kill-switch initializer | কম |
| `src/security/Payment_Security_Shield.ts` | `src/features/trust-safety/services/payment-risk-shield.ts` | 122 | `PaymentSecurityShieldProcessor` | মাঝারি |
| `src/security/Quantum_Resistant_Encryption.ts` | `src/features/security/services/encryption.ts` | মেলে না | `QuantumResistantEncryption`, `encryptInboundDataPayload` | কম |
| `src/security/Quantum_Vault_Lock.ts` | `src/features/permissions/services/vault-lock.ts` | 112 | `QuantumVaultLockEngine`, `secureVaultInventoryBlock` | মাঝারি |
| `src/security/Rate_Limiter_Interceptor.ts` | `src/features/trust-safety/services/rate-limiter.ts` | 119 | `RateLimiterInterceptor`, `interceptAndEnforceLimits` | উচ্চ |
| `src/security/Self_Destruct_Timers.ts` | `src/features/privacy/services/volatile-data-purge.ts` | 102 | `SelfDestructTimersEngine`, `triggerVolatileMemoryPurge` | মাঝারি |
| `src/security/Spam_Immunity_Backup.ts` | `src/features/trust-safety/services/spam-protection.ts` | 119 | `SpamImmunityBackupEngine`, `neutralizeSpamDetectionRadar` | মাঝারি |
| `src/security/ZKP_Core.ts` | `src/features/auth/services/zkp-core.ts` | মেলে না | `ZKPCoreEngine`, `generateAndVerifyProof`; ZKP proof is not the passkey login flow | কম |
| `src/security/Zero_Trust_Sentinel.ts` | `src/features/permissions/services/zero-trust-sentinel.ts` | 109 | `ZeroTrustSentinel`, `getSentinel` | মাঝারি |
| `src/security/brute-force-lock.ts` | `src/features/auth/services/brute-force-lock.ts` | মেলে না | `BruteForceLockEngine`, `logAndAuditFailure`; lockout is not email OTP verification | কম |
| `src/security/ddos-mitigator.ts` | `src/features/trust-safety/services/ddos-mitigator.ts` | 119 | `DDOSMitigator`, `scrubInboundTraffic` | মাঝারি |
| `src/security/defense-firewall.ts` | `src/features/trust-safety/services/inbound-firewall.ts` | 123 | `DefenseFirewall`, `scanInboundPayload` | মাঝারি |
| `src/security/master_logic.ts` | `src/features/observability/services/runtime-invariants.ts` | মেলে না | `VextonyMasterLogic`, `validateSystemInvariants`; no live ecosystem status badge | কম |
| `src/security/threat-analyzer.ts` | `src/features/trust-safety/services/threat-analysis.ts` | 122 | `ThreatAnalyzerEngine`, `analyzeMemoryThread` | মাঝারি |

## `super_vault/`-এর sector article

All 27 files contain sector article data with a free/paid tier, not services or tools. They stay in `content-catalog`, grouped by sector and tier; each export is a typed/static article collection. Blueprint features 151–152 cover this Executive Vault and sector/article-list UI.

| বর্তমান ফাইল | গন্তব্য path | ফিচার নম্বর | প্রমাণ (export/মূল কাজ) | আত্মবিশ্বাস |
|---|---|---:|---|---|
| `src/super_vault/aerospace_space_free.ts` | `src/features/content-catalog/data/articles/aerospace-space-free.ts` | 151, 152 | `aerospace_space_free`; free aerospace/space articles | উচ্চ |
| `src/super_vault/agriculture_free.ts` | `src/features/content-catalog/data/articles/agriculture-free.ts` | 151, 152 | `agriculture_free`; free agriculture articles | উচ্চ |
| `src/super_vault/bio_neuro_tech_free.ts` | `src/features/content-catalog/data/articles/bio-neuro-tech-free.ts` | 151, 152 | `bio_neuro_tech_free`; free bio/neurotech articles | উচ্চ |
| `src/super_vault/bio_neuro_tech_paid.ts` | `src/features/content-catalog/data/articles/bio-neuro-tech-paid.ts` | 151, 152 | `bio_neuro_tech_paid`; paid bio/neurotech articles | উচ্চ |
| `src/super_vault/education_research_free.ts` | `src/features/content-catalog/data/articles/education-research-free.ts` | 151, 152 | `education_research_free`; free education/research articles | উচ্চ |
| `src/super_vault/education_research_paid.ts` | `src/features/content-catalog/data/articles/education-research-paid.ts` | 151, 152 | `education_research_paid`; paid education/research articles | উচ্চ |
| `src/super_vault/energy_power_free.ts` | `src/features/content-catalog/data/articles/energy-power-free.ts` | 151, 152 | `energy_power_free`; free energy/power articles | উচ্চ |
| `src/super_vault/finance_banking_free.ts` | `src/features/content-catalog/data/articles/finance-banking-free.ts` | 151, 152 | `finance_banking_free`; free finance/banking articles | উচ্চ |
| `src/super_vault/finance_banking_paid.ts` | `src/features/content-catalog/data/articles/finance-banking-paid.ts` | 151, 152 | `finance_banking_paid`; paid finance/banking articles | উচ্চ |
| `src/super_vault/government_defense_free.ts` | `src/features/content-catalog/data/articles/government-defense-free.ts` | 151, 152 | `government_defense_free`; free government/defense articles | উচ্চ |
| `src/super_vault/healthcare_free.ts` | `src/features/content-catalog/data/articles/healthcare-free.ts` | 151, 152 | `healthcare_free`; free healthcare articles | উচ্চ |
| `src/super_vault/healthcare_paid.ts` | `src/features/content-catalog/data/articles/healthcare-paid.ts` | 151, 152 | `healthcare_paid`; paid healthcare articles | উচ্চ |
| `src/super_vault/it_ai_software_free.ts` | `src/features/content-catalog/data/articles/it-ai-software-free.ts` | 151, 152 | `it_ai_software_free`; free IT/AI/software articles | উচ্চ |
| `src/super_vault/it_ai_software_paid.ts` | `src/features/content-catalog/data/articles/it-ai-software-paid.ts` | 151, 152 | `it_ai_software_paid`; paid IT/AI/software articles | উচ্চ |
| `src/super_vault/legal_justice_free.ts` | `src/features/content-catalog/data/articles/legal-justice-free.ts` | 151, 152 | `legal_justice_free`; free legal/justice articles | উচ্চ |
| `src/super_vault/legal_justice_paid.ts` | `src/features/content-catalog/data/articles/legal-justice-paid.ts` | 151, 152 | `legal_justice_paid`; paid legal/justice articles | উচ্চ |
| `src/super_vault/manufacturing_heavy_free.ts` | `src/features/content-catalog/data/articles/manufacturing-heavy-free.ts` | 151, 152 | `manufacturing_heavy_free`; free manufacturing articles | উচ্চ |
| `src/super_vault/media_arts_free.ts` | `src/features/content-catalog/data/articles/media-arts-free.ts` | 151, 152 | `media_arts_free`; free media/arts articles | উচ্চ |
| `src/super_vault/quantum_web4_free.ts` | `src/features/content-catalog/data/articles/quantum-web4-free.ts` | 151, 152 | `quantum_web4_free`; free quantum/Web4 articles | উচ্চ |
| `src/super_vault/quantum_web4_paid.ts` | `src/features/content-catalog/data/articles/quantum-web4-paid.ts` | 151, 152 | `quantum_web4_paid`; paid quantum/Web4 articles | উচ্চ |
| `src/super_vault/real_estate_free.ts` | `src/features/content-catalog/data/articles/real-estate-free.ts` | 151, 152 | `real_estate_free`; free real-estate articles | উচ্চ |
| `src/super_vault/real_estate_paid.ts` | `src/features/content-catalog/data/articles/real-estate-paid.ts` | 151, 152 | `real_estate_paid`; paid real-estate articles | উচ্চ |
| `src/super_vault/synthetic_assets_free.ts` | `src/features/content-catalog/data/articles/synthetic-assets-free.ts` | 151, 152 | `synthetic_assets_free`; free synthetic-asset articles | উচ্চ |
| `src/super_vault/synthetic_assets_paid.ts` | `src/features/content-catalog/data/articles/synthetic-assets-paid.ts` | 151, 152 | `synthetic_assets_paid`; paid synthetic-asset articles | উচ্চ |
| `src/super_vault/transport_tourism_free.ts` | `src/features/content-catalog/data/articles/transport-tourism-free.ts` | 151, 152 | `transport_tourism_free`; free transport/tourism articles | উচ্চ |
| `src/super_vault/wholesale_retail_free.ts` | `src/features/content-catalog/data/articles/wholesale-retail-free.ts` | 151, 152 | `wholesale_retail_free`; free wholesale/retail articles | উচ্চ |
| `src/super_vault/wholesale_retail_paid.ts` | `src/features/content-catalog/data/articles/wholesale-retail-paid.ts` | 151, 152 | `wholesale_retail_paid`; paid wholesale/retail articles | উচ্চ |

## `vault/`-এর mixed inventory ও knowledge collection

Feature 147 explicitly describes the current 23-file Knowledge Vault display. The destination below follows the inventory contents rather than the old `vault/` folder name. As requested for Phase 2, all 23 files remain intact and are grouped into tools, courses, services, and articles; feature 147 is the catalog/display match, not a claim that every item implements a separate blueprint feature.

| বর্তমান ফাইল | গন্তব্য path | ফিচার নম্বর | প্রমাণ (export/মূল কাজ) | আত্মবিশ্বাস |
|---|---|---:|---|---|
| `src/vault/academy-inventory.ts` | `src/features/learning/data/courses/academy-inventory.ts` | 147, 203 | `AcademyProduct`, `ACADEMY_INVENTORY`; course/academy categories | উচ্চ |
| `src/vault/ai-agents-inventory.ts` | `src/features/utilities/data/tools/ai-agents-inventory.ts` | 147 | `AIAgentProduct`, `AI_AGENTS_INVENTORY`; 42 categories include software agents, finance, health and robotics | কম |
| `src/vault/arbitrage-weapons.ts` | `src/features/utilities/data/tools/arbitrage-weapons.ts` | 147 | `ArbitrageWeaponNode`, `ARBITRAGE_WEAPONS_REGISTRY`; cluster titles describe exploit/fraud-oriented topics with no supported destination among the 70 domains | উচ্চ |
| `src/vault/armory-inventory.ts` | `src/features/utilities/data/tools/armory-inventory.ts` | 147, 234 | `ArmoryProduct`, `ARMORY_INVENTORY`; 36 categories span finance, automation, services and utilities; retained intact in the tools group for Phase 2 | কম |
| `src/vault/astral-gate-pillars.ts` | `src/features/content-catalog/data/articles/astral-gate-pillars.ts` | 147 | `Pillar`, `ASTRAL_GATE_PILLARS`; 435-line topic/pillar collection | কম |
| `src/vault/citizen-hall.ts` | `src/features/content-catalog/data/articles/citizen-hall.ts` | 147 | `Pillar`, `CITIZEN_HALL_PILLARS`; 373-line public knowledge pillars | মাঝারি |
| `src/vault/dashboard-inventory.ts` | `src/features/utilities/data/tools/dashboard-inventory.ts` | 147, 234 | `DashboardProduct`, `DASHBOARD_INVENTORY`; 40 categories include analytics, device, subscription, health and energy dashboards | মাঝারি |
| `src/vault/ecoserve-inventory.ts` | `src/features/marketplace/data/services/ecoserve-inventory.ts` | 147, 234 | `EcoServeProduct`, `ECO_SERVE_INVENTORY`; 30 categories span environmental, community, finance, wellbeing and justice services | কম |
| `src/vault/future-lab-inventory.ts` | `src/features/utilities/data/tools/future-lab-inventory.ts` | 147, 234 | `FutureLabProduct`, `FUTURE_LAB_INVENTORY`; 37 categories include AI, software, biology, finance, defense and interfaces | কম |
| `src/vault/genesis-inventory.ts` | `src/features/utilities/data/tools/genesis-inventory.ts` | 147, 234 | `GenesisProduct`, `GENESIS_INVENTORY`; 36 categories led by health/biology, with neurotechnology, finance, security and learning groups | কম |
| `src/vault/networking-inventory.ts` | `src/features/marketplace/data/services/networking-inventory.ts` | 147, 234 | `NetworkingProduct`, `NETWORKING_INVENTORY`; 38 categories cover co-founder matches, partnerships, capital, events and technology groups | মাঝারি |
| `src/vault/olympus-pillars.ts` | `src/features/content-catalog/data/articles/olympus-pillars.ts` | 147 | `Pillar`, `OLYMPUS_PILLARS`; 30 broad political/power topics, not a governance service | কম |
| `src/vault/omega-archive-pillars.ts` | `src/features/content-catalog/data/articles/omega-archive-pillars.ts` | 147 | `Pillar`, `OMEGA_ARCHIVE_PILLARS`; 435-line archive/knowledge collection | মাঝারি |
| `src/vault/os-core-inventory.ts` | `src/features/utilities/data/tools/os-core-inventory.ts` | 147, 234 | `OSCoreProduct`, `OS_CORE_INVENTORY`; 40 categories mix software/API, hardware, subscriptions, analytics and security | কম |
| `src/vault/pulse-inventory.ts` | `src/features/utilities/data/tools/pulse-inventory.ts` | 147 | `PulseProduct`, `PULSE_INVENTORY`; 55 categories across geopolitics, AI, health, cyber, finance, space, energy, education and systems | কম |
| `src/vault/royal-vault.ts` | `src/features/content-catalog/data/articles/royal-vault.ts` | 147 | `Pillar`, `ROYAL_VAULT_PILLARS`; 56 categories spanning AI, biology, security, finance, governance, history and interfaces | কম |
| `src/vault/solvex-inventory.ts` | `src/features/utilities/data/tools/solvex-inventory.ts` | 147, 234 | `SolvexProduct`, `SOLVEX_INVENTORY`; 40 categories cover health, legal, finance, business, utilities and safety topics | কম |
| `src/vault/sovereign-law-pillars.ts` | `src/features/content-catalog/data/articles/sovereign-law-pillars.ts` | 147, 363 | `Pillar`, `SOVEREIGN_LAW_PILLARS`; 435-line legal/justice topic collection | মাঝারি |
| `src/vault/tech-skills-inventory.ts` | `src/features/learning/data/courses/tech-skills-inventory.ts` | 147, 203 | `TechSkillProduct`, `TECH_SKILLS_INVENTORY`; 40 categories include software courses, finance, defensive security and technical skills | মাঝারি |
| `src/vault/truth-invader-pillars.ts` | `src/features/content-catalog/data/articles/truth-invader-pillars.ts` | 147 | `Pillar`, `TRUTH_INVADER_PILLARS`; 31 philosophy, theology and argument-analysis topics; not comment moderation | মাঝারি |
| `src/vault/universe-pillars.ts` | `src/features/content-catalog/data/articles/universe-pillars.ts` | 147 | `Pillar`, `UNIVERSE_PILLARS`; 435-line science/cosmology collection | মাঝারি |
| `src/vault/veritas-inventory.ts` | `src/features/content-catalog/data/articles/veritas-inventory.ts` | 147 | `VeritasProduct`, `VERITAS_INVENTORY`; 40 categories span history, finance, health, software, energy/logistics and evidence | কম |
| `src/vault/vortex-inventory.ts` | `src/features/learning/data/courses/vortex-inventory.ts` | 147, 234 | `VortexProduct`, `VORTEX_INVENTORY`; 38 categories include video courses, technology, learning, health, finance and energy | কম |

## না-মেলা ফাইল ও `DEAD-CODE.md`-এর সঙ্গে তুলনা

### Blueprint feature-এর সঙ্গে মেলে না

নিচের ৭৩টি source file-এর কোনো blueprint feature-এর সঙ্গে সরাসরি মিল নেই:

- `src/app/api/cron/route.ts`
- `src/components/AmbientAudioEngine.js`, `src/components/Holographic_Engine.ts`, `src/components/HybridCheckout.tsx`, `src/components/LiquidInterface.js`, `src/components/QuantumClock.tsx`
- `src/engine/Emergency_Relocation.js`, `src/engine/LocalGatewayRouter.js`, `src/engine/SovereignIntelligence.ts`, `src/engine/SubdomainRouter.ts`
- `src/lib/commerce-ops/offshore-setup-logic.ts`, `src/lib/commerce-ops/saas-builder-core.ts`, `src/lib/commerce-ops/shipping-optimizer.ts`, `src/lib/commerce-ops/trade-regulations.ts`
- `src/lib/core-ai/Neural_Pulse_Reader.ts`, `src/lib/core-ai/Omega_Point_Logic.js`, `src/lib/core-ai/Omni_Channel_Payload_Buffer.ts`, `src/lib/core-ai/Socratic_Engine.ts`, `src/lib/core-ai/Solomon_Architect.js`, `src/lib/core-ai/Sovereign_Master_Constitution_Brain.ts`, `src/lib/core-ai/VEXTONY_Final_Command.js`, `src/lib/core-ai/agent-constructor.ts`, `src/lib/core-ai/neural-core-injector.ts`, `src/lib/core-ai/vortex.brain.ts`
- `src/lib/forensics/Truth_Verifier_V3.js`, `src/lib/forensics/deep-scan-tool.ts`, `src/lib/forensics/digital-identity-shield.ts`, `src/lib/forensics/encrypted-commits.ts`, `src/lib/forensics/encryption-core.ts`
- `src/lib/influence/brainwave-sync.ts`, `src/lib/influence/engagement-ghost.ts`, `src/lib/influence/influence-grid.ts`, `src/lib/influence/mass-psychology-hack.ts`, `src/lib/influence/meditation-matrix.ts`, `src/lib/influence/persuading-logic.ts`
- `src/lib/marketing-growth/Automation_Logic.ts`, `src/lib/marketing-growth/Shadow_Crawl_Parasite.js`, `src/lib/marketing-growth/fleet-commander.ts`, `src/lib/marketing-growth/shadow-influencer-network.ts`, `src/lib/marketing-growth/signal-distributor.ts`, `src/lib/marketing-growth/stealth-post-bot.ts`
- `src/lib/media-content/Viral_Lab.js`, `src/lib/media-content/YouTube_Omega_Script.ts`, `src/lib/media-content/image.engine.ts`, `src/lib/media-content/metadata-generator.ts`, `src/lib/media-content/voice-cloner-shield.ts`
- `src/lib/monetization/ShadowPay.js`, `src/lib/monetization/StripeGateway.ts`, `src/lib/monetization/WalletConnect.js`, `src/lib/monetization/adsense-sniper.ts`, `src/lib/monetization/affiliate-funnel.ts`, `src/lib/monetization/crypto-signal-ai.ts`, `src/lib/monetization/decentralized-finance.ts`, `src/lib/monetization/fiat-inflation-tracker.ts`
- `src/lib/network-proxy/API_Rotator.js`, `src/lib/network-proxy/api_router_cache.ts`, `src/lib/network-proxy/ip-masker.ts`, `src/lib/network-proxy/proxy-balancer.ts`, `src/lib/network-proxy/proxy-rotator.ts`, `src/lib/network-proxy/shadow-ingress.ts`
- `src/lib/system-state/Device_Detector.js`, `src/lib/system-state/GPU_Scaler.js`, `src/lib/system-state/MultiTenantDB.ts`, `src/lib/system-state/all-open-routes.ts`, `src/lib/system-state/env.d.ts`, `src/lib/system-state/interlock-trigger.ts`, `src/lib/system-state/node-validator.ts`, `src/lib/system-state/ops-payload.ts`
- `src/security/Intrusion_Alert_System.js`, `src/security/Kill_Switch_01.js`, `src/security/Quantum_Resistant_Encryption.ts`, `src/security/ZKP_Core.ts`, `src/security/brute-force-lock.ts`, `src/security/master_logic.ts`

For unmatched files with a plausible domain, the table gives a tentative domain path but not a feature match. `অমীমাংসিত` is used when even the domain placement is unsupported. Similarity of a filename to a blueprint domain was not treated as sufficient evidence.

### Import graph-এর ফল

- `DEAD-CODE.md` অনুযায়ী ১৮৬টির মধ্যে ১৬৮টি ফাইলে static inbound import পাওয়া যায়নি। ওই নথিতে সম্পূর্ণ তালিকা আছে; এখানে একই তালিকা পুনরাবৃত্তি করা হয়নি।
- এর মধ্যে পাঁচটি Next.js entrypoint (`app/api/cron/route.ts`, `app/api/search/route.ts`, `app/layout.tsx`, `app/page.tsx`, `middleware.ts`) — এগুলো dead-code নয়।
- বাকি ১৬৩টি ফাইল শুধু পরীক্ষিত static import graph-এ অনুল্লিখিত। এই পরীক্ষায় নিশ্চিত মৃত ফাইল পাওয়া যায়নি; এগুলো runtime/dynamic-loading যাচাইয়ের প্রার্থী, মুছে ফেলার অনুমতি নয়।
- Import graph-এ `dynamic-grid/types.ts`-কে ছয়টি component সরাসরি import করে; component-গুলো app-shell, ads, content-catalog, reader ও wallet domain-এ পড়ায় প্রস্তাবিত shared path `src/types/content-library.ts`। তিন বা তার বেশি domain-এ ব্যবহার প্রমাণ ছাড়া অন্য কোনো shared-root move প্রস্তাব করা হয়নি।
