# `src/commerce-growth/`

## Responsibility

- English: Storefront, marketplace, rewards, and advertising.
- বাংলা: স্টোরফ্রন্ট, মার্কেটপ্লেস, রিওয়ার্ড ও বিজ্ঞাপন।

## Planned files

- `src/commerce-growth/ads/ad-slot-optimizer.js` — implemented source present at `src/commerce-growth/ads/ad-slot-optimizer.ts`; #293
- `src/commerce-growth/ads/announcement-signal-distributor.ts` — implemented source present; #296
- `src/commerce-growth/ads/campaign-funnel-architect.tsx` — implemented source present; #294
- `src/commerce-growth/ads/digital-showcase-screen.tsx` — implemented source present; #292
- `src/commerce-growth/ads/index.ts` — planned; implementation not created
- `src/commerce-growth/ads/marketing-campaigns.ts` — planned; implementation not created; #288, #289, #290, #291
- `src/commerce-growth/ads/privacy-campaign-tracker.tsx` — implemented source present; #295
- `src/commerce-growth/ads/showcase-screen.ts` — planned; implementation not created; #282, #283, #284, #285, #286, #287
- `src/commerce-growth/index.ts` — planned; implementation not created
- `src/commerce-growth/marketplace/affiliate-funnel-tracker.ts` — implemented source present; #275
- `src/commerce-growth/marketplace/direct-sourcing-engine.js` — implemented source present at `src/commerce-growth/marketplace/direct-sourcing-engine.ts`; #274
- `src/commerce-growth/marketplace/dispute-refund-arbitrator.ts` — planned; implementation not created; #272
- `src/commerce-growth/marketplace/index.ts` — planned; implementation not created
- `src/commerce-growth/marketplace/partner-portals.ts` — planned; implementation not created; #269, #270, #271
- `src/commerce-growth/marketplace/supplier-blacklist.json` — implemented source present at `src/commerce-growth/marketplace/supplier-blacklist.ts`; #273
- `src/commerce-growth/marketplace/vendor-services.ts` — planned; implementation not created; #266, #267, #268
- `src/commerce-growth/rewards/embeddable-calculator-widget.ts` — planned; implementation not created; #280
- `src/commerce-growth/rewards/index.ts` — planned; implementation not created
- `src/commerce-growth/rewards/referral-rewards.ts` — planned; implementation not created; #276, #277, #278, #279
- `src/commerce-growth/rewards/unlock-by-share-gate.ts` — planned; implementation not created; #281
- `src/commerce-growth/storefront/abandoned-checkout-recovery.ts` — planned; implementation not created; #264
- `src/commerce-growth/storefront/digital-delivery.ts` — planned; implementation not created; #260, #261
- `src/commerce-growth/storefront/digital-gift-voucher.ts` — planned; implementation not created; #262
- `src/commerce-growth/storefront/digital-license-issuer.ts` — planned; implementation not created; #263
- `src/commerce-growth/storefront/index.ts` — planned; implementation not created
- `src/commerce-growth/storefront/shipping-optimizer.js` — implemented source present at `src/commerce-growth/storefront/shipping-optimizer.ts`; #265
- `src/commerce-growth/storefront/shopping-cart.ts` — planned; implementation not created; #255, #256, #257, #258, #259

## Blueprint features

- **#255** (`storefront/shopping-cart.ts`): ভবিষ্যতে প্ল্যাটফর্মে যুক্ত হওয়া যেকোনো সফটওয়্যার, বই বা সার্ভিসের ক্যাটালগ গ্রিড
- **#256** (`storefront/shopping-cart.ts`): একাধিক প্রোডাক্ট বা ক্রেডিট প্যাক একসাথে কার্টে রেখে চেকআউট করার সুবিধা (Unified Shopping Cart)
- **#257** (`storefront/shopping-cart.ts`): ইউজারের সব অর্ডারের বর্তমান অবস্থা ও ডেলিভারি হিস্ট্রি (Order History Tracker)
- **#258** (`storefront/shopping-cart.ts`): সহকর্মী বা বন্ধুকে ইমেইলের মাধ্যমে ক্রেডিট প্যাক বা নির্দিষ্ট রিপোর্ট উপহার পাঠানো (Gift Purchase)
- **#259** (`storefront/shopping-cart.ts`): একসাথে ১০, ৫০ বা ১০০ জন সদস্যের জন্য প্রাতিষ্ঠানিক প্যাকেজ কেনা (Corporate Bulk Seat Checkout)
- **#260** (`storefront/digital-delivery.ts`): পেমেন্ট সফল হওয়ার সাথে সাথেই কেনা রিপোর্ট বা ফাইল লাইব্রেরিতে স্থায়ীভাবে আনলক করে দেওয়া (Instant Digital Delivery)
- **#261** (`storefront/digital-delivery.ts`): সীমিত আসনের কোনো লাইভ ওয়ার্কশপ বা সার্ভিসের কোটা নিয়ন্ত্রণ (Seat & Quota Guard)
- **#262** (`storefront/digital-gift-voucher.ts`): গিফট কার্ড বা প্রোমো কোড কিনে অন্য বন্ধুকে পাঠানোর এবং গিফট কোড রিডিম করে ক্রেডিট নেওয়ার স্ক্রিন UI।
- **#263** (`storefront/digital-license-issuer.ts`): পেইড সফটওয়্যার টুলস বা কোর্স কিনলে প্রতিটি ইউজারের জন্য ইউনিক লাইসেন্স কী (License Key) ও ইনভয়েস অ্যাক্সেস টোকেন তৈরি করা।
- **#264** (`storefront/abandoned-checkout-recovery.ts`): কোনো ইউজার চেকআউট পেজে গিয়েও পেমেন্ট শেষ না করে বেরিয়ে গেলে ২ ঘণ্টা পর তাকে একটি ভদ্র রিমাইন্ডার ইমেইল পাঠিয়ে বিক্রি নিশ্চিত করা।
- **#265** (`storefront/shipping-optimizer.js`): ভৌত পণ্য বা বই ডেলিভারির ক্ষেত্রে রুট ও খরচ অপ্টিমাইজ করার লজিস্টিকস মডিউল। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#266** (`marketplace/vendor-services.ts`): অনুমোদিত গবেষক, পরামর্শক ও পার্টনারদের সার্ভিস তালিকা (Verified Vendors Directory)
- **#267** (`marketplace/vendor-services.ts`): বিশেষজ্ঞদের সাথে কনসালটেশন বা কাস্টম রিসার্চ অর্ডার করার ফর্ম (Service Booking Request)
- **#268** (`marketplace/vendor-services.ts`): অনুমোদিত ক্রেতাদের মাধ্যমে সার্ভিসের মান যাচাই ও রেটিং (Service Review & Rating)
- **#269** (`marketplace/partner-portals.ts`): বিশ্ববিদ্যালয়, থিংক-ট্যাংক ও কর্পোরেট পার্টনারদের যৌথ গবেষণা আবেদন পোর্টাল
- **#270** (`marketplace/partner-portals.ts`): বিশ্ববিদ্যালয়ের শিক্ষার্থী ও শিক্ষকদের জন্য ক্যাম্পাস-ওয়াইড অ্যাক্সেস পোর্টাল (Academic Library Licensing)
- **#271** (`marketplace/partner-portals.ts`): অনুমোদিত পার্টনারদের মাধ্যমে আসা সাবস্ক্রিপশনের স্বচ্ছ হিসাব (Affiliate Partner Dashboard)
- **#272** (`marketplace/dispute-refund-arbitrator.ts`): কোনো পেইড সার্ভিস বা কনসালটেশন নিয়ে ক্রেতা-বিক্রেতার মতবিরোধ হলে স্বচ্ছ সমাধান ও ক্রেডিট ফেরতের নিয়মাবলি।
- **#273** (`marketplace/supplier-blacklist.json`): অবিশ্বস্ত বা প্রতারক সাপ্লায়ার ও ভেন্ডরদের ব্লকলিস্ট ডেটাবেজ, যাতে ইউজাররা নিরাপদ থাকেন।
- **#274** (`marketplace/direct-sourcing-engine.js`): সরাসরি যাচাইকৃত উৎস থেকে সার্ভিস ও পণ্যের তথ্য সংগ্রহ করার মডিউল।
- **#275** (`marketplace/affiliate-funnel-tracker.ts`): অনুমোদিত অ্যাফিলিয়েট ও রেফারেল পার্টনারদের মাধ্যমে আসা ভিজিটর ও বিক্রির স্বচ্ছ হিসাব রাখার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#276** (`rewards/referral-rewards.ts`): প্রতিটি ইউজারের নিজস্ব ইনভাইট লিংক ও কোড (Referral Invite Center)
- **#277** (`rewards/referral-rewards.ts`): বন্ধুদের সাইন-আপে পাওয়া বোনাস রিডিং ক্রেডিটের হিসাব (Referral Bonus Tracker)
- **#278** (`rewards/referral-rewards.ts`): নিয়মিত পাঠকদের জন্য সম্মাননা ও মাইলফলক ব্যাজ (Verified Member Badges)
- **#279** (`rewards/referral-rewards.ts`): প্রাইভেসি-সচেতন ইউজারদের জন্য ট্র্যাকিং প্যারামিটার ছাড়া ক্লিন ইনভাইট লিংক (Zero- Tracking Referral Link)
- **#280** (`rewards/embeddable-calculator-widget.ts`): যাকাত ক্যালকুলেটর, মুদ্রা কনভার্টার বা ROI টুলগুলোর জন্য ২ লাইনের <iframe> এম্বেড উইজেট স্ক্রিন, যা অন্য ব্লগে বসানো যাবে।
- **#281** (`rewards/unlock-by-share-gate.ts`): পেইড রিপোর্ট বা টুল আনলক করার পপ-আপ UI: "৩ জন বন্ধুকে রেফার করলে এই রিপোর্টটি ফ্রি আনলক হবে"। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#282** (`ads/showcase-screen.ts`): ৩.৫ সেকেন্ডের স্মুথ অটো-লুপ সিনেমা স্ক্রিন (Digital Showcase Screen)
- **#283** (`ads/showcase-screen.ts`): শুধুমাত্র ওপরের ডান কোণার নির্দিষ্ট Explore ↗ বাটনে ক্লিক করলেই গন্তব্যে যাওয়ার ব্যবস্থা
- **#284** (`ads/showcase-screen.ts`): স্ক্রিনের মাঝখানে আঙুল বা মাউস লাগলে কোনো লিংক না খোলার সুরক্ষা (Zero-Accidental- Click Shield)
- **#285** (`ads/showcase-screen.ts`): ইউজার নিজেই স্লাইড বদলানো বা থামিয়ে রাখার ম্যানুয়াল কন্ট্রোল (< ⏸ >)
- **#286** (`ads/showcase-screen.ts`): ফ্রি পেজে ওপরে এবং পেইড রিপোর্টের শুধুমাত্র একদম শেষে স্ক্রিন দেখানোর কঠোর নিয়ম (Strict Placement Guard)
- **#287** (`ads/showcase-screen.ts`): শুধুমাত্র যাচাইকৃত ও নীতিসম্মত স্পন্সর বার্তা অনুমোদন করা (Ethical Sponsor Whitelist)
- **#288** (`ads/marketing-campaigns.ts`): নতুন অফার, কুপন কোড বা গুরুত্বপূর্ণ ঘোষণা সব ইউজারের স্ক্রিনের ওপরে দেখানো (Global Announcement Bar)
- **#289** (`ads/marketing-campaigns.ts`): বিশ্ববিদ্যালয় বা বিশেষ ইভেন্টের জন্য পরিচ্ছন্ন ল্যান্ডিং পেজ (Institutional Campaign Landing)
- **#290** (`ads/marketing-campaigns.ts`): কোন সোর্স বা ক্যাম্পেইন থেকে পাঠক আসছেন তার গোপনীয়তা-সুরক্ষিত পরিমাপ (UTM Attribution)
- **#291** (`ads/marketing-campaigns.ts`): সাংবাদিকদের জন্য অফিশিয়াল লোগো, ব্র্যান্ড গাইডলাইন ও প্রেস রিলিজ পেজ (Press & Media Kit)
- **#292** (`ads/digital-showcase-screen.tsx`): ৩.৫ সেকেন্ডের অটো-লুপ সিনেমা স্ক্রিন, যেখানে শুধু ওপরের ডান কোণার Explore ↗ বাটনে ক্লিক করলেই লিংক খুলবে (ভুল ক্লিক প্রতিরোধ শিল্ডসহ)।
- **#293** (`ads/ad-slot-optimizer.js`): স্পন্সর স্লাইড ও বিজ্ঞাপন স্লটগুলো যেন পাঠকের পড়ায় ব্যাঘাত না ঘটিয়ে নির্ধারিত জায়গায় প্রদর্শিত হয় তার কন্ট্রোলার।
- **#294** (`ads/campaign-funnel-architect.tsx`): বিশেষ ক্যাম্পেইন ও অফার ল্যান্ডিং পেজের কনভার্সন ফানেল তৈরি করার কম্পোনেন্ট।
- **#295** (`ads/privacy-campaign-tracker.tsx`): ইউজারের ব্যক্তিগত গোপনীয়তা লঙ্ঘন না করে ক্যাম্পেইন ট্রাফিক পরিমাপ করার ড্যাশবোর্ড।
- **#296** (`ads/announcement-signal-distributor.ts`): নতুন রিপোর্ট, অফার বা গুরুত্বপূর্ণ আপডেটের বার্তা বিভিন্ন চ্যানেলে পৌঁছে দেওয়ার ডিস্ট্রিবিউটর। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৭ │ src/seo-growth/ কাজ: গুগল ও এআই সার্চে র‍্যাংকিং মোট: ১টি ফোল্ডার · ৪টি ফাইল (+১টি index.ts) · ৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
