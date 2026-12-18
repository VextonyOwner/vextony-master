# Source file map

এই তালিকা `src/`-এর ১৮৬টি ফাইলের। “ব্যবহার” বলতে ফাইলের বর্তমান কোডে দেখা কাজ বোঝানো হয়েছে; নাম বা বড় শিরোনামের দাবি নয়। “Import করে” কলামে project-local dependency-র পাশাপাশি ব্যবহৃত package-ও দেখানো হয়েছে। `—` মানে static import পাওয়া যায়নি।

## Next.js routes and shared UI

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/app/api/cron/route.ts` | cron API-তে quota-সংক্রান্ত কাজ চালায় এবং JSON response দেয়। | Next.js route entrypoint | `next/server`, `src/lib/commerce-ops/quota-manager.ts` |
| `src/app/api/search/route.ts` | search API request যাচাই করে search engine ও quota manager চালায়। | Next.js route entrypoint | `next/server`, `src/engine/SovereignSearch.js`, `src/engine/Sovereign_Search_Brain.ts`, `src/lib/commerce-ops/quota-manager.ts` |
| `src/app/layout.tsx` | root HTML layout, metadata ও viewport নির্ধারণ করে। | Next.js layout entrypoint | `react`, `next` |
| `src/app/page.tsx` | homepage metadata দিয়ে মূল grid component দেখায়। | Next.js page entrypoint | `react`, `next`, `src/components/Dynamic_Button_Grid.tsx` |
| `src/middleware.ts` | host/referrer দেখে routing metadata হিসেবে response headers সেট করে। | Next.js middleware entrypoint | `next/server` |
| `src/components/AmbientAudioEngine.js` | Web Audio API দিয়ে ambient sound/chime চালানোর client-side helper। | — | — |
| `src/components/DynamicFeed.tsx` | React component হিসেবে dynamic feed items render করে। | — | `react` |
| `src/components/Dynamic_Button_Grid.tsx` | homepage-এর grid wrapper; master grid orchestrator render করে। | `src/app/page.tsx` | `react`, `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` |
| `src/components/Holographic_Engine.ts` | pointer/viewport interaction-এর জন্য holographic visual transform/state helper। | — | — |
| `src/components/HybridCheckout.tsx` | checkout UI ও settlement-result type/flow-এর component। | — | `react` |
| `src/components/LiquidInterface.js` | pointer-driven liquid visual interaction helper। | — | — |
| `src/components/QuantumClock.tsx` | React-এ সময় দেখানো clock component। | — | `react` |
| `src/components/dynamic-grid/Digital_Showcase_Screen.tsx` | slide-ভিত্তিক digital showcase; autoplay, pause ও placement UI সামলায়। | `src/components/dynamic-grid/Executive_Article_Reader.tsx`, `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `react`, `./types.ts` |
| `src/components/dynamic-grid/Executive_Article_Reader.tsx` | article পড়ার modal/view; preview, theme এবং reading controls দেখায়। | `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `react`, `./types.ts`, `./Digital_Showcase_Screen.tsx` |
| `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | library UI-এর state ও child panels একত্রে পরিচালনা করে। | `src/components/Dynamic_Button_Grid.tsx` | `react`, `./types.ts`, `./Digital_Showcase_Screen.tsx`, `./Vault_Explorer_Panel.tsx`, `./SuperVault_Executive_Panel.tsx`, `./Executive_Article_Reader.tsx`, `./User_Wallet_And_Drawer.tsx` |
| `src/components/dynamic-grid/SuperVault_Executive_Panel.tsx` | premium/super-vault item-এর তালিকা ও নির্বাচন UI দেখায়। | `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `react`, `./types.ts` |
| `src/components/dynamic-grid/types.ts` | dynamic grid, article, vault item, access tier ও reader theme-এর shared types। | ছয়টি `dynamic-grid` component | — |
| `src/components/dynamic-grid/User_Wallet_And_Drawer.tsx` | wallet drawer ও package/unlock UI দেখায়। | `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `react`, `./types.ts` |
| `src/components/dynamic-grid/Vault_Explorer_Panel.tsx` | vault item browse, filter ও selection UI দেখায়। | `src/components/dynamic-grid/Master_Grid_Orchestrator.tsx` | `react`, `./types.ts` |
| `src/config/legal-trust-charter.ts` | legal/trust clause-এর typed static registry। | — | — |

## Engine

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/engine/AuthGate.js` | token ও ZKP result দিয়ে ingress authorization ফল তৈরি করে। | — | `src/security/JWT_Shield.ts`, `src/security/ZKP_Core.ts` |
| `src/engine/Emergency_Relocation.js` | primary/secondary region configuration দেখে relocation decision object দেয়। | — | — |
| `src/engine/Hybrid_Auth_Router.ts` | button/tier input থেকে tenant routing manifest বানায়। | — | — |
| `src/engine/LiveLangManager.js` | locale/language selection ও language state পরিচালনা করে। | — | — |
| `src/engine/LocalGatewayRouter.js` | region/payment method অনুযায়ী local gateway selection করে। | — | — |
| `src/engine/SovereignIntelligence.ts` | button registry, text filter ও command authorization-এর in-memory engine। | — | — |
| `src/engine/SovereignSearch.js` | search input থেকে searchable result/index তৈরি করে। | `src/app/api/search/route.ts` | — |
| `src/engine/Sovereign_Search_Brain.ts` | search result-এর query/context scoring বা ranking করে। | `src/app/api/search/route.ts` | — |
| `src/engine/SubdomainRouter.ts` | host/subdomain input থেকে routing report তৈরি করে। | — | — |

## Commerce operations

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/commerce-ops/Membership_Logic.js` | membership/session-সংক্রান্ত একাধিক helper এবং membership profile export করে। | — | `src/lib/monetization/price-controller.ts` |
| `src/lib/commerce-ops/offshore-setup-logic.ts` | input থেকে offshore setup resolution/response তৈরি করে। | — | — |
| `src/lib/commerce-ops/quota-manager.ts` | API quota ব্যবহার যাচাই ও audit result তৈরি করে। | `src/app/api/cron/route.ts`, `src/app/api/search/route.ts` | — |
| `src/lib/commerce-ops/saas-builder-core.ts` | input string escape করে SaaS-format envelope ও কিছু metrics তৈরি করে। | — | — |
| `src/lib/commerce-ops/shipping-optimizer.ts` | input string escape করে shipping-format envelope ও কিছু metrics তৈরি করে। | — | — |
| `src/lib/commerce-ops/supplier-blacklist.ts` | supplier payload থেকে blacklist/eviction verdict তৈরি করে। | — | — |
| `src/lib/commerce-ops/trade-regulations.ts` | trade input থেকে regulation resolution envelope তৈরি করে। | — | — |

## AI and language

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/core-ai/agent-constructor.ts` | agent blueprint ও spawn verdict তৈরি করে। | — | — |
| `src/lib/core-ai/Editorial_Humanization_Engine.ts` | text/style profile ও humanization audit metrics তৈরি করে। | — | — |
| `src/lib/core-ai/Live_AI_Execution_Engine.ts` | provider-backed article execution, response/citation types ও result processing। | — | `crypto`, `./Sovereign_Master_Constitution_Brain.ts` |
| `src/lib/core-ai/Localization.brain.ts` | platform/language routing directive ও language-pack state দেয়। | — | — |
| `src/lib/core-ai/Neural_Pulse_Reader.ts` | event-emitter-ভিত্তিক pulse/intent registry ও reader। | — | `events` |
| `src/lib/core-ai/neural-core-injector.ts` | neural stream input থেকে injector verdict তৈরি করে। | — | — |
| `src/lib/core-ai/Omega_Point_Logic.js` | event-emitter-ভিত্তিক logic module; CommonJS exports নেই। | — | `events` |
| `src/lib/core-ai/Omni_Channel_Payload_Buffer.ts` | event-emitter queue/buffer, payload hashing ও buffer metrics। | — | `events`, `crypto`, `./Sovereign_Master_Constitution_Brain.ts` |
| `src/lib/core-ai/Socratic_Engine.ts` | event-emitter-ভিত্তিক dialogue response/state তৈরি করে। | — | `events` |
| `src/lib/core-ai/Solomon_Architect.js` | event-emitter-ভিত্তিক architect module; CommonJS exports নেই। | — | `events` |
| `src/lib/core-ai/Sovereign_Master_Constitution_Brain.ts` | event-emitter/crypto-ভিত্তিক constitution analysis ও verdict types/logic। | `src/lib/core-ai/Live_AI_Execution_Engine.ts`, `src/lib/core-ai/Omni_Channel_Payload_Buffer.ts` | `events`, `crypto` |
| `src/lib/core-ai/VEXTONY_Final_Command.js` | event-emitter/crypto-ভিত্তিক command module; CommonJS exports নেই। | — | `events`, `crypto` |
| `src/lib/core-ai/vortex.brain.ts` | Vortex data payload গ্রহণ করে brain result তৈরি করে। | `src/lib/monetization/Tax_Calculator.ts` | — |

## Forensics

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/forensics/black-parser.ts` | event-emitter/crypto-ভিত্তিক text parsing ও sanitization trace। | — | `events`, `crypto` |
| `src/lib/forensics/deception-detector.ts` | input metrics থেকে deception verdict তৈরি করে। | — | — |
| `src/lib/forensics/deep-scan-tool.ts` | biometric telemetry input থেকে deep-scan verdict তৈরি করে। | — | — |
| `src/lib/forensics/digital-identity-shield.ts` | identity payload থেকে identity shield verdict তৈরি করে। | — | — |
| `src/lib/forensics/encrypted-commits.ts` | transaction commit input যাচাই করে envelope তৈরি করে। | — | — |
| `src/lib/forensics/encryption-core.ts` | input থেকে signature/encryption-style payload তৈরি করে। | — | — |
| `src/lib/forensics/format-architect.ts` | data-format payload থেকে format resolution envelope তৈরি করে। | — | — |
| `src/lib/forensics/propaganda-detector.ts` | text metadata থেকে propaganda verdict তৈরি করে। | — | — |
| `src/lib/forensics/Truth_Verifier_V3.js` | CommonJS event/crypto-ভিত্তিক verifier module; exports নেই। | — | `events`, `crypto` |

## Influence and marketing

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/influence/brainwave-sync.ts` | interaction input থেকে sync verdict তৈরি করে। | — | — |
| `src/lib/influence/engagement-ghost.ts` | traffic metrics থেকে robots/engagement report তৈরি করে। | — | — |
| `src/lib/influence/influence-grid.ts` | influence node input থেকে grid resolution তৈরি করে। | — | — |
| `src/lib/influence/mass-psychology-hack.ts` | cognitive behavior input থেকে psychographic verdict তৈরি করে। | — | — |
| `src/lib/influence/meditation-matrix.ts` | meditation node input থেকে matrix resolution তৈরি করে। | — | — |
| `src/lib/influence/mental-shield.ts` | paid-zone render context থেকে protection verdict তৈরি করে। | — | — |
| `src/lib/influence/persuading-logic.ts` | regional influence input থেকে persuasion verdict তৈরি করে। | — | — |
| `src/lib/marketing-growth/auto-funnel-architect.ts` | funnel step input থেকে funnel verdict তৈরি করে। | — | — |
| `src/lib/marketing-growth/Automation_Logic.ts` | background automation task report/state তৈরি করে। | — | — |
| `src/lib/marketing-growth/direct-source-bot.ts` | supplier inventory input থেকে fulfillment envelope তৈরি করে। | — | — |
| `src/lib/marketing-growth/fleet-commander.ts` | fleet cluster input থেকে commander verdict তৈরি করে। | — | — |
| `src/lib/marketing-growth/ghost-marketer.ts` | campaign blueprint থেকে campaign verdict তৈরি করে। | — | — |
| `src/lib/marketing-growth/Shadow_Crawl_Parasite.js` | CommonJS event/crypto-ভিত্তিক crawler module; exports নেই। | — | `events`, `crypto` |
| `src/lib/marketing-growth/shadow-influencer-network.ts` | network traffic metrics থেকে network verdict তৈরি করে। | — | — |
| `src/lib/marketing-growth/signal-distributor.ts` | signal input থেকে dispatch verdict তৈরি করে। | — | — |
| `src/lib/marketing-growth/stealth-post-bot.ts` | post input থেকে post envelope তৈরি করে। | — | — |

## Media and content generation

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/media-content/Divine_Stories.ts` | event-emitter-ভিত্তিক narrative payload ও trace state। | — | `events` |
| `src/lib/media-content/image.engine.ts` | image/canvas specification থেকে response frame তৈরি করে। | — | — |
| `src/lib/media-content/metadata-generator.ts` | canonical/Open Graph/platform metadata manifest তৈরি করে। | — | — |
| `src/lib/media-content/Viral_Lab.js` | viral-content helper instance export করে। | — | — |
| `src/lib/media-content/voice-cloner-shield.ts` | audio input metadata থেকে voice shield verdict তৈরি করে। | — | — |
| `src/lib/media-content/YouTube_Omega_Script.ts` | YouTube/video pipeline manifest ও core engine। | — | — |

## Payments and wallet

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/monetization/adsense-sniper.ts` | ad-slot configuration থেকে ad verdict তৈরি করে। | — | — |
| `src/lib/monetization/affiliate-funnel.ts` | affiliate product input থেকে funnel response তৈরি করে। | — | — |
| `src/lib/monetization/banking-shariah-shield.ts` | banking ledger input থেকে banking verdict তৈরি করে। | — | — |
| `src/lib/monetization/crypto-signal-ai.ts` | market metrics থেকে signal verdict তৈরি করে। | — | — |
| `src/lib/monetization/decentralized-finance.ts` | DeFi ledger input থেকে resolution envelope তৈরি করে। | — | — |
| `src/lib/monetization/dynamic-honeypot-trap.ts` | honeypot sensor input থেকে eviction verdict তৈরি করে। | — | — |
| `src/lib/monetization/fiat-inflation-tracker.ts` | inflation input থেকে tracker resolution তৈরি করে। | — | — |
| `src/lib/monetization/halal-trade-validator.ts` | trade input থেকে halal validation result তৈরি করে। | — | — |
| `src/lib/monetization/price-controller.ts` | subscription tier ও package/geo-pricing resolution; imported by membership logic। | `src/lib/commerce-ops/Membership_Logic.js` | `crypto`, `src/lib/monetization/pricing/pricing-catalog.config.ts`, `src/lib/monetization/pricing/rollover-wallet.engine.ts` |
| `src/lib/monetization/pricing/pricing-catalog.config.ts` | wallet package ও catalog asset configuration। | `src/lib/monetization/price-controller.ts`, `src/lib/monetization/pricing/rollover-wallet.engine.ts` | — |
| `src/lib/monetization/pricing/rollover-wallet.engine.ts` | wallet credit state, ledger entry ও unlock outcome পরিচালনা করে। | `src/lib/monetization/price-controller.ts` | `./pricing-catalog.config.ts` |
| `src/lib/monetization/riba-detector.ts` | transaction input থেকে riba detector verdict তৈরি করে। | — | — |
| `src/lib/monetization/ShadowPay.js` | ShadowPay engine instance export করে। | — | — |
| `src/lib/monetization/StripeGateway.ts` | Stripe transaction payload ও gateway result/engine। | — | — |
| `src/lib/monetization/Tax_Calculator.ts` | tax calculation input/process-এ Vortex brain ব্যবহার করে। | — | `src/lib/core-ai/vortex.brain.ts` |
| `src/lib/monetization/WalletConnect.js` | WalletConnect engine instance export করে। | — | — |

## Network and runtime state

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/lib/network-proxy/API_Rotator.js` | API rotation helper instance export করে। | — | — |
| `src/lib/network-proxy/api_router_cache.ts` | event-emitter-ভিত্তিক API router cache/metrics registry। | — | `events` |
| `src/lib/network-proxy/ghost-vpn-logic.ts` | device/network signature থেকে fraud verdict তৈরি করে। | — | — |
| `src/lib/network-proxy/ip-masker.ts` | IP/identity input থেকে masked identity payload তৈরি করে। | — | — |
| `src/lib/network-proxy/omega-sub-gateway.ts` | gateway configuration থেকে routing resolution envelope তৈরি করে। | — | — |
| `src/lib/network-proxy/proxy-balancer.ts` | proxy input থেকে balancing resolution envelope তৈরি করে। | — | — |
| `src/lib/network-proxy/proxy-rotator.ts` | proxy node input থেকে rotation response তৈরি করে। | — | — |
| `src/lib/network-proxy/shadow-ingress.ts` | ingress network payload যাচাই করে validation envelope তৈরি করে। | — | — |
| `src/lib/network-proxy/vercel-gatekeeper.ts` | event-emitter-ভিত্তিক WAF/gatekeeper incident state। | — | `events` |
| `src/lib/network-proxy/vortex-gatekeeper.ts` | event-emitter-ভিত্তিক stream filtering/state। | — | `events` |
| `src/lib/system-state/all-open-routes.ts` | event-emitter-ভিত্তিক public route registry/access log। | — | `events` |
| `src/lib/system-state/all-session-auth.ts` | event-emitter/crypto-ভিত্তিক session auth registry ও fingerprint। | — | `events`, `crypto` |
| `src/lib/system-state/all-system-logs.ts` | event-emitter-ভিত্তিক logs ও operational metrics। | — | `events` |
| `src/lib/system-state/all-vault-guard.ts` | event-emitter-ভিত্তিক vault access registry/violation log। | — | `events` |
| `src/lib/system-state/Device_Detector.js` | hardware/device profile helper instance export করে। | — | — |
| `src/lib/system-state/env.d.ts` | Next.js ambient type references ও project declarations। | TypeScript compiler | `next` type declarations |
| `src/lib/system-state/Global_State_Hydrator.ts` | UI/global hydration payload তৈরি ও synchronize করে। | — | — |
| `src/lib/system-state/GPU_Scaler.js` | GPU/frame performance helper instance export করে। | — | — |
| `src/lib/system-state/immutable_ledger.ts` | event-emitter/crypto-ভিত্তিক immutable ledger entries/state। | — | `events`, `crypto` |
| `src/lib/system-state/interlock-trigger.ts` | interlock input থেকে trigger verdict তৈরি করে। | — | — |
| `src/lib/system-state/MultiTenantDB.ts` | `pg` Pool ব্যবহার করে tenant database controller। | — | `pg` |
| `src/lib/system-state/node-validator.ts` | Node heap usage-কে একটি threshold-এর সঙ্গে তুলনা করে report দেয়। | — | — |
| `src/lib/system-state/ops-payload.ts` | ops input থেকে payload resolution envelope তৈরি করে। | — | — |
| `src/lib/ui-bridge/button-matrix.ts` | button matrix input থেকে resolution envelope তৈরি করে। | — | — |

## Security

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/security/brute-force-lock.ts` | failed-attempt count থেকে lockout report তৈরি করে। | — | — |
| `src/security/ddos-mitigator.ts` | traffic input থেকে mitigation status/report তৈরি করে। | — | — |
| `src/security/defense-firewall.ts` | payload scan result ও firewall singleton দেয়। | — | — |
| `src/security/Intrusion_Alert_System.js` | intrusion alert controller instance export করে। | — | — |
| `src/security/JWT_Shield.ts` | JWT-like token validation result তৈরি করে। | `src/engine/AuthGate.js` | — |
| `src/security/Kill_Switch_01.js` | kill-switch state থেকে system authorization result দেয়। | — | — |
| `src/security/master_logic.ts` | app/runtime state থেকে system status matrix তৈরি করে। | — | — |
| `src/security/Payment_Security_Shield.ts` | payment risk input থেকে payment shield manifest তৈরি করে। | — | — |
| `src/security/Quantum_Resistant_Encryption.ts` | input-ভিত্তিক encryption-style output/metrics তৈরি করে। | — | — |
| `src/security/Quantum_Vault_Lock.ts` | vault data থেকে lock manifest/hash তৈরি করে। | — | — |
| `src/security/Rate_Limiter_Interceptor.ts` | request history থেকে rate-limit report তৈরি করে। | — | — |
| `src/security/Self_Destruct_Timers.ts` | session timer input থেকে self-destruct report তৈরি করে। | — | — |
| `src/security/Spam_Immunity_Backup.ts` | spam input থেকে immunity report তৈরি করে। | — | — |
| `src/security/threat-analyzer.ts` | threat input/metrics থেকে score ও quarantine flag তৈরি করে। | — | — |
| `src/security/Zero_Trust_Sentinel.ts` | session input থেকে sentinel audit report তৈরি করে। | — | — |
| `src/security/ZKP_Core.ts` | proof input থেকে ZKP-style verification manifest তৈরি করে। | `src/engine/AuthGate.js` | — |

## Content-library data

| ফাইল | বর্তমান কাজ | কে import করে | Import করে |
|---|---|---|---|
| `src/super_vault/aerospace_space_free.ts` | aerospace/space free-sector metadata ও content directives। | — | — |
| `src/super_vault/agriculture_free.ts` | agriculture free-sector metadata ও content directives। | — | — |
| `src/super_vault/bio_neuro_tech_free.ts` | bio/neuro technology free-sector metadata ও directives। | — | — |
| `src/super_vault/bio_neuro_tech_paid.ts` | bio/neuro technology paid-sector metadata and access directives. | — | — |
| `src/super_vault/education_research_free.ts` | education/research free-sector metadata ও directives। | — | — |
| `src/super_vault/education_research_paid.ts` | education/research paid-sector metadata ও access directives। | — | — |
| `src/super_vault/energy_power_free.ts` | energy/power free-sector metadata ও directives। | — | — |
| `src/super_vault/finance_banking_free.ts` | finance/banking free-sector metadata ও directives। | — | — |
| `src/super_vault/finance_banking_paid.ts` | finance/banking paid-sector metadata ও access directives। | — | — |
| `src/super_vault/government_defense_free.ts` | government/defense free-sector metadata ও directives। | — | — |
| `src/super_vault/healthcare_free.ts` | healthcare free-sector metadata ও directives। | — | — |
| `src/super_vault/healthcare_paid.ts` | healthcare paid-sector metadata ও access directives। | — | — |
| `src/super_vault/it_ai_software_free.ts` | IT/AI/software free-sector metadata ও directives। | — | — |
| `src/super_vault/it_ai_software_paid.ts` | IT/AI/software paid-sector metadata ও access directives। | — | — |
| `src/super_vault/legal_justice_free.ts` | legal/justice free-sector metadata ও directives। | — | — |
| `src/super_vault/legal_justice_paid.ts` | legal/justice paid-sector metadata ও access directives। | — | — |
| `src/super_vault/manufacturing_heavy_free.ts` | manufacturing free-sector metadata ও directives। | — | — |
| `src/super_vault/media_arts_free.ts` | media/arts free-sector metadata ও directives। | — | — |
| `src/super_vault/quantum_web4_free.ts` | quantum/Web4 free-sector metadata ও directives। | — | — |
| `src/super_vault/quantum_web4_paid.ts` | quantum/Web4 paid-sector metadata ও access directives। | — | — |
| `src/super_vault/real_estate_free.ts` | real-estate free-sector metadata ও directives। | — | — |
| `src/super_vault/real_estate_paid.ts` | real-estate paid-sector metadata ও access directives। | — | — |
| `src/super_vault/synthetic_assets_free.ts` | synthetic-assets free-sector metadata ও directives। | — | — |
| `src/super_vault/synthetic_assets_paid.ts` | synthetic-assets paid-sector metadata ও access directives। | — | — |
| `src/super_vault/transport_tourism_free.ts` | transport/tourism free-sector metadata ও directives। | — | — |
| `src/super_vault/wholesale_retail_free.ts` | wholesale/retail free-sector metadata ও directives। | — | — |
| `src/super_vault/wholesale_retail_paid.ts` | wholesale/retail paid-sector metadata ও access directives। | — | — |
| `src/vault/academy-inventory.ts` | academy product/topic catalog data। | — | — |
| `src/vault/ai-agents-inventory.ts` | AI agent product/catalog data। | — | — |
| `src/vault/arbitrage-weapons.ts` | arbitrage/commerce concept registry data। | — | — |
| `src/vault/armory-inventory.ts` | armory product/catalog data। | — | — |
| `src/vault/astral-gate-pillars.ts` | Astral Gate topic/pillar data। | — | — |
| `src/vault/citizen-hall.ts` | Citizen Hall free-library pillar data। | — | — |
| `src/vault/dashboard-inventory.ts` | dashboard product/catalog data। | — | — |
| `src/vault/ecoserve-inventory.ts` | EcoServe product/catalog data। | — | — |
| `src/vault/future-lab-inventory.ts` | Future Lab product/catalog data। | — | — |
| `src/vault/genesis-inventory.ts` | Genesis product/catalog data। | — | — |
| `src/vault/networking-inventory.ts` | networking product/catalog data। | — | — |
| `src/vault/olympus-pillars.ts` | Olympus topic/pillar data। | — | — |
| `src/vault/omega-archive-pillars.ts` | Omega Archive topic/pillar data। | — | — |
| `src/vault/os-core-inventory.ts` | OS Core product/catalog data। | — | — |
| `src/vault/pulse-inventory.ts` | Pulse product/catalog data। | — | — |
| `src/vault/royal-vault.ts` | Royal Vault premium knowledge pillar data। | — | — |
| `src/vault/solvex-inventory.ts` | Solvex product/catalog data। | — | — |
| `src/vault/sovereign-law-pillars.ts` | Sovereign Law topic/pillar data। | — | — |
| `src/vault/tech-skills-inventory.ts` | tech skills product/catalog data। | — | — |
| `src/vault/truth-invader-pillars.ts` | Truth Invader topic/pillar data। | — | — |
| `src/vault/universe-pillars.ts` | Universe topic/pillar data। | — | — |
| `src/vault/veritas-inventory.ts` | Veritas product/catalog data। | — | — |
| `src/vault/vortex-inventory.ts` | Vortex video-course/product catalog data। | — | — |

## Import-graph caveat

এই map static import/export declaration দেখে তৈরি। Runtime `require`, computed/dynamic imports, config-driven loading, external consumers এবং Next.js-এর special discovery rules আলাদা করে নিশ্চিত করা হয়নি। তাই `—` মানে “static import পাওয়া যায়নি”; ফাইলটি নিশ্চিতভাবে অপ্রয়োজনীয়—এমন সিদ্ধান্ত নয়।
