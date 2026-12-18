# `src/user-workspace/`

## Responsibility

- English: Account, settings, onboarding, and offline workspace support.
- বাংলা: অ্যাকাউন্ট, সেটিংস, অনবোর্ডিং ও অফলাইন ওয়ার্কস্পেস সহায়তা।

## Planned files

- `src/user-workspace/account/account-sharing.ts` — planned; implementation not created; #309, #310
- `src/user-workspace/account/index.ts` — planned; implementation not created
- `src/user-workspace/account/membership-tier-logic.js` — implemented source present at `src/user-workspace/account/membership-tier-logic.ts`; #311
- `src/user-workspace/account/user-profile.ts` — planned; implementation not created; #301, #302, #303, #304, #305, #306, #307, #308
- `src/user-workspace/index.ts` — planned; implementation not created
- `src/user-workspace/offline/index.ts` — planned; implementation not created
- `src/user-workspace/offline/offline-fallback.ts` — planned; implementation not created; #335, #336
- `src/user-workspace/offline/pwa-offline.ts` — planned; implementation not created; #327, #328, #329, #330, #331, #332, #333, #334
- `src/user-workspace/onboarding/index.ts` — planned; implementation not created
- `src/user-workspace/onboarding/welcome-tour.ts` — planned; implementation not created; #319, #320, #321, #322, #323, #324, #325, #326
- `src/user-workspace/settings/index.ts` — planned; implementation not created
- `src/user-workspace/settings/settings-hub.ts` — planned; implementation not created; #312, #313, #314, #315, #316, #317, #318

## Blueprint features

- **#301** (`account/user-profile.ts`): গুগল অ্যাকাউন্টের মতো প্রোফাইল ছবি আপলোড ও দৃশ্যমানতা কন্ট্রোল
- **#302** (`account/user-profile.ts`): নাম, ডাকনাম এবং পেশা/সংক্ষিপ্ত পরিচয় (Bio) পরিবর্তন
- **#303** (`account/user-profile.ts`): প্রাইমারি ইমেইল, রিকভারি ইমেইল এবং বিকল্প ইমেইল ম্যানেজমেন্ট
- **#304** (`account/user-profile.ts`): ফোন নম্বর যোগ, পরিবর্তন এবং ভেরিফিকেশন
- **#305** (`account/user-profile.ts`): প্রাতিষ্ঠানিক ইনভয়েসের জন্য অফিস বা বাড়ির ঠিকানা সেভ করা
- **#306** (`account/user-profile.ts`): পাসওয়ার্ড পরিবর্তন এবং সর্বশেষ কবে পরিবর্তন করা হয়েছে তার তারিখ দেখা
- **#307** (`account/user-profile.ts`): কমেন্ট বা পাবলিক ফোরামে নিজের কোন তথ্য দেখা যাবে তা নিয়ন্ত্রণ (Visibility Control)
- **#308** (`account/user-profile.ts`): বিশ্ববিদ্যালয়ের ইমেইল দিয়ে সাইন-আপ করলে বিশেষ গবেষক ব্যাজ (Verified Academic .edu Badge)
- **#309** (`account/account-sharing.ts`): চাইলে নিজের পছন্দের রিপোর্ট তালিকা একটি পরিচ্ছন্ন লিংকে শেয়ার করা (Public Reading List URL)
- **#310** (`account/account-sharing.ts`): ভুল করে দুটি আলাদা ইমেইলে অ্যাকাউন্ট খুলে ফেললে দুটি অ্যাকাউন্টের কেনা রিপোর্ট ও ক্রেডিট একত্রিত করা (Account Merger)
- **#311** (`account/membership-tier-logic.js`): ইউজার ফ্রি, প্রো নাকি এন্টারপ্রাইজ মেম্বার—তার মেম্বারশিপ স্তর ও সুবিধা যাচাই করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#312** (`settings/settings-hub.ts`): গুগল-স্টাইল সব সেটিংস এক জায়গায় সাজানো ড্যাশবোর্ড (Unified Settings Hub)
- **#313** (`settings/settings-hub.ts`): সেটিংসের ভেতরে নির্দিষ্ট অপশন খুঁজে বের করার সার্চ বার (Search Settings)
- **#314** (`settings/settings-hub.ts`): অ্যাপ চালু হলে হোমপেজ নাকি আগের খোলা ট্যাবগুলো আসবে তার সেটিংস (On Startup)
- **#315** (`settings/settings-hub.ts`): সব কাস্টম সেটিংস এক ক্লিকে ডিফল্ট অবস্থায় ফিরিয়ে আনা (Reset Settings)
- **#316** (`settings/settings-hub.ts`): এক ডিভাইসের সেটিংস অন্য ডিভাইসে অটো-সিঙ্ক করা (Settings Sync)
- **#317** (`settings/settings-hub.ts`): ফাইল বা PDF ডাউনলোডের আগে লোকেশন জিজ্ঞেস করার অপশন
- **#318** (`settings/settings-hub.ts`): কুকি ও লোকাল স্টোরেজ ব্যবহারের বিস্তারিত নিয়ন্ত্রণ ────────────────────────────────────────────────────────────────────────────────────────────────
- **#319** (`onboarding/welcome-tour.ts`): নতুন ইউজার প্রথমবার ঢুকলে ভাষা, থিম ও পছন্দের বিষয় বেছে নেওয়ার সংক্ষিপ্ত কার্ড
- **#320** (`onboarding/welcome-tour.ts`): জটিল কোনো মেনু বা ৩-ডট অপশন সহজে চিনিয়ে দেওয়ার ১-মিনিটের গাইড
- **#321** (`onboarding/welcome-tour.ts`): প্ল্যাটফর্মে নতুন কোনো ফিচার বা রিপোর্ট সেক্টর যোগ হলে তার সংক্ষিপ্ত তালিকা (What's New)
- **#322** (`onboarding/welcome-tour.ts`): প্রথমবার আর্কাইভে ঢুকলে ফ্রি ও পেইড জোনের পার্থক্য বোঝানোর ছোট টুলটিপ
- **#323** (`onboarding/welcome-tour.ts`): ওয়েলকাম গাইড যেকোনো সময় স্কিপ বা পুনরায় দেখার অপশন
- **#324** (`onboarding/welcome-tour.ts`): বয়স্ক বা নতুন ইন্টারনেট ব্যবহারকারীদের জন্য বড় বাটন ও সহজ নির্দেশিকাসহ মোড (Large- UI Mode)
- **#325** (`onboarding/welcome-tour.ts`): কীবোর্ডে ? চাপলেই সব শর্টকাট এক স্ক্রিনে দেখা (Shortcut Cheat-Sheet)
- **#326** (`onboarding/welcome-tour.ts`): টাকা খরচ করার আগেই ডেমো ক্রেডিট দিয়ে কীভাবে রিপোর্ট আনলক ও নোট নিতে হয় তা হাতে-কলমে শেখার সুবিধা (Onboarding Sandbox) ────────────────────────────────────────────────────────────────────────────────────────────────
- **#327** (`offline/pwa-offline.ts`): Android, iOS, Windows, macOS ও Linux-এ এক ক্লিকে App Install (PWA) বাটন
- **#328** (`offline/pwa-offline.ts`): ইন্টারনেট সংযোগ ছাড়া পড়ার জন্য সেভ করা রিপোর্ট (Offline Reading Storage)
- **#329** (`offline/pwa-offline.ts`): নিষ্ক্রিয় ট্যাবের মেমোরি খালি করে অ্যাপ ফাস্ট রাখা (Memory Saver Mode)
- **#330** (`offline/pwa-offline.ts`): ফোনের বা ল্যাপটপের চার্জ কমে গেলে অ্যানিমেশন কমিয়ে চার্জ বাঁচানো (Battery Saver)
- **#331** (`offline/pwa-offline.ts`): স্লো ইন্টারনেটে ছবি বা স্লাইড বন্ধ রেখে শুধু লেখা দ্রুত লোড করা (Low-Data Mode)
- **#332** (`offline/pwa-offline.ts`): লিংকে ক্লিক করার আগেই ব্যাকগ্রাউন্ডে পেজ লোড করে রাখা (Preload Pages)
- **#333** (`offline/pwa-offline.ts`): ইন্টারনেট সংযোগ চলে গেলে বা ফিরে এলে ওপরে সতর্কবার্তা ব্যানার
- **#334** (`offline/pwa-offline.ts`): অ্যাপের ভেতরে জমে থাকা অস্থায়ী ক্যাশ ফাইল পরিষ্কার করার বাটন
- **#335** (`offline/offline-fallback.ts`): নতুন ফিচার যোগ হলে পেজ রিফ্রেশ করার জন্য সূক্ষ্ম বার্তা দেখানো (Zero-Downtime Update Toast)
- **#336** (`offline/offline-fallback.ts`): ইন্টারনেট না থাকলে ওপেন না হওয়া পেজের বদলে সেভ করা অফলাইন রিপোর্টগুলো দেখানো (Offline Fallback Page) ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৯ │ src/community-tools/ কাজ: কমিউনিটি, মেসেজিং, নোটিফিকেশন, সাপোর্ট, প্রতিষ্ঠান, ইউটিলিটি ও অ্যাডমিন মোট: ৮টি ফোল্ডার · ২৪টি ফাইল (+৮টি index.ts) · ৯৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
