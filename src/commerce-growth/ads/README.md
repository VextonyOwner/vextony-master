# `src/commerce-growth/ads/`

## Responsibility

- English: Holds the planned ads modules and their related features.
- বাংলা: এই ফোল্ডারে ads সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/commerce-growth/ads/ad-slot-optimizer.js` — implemented source present at `src/commerce-growth/ads/ad-slot-optimizer.ts`; #293
- `src/commerce-growth/ads/announcement-signal-distributor.ts` — implemented source present; #296
- `src/commerce-growth/ads/campaign-funnel-architect.tsx` — implemented source present; #294
- `src/commerce-growth/ads/digital-showcase-screen.tsx` — implemented source present; #292
- `src/commerce-growth/ads/index.ts` — planned; implementation not created
- `src/commerce-growth/ads/marketing-campaigns.ts` — planned; implementation not created; #288, #289, #290, #291
- `src/commerce-growth/ads/privacy-campaign-tracker.tsx` — implemented source present; #295
- `src/commerce-growth/ads/showcase-screen.ts` — planned; implementation not created; #282, #283, #284, #285, #286, #287

## Blueprint features

- **#282** (`showcase-screen.ts`): ৩.৫ সেকেন্ডের স্মুথ অটো-লুপ সিনেমা স্ক্রিন (Digital Showcase Screen)
- **#283** (`showcase-screen.ts`): শুধুমাত্র ওপরের ডান কোণার নির্দিষ্ট Explore ↗ বাটনে ক্লিক করলেই গন্তব্যে যাওয়ার ব্যবস্থা
- **#284** (`showcase-screen.ts`): স্ক্রিনের মাঝখানে আঙুল বা মাউস লাগলে কোনো লিংক না খোলার সুরক্ষা (Zero-Accidental- Click Shield)
- **#285** (`showcase-screen.ts`): ইউজার নিজেই স্লাইড বদলানো বা থামিয়ে রাখার ম্যানুয়াল কন্ট্রোল (< ⏸ >)
- **#286** (`showcase-screen.ts`): ফ্রি পেজে ওপরে এবং পেইড রিপোর্টের শুধুমাত্র একদম শেষে স্ক্রিন দেখানোর কঠোর নিয়ম (Strict Placement Guard)
- **#287** (`showcase-screen.ts`): শুধুমাত্র যাচাইকৃত ও নীতিসম্মত স্পন্সর বার্তা অনুমোদন করা (Ethical Sponsor Whitelist)
- **#288** (`marketing-campaigns.ts`): নতুন অফার, কুপন কোড বা গুরুত্বপূর্ণ ঘোষণা সব ইউজারের স্ক্রিনের ওপরে দেখানো (Global Announcement Bar)
- **#289** (`marketing-campaigns.ts`): বিশ্ববিদ্যালয় বা বিশেষ ইভেন্টের জন্য পরিচ্ছন্ন ল্যান্ডিং পেজ (Institutional Campaign Landing)
- **#290** (`marketing-campaigns.ts`): কোন সোর্স বা ক্যাম্পেইন থেকে পাঠক আসছেন তার গোপনীয়তা-সুরক্ষিত পরিমাপ (UTM Attribution)
- **#291** (`marketing-campaigns.ts`): সাংবাদিকদের জন্য অফিশিয়াল লোগো, ব্র্যান্ড গাইডলাইন ও প্রেস রিলিজ পেজ (Press & Media Kit)
- **#292** (`digital-showcase-screen.tsx`): ৩.৫ সেকেন্ডের অটো-লুপ সিনেমা স্ক্রিন, যেখানে শুধু ওপরের ডান কোণার Explore ↗ বাটনে ক্লিক করলেই লিংক খুলবে (ভুল ক্লিক প্রতিরোধ শিল্ডসহ)।
- **#293** (`ad-slot-optimizer.js`): স্পন্সর স্লাইড ও বিজ্ঞাপন স্লটগুলো যেন পাঠকের পড়ায় ব্যাঘাত না ঘটিয়ে নির্ধারিত জায়গায় প্রদর্শিত হয় তার কন্ট্রোলার।
- **#294** (`campaign-funnel-architect.tsx`): বিশেষ ক্যাম্পেইন ও অফার ল্যান্ডিং পেজের কনভার্সন ফানেল তৈরি করার কম্পোনেন্ট।
- **#295** (`privacy-campaign-tracker.tsx`): ইউজারের ব্যক্তিগত গোপনীয়তা লঙ্ঘন না করে ক্যাম্পেইন ট্রাফিক পরিমাপ করার ড্যাশবোর্ড।
- **#296** (`announcement-signal-distributor.ts`): নতুন রিপোর্ট, অফার বা গুরুত্বপূর্ণ আপডেটের বার্তা বিভিন্ন চ্যানেলে পৌঁছে দেওয়ার ডিস্ট্রিবিউটর। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৭ │ src/seo-growth/ কাজ: গুগল ও এআই সার্চে র‍্যাংকিং মোট: ১টি ফোল্ডার · ৪টি ফাইল (+১টি index.ts) · ৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
