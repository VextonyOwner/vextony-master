# `src/workers/`

## Responsibility

- English: Scheduled jobs, agent construction, and experiments.
- বাংলা: নির্ধারিত কাজ, agent নির্মাণ ও পরীক্ষা।

## Planned files

- `src/workers/ab-testing-engine.ts` — planned; implementation not created; #632
- `src/workers/agent-constructor.tsx` — implemented source present; #634
- `src/workers/automated-db-snapshot.ts` — planned; implementation not created; #631
- `src/workers/automation-logic.ts` — implemented source present; #633
- `src/workers/feature-experiments.ts` — planned; implementation not created; #627, #628, #629, #630
- `src/workers/index.ts` — planned; implementation not created
- `src/workers/scheduled-tasks.ts` — planned; implementation not created; #623, #624, #625, #626

## Blueprint features

- **#623** (`scheduled-tasks.ts`): প্রতি সপ্তাহে স্বয়ংক্রিয়ভাবে সেরা রিপোর্টগুলোর সংকলন তৈরি ও পাঠানো (Scheduled Digest Trigger)
- **#624** (`scheduled-tasks.ts`): নির্দিষ্ট সময় পর পুরানো অস্থায়ী নোটিফিকেশন বা ড্রাফট স্বয়ংক্রিয়ভাবে আর্কাইভ করা (Auto-Archive Engine)
- **#625** (`scheduled-tasks.ts`): মেয়াদ শেষ হওয়া প্যাকেজের অব্যবহৃত ক্রেডিট স্বয়ংক্রিয়ভাবে ফ্রোজেন আমানত ভল্টে স্থানান্তর (Credit Expiry Rollover Cron)
- **#626** (`scheduled-tasks.ts`): রিপোর্টের ভেতরের রেফারেন্স লিংকগুলো সচল আছে কি না তা নিয়মিত যাচাই করা (Broken Link Checker)
- **#627** (`feature-experiments.ts`): আগ্রহী ইউজারদের জন্য নতুন রিডিং মোড বা টুলস সবার আগে পরীক্ষা করার সুযোগ (Early Access Lab)
- **#628** (`feature-experiments.ts`): ভবিষ্যতে কোন ফিচারটি আগে বানানো উচিত সে বিষয়ে ইউজারদের ভোট নেওয়া (Feature Voting Board)
- **#629** (`feature-experiments.ts`): কোনো পেজ বা মেনু ব্যবহার করতে সহজ লাগছে কি না তা জানানোর সংক্ষিপ্ত ১-ক্লিক বাটন (Usability Feedback)
- **#630** (`feature-experiments.ts`): আগামী মাসে কোন বিষয়ের ওপর গভীর গবেষণা হওয়া উচিত তা নিয়ে পাঠকদের উন্মুক্ত ভোট (Reader Editorial Priorities)
- **#631** (`automated-db-snapshot.ts`): প্রতিদিন রাত ৩টায় আপনার পুরো ডেটাবেজের একটি এনক্রিপ্টেড ব্যাকআপ কপি আলাদা ক্লাউড স্টোরেজে (AWS S3 / Cloudflare R2) পাঠিয়ে রাখা।
- **#632** (`ab-testing-engine.ts`): ওয়েবসাইটের দুটি আলাদা বাটন রঙ বা প্যাকেজ প্রাইস ৫০%-৫০% ইউজারকে দেখিয়ে কোনটিতে বিক্রি বেশি হচ্ছে তা বৈজ্ঞানিকভাবে পরীক্ষা করা।
- **#633** (`automation-logic.ts`): ব্যাকগ্রাউন্ডে স্বয়ংক্রিয়ভাবে চলা শিডিউলড টাস্ক ইঞ্জিন।
- **#634** (`agent-constructor.tsx`): অটোমেটেড ওয়ার্কফ্লো ও এজেন্ট তৈরির মডিউল। ████████████████████████████████████████████████████████████████████████████████████████████████████ █ স্তর ছ ▸ নিরাপত্তা, আইন ও অবকাঠামো ████████████████████████████████████████████████████████████████████████████████████████████████████ ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ২৩ │ src/security/ কাজ: লগইন, 2FA, অ্যাক্সেস কন্ট্রোল, এনক্রিপশন ও আক্রমণ প্রতিরোধ মোট: ১টি ফোল্ডার · ৪২টি ফাইল (+১টি index.ts) · ৮১টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
