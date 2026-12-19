# `src/community-tools/notifications/`

## Responsibility

- English: Holds the planned notifications modules and their related features.
- বাংলা: এই ফোল্ডারে notifications সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/community-tools/notifications/alert-center.ts` — planned; implementation not created; #359, #360, #361, #362, #363, #364, #365
- `src/community-tools/notifications/announcement-signal-distributor.ts` — implemented source present; #296
- `src/community-tools/notifications/index.ts` — implemented source present
- `src/community-tools/notifications/whatsapp-telegram-digest.ts` — planned; implementation not created; #366

## Blueprint features

- **#296** (`announcement-signal-distributor.ts`): নতুন রিপোর্ট, অফার বা গুরুত্বপূর্ণ আপডেটের বার্তা বিভিন্ন চ্যানেলে পৌঁছে দেওয়ার ডিস্ট্রিবিউটর। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৭ │ src/seo-growth/ কাজ: গুগল ও এআই সার্চে র‍্যাংকিং মোট: ১টি ফোল্ডার · ৪টি ফাইল (+১টি index.ts) · ৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
- **#359** (`alert-center.ts`): ওপরের বেল আইকনে ক্লিক করলে নতুন রিপোর্ট, অফার ও কমেন্ট রিপ্লাই দেখা (Notification Drawer)
- **#360** (`alert-center.ts`): ফোন বা কম্পিউটারের লক-স্ক্রিনে জরুরি আপডেট পাঠানোর অনুমতি নিয়ন্ত্রণ (Push Alerts)
- **#361** (`alert-center.ts`): কোন ধরনের নোটিফিকেশন চালু থাকবে আর কোনটি বন্ধ থাকবে তার সুইচ (Alert Preferences)
- **#362** (`alert-center.ts`): এক ক্লিকে সব পুরানো নোটিফিকেশন পরিষ্কার করা (Mark All as Read)
- **#363** (`alert-center.ts`): রাতের বেলা বা কাজের সময় সব নোটিফিকেশন নীরব রাখার সময়সূচি (Quiet Hours / Do Not Disturb)
- **#364** (`alert-center.ts`): নিউজলেটার সাবস্ক্রাইব করার আগেই নমুনা ইমেইল দেখে নেওয়া (Digest Preview)
- **#365** (`alert-center.ts`): কোনো অর্থনৈতিক সূচক বা মুদ্রার বিনিময় হার নির্দিষ্ট সীমায় পৌঁছালে তাৎক্ষণিক অ্যালার্ট পাঠানো
- **#366** (`whatsapp-telegram-digest.ts`): শুধু ইমেইলের ওপর নির্ভর না করে, ইউজার চাইলে তার হোয়াটসঅ্যাপ বা টেলিগ্রামে প্রতি শুক্রবার সেরা ১টি রিপোর্ট বা বাজারের আপডেট পাওয়ার অপশন। ────────────────────────────────────────────────────────────────────────────────────────────────
