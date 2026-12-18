# `src/app/`

## Responsibility

- English: Next.js pages, route handlers, and the application shell.
- বাংলা: Next.js পেজ, route handler ও অ্যাপ শেল।

## Planned files

- `src/app/about/page.tsx` — planned; implementation not created; #447
- `src/app/api/auth/[...nextauth]/route.ts` — planned; implementation not created; #454
- `src/app/api/cron/route.ts` — implemented source present; #456
- `src/app/api/health/route.ts` — planned; implementation not created; #455
- `src/app/api/search/route.ts` — implemented source present; #457
- `src/app/api/webhooks/sslcommerz/route.ts` — planned; implementation not created; #453
- `src/app/api/webhooks/stripe/route.ts` — planned; implementation not created; #452
- `src/app/app-shell.ts` — implemented source present at `src/app/app-shell.tsx`; #432, #433, #434, #435, #436, #437, #438, #439
- `src/app/contact/page.tsx` — planned; implementation not created; #450
- `src/app/layout.tsx` — implemented source present; #445
- `src/app/manifest.ts` — planned; implementation not created; #444
- `src/app/opengraph-image.tsx` — planned; implementation not created; #443
- `src/app/page.tsx` — implemented source present; #446
- `src/app/privacy-policy/page.tsx` — planned; implementation not created; #448
- `src/app/release-ledger.ts` — planned; implementation not created; #440
- `src/app/robots.ts` — planned; implementation not created; #442
- `src/app/sitemap.ts` — planned; implementation not created; #441
- `src/app/terms/page.tsx` — planned; implementation not created; #449
- `src/app/trust-center/page.tsx` — planned; implementation not created; #451

## Blueprint features

- **#432** (`app-shell.ts`): মূল অ্যাপ ও ওয়েবসাইটের ইউনিফাইড লেআউট ফ্রেম
- **#433** (`app-shell.ts`): সব ফোল্ডারের প্লাগ-অ্যান্ড-প্লে সংযোগ ব্যবস্থা (মূল কোডে হাত না দিয়ে নতুন ফিচার যোগ করা)
- **#434** (`app-shell.ts`): গ্লোবাল ইউজার সেশন, থিম ও কারেন্সি স্টেট সিঙ্ক
- **#435** (`app-shell.ts`): কোনো অংশে সাময়িক ত্রুটি হলে পুরো পেজ ক্র্যাশ না করে নিরাপদ রিকভারি স্ক্রিন (Error Boundary)
- **#436** (`app-shell.ts`): প্রোগ্রামিং ফাইল যেন কখনোই বাটন বা শিরোনাম হিসেবে না দেখায় তার ডিসপ্লে সেফটি গার্ড
- **#437** (`app-shell.ts`): পেজ লোডিংয়ের সময় স্মুথ স্কেলিটন শিমার (Skeleton Loader)
- **#438** (`app-shell.ts`): মডাল ও ড্রপডাউন পপ-আপের কেন্দ্রীয় স্তর নিয়ন্ত্রণ (Z-Index Layer Manager)
- **#439** (`app-shell.ts`): ভুল করে কোনো নোট মুছে ফেললে বা বুকমার্ক সরালে কীবোর্ডে Ctrl+Z বা Undo বাটনে চেপে আগের অবস্থায় ফেরা
- **#440** (`release-ledger.ts`): ওয়েব, মোবাইল এবং ডেস্কটপ অ্যাপের সব আপডেটের সমন্বিত ভার্সন ইতিহাস (Cross-Platform Release Ledger)
- **#441** (`sitemap.ts`): নতুন আর্টিকেল বা টুল যোগ হওয়া মাত্রই ২৬৪টি ভাষার লিংক স্বয়ংক্রিয়ভাবে গুগলকে দেওয়ার ডাইনামিক সাইটম্যাপ।
- **#442** (`robots.ts`): গুগল ও বিং বটকে ফ্রি জোনের সব পেজ ইনডেক্স করার অনুমতি দেওয়া এবং পেইড/অ্যাডমিন পেজ গোপন রাখার গার্ড।
- **#443** (`opengraph-image.tsx`): রিপোর্ট বা টুলের লিংক ফেসবুক বা হোয়াটসঅ্যাপে শেয়ার করলে স্বয়ংক্রিয়ভাবে সুন্দর প্রিভিউ কার্ড ছবি তৈরি করা।
- **#444** (`manifest.ts`): মোবাইল ফোনে ওয়েবসাইটটি অ্যাপ আকারে ইনস্টল (PWA) করার অফিশিয়াল কনফিগারেশন।
- **#445** (`layout.tsx`): পুরো ওয়েবসাইট ও অ্যাপের মূল রুট লেআউট, ফন্ট ও মেটাডেটা ফ্রেম।
- **#446** (`page.tsx`): ওয়েবসাইটের মূল হোমপেজ প্রবেশদ্বার। ────────────────────────────────────────────────────────────────────────────────────────────
- **#447** (`about/page.tsx`): প্রতিষ্ঠানের অফিশিয়াল পরিচয়, লক্ষ্য ও কার্যপদ্ধতি পেজ (/about)। ────────────────────────────────────────────────────────────────────────────────────────────
- **#448** (`privacy-policy/page.tsx`): ইউজারের ব্যক্তিগত তথ্য ও গোপনীয়তা রক্ষার নীতিমালা পেজ (/privacy-policy)। ────────────────────────────────────────────────────────────────────────────────────────────
- **#449** (`terms/page.tsx`): প্ল্যাটফর্ম ব্যবহারের শর্তাবলি এবং Zero-Loss ক্রেডিট সংরক্ষণ নীতিমালা পেজ (/terms)। ────────────────────────────────────────────────────────────────────────────────────────────
- **#450** (`contact/page.tsx`): অফিশিয়াল যোগাযোগ, ঠিকানা এবং কাস্টমার সাপোর্ট ফর্ম পেজ (/contact)। ────────────────────────────────────────────────────────────────────────────────────────────
- **#451** (`trust-center/page.tsx`): পাবলিক ট্রাস্ট পোর্টাল (/trust-center), যেখানে শরিয়াহ অডিট, ডেটা এনক্রিপশন ও প্রাইভেসি সার্টিফিকেট দেখা যাবে। ────────────────────────────────────────────────────────────────────────────────────────────
- **#452** (`api/webhooks/stripe/route.ts`): আন্তর্জাতিক কার্ডে পেমেন্ট সফল হওয়া মাত্রই Stripe থেকে গোপন সিগন্যাল যাচাই করে ইউজারের ওয়ালেটে ক্রেডিট যোগ করার আসল দরজা। ────────────────────────────────────────────────────────────────────────────────────
- **#453** (`api/webhooks/sslcommerz/route.ts`): বাংলাদেশি বিকাশ, নগদ ও কার্ড পেমেন্ট সফল হলে তাৎক্ষণিক ক্রেডিট আনলক করার ওয়েবহুক দরজা। ────────────────────────────────────────────────────────────────────────────────────────
- **#454** (`api/auth/[...nextauth]/route.ts`): Google, Apple, Email OTP এবং Passkey লগইনের আসল অথেনটিকেশন সার্ভার রুট। ────────────────────────────────────────────────────────────────────────────────────────
- **#455** (`api/health/route.ts`): মনিটরিং বট (UptimeRobot / Vercel) প্রতি মিনিটে এই দরজায় নক করে চেক করবে ডেটাবেজ, সার্চ ও পেমেন্ট ইঞ্জিন ১০০% সুস্থ আছে কি না। ────────────────────────────────────────────────────────────────────────────────────────
- **#456** (`api/cron/route.ts`): নির্ধারিত সময়ে ব্যাকগ্রাউন্ড টাস্ক চালানোর সার্ভার রুট। ────────────────────────────────────────────────────────────────────────────────────────
- **#457** (`api/search/route.ts`): সার্চ কুয়েরি প্রসেস করার সার্ভার API রুট। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১২ │ src/styles/ কাজ: থিম, কালার, কনট্রাস্ট ও ভিজ্যুয়াল স্টাইল মোট: ১টি ফোল্ডার · ৫টি ফাইল (+১টি index.ts) · ১৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
