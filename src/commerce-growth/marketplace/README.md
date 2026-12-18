# `src/commerce-growth/marketplace/`

## Responsibility

- English: Holds the planned marketplace modules and their related features.
- বাংলা: এই ফোল্ডারে marketplace সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/commerce-growth/marketplace/affiliate-funnel-tracker.ts` — implemented source present; #275
- `src/commerce-growth/marketplace/direct-sourcing-engine.js` — implemented source present at `src/commerce-growth/marketplace/direct-sourcing-engine.ts`; #274
- `src/commerce-growth/marketplace/dispute-refund-arbitrator.ts` — planned; implementation not created; #272
- `src/commerce-growth/marketplace/index.ts` — planned; implementation not created
- `src/commerce-growth/marketplace/partner-portals.ts` — planned; implementation not created; #269, #270, #271
- `src/commerce-growth/marketplace/supplier-blacklist.json` — implemented source present at `src/commerce-growth/marketplace/supplier-blacklist.ts`; #273
- `src/commerce-growth/marketplace/vendor-services.ts` — planned; implementation not created; #266, #267, #268

## Blueprint features

- **#266** (`vendor-services.ts`): অনুমোদিত গবেষক, পরামর্শক ও পার্টনারদের সার্ভিস তালিকা (Verified Vendors Directory)
- **#267** (`vendor-services.ts`): বিশেষজ্ঞদের সাথে কনসালটেশন বা কাস্টম রিসার্চ অর্ডার করার ফর্ম (Service Booking Request)
- **#268** (`vendor-services.ts`): অনুমোদিত ক্রেতাদের মাধ্যমে সার্ভিসের মান যাচাই ও রেটিং (Service Review & Rating)
- **#269** (`partner-portals.ts`): বিশ্ববিদ্যালয়, থিংক-ট্যাংক ও কর্পোরেট পার্টনারদের যৌথ গবেষণা আবেদন পোর্টাল
- **#270** (`partner-portals.ts`): বিশ্ববিদ্যালয়ের শিক্ষার্থী ও শিক্ষকদের জন্য ক্যাম্পাস-ওয়াইড অ্যাক্সেস পোর্টাল (Academic Library Licensing)
- **#271** (`partner-portals.ts`): অনুমোদিত পার্টনারদের মাধ্যমে আসা সাবস্ক্রিপশনের স্বচ্ছ হিসাব (Affiliate Partner Dashboard)
- **#272** (`dispute-refund-arbitrator.ts`): কোনো পেইড সার্ভিস বা কনসালটেশন নিয়ে ক্রেতা-বিক্রেতার মতবিরোধ হলে স্বচ্ছ সমাধান ও ক্রেডিট ফেরতের নিয়মাবলি।
- **#273** (`supplier-blacklist.json`): অবিশ্বস্ত বা প্রতারক সাপ্লায়ার ও ভেন্ডরদের ব্লকলিস্ট ডেটাবেজ, যাতে ইউজাররা নিরাপদ থাকেন।
- **#274** (`direct-sourcing-engine.js`): সরাসরি যাচাইকৃত উৎস থেকে সার্ভিস ও পণ্যের তথ্য সংগ্রহ করার মডিউল।
- **#275** (`affiliate-funnel-tracker.ts`): অনুমোদিত অ্যাফিলিয়েট ও রেফারেল পার্টনারদের মাধ্যমে আসা ভিজিটর ও বিক্রির স্বচ্ছ হিসাব রাখার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
