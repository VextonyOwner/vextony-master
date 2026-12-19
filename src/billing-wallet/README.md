# `src/billing-wallet/`

## Responsibility

- English: Wallet balances, payments, billing, and promotions.
- বাংলা: ওয়ালেট ব্যালেন্স, পেমেন্ট, বিলিং ও প্রমোশন।

## Planned files

- `src/billing-wallet/billing/decentralized-finance-audit.ts` — implemented source present; #244
- `src/billing-wallet/billing/fiat-inflation-tracker.ts` — implemented source present; #245
- `src/billing-wallet/billing/finance-ledger.ts` — planned; implementation not created; #235, #236, #237, #238, #239, #240
- `src/billing-wallet/billing/global-tax-calculator.js` — implemented source present at `src/billing-wallet/billing/global-tax-calculator.ts`; #242
- `src/billing-wallet/billing/halal-trade-validator.ts` — implemented source present; #246
- `src/billing-wallet/billing/index.ts` — planned; implementation not created
- `src/billing-wallet/billing/plan-subscriptions.ts` — implemented source present; #232, #233, #234
- `src/billing-wallet/billing/pricing-catalog-config.ts` — implemented source present; #241
- `src/billing-wallet/billing/riba-detector-engine.ts` — implemented source present; #247
- `src/billing-wallet/billing/shariah-banking-shield.ts` — implemented source present; #243
- `src/billing-wallet/index.ts` — planned; implementation not created
- `src/billing-wallet/payments/hybrid-checkout-modal.tsx` — planned; implementation not created; #229
- `src/billing-wallet/payments/index.ts` — implemented source present
- `src/billing-wallet/payments/payment-security-shield.ts` — implemented source present; #712
- `src/billing-wallet/payments/privacy-payment-gateway.js` — implemented source present; #231
- `src/billing-wallet/payments/refund-processor.ts` — planned; implementation not created; #228
- `src/billing-wallet/payments/stripe-payment-gateway.ts` — implemented source present; #230
- `src/billing-wallet/payments/verified-checkout.ts` — implemented source present at `src/billing-wallet/payments/verified-checkout.tsx`; #220, #221, #222, #223, #224, #225, #226, #227
- `src/billing-wallet/promotions/index.ts` — planned; implementation not created
- `src/billing-wallet/promotions/pricing-coupons.ts` — planned; implementation not created; #248, #249, #250, #251, #252, #253
- `src/billing-wallet/promotions/regional-price-controller.ts` — planned; implementation not created; #254
- `src/billing-wallet/wallet/index.ts` — planned; implementation not created
- `src/billing-wallet/wallet/rollover-wallet-engine.ts` — implemented source present; #218
- `src/billing-wallet/wallet/user-wallet-drawer.tsx` — planned; implementation not created; #216, #217
- `src/billing-wallet/wallet/wallet-dashboard.ts` — implemented source present at `src/billing-wallet/wallet/wallet-dashboard.tsx`; #208, #209, #210, #211, #212, #213, #214, #215
- `src/billing-wallet/wallet/web3-wallet-connect.js` — implemented source present; #219

## Blueprint features

- **#208** (`wallet/wallet-dashboard.ts`): ইউজারের সক্রিয় ক্রেডিট (Active Credits) ও মেয়াদোত্তীর্ণ জমা ক্রেডিট (Frozen Rollover Credits) দেখার ড্যাশবোর্ড
- **#209** (`wallet/wallet-dashboard.ts`): প্যাকেজের মেয়াদ শেষ হলে অব্যবহৃত ক্রেডিট মুছে না ফেলে আমানত ভল্টে নিরাপদে সংরক্ষণ (Amanah Rollover Freeze)
- **#210** (`wallet/wallet-dashboard.ts`): নতুন প্যাকেজ রিচার্জ করা মাত্রই পুরানো জমে থাকা ফ্রোজেন ক্রেডিট স্বয়ংক্রিয়ভাবে নতুন ব্যালেন্সের সাথে যোগ হওয়া
- **#211** (`wallet/wallet-dashboard.ts`): কখন, কোন তারিখে এবং কোন রিপোর্টে কয়টি ক্রেডিট খরচ হয়েছে তার স্বচ্ছ হিসাব ও রসিদ (Credit Audit Ledger)
- **#212** (`wallet/wallet-dashboard.ts`): আসল পেমেন্ট সফল না হওয়া পর্যন্ত কোনো অবস্থাতেই ভুল করে বা বাটন চাপে ক্রেডিট যোগ না হওয়ার সুরক্ষা (Strict Payment Lock)
- **#213** (`wallet/wallet-dashboard.ts`): ওয়ালেটে ক্রেডিট ২টির নিচে নেমে এলে সূক্ষ্ম রিমাইন্ডার দেখানো (Low-Balance Alert)
- **#214** (`wallet/wallet-dashboard.ts`): প্যাকেজের মেয়াদ শেষ হওয়ার পর রিনিউ করার জন্য অতিরিক্ত ৭ দিনের নমনীয় সময়সীমা (7-Day Grace Period)
- **#215** (`wallet/wallet-dashboard.ts`): প্রাতিষ্ঠানিক বা নিয়মিত ইউজারদের জন্য অনুমোদিত সীমায় অটো-রিচার্জ করার ঐচ্ছিক অপশন
- **#216** (`wallet/user-wallet-drawer.tsx`): ইউজারের সক্রিয় ক্রেডিট (Active Credits), জমে থাকা আমানত ক্রেডিট (Frozen Rollover Credits) এবং আনলক করা রিপোর্টগুলো দেখানোর ওয়ালেট ড্রয়ার UI।
- **#217** (`wallet/user-wallet-drawer.tsx`): এখান থেকেই ইউজার নতুন ক্রেডিট প্যাক রিচার্জ বা ব্যালেন্সের হিসাব দেখতে পারবেন।
- **#218** (`wallet/rollover-wallet-engine.ts`): আপনার Zero-Loss Amanah Wallet-এর মূল হিসাব ইঞ্জিন—মেয়াদ শেষ হলে অব্যবহৃত ক্রেডিট না কেটে ফ্রিজ করে রাখা এবং নতুন রিচার্জ করলে স্বয়ংক্রিয়ভাবে ব্যালেন্সের সাথে যোগ (Auto-Merge) করা।
- **#219** (`wallet/web3-wallet-connect.js`): আন্তর্জাতিক ইউজারদের জন্য ডিজিটাল ওয়ালেট সংযোগ ও ভেরিফিকেশন গেটওয়ে। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#220** (`payments/verified-checkout.ts`): Stripe, SSLCommerz এবং ভেরিফায়েড পেমেন্ট গেটওয়ের মাধ্যমে নিরাপদ লেনদেন (Verified Checkout Gateway)
- **#221** (`payments/verified-checkout.ts`): ইউজারের সেভ করা কার্ড বা পেমেন্ট মাধ্যম নিরাপদে ব্যবস্থাপনা ও মুছে ফেলা (Saved Payment Methods)
- **#222** (`payments/verified-checkout.ts`): প্রতিটি সফল পেমেন্টের বিস্তারিত বিবরণ, তারিখ ও পিডিএফ রসিদ ডাউনলোড (PDF Invoice & Receipt)
- **#223** (`payments/verified-checkout.ts`): নেটওয়ার্ক স্লো থাকলেও একই পেমেন্ট থেকে দুবার টাকা না কাটার সুরক্ষা (Idempotency Double-Charge Guard)
- **#224** (`payments/verified-checkout.ts`): ইউজার যে দেশের মুদ্রায় (USD, BDT, EUR, SAR, GBP) দেখতে চায় সেই মুদ্রায় বিল প্রদর্শন
- **#225** (`payments/verified-checkout.ts`): মাসে একাধিক লেনদেন করলে সবগুলো মিলিয়ে একটি মাসিক পিডিএফ স্টেটমেন্ট ডাউনলোড
- **#226** (`payments/verified-checkout.ts`): বিশ্ববিদ্যালয় বা অলাভজনক প্রতিষ্ঠানের জন্য ভ্যাট-মুক্ত সার্টিফিকেট আপলোড
- **#227** (`payments/verified-checkout.ts`): প্রতিটি পেমেন্ট ইনভয়েসে একটি ইউনিক ভেরিফিকেশন QR Code থাকা, যা স্ক্যান করে রসিদের সত্যতা যাচাই করা যায়
- **#228** (`payments/refund-processor.ts`): কোনো পেমেন্ট রিফান্ড অনুমোদিত হলে বা ভুল লেনদেন হলে পেছন থেকে স্বয়ংক্রিয়ভাবে ইউজারের ক্রেডিট সমন্বয় করা এবং আপডেটকৃত রসিদ তৈরি করা।
- **#229** (`payments/hybrid-checkout-modal.tsx`): আন্তর্জাতিক কার্ড (Stripe) এবং আঞ্চলিক পেমেন্ট মাধ্যম নির্বাচন করে নিরাপদে চেকআউট করার মডাল স্ক্রিন।
- **#230** (`payments/stripe-payment-gateway.ts`): Stripe পেমেন্ট গেটওয়ের সাথে সার্ভার-সাইড সংযোগ, পেমেন্ট সেশন তৈরি এবং লেনদেন যাচাই করার ইঞ্জিন।
- **#231** (`payments/privacy-payment-gateway.js`): গোপনীয়তা-সুরক্ষিত বিকল্প পেমেন্ট প্রসেসিং গেটওয়ে মডিউল। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#232** (`billing/plan-subscriptions.ts`): একক ক্রেডিট প্যাক, প্রফেশনাল স্যুট এবং এন্টারপ্রাইজ প্ল্যানের পরিষ্কার তুলনা (Plan Comparison Matrix)
- **#233** (`billing/plan-subscriptions.ts`): প্যাকেজের মেয়াদ শেষ হওয়ার ৭ দিন ও ২৪ ঘণ্টা আগে স্মার্ট রিমাইন্ডার (Expiry Reminder Alerts)
- **#234** (`billing/plan-subscriptions.ts`): ছোট প্যাকেজ থেকে বড় প্যাকেজে আপগ্রেড করার সুবিধা (Plan Upgrade & Tier Switcher)
- **#235** (`billing/finance-ledger.ts`): দেশভিত্তিক ভ্যাট বা ট্যাক্সের স্বচ্ছ হিসাব দেখানো (Tax & VAT Breakdown)
- **#236** (`billing/finance-ledger.ts`): দশমিকের গাণিতিক ভুল এড়াতে পূর্ণসংখ্যা সেন্টে নিখুঁত হিসাব (Integer-Cents Precision Engine)
- **#237** (`billing/finance-ledger.ts`): কোনো লেনদেনে সুদ, বিলম্ব ফি বা লুকানো চার্জ না থাকার স্বয়ংক্রিয় যাচাই (Zero-Riba Compliance Audit)
- **#238** (`billing/finance-ledger.ts`): অ্যাডমিন প্যানেলে দেশভিত্তিক আয়ের স্বচ্ছ হিসাব দেখা (Multi-Currency Revenue Summary)
- **#239** (`billing/finance-ledger.ts`): কোনো রিফান্ড অনুমোদিত হলে স্বয়ংক্রিয়ভাবে ক্রেডিট লেজার সমন্বয় করা (Automated Refund Credit Reversal)
- **#240** (`billing/finance-ledger.ts`): অফিসের খরচে রিপোর্ট কিনলে এক ক্লিকে অফিসের নাম ও ট্যাক্স আইডি বসিয়ে কর্পোরেট রসিদ তৈরি
- **#241** (`billing/pricing-catalog-config.ts`): প্ল্যাটফর্মের সব ক্রেডিট প্যাক, প্রফেশনাল স্যুট এবং প্রাতিষ্ঠানিক প্যাকেজের দাম, ক্রেডিট সংখ্যা ও মেয়াদের মূল তালিকা।
- **#242** (`billing/global-tax-calculator.js`): ইউজারের দেশ অনুযায়ী প্রযোজ্য ভ্যাট (VAT) ও ট্যাক্সের স্বচ্ছ হিসাব বের করার ক্যালকুলেটর।
- **#243** (`billing/shariah-banking-shield.ts`): সব আর্থিক লেনদেন ইসলামি শরিয়াহ ও নৈতিক ব্যাংকিং নীতিমালা মেনে চলছে কি না তা যাচাই করার সুরক্ষা শিল্ড।
- **#244** (`billing/decentralized-finance-audit.ts`): বিকেন্দ্রীভূত বা ডিজিটাল আর্থিক লেনদেনের স্বচ্ছতা ও নৈতিকতা যাচাই করার মডিউল।
- **#245** (`billing/fiat-inflation-tracker.ts`): বিভিন্ন দেশের মুদ্রার মান ও মুদ্রাস্ফীতি পরিবর্তন পর্যবেক্ষণ করে ন্যায্য মূল্য সমন্বয় করার ইঞ্জিন।
- **#246** (`billing/halal-trade-validator.ts`): প্ল্যাটফর্মে তালিকাভুক্ত কোনো পণ্য, সার্ভিস বা বিনিয়োগ হালাল ও বৈধ কি না তা যাচাই করার ভ্যালিডেটর।
- **#247** (`billing/riba-detector-engine.ts`): কোনো প্যাকেজ, কিস্তি বা লেনদেনে সুদ (Riba), বিলম্ব ফি বা অনৈতিক চার্জ আছে কি না তা স্বয়ংক্রিয়ভাবে ধরে ব্লক করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#248** (`promotions/pricing-coupons.ts`): ইউজারের দেশ ও সাবডোমেন অনুযায়ী স্বয়ংক্রিয়ভাবে ন্যায্য ডিসকাউন্ট দাম নির্ধারণ (Regional PPP Pricing)
- **#249** (`promotions/pricing-coupons.ts`): VPN ব্যবহার করে অন্য দেশের ডিসকাউন্ট নেওয়ার চেষ্টা শনাক্ত করে পূর্ণ মূল্য দেখানো (Anti-VPN Discount Guard)
- **#250** (`promotions/pricing-coupons.ts`): বিশেষ অফার বা উৎসবের কুপন কোড যাচাই ও ১-ক্লিকে ডিসকাউন্ট অ্যাপ্লাই (Promo & Coupon Applier)
- **#251** (`promotions/pricing-coupons.ts`): সীমিত সময়ের প্রোমোশনাল অফার ও ডিসকাউন্ট ঘোষণা বার (Flash Offer Banner)
- **#252** (`promotions/pricing-coupons.ts`): সিঙ্গেল রিপোর্টের বদলে ক্রেডিট প্যাক নিলে কত শতাংশ টাকা সাশ্রয় হচ্ছে তা দেখানো (Bundle Savings Calculator)
- **#253** (`promotions/pricing-coupons.ts`): ইউজার তার পছন্দের ৫টি রিপোর্ট বাছাই করলে কোন প্যাকেজটি নিলে সবচেয়ে কম খরচ হবে তা হিসাব করে দেখানো
- **#254** (`promotions/regional-price-controller.ts`): ইউজারের দেশ ও অর্থনৈতিক সক্ষমতা (PPP) অনুযায়ী স্বয়ংক্রিয়ভাবে ন্যায্য আঞ্চলিক দাম ও ডিসকাউন্ট নির্ধারণ করার ইঞ্জিন। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৬ │ src/commerce-growth/ কাজ: স্টোরফ্রন্ট, মার্কেটপ্লেস, রিওয়ার্ড ও বিজ্ঞাপন মোট: ৫টি ফোল্ডার · ২২টি ফাইল (+৫টি index.ts) · ৪২টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
- **#712** (`payments/payment-security-shield.ts`): পেমেন্ট লেনদেনে জালিয়াতি প্রতিরোধক শিল্ড।
