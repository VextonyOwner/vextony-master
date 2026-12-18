# `src/community-tools/admin-console/`

## Responsibility

- English: Holds the planned admin-console modules and their related features.
- বাংলা: এই ফোল্ডারে admin-console সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/community-tools/admin-console/admin-controls.ts` — planned; implementation not created; #420, #421, #422, #423, #424, #425, #426, #427
- `src/community-tools/admin-console/index.ts` — planned; implementation not created
- `src/community-tools/admin-console/maintenance-metrics.ts` — planned; implementation not created; #428, #429
- `src/community-tools/admin-console/revenue-payout-ledger.ts` — planned; implementation not created; #430

## Blueprint features

- **#420** (`admin-controls.ts`): ওয়েবসাইটের যেকোনো নতুন ফিচার বা সেকশন কোডে হাত না দিয়েই চালু বা বন্ধ করার সুইচ (Feature Toggle Console)
- **#421** (`admin-controls.ts`): নতুন রিপোর্ট, ফাইল বা সেক্টর যুক্ত ও হালনাগাদ করার অ্যাডমিন ড্যাশবোর্ড (Catalog Manager)
- **#422** (`admin-controls.ts`): শোকেস স্ক্রিনের স্লাইড, ছবি ও বাটন লিংক পরিবর্তন এবং সময়সূচি নির্ধারণ (Showcase Slide Manager)
- **#423** (`admin-controls.ts`): উৎসব বা বিশেষ ক্যাম্পেইনের জন্য ডিসকাউন্ট কুপন কোড ও মেয়াদ তৈরি (Promo & Coupon Generator)
- **#424** (`admin-controls.ts`): সব ইউজারের স্ক্রিনের ওপরে জরুরি নোটিশ বা অফার বার প্রকাশ করা (Announcement Publisher)
- **#425** (`admin-controls.ts`): পুরো প্ল্যাটফর্মের কনফিগারেশন ও ক্যাটালগের নিরাপদ ব্যাকআপ নেওয়া (System Backup Exporter)
- **#426** (`admin-controls.ts`): নতুন ফিচার প্রথমে ১০% ইউজার, পরে ১০০% ইউজারের জন্য চালু করার কন্ট্রোল (Gradual Rollout)
- **#427** (`admin-controls.ts`): একসাথে অনেকগুলো রিপোর্ট বা মেটাডেটা আপলোড করার অ্যাডমিন টুল (Bulk CSV/JSON Importer)
- **#428** (`maintenance-metrics.ts`): বিজ্ঞাপনদাতাদের জন্য গোপনীয়তা-সুরক্ষিত ভিউ ও ক্লিক রিপোর্ট (Sponsor Impression Counter)
- **#429** (`maintenance-metrics.ts`): সার্ভার আপগ্রেডের ২৪ ঘণ্টা আগে ইউজারদের জানিয়ে দেওয়ার পরিচ্ছন্ন নোটিশ (Maintenance Countdown Banner)
- **#430** (`revenue-payout-ledger.ts`): প্ল্যাটফর্মে যুক্ত হওয়া লেখক, গবেষক ও অ্যাফিলিয়েট পার্টনারদের প্রাপ্য টাকা স্বয়ংক্রিয়ভাবে হিসাব করে মাস শেষে পেমেন্ট পাঠানোর লেজার। ████████████████████████████████████████████████████████████████████████████████████████████████████ █ স্তর ঘ ▸ অ্যাপের কাঠামো ও ডিজাইন ████████████████████████████████████████████████████████████████████████████████████████████████████ ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১০ │ src/ (রুট ফাইল) কাজ: src/-এর সরাসরি ফাইল মোট: ১টি ফোল্ডার · ১টি ফাইল · ১টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
