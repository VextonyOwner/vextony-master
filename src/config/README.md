# `src/config/`

## Responsibility

- English: Localization, formatters, and application configuration.
- বাংলা: লোকালাইজেশন, ফরম্যাটার ও অ্যাপ কনফিগারেশন।

## Planned files

- `src/config/bilingual-subdomain.ts` — implemented source present; #540, #541, #542
- `src/config/feature-flag-evaluator.ts` — planned; implementation not created; #544
- `src/config/formatters.ts` — planned; implementation not created; #543
- `src/config/index.ts` — planned; implementation not created
- `src/config/language-registry.ts` — planned; implementation not created; #532, #533, #534, #535, #536, #537, #538, #539
- `src/config/live-language-manager.js` — implemented source present; #545
- `src/config/localization-brain.ts` — planned; implementation not created; #546
- `src/config/release-ledger.ts` — planned; implementation not created; #440

## Blueprint features

- **#440** (`release-ledger.ts`): ওয়েব, মোবাইল এবং ডেস্কটপ অ্যাপের সব আপডেটের সমন্বিত ভার্সন ইতিহাস (Cross-Platform Release Ledger)
- **#532** (`language-registry.ts`): ২৬৪টি ভাষা ও সাবডোমেন সিলেক্টর (en., bn., ar., es., fr., ja. ইত্যাদি)
- **#533** (`language-registry.ts`): ভাষার নাম লিখে দ্রুত খুঁজে বের করার ইনস্ট্যান্ট সার্চ বক্স
- **#534** (`language-registry.ts`): আরবি, উর্দু, ফার্সি ও হিব্রু ভাষার জন্য স্বয়ংক্রিয় ডান-থেকে-বামে (Auto-RTL) লেআউট
- **#535** (`language-registry.ts`): ভিনদেশি ভাষার আর্টিকেল এক ক্লিকে নিজের ভাষায় অনুবাদ (In-Page Translate)
- **#536** (`language-registry.ts`): মূল ভাষার পাশাপাশি বিকল্প পঠনযোগ্য ভাষা (Secondary Languages) নির্বাচন
- **#537** (`language-registry.ts`): অন-স্ক্রিন বহুভাষিক ভার্চুয়াল কীবোর্ড (Input Tools)
- **#538** (`language-registry.ts`): দেশভিত্তিক তারিখ, সংখ্যা ও স্থানীয় মুদ্রার ফরম্যাট পরিবর্তন
- **#539** (`language-registry.ts`): ইউজারের ব্রাউজার ভাষা অনুযায়ী প্রথম ভিজিটে অটো-সাজেশন বার
- **#540** (`bilingual-subdomain.ts`): সাবডোমেন পরিবর্তন করলেও ইউজারের লগইন ও ওয়ালেট ব্যালেন্স অক্ষুণ্ণ রাখা
- **#541** (`bilingual-subdomain.ts`): ভিনদেশি রিপোর্ট পড়ার সময় মূল ভাষা ও অনুবাদ পাশাপাশি কলামে দেখা (Bilingual Dual- Column View)
- **#542** (`bilingual-subdomain.ts`): প্রতিবার ভিজিট করলে স্বয়ংক্রিয়ভাবে ইউজারের পছন্দের সাবডোমেনে (bn. বা en.) যাওয়া
- **#543** (`formatters.ts`): তারিখ, সময়, টাকা ($10.00 / ৳১,২০০) এবং বড় সংখ্যা (1.2K) সুন্দরভাবে ফরম্যাট করার কমন হেল্পার ফাংশন।
- **#544** (`feature-flag-evaluator.ts`): কোনো নতুন ফিচার কোড বদলানো ছাড়াই নির্দিষ্ট দেশের বা নির্দিষ্ট ইউজারদের জন্য চালু বা বন্ধ করার রিমোট সুইচ।
- **#545** (`live-language-manager.js`): রিয়েল-টাইম ভাষা পরিবর্তন ও টেক্সট অনুবাদ ম্যানেজার।
- **#546** (`localization-brain.ts`): সাবডোমেন ও দেশভিত্তিক ভাষা রাউটিং লজিক। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৭ │ src/types/ কাজ: TypeScript টাইপ ঘোষণা মোট: ১টি ফোল্ডার · ২টি ফাইল (+১টি index.ts) · ২টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
