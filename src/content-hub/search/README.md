# `src/content-hub/search/`

## Responsibility

- English: Holds the planned search modules and their related features.
- বাংলা: এই ফোল্ডারে search সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/content-hub/search/index.ts` — planned; implementation not created
- `src/content-hub/search/instant-search-client.js` — implemented source present; #049
- `src/content-hub/search/instant-search.ts` — implemented source present; #030, #031, #032, #033, #034, #035, #036, #037
- `src/content-hub/search/search-filters.ts` — planned; implementation not created; #038, #039, #040, #041, #042, #043, #044, #045
- `src/content-hub/search/search-ranking-brain.ts` — planned; implementation not created; #050
- `src/content-hub/search/smart-search.ts` — planned; implementation not created; #046, #047, #048

## Blueprint features

- **#030** (`instant-search.ts`): টাইপ করার সাথে সাথে ট্রেন্ডিং সাজেশন ও দ্রুত ফলাফল দেখানো (Instant Autocomplete)
- **#031** (`instant-search.ts`): সার্চ বক্সে টাইপ করার সময় সাজেশন অন/অফ করার সুইচ
- **#032** (`instant-search.ts`): হুবহু বাক্য মিলিয়ে খোঁজার অপারেটর ("exact phrase")
- **#033** (`instant-search.ts`): কোনো শব্দ বাদ দিয়ে খোঁজার অপারেটর (-exclude)
- **#034** (`instant-search.ts`): শুধু শিরোনামের ভেতরে খোঁজার অপারেটর (intitle:)
- **#035** (`instant-search.ts`): দুটি শব্দের যেকোনো একটি খোঁজার অপারেটর (OR)
- **#036** (`instant-search.ts`): নির্দিষ্ট সাল বা সংখ্যার রেঞ্জ ফিল্টার (2020..2026)
- **#037** (`instant-search.ts`): হুবহু শব্দ মিলিয়ে সার্চ (Verbatim Search Mode)
- **#038** (`search-filters.ts`): বিভাগ অনুযায়ী ফিল্টার (All, Open Archive, Executive Reports, Videos, Tools)
- **#039** (`search-filters.ts`): সময় অনুযায়ী ফিল্টার (Any Time, Past 24 Hours, Past Week, Past Month, Past Year)
- **#040** (`search-filters.ts`): সেফসার্চ ফিল্টার (SafeSearch: Strict / Moderate)
- **#041** (`search-filters.ts`): সার্চ রেজাল্ট নতুন ট্যাবে ওপেন করার সুইচ
- **#042** (`search-filters.ts`): মুখে বলে সার্চ (Voice Search) এবং মুখে উত্তর শোনা (Spoken Answers)
- **#043** (`search-filters.ts`): ডকুমেন্ট বা চার্টের ছবি দিয়ে সম্পর্কিত রিপোর্ট খোঁজা (Visual Document Lookup)
- **#044** (`search-filters.ts`): খোলা রিপোর্টের ভেতরে নির্দিষ্ট শব্দ খুঁজে বের করা (Find in Page / Ctrl+F)
- **#045** (`search-filters.ts`): সার্চ হিস্ট্রি দেখা, পজ করা এবং এক ক্লিকে মুছে ফেলা
- **#046** (`smart-search.ts`): বানানে সামান্য ভুল করে সার্চ করলেও সঠিক রিপোর্ট খুঁজে বের করা (Typo-Tolerant Fuzzy Search)
- **#047** (`smart-search.ts`): নির্দিষ্ট সার্চ ফিল্টার সেভ করে রাখলে নতুন মিল পাওয়া মাত্রই অ্যালার্ট পাওয়া
- **#048** (`smart-search.ts`): একাডেমিক জার্নাল, সরকারি নথি ও স্বাধীন গবেষণার সূত্রগুলোকে আলাদা লেন্স দিয়ে ফিল্টার করা
- **#049** (`instant-search-client.js`): সার্চ বক্সে টাইপ করার সাথে সাথে তাৎক্ষণিক ফলাফল ফিল্টার ও সাজেশন দেখানোর ক্লায়েন্ট-সাইড সার্চ ইঞ্জিন।
- **#050** (`search-ranking-brain.ts`): সার্চ কুয়েরি বিশ্লেষণ করে সবচেয়ে প্রাসঙ্গিক আর্টিকেল, কোর্স বা টুলগুলোকে র‍্যাংকিং করে সবার ওপরে আনার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
