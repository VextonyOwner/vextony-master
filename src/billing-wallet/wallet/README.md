# `src/billing-wallet/wallet/`

## Responsibility

- English: Holds the planned wallet modules and their related features.
- বাংলা: এই ফোল্ডারে wallet সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/billing-wallet/wallet/index.ts` — planned; implementation not created
- `src/billing-wallet/wallet/rollover-wallet-engine.ts` — implemented source present; #218
- `src/billing-wallet/wallet/user-wallet-drawer.tsx` — planned; implementation not created; #216, #217
- `src/billing-wallet/wallet/wallet-dashboard.ts` — implemented source present at `src/billing-wallet/wallet/wallet-dashboard.tsx`; #208, #209, #210, #211, #212, #213, #214, #215
- `src/billing-wallet/wallet/web3-wallet-connect.js` — implemented source present; #219

## Blueprint features

- **#208** (`wallet-dashboard.ts`): ইউজারের সক্রিয় ক্রেডিট (Active Credits) ও মেয়াদোত্তীর্ণ জমা ক্রেডিট (Frozen Rollover Credits) দেখার ড্যাশবোর্ড
- **#209** (`wallet-dashboard.ts`): প্যাকেজের মেয়াদ শেষ হলে অব্যবহৃত ক্রেডিট মুছে না ফেলে আমানত ভল্টে নিরাপদে সংরক্ষণ (Amanah Rollover Freeze)
- **#210** (`wallet-dashboard.ts`): নতুন প্যাকেজ রিচার্জ করা মাত্রই পুরানো জমে থাকা ফ্রোজেন ক্রেডিট স্বয়ংক্রিয়ভাবে নতুন ব্যালেন্সের সাথে যোগ হওয়া
- **#211** (`wallet-dashboard.ts`): কখন, কোন তারিখে এবং কোন রিপোর্টে কয়টি ক্রেডিট খরচ হয়েছে তার স্বচ্ছ হিসাব ও রসিদ (Credit Audit Ledger)
- **#212** (`wallet-dashboard.ts`): আসল পেমেন্ট সফল না হওয়া পর্যন্ত কোনো অবস্থাতেই ভুল করে বা বাটন চাপে ক্রেডিট যোগ না হওয়ার সুরক্ষা (Strict Payment Lock)
- **#213** (`wallet-dashboard.ts`): ওয়ালেটে ক্রেডিট ২টির নিচে নেমে এলে সূক্ষ্ম রিমাইন্ডার দেখানো (Low-Balance Alert)
- **#214** (`wallet-dashboard.ts`): প্যাকেজের মেয়াদ শেষ হওয়ার পর রিনিউ করার জন্য অতিরিক্ত ৭ দিনের নমনীয় সময়সীমা (7-Day Grace Period)
- **#215** (`wallet-dashboard.ts`): প্রাতিষ্ঠানিক বা নিয়মিত ইউজারদের জন্য অনুমোদিত সীমায় অটো-রিচার্জ করার ঐচ্ছিক অপশন
- **#216** (`user-wallet-drawer.tsx`): ইউজারের সক্রিয় ক্রেডিট (Active Credits), জমে থাকা আমানত ক্রেডিট (Frozen Rollover Credits) এবং আনলক করা রিপোর্টগুলো দেখানোর ওয়ালেট ড্রয়ার UI।
- **#217** (`user-wallet-drawer.tsx`): এখান থেকেই ইউজার নতুন ক্রেডিট প্যাক রিচার্জ বা ব্যালেন্সের হিসাব দেখতে পারবেন।
- **#218** (`rollover-wallet-engine.ts`): আপনার Zero-Loss Amanah Wallet-এর মূল হিসাব ইঞ্জিন—মেয়াদ শেষ হলে অব্যবহৃত ক্রেডিট না কেটে ফ্রিজ করে রাখা এবং নতুন রিচার্জ করলে স্বয়ংক্রিয়ভাবে ব্যালেন্সের সাথে যোগ (Auto-Merge) করা।
- **#219** (`web3-wallet-connect.js`): আন্তর্জাতিক ইউজারদের জন্য ডিজিটাল ওয়ালেট সংযোগ ও ভেরিফিকেশন গেটওয়ে। ────────────────────────────────────────────────────────────────────────────────────────────────
