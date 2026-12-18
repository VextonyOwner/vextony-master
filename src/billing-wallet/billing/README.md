# `src/billing-wallet/billing/`

## Responsibility

- English: Holds the planned billing modules and their related features.
- বাংলা: এই ফোল্ডারে billing সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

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

## Blueprint features

- **#232** (`plan-subscriptions.ts`): একক ক্রেডিট প্যাক, প্রফেশনাল স্যুট এবং এন্টারপ্রাইজ প্ল্যানের পরিষ্কার তুলনা (Plan Comparison Matrix)
- **#233** (`plan-subscriptions.ts`): প্যাকেজের মেয়াদ শেষ হওয়ার ৭ দিন ও ২৪ ঘণ্টা আগে স্মার্ট রিমাইন্ডার (Expiry Reminder Alerts)
- **#234** (`plan-subscriptions.ts`): ছোট প্যাকেজ থেকে বড় প্যাকেজে আপগ্রেড করার সুবিধা (Plan Upgrade & Tier Switcher)
- **#235** (`finance-ledger.ts`): দেশভিত্তিক ভ্যাট বা ট্যাক্সের স্বচ্ছ হিসাব দেখানো (Tax & VAT Breakdown)
- **#236** (`finance-ledger.ts`): দশমিকের গাণিতিক ভুল এড়াতে পূর্ণসংখ্যা সেন্টে নিখুঁত হিসাব (Integer-Cents Precision Engine)
- **#237** (`finance-ledger.ts`): কোনো লেনদেনে সুদ, বিলম্ব ফি বা লুকানো চার্জ না থাকার স্বয়ংক্রিয় যাচাই (Zero-Riba Compliance Audit)
- **#238** (`finance-ledger.ts`): অ্যাডমিন প্যানেলে দেশভিত্তিক আয়ের স্বচ্ছ হিসাব দেখা (Multi-Currency Revenue Summary)
- **#239** (`finance-ledger.ts`): কোনো রিফান্ড অনুমোদিত হলে স্বয়ংক্রিয়ভাবে ক্রেডিট লেজার সমন্বয় করা (Automated Refund Credit Reversal)
- **#240** (`finance-ledger.ts`): অফিসের খরচে রিপোর্ট কিনলে এক ক্লিকে অফিসের নাম ও ট্যাক্স আইডি বসিয়ে কর্পোরেট রসিদ তৈরি
- **#241** (`pricing-catalog-config.ts`): প্ল্যাটফর্মের সব ক্রেডিট প্যাক, প্রফেশনাল স্যুট এবং প্রাতিষ্ঠানিক প্যাকেজের দাম, ক্রেডিট সংখ্যা ও মেয়াদের মূল তালিকা।
- **#242** (`global-tax-calculator.js`): ইউজারের দেশ অনুযায়ী প্রযোজ্য ভ্যাট (VAT) ও ট্যাক্সের স্বচ্ছ হিসাব বের করার ক্যালকুলেটর।
- **#243** (`shariah-banking-shield.ts`): সব আর্থিক লেনদেন ইসলামি শরিয়াহ ও নৈতিক ব্যাংকিং নীতিমালা মেনে চলছে কি না তা যাচাই করার সুরক্ষা শিল্ড।
- **#244** (`decentralized-finance-audit.ts`): বিকেন্দ্রীভূত বা ডিজিটাল আর্থিক লেনদেনের স্বচ্ছতা ও নৈতিকতা যাচাই করার মডিউল।
- **#245** (`fiat-inflation-tracker.ts`): বিভিন্ন দেশের মুদ্রার মান ও মুদ্রাস্ফীতি পরিবর্তন পর্যবেক্ষণ করে ন্যায্য মূল্য সমন্বয় করার ইঞ্জিন।
- **#246** (`halal-trade-validator.ts`): প্ল্যাটফর্মে তালিকাভুক্ত কোনো পণ্য, সার্ভিস বা বিনিয়োগ হালাল ও বৈধ কি না তা যাচাই করার ভ্যালিডেটর।
- **#247** (`riba-detector-engine.ts`): কোনো প্যাকেজ, কিস্তি বা লেনদেনে সুদ (Riba), বিলম্ব ফি বা অনৈতিক চার্জ আছে কি না তা স্বয়ংক্রিয়ভাবে ধরে ব্লক করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
