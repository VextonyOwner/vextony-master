# `src/engines/`

## Responsibility

- English: Shared analytics, AI routing, and verification engines.
- বাংলা: শেয়ার্ড অ্যানালিটিক্স, AI রাউটিং ও যাচাই ইঞ্জিন।

## Planned files

- `src/engines/ai-token-cost-watchdog.ts` — planned; implementation not created; #564
- `src/engines/conversion-funnel-tracker.ts` — planned; implementation not created; #566
- `src/engines/hallucination-citation-verifier.ts` — planned; implementation not created; #565
- `src/engines/index.ts` — implemented source present
- `src/engines/llm-fallback-router.ts` — planned; implementation not created; #563
- `src/engines/neural-pulse-reader.ts` — implemented source present; #567
- `src/engines/readership-analytics.ts` — planned; implementation not created; #558, #559, #560, #561, #562
- `src/engines/truth-verifier-v3.js` — implemented source present; #819

## Blueprint features

- **#558** (`readership-analytics.ts`): ইউজারের ব্যক্তিগত গোপনীয়তা বজায় রেখে কোন রিপোর্ট সবচেয়ে বেশি পড়া হচ্ছে তা গণনা করা (Privacy-Safe Telemetry)
- **#559** (`readership-analytics.ts`): ইউজার নিজে গত মাসে কয়টি রিপোর্ট পড়েছেন এবং কোন বিষয়ে বেশি আগ্রহী তার চার্ট (Personal Reading Insights)
- **#560** (`readership-analytics.ts`): সম্পাদকদের জন্য দেশ ও ভাষাভিত্তিক পাঠক সংখ্যার পরিসংখ্যান (Regional Readership Map)
- **#561** (`readership-analytics.ts`): পাঠকরা কী লিখে সার্চ করছেন কিন্তু এখনো রিপোর্ট নেই, তার তালিকা (Search Query Gap Report)
- **#562** (`readership-analytics.ts`): সব ডিভাইসে পেজ লোডিং স্পিড ও পারফরম্যান্স পর্যবেক্ষণ (Core Web Vitals Monitor)
- **#563** (`llm-fallback-router.ts`): Gemini সার্ভার ডাউন হলে বা লিমিট শেষ হলে ১ মিলিসেকেন্ডে স্বয়ংক্রিয়ভাবে রিকোয়েস্টটি Groq বা OpenAI-তে ঘুরিয়ে দেওয়া যেন সাইট কখনো বন্ধ না হয়।
- **#564** (`ai-token-cost-watchdog.ts`): প্রতি ঘণ্টায় কত টোকেন ও কত ডলার API খরচ হচ্ছে তা লাইভ হিসাব রাখা এবং দৈনিক বাজেট সীমা পার হলে অটো-লক করে বিল বিস্ফোরণ ঠেকানো।
- **#565** (`hallucination-citation-verifier.ts`): এআই কোনো আর্টিকেল বা তথ্য লিখলে, ভেতরের সূত্র বা লিংকগুলো আসলেই বাস্তব কি না তা পাবলিশ করার আগে যাচাই করা।
- **#566** (`conversion-funnel-tracker.ts`): কতজন ভিজিটর হোমপেজে এল → কতজন আর্টিকেল পড়ল → কতজন ওয়ালেটে গেল → কতজন পেমেন্ট করল, তার ধাপে ধাপে হিসাব রাখা।
- **#567** (`neural-pulse-reader.ts`): ইউজারের পাঠাভ্যাস ও ইন্টারঅ্যাকশন বিশ্লেষণকারী অ্যানালিটিক্স ইঞ্জিন। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ২০ │ src/ai-missions/ কাজ: এআই-চালিত ব্যাকএন্ড মিশন (লোকালাইজেশন, ডেটা ফিড, SEO, নিরাপত্তা) মোট: ৫টি ফোল্ডার · ২৭টি ফাইল (+৫টি index.ts) · ২৭টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
- **#819** (`truth-verifier-v3.js`): পুরনো ফ্যাক্ট-চেকিং স্ক্রিপ্ট।
