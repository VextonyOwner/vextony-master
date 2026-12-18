# Proposed source structure

এটি Phase 2-এর প্রস্তাব—এখনও কোনো source file সরানো হয়নি। App Router-এর `src/app/` route folders ও special files, `src/middleware.ts`, এবং root-এর `next.config.mjs` বর্তমান জায়গায় থাকবে। সাধারণ feature code `src/features/<domain>/`-এ যাবে; নতুন file ও folder নাম kebab-case হবে।

```text
src/
  app/                                  # Next.js routes; unchanged
  middleware.ts                        # Next.js special file; unchanged
  features/
    authentication/
      components/
      services/
    payments/
      components/
      providers/
      services/
    wallet/
      components/
      config/
      services/
    reader/
      components/
    content-library/
      components/
      data/
        super-vault/
        vault/
      services/
      types/
    security/
      config/
      forensics/
      services/
    localization/
      services/
    theming/
      components/
      services/
    search/
      services/
    ai/
      services/
    commerce/
      services/
    marketing/
      influence/
      services/
    media/
      services/
    networking/
      services/
    platform/
      runtime/
      storage/
```

`src/components`, `src/engine`, `src/lib`, `src/security`, `src/vault`, and `src/super_vault`-এর implementation files ধাপে ধাপে feature-এ যাবে। নিচে `src/`-এর প্রতিটি ফাইলের পুরোনো এবং প্রস্তাবিত path দেওয়া আছে। Next.js entrypoint-গুলো একই path-এ রাখা হয়েছে।

## Old path → proposed path

### Next.js entrypoints (unchanged)

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/app/api/cron/route.ts` | `src/app/api/cron/route.ts` |
| `src/app/api/search/route.ts` | `src/app/api/search/route.ts` |
| `src/app/layout.tsx` | `src/app/layout.tsx` |
| `src/app/page.tsx` | `src/app/page.tsx` |
| `src/middleware.ts` | `src/middleware.ts` |

### Components and configuration

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/components/AmbientAudioEngine.js` | `src/features/theming/services/ambient-audio-engine.js` |
| `src/components/DynamicFeed.tsx` | `src/features/content-library/components/dynamic-feed.tsx` |
| `src/components/Dynamic_Button_Grid.tsx` | `src/features/content-library/components/content-library-grid.tsx` |
| `src/components/Holographic_Engine.ts` | `src/features/theming/services/holographic-engine.ts` |
| `src/components/HybridCheckout.tsx` | `src/features/payments/components/hybrid-checkout.tsx` |
| `src/components/LiquidInterface.js` | `src/features/theming/services/liquid-interface.js` |
| `src/components/QuantumClock.tsx` | `src/features/theming/components/quantum-clock.tsx` |
| `src/components/dynamic-grid/Digital_Showcase_Screen.tsx` | `src/features/content-library/components/digital-showcase-screen.tsx` |
| `src/components/dynamic-grid/Executive_Article_Reader.tsx` | `src/features/reader/components/article-reader.tsx` |
| `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `src/features/content-library/components/library-dashboard.tsx` |
| `src/components/dynamic-grid/SuperVault_Executive_Panel.tsx` | `src/features/content-library/components/super-vault-panel.tsx` |
| `src/components/dynamic-grid/types.ts` | `src/features/content-library/types/library.ts` |
| `src/components/dynamic-grid/User_Wallet_And_Drawer.tsx` | `src/features/wallet/components/wallet-drawer.tsx` |
| `src/components/dynamic-grid/Vault_Explorer_Panel.tsx` | `src/features/content-library/components/vault-explorer-panel.tsx` |
| `src/config/legal-trust-charter.ts` | `src/features/security/config/legal-trust-charter.ts` |

### Engine

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/engine/AuthGate.js` | `src/features/authentication/services/auth-gate.js` |
| `src/engine/Emergency_Relocation.js` | `src/features/networking/services/emergency-relocation.js` |
| `src/engine/Hybrid_Auth_Router.ts` | `src/features/authentication/services/auth-router.ts` |
| `src/engine/LiveLangManager.js` | `src/features/localization/services/live-language-manager.js` |
| `src/engine/LocalGatewayRouter.js` | `src/features/networking/services/local-gateway-router.js` |
| `src/engine/SovereignIntelligence.ts` | `src/features/ai/services/sovereign-intelligence.ts` |
| `src/engine/SovereignSearch.js` | `src/features/search/services/search-index.ts` |
| `src/engine/Sovereign_Search_Brain.ts` | `src/features/search/services/search-ranking.ts` |
| `src/engine/SubdomainRouter.ts` | `src/features/networking/services/subdomain-router.ts` |

### Commerce operations

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/commerce-ops/Membership_Logic.js` | `src/features/authentication/services/membership-logic.js` |
| `src/lib/commerce-ops/offshore-setup-logic.ts` | `src/features/commerce/services/offshore-setup.ts` |
| `src/lib/commerce-ops/quota-manager.ts` | `src/features/platform/runtime/quota-manager.ts` |
| `src/lib/commerce-ops/saas-builder-core.ts` | `src/features/commerce/services/saas-builder.ts` |
| `src/lib/commerce-ops/shipping-optimizer.ts` | `src/features/commerce/services/shipping-optimizer.ts` |
| `src/lib/commerce-ops/supplier-blacklist.ts` | `src/features/commerce/services/supplier-blacklist.ts` |
| `src/lib/commerce-ops/trade-regulations.ts` | `src/features/commerce/services/trade-regulations.ts` |

### AI and language

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/core-ai/agent-constructor.ts` | `src/features/ai/services/agent-constructor.ts` |
| `src/lib/core-ai/Editorial_Humanization_Engine.ts` | `src/features/media/services/editorial-humanization-engine.ts` |
| `src/lib/core-ai/Live_AI_Execution_Engine.ts` | `src/features/ai/services/live-ai-execution-engine.ts` |
| `src/lib/core-ai/Localization.brain.ts` | `src/features/localization/services/localization-brain.ts` |
| `src/lib/core-ai/Neural_Pulse_Reader.ts` | `src/features/ai/services/neural-pulse-reader.ts` |
| `src/lib/core-ai/neural-core-injector.ts` | `src/features/ai/services/neural-core-injector.ts` |
| `src/lib/core-ai/Omega_Point_Logic.js` | `src/features/ai/services/omega-point-logic.js` |
| `src/lib/core-ai/Omni_Channel_Payload_Buffer.ts` | `src/features/ai/services/omni-channel-payload-buffer.ts` |
| `src/lib/core-ai/Socratic_Engine.ts` | `src/features/ai/services/socratic-engine.ts` |
| `src/lib/core-ai/Solomon_Architect.js` | `src/features/ai/services/solomon-architect.js` |
| `src/lib/core-ai/Sovereign_Master_Constitution_Brain.ts` | `src/features/ai/services/sovereign-master-constitution-brain.ts` |
| `src/lib/core-ai/VEXTONY_Final_Command.js` | `src/features/ai/services/final-command.js` |
| `src/lib/core-ai/vortex.brain.ts` | `src/features/ai/services/vortex-brain.ts` |

### Forensics

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/forensics/black-parser.ts` | `src/features/security/forensics/black-parser.ts` |
| `src/lib/forensics/deception-detector.ts` | `src/features/security/forensics/deception-detector.ts` |
| `src/lib/forensics/deep-scan-tool.ts` | `src/features/security/forensics/deep-scan-tool.ts` |
| `src/lib/forensics/digital-identity-shield.ts` | `src/features/security/forensics/digital-identity-shield.ts` |
| `src/lib/forensics/encrypted-commits.ts` | `src/features/security/forensics/encrypted-commits.ts` |
| `src/lib/forensics/encryption-core.ts` | `src/features/security/forensics/encryption-core.ts` |
| `src/lib/forensics/format-architect.ts` | `src/features/security/forensics/format-architect.ts` |
| `src/lib/forensics/propaganda-detector.ts` | `src/features/security/forensics/propaganda-detector.ts` |
| `src/lib/forensics/Truth_Verifier_V3.js` | `src/features/security/forensics/truth-verifier-v3.js` |

### Influence and marketing

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/influence/brainwave-sync.ts` | `src/features/marketing/influence/brainwave-sync.ts` |
| `src/lib/influence/engagement-ghost.ts` | `src/features/marketing/influence/engagement-ghost.ts` |
| `src/lib/influence/influence-grid.ts` | `src/features/marketing/influence/influence-grid.ts` |
| `src/lib/influence/mass-psychology-hack.ts` | `src/features/marketing/influence/mass-psychology-hack.ts` |
| `src/lib/influence/meditation-matrix.ts` | `src/features/marketing/influence/meditation-matrix.ts` |
| `src/lib/influence/mental-shield.ts` | `src/features/marketing/influence/mental-shield.ts` |
| `src/lib/influence/persuading-logic.ts` | `src/features/marketing/influence/persuading-logic.ts` |
| `src/lib/marketing-growth/auto-funnel-architect.ts` | `src/features/marketing/services/auto-funnel-architect.ts` |
| `src/lib/marketing-growth/Automation_Logic.ts` | `src/features/marketing/services/automation-logic.ts` |
| `src/lib/marketing-growth/direct-source-bot.ts` | `src/features/marketing/services/direct-source-bot.ts` |
| `src/lib/marketing-growth/fleet-commander.ts` | `src/features/marketing/services/fleet-commander.ts` |
| `src/lib/marketing-growth/ghost-marketer.ts` | `src/features/marketing/services/ghost-marketer.ts` |
| `src/lib/marketing-growth/Shadow_Crawl_Parasite.js` | `src/features/marketing/services/shadow-crawl-parasite.js` |
| `src/lib/marketing-growth/shadow-influencer-network.ts` | `src/features/marketing/services/shadow-influencer-network.ts` |
| `src/lib/marketing-growth/signal-distributor.ts` | `src/features/marketing/services/signal-distributor.ts` |
| `src/lib/marketing-growth/stealth-post-bot.ts` | `src/features/marketing/services/stealth-post-bot.ts` |

### Media/content

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/media-content/Divine_Stories.ts` | `src/features/media/services/divine-stories.ts` |
| `src/lib/media-content/image.engine.ts` | `src/features/media/services/image-engine.ts` |
| `src/lib/media-content/metadata-generator.ts` | `src/features/media/services/metadata-generator.ts` |
| `src/lib/media-content/Viral_Lab.js` | `src/features/media/services/viral-lab.js` |
| `src/lib/media-content/voice-cloner-shield.ts` | `src/features/media/services/voice-cloner-shield.ts` |
| `src/lib/media-content/YouTube_Omega_Script.ts` | `src/features/media/services/youtube-omega-script.ts` |

### Payments and wallet

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/monetization/adsense-sniper.ts` | `src/features/payments/services/adsense-manager.ts` |
| `src/lib/monetization/affiliate-funnel.ts` | `src/features/commerce/services/affiliate-funnel.ts` |
| `src/lib/monetization/banking-shariah-shield.ts` | `src/features/payments/services/banking-shariah-shield.ts` |
| `src/lib/monetization/crypto-signal-ai.ts` | `src/features/payments/services/crypto-signal-ai.ts` |
| `src/lib/monetization/decentralized-finance.ts` | `src/features/payments/services/decentralized-finance.ts` |
| `src/lib/monetization/dynamic-honeypot-trap.ts` | `src/features/security/services/dynamic-honeypot-trap.ts` |
| `src/lib/monetization/fiat-inflation-tracker.ts` | `src/features/payments/services/fiat-inflation-tracker.ts` |
| `src/lib/monetization/halal-trade-validator.ts` | `src/features/commerce/services/halal-trade-validator.ts` |
| `src/lib/monetization/price-controller.ts` | `src/features/payments/services/price-controller.ts` |
| `src/lib/monetization/pricing/pricing-catalog.config.ts` | `src/features/wallet/config/pricing-catalog.ts` |
| `src/lib/monetization/pricing/rollover-wallet.engine.ts` | `src/features/wallet/services/rollover-wallet.ts` |
| `src/lib/monetization/riba-detector.ts` | `src/features/payments/services/riba-detector.ts` |
| `src/lib/monetization/ShadowPay.js` | `src/features/payments/providers/shadow-pay.js` |
| `src/lib/monetization/StripeGateway.ts` | `src/features/payments/providers/stripe-gateway.ts` |
| `src/lib/monetization/Tax_Calculator.ts` | `src/features/payments/services/tax-calculator.ts` |
| `src/lib/monetization/WalletConnect.js` | `src/features/wallet/services/wallet-connect.js` |

### Network and runtime state

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/lib/network-proxy/API_Rotator.js` | `src/features/networking/services/api-rotator.js` |
| `src/lib/network-proxy/api_router_cache.ts` | `src/features/networking/services/api-router-cache.ts` |
| `src/lib/network-proxy/ghost-vpn-logic.ts` | `src/features/networking/services/ghost-vpn-logic.ts` |
| `src/lib/network-proxy/ip-masker.ts` | `src/features/networking/services/ip-masker.ts` |
| `src/lib/network-proxy/omega-sub-gateway.ts` | `src/features/networking/services/omega-sub-gateway.ts` |
| `src/lib/network-proxy/proxy-balancer.ts` | `src/features/networking/services/proxy-balancer.ts` |
| `src/lib/network-proxy/proxy-rotator.ts` | `src/features/networking/services/proxy-rotator.ts` |
| `src/lib/network-proxy/shadow-ingress.ts` | `src/features/networking/services/shadow-ingress.ts` |
| `src/lib/network-proxy/vercel-gatekeeper.ts` | `src/features/networking/services/vercel-gatekeeper.ts` |
| `src/lib/network-proxy/vortex-gatekeeper.ts` | `src/features/networking/services/vortex-gatekeeper.ts` |
| `src/lib/system-state/all-open-routes.ts` | `src/features/platform/runtime/open-routes.ts` |
| `src/lib/system-state/all-session-auth.ts` | `src/features/authentication/services/session-auth.ts` |
| `src/lib/system-state/all-system-logs.ts` | `src/features/platform/runtime/system-logs.ts` |
| `src/lib/system-state/all-vault-guard.ts` | `src/features/security/services/vault-guard.ts` |
| `src/lib/system-state/Device_Detector.js` | `src/features/platform/runtime/device-detector.js` |
| `src/lib/system-state/env.d.ts` | `src/features/platform/runtime/env.d.ts` |
| `src/lib/system-state/Global_State_Hydrator.ts` | `src/features/platform/runtime/global-state-hydrator.ts` |
| `src/lib/system-state/GPU_Scaler.js` | `src/features/platform/runtime/gpu-scaler.js` |
| `src/lib/system-state/immutable_ledger.ts` | `src/features/platform/storage/immutable-ledger.ts` |
| `src/lib/system-state/interlock-trigger.ts` | `src/features/security/services/interlock-trigger.ts` |
| `src/lib/system-state/MultiTenantDB.ts` | `src/features/platform/storage/multi-tenant-database.ts` |
| `src/lib/system-state/node-validator.ts` | `src/features/platform/runtime/node-validator.ts` |
| `src/lib/system-state/ops-payload.ts` | `src/features/platform/runtime/ops-payload.ts` |
| `src/lib/ui-bridge/button-matrix.ts` | `src/features/content-library/services/button-matrix.ts` |

### Security

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/security/brute-force-lock.ts` | `src/features/security/services/brute-force-lock.ts` |
| `src/security/ddos-mitigator.ts` | `src/features/security/services/ddos-mitigator.ts` |
| `src/security/defense-firewall.ts` | `src/features/security/services/defense-firewall.ts` |
| `src/security/Intrusion_Alert_System.js` | `src/features/security/services/intrusion-alert-system.js` |
| `src/security/JWT_Shield.ts` | `src/features/security/services/jwt-shield.ts` |
| `src/security/Kill_Switch_01.js` | `src/features/security/services/kill-switch.js` |
| `src/security/master_logic.ts` | `src/features/security/services/security-runtime.ts` |
| `src/security/Payment_Security_Shield.ts` | `src/features/security/services/payment-security-shield.ts` |
| `src/security/Quantum_Resistant_Encryption.ts` | `src/features/security/services/quantum-resistant-encryption.ts` |
| `src/security/Quantum_Vault_Lock.ts` | `src/features/security/services/quantum-vault-lock.ts` |
| `src/security/Rate_Limiter_Interceptor.ts` | `src/features/security/services/rate-limiter.ts` |
| `src/security/Self_Destruct_Timers.ts` | `src/features/security/services/self-destruct-timers.ts` |
| `src/security/Spam_Immunity_Backup.ts` | `src/features/security/services/spam-immunity-backup.ts` |
| `src/security/threat-analyzer.ts` | `src/features/security/services/threat-analyzer.ts` |
| `src/security/Zero_Trust_Sentinel.ts` | `src/features/security/services/zero-trust-sentinel.ts` |
| `src/security/ZKP_Core.ts` | `src/features/security/services/zkp-core.ts` |

### Super-vault data

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/super_vault/aerospace_space_free.ts` | `src/features/content-library/data/super-vault/aerospace-space-free.ts` |
| `src/super_vault/agriculture_free.ts` | `src/features/content-library/data/super-vault/agriculture-free.ts` |
| `src/super_vault/bio_neuro_tech_free.ts` | `src/features/content-library/data/super-vault/bio-neuro-tech-free.ts` |
| `src/super_vault/bio_neuro_tech_paid.ts` | `src/features/content-library/data/super-vault/bio-neuro-tech-paid.ts` |
| `src/super_vault/education_research_free.ts` | `src/features/content-library/data/super-vault/education-research-free.ts` |
| `src/super_vault/education_research_paid.ts` | `src/features/content-library/data/super-vault/education-research-paid.ts` |
| `src/super_vault/energy_power_free.ts` | `src/features/content-library/data/super-vault/energy-power-free.ts` |
| `src/super_vault/finance_banking_free.ts` | `src/features/content-library/data/super-vault/finance-banking-free.ts` |
| `src/super_vault/finance_banking_paid.ts` | `src/features/content-library/data/super-vault/finance-banking-paid.ts` |
| `src/super_vault/government_defense_free.ts` | `src/features/content-library/data/super-vault/government-defense-free.ts` |
| `src/super_vault/healthcare_free.ts` | `src/features/content-library/data/super-vault/healthcare-free.ts` |
| `src/super_vault/healthcare_paid.ts` | `src/features/content-library/data/super-vault/healthcare-paid.ts` |
| `src/super_vault/it_ai_software_free.ts` | `src/features/content-library/data/super-vault/it-ai-software-free.ts` |
| `src/super_vault/it_ai_software_paid.ts` | `src/features/content-library/data/super-vault/it-ai-software-paid.ts` |
| `src/super_vault/legal_justice_free.ts` | `src/features/content-library/data/super-vault/legal-justice-free.ts` |
| `src/super_vault/legal_justice_paid.ts` | `src/features/content-library/data/super-vault/legal-justice-paid.ts` |
| `src/super_vault/manufacturing_heavy_free.ts` | `src/features/content-library/data/super-vault/manufacturing-heavy-free.ts` |
| `src/super_vault/media_arts_free.ts` | `src/features/content-library/data/super-vault/media-arts-free.ts` |
| `src/super_vault/quantum_web4_free.ts` | `src/features/content-library/data/super-vault/quantum-web4-free.ts` |
| `src/super_vault/quantum_web4_paid.ts` | `src/features/content-library/data/super-vault/quantum-web4-paid.ts` |
| `src/super_vault/real_estate_free.ts` | `src/features/content-library/data/super-vault/real-estate-free.ts` |
| `src/super_vault/real_estate_paid.ts` | `src/features/content-library/data/super-vault/real-estate-paid.ts` |
| `src/super_vault/synthetic_assets_free.ts` | `src/features/content-library/data/super-vault/synthetic-assets-free.ts` |
| `src/super_vault/synthetic_assets_paid.ts` | `src/features/content-library/data/super-vault/synthetic-assets-paid.ts` |
| `src/super_vault/transport_tourism_free.ts` | `src/features/content-library/data/super-vault/transport-tourism-free.ts` |
| `src/super_vault/wholesale_retail_free.ts` | `src/features/content-library/data/super-vault/wholesale-retail-free.ts` |
| `src/super_vault/wholesale_retail_paid.ts` | `src/features/content-library/data/super-vault/wholesale-retail-paid.ts` |

### Vault data

| পুরোনো path | প্রস্তাবিত path |
|---|---|
| `src/vault/academy-inventory.ts` | `src/features/content-library/data/vault/academy-inventory.ts` |
| `src/vault/ai-agents-inventory.ts` | `src/features/content-library/data/vault/ai-agents-inventory.ts` |
| `src/vault/arbitrage-weapons.ts` | `src/features/content-library/data/vault/arbitrage-weapons.ts` |
| `src/vault/armory-inventory.ts` | `src/features/content-library/data/vault/armory-inventory.ts` |
| `src/vault/astral-gate-pillars.ts` | `src/features/content-library/data/vault/astral-gate-pillars.ts` |
| `src/vault/citizen-hall.ts` | `src/features/content-library/data/vault/citizen-hall.ts` |
| `src/vault/dashboard-inventory.ts` | `src/features/content-library/data/vault/dashboard-inventory.ts` |
| `src/vault/ecoserve-inventory.ts` | `src/features/content-library/data/vault/ecoserve-inventory.ts` |
| `src/vault/future-lab-inventory.ts` | `src/features/content-library/data/vault/future-lab-inventory.ts` |
| `src/vault/genesis-inventory.ts` | `src/features/content-library/data/vault/genesis-inventory.ts` |
| `src/vault/networking-inventory.ts` | `src/features/content-library/data/vault/networking-inventory.ts` |
| `src/vault/olympus-pillars.ts` | `src/features/content-library/data/vault/olympus-pillars.ts` |
| `src/vault/omega-archive-pillars.ts` | `src/features/content-library/data/vault/omega-archive-pillars.ts` |
| `src/vault/os-core-inventory.ts` | `src/features/content-library/data/vault/os-core-inventory.ts` |
| `src/vault/pulse-inventory.ts` | `src/features/content-library/data/vault/pulse-inventory.ts` |
| `src/vault/royal-vault.ts` | `src/features/content-library/data/vault/royal-vault.ts` |
| `src/vault/solvex-inventory.ts` | `src/features/content-library/data/vault/solvex-inventory.ts` |
| `src/vault/sovereign-law-pillars.ts` | `src/features/content-library/data/vault/sovereign-law-pillars.ts` |
| `src/vault/tech-skills-inventory.ts` | `src/features/content-library/data/vault/tech-skills-inventory.ts` |
| `src/vault/truth-invader-pillars.ts` | `src/features/content-library/data/vault/truth-invader-pillars.ts` |
| `src/vault/universe-pillars.ts` | `src/features/content-library/data/vault/universe-pillars.ts` |
| `src/vault/veritas-inventory.ts` | `src/features/content-library/data/vault/veritas-inventory.ts` |
| `src/vault/vortex-inventory.ts` | `src/features/content-library/data/vault/vortex-inventory.ts` |

## Change safety

প্রস্তাবিত destination-গুলো architectural grouping; Phase 2-তে প্রতিটি domain আলাদা batch-এ সরিয়ে ওই domain-এর build/type-check ফল যাচাই করতে হবে। Import graph-এর বর্তমান `@/` এবং relative import-গুলো নতুন path অনুযায়ী বদলাবে। Domain mapping নিয়ে আপনার অনুমোদনের আগে কোনো move, rename, delete বা code cleanup হবে না।
