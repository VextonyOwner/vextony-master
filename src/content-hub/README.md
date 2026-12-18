# `src/content-hub/`

## Responsibility

- English: Catalog, discovery, search, and data exploration.
- বাংলা: ক্যাটালগ, আবিষ্কার ফিড, সার্চ ও ডেটা এক্সপ্লোরার।

## Planned files

- `src/content-hub/catalog/archive-browser.ts` — planned; implementation not created; #001, #002, #003, #004, #005, #006, #007, #008
- `src/content-hub/catalog/catalog-loader.ts` — planned; implementation not created; #009, #010
- `src/content-hub/catalog/dynamic-button-grid.tsx` — implemented source present; #011, #012
- `src/content-hub/catalog/executive-vault-panel.tsx` — implemented source present; #015, #016
- `src/content-hub/catalog/index.ts` — planned; implementation not created
- `src/content-hub/catalog/master-grid-orchestrator.tsx` — planned; implementation not created; #013, #014
- `src/content-hub/catalog/open-archive-panel.tsx` — implemented source present; #017, #018
- `src/content-hub/catalog/open-routes-manifest.ts` — implemented source present; #019
- `src/content-hub/data-explorer/index.ts` — planned; implementation not created
- `src/content-hub/data-explorer/interactive-poll-vs-battle.ts` — planned; implementation not created; #060
- `src/content-hub/data-explorer/market-charts.ts` — planned; implementation not created; #051, #052, #053, #054, #055, #056, #057, #058
- `src/content-hub/data-explorer/metric-overlay.ts` — planned; implementation not created; #059
- `src/content-hub/discovery/dynamic-feed.tsx` — implemented source present; #027, #028
- `src/content-hub/discovery/home-feed.ts` — planned; implementation not created; #020, #021, #022, #023, #024, #025, #026
- `src/content-hub/discovery/index.ts` — planned; implementation not created
- `src/content-hub/discovery/topic-vortex-engine.ts` — implemented source present; #029
- `src/content-hub/index.ts` — planned; implementation not created
- `src/content-hub/search/index.ts` — planned; implementation not created
- `src/content-hub/search/instant-search-client.js` — implemented source present; #049
- `src/content-hub/search/instant-search.ts` — implemented source present; #030, #031, #032, #033, #034, #035, #036, #037
- `src/content-hub/search/search-filters.ts` — planned; implementation not created; #038, #039, #040, #041, #042, #043, #044, #045
- `src/content-hub/search/search-ranking-brain.ts` — planned; implementation not created; #050
- `src/content-hub/search/smart-search.ts` — planned; implementation not created; #046, #047, #048

## Blueprint features

- **#001** (`catalog/archive-browser.ts`): Open Archive-এর ফ্রি ও পেইড জোনের পরিষ্কার বাটন ব্যবস্থা
- **#002** (`catalog/archive-browser.ts`): Executive Archive-এর সেক্টর অনুযায়ী ফ্রি ও পেইড জোনের বাটন
- **#003** (`catalog/archive-browser.ts`): প্রতিটি ধাপে আলাদা মিনিমাল সার্চ বার (Search...)
- **#004** (`catalog/archive-browser.ts`): ভেতরের ক্লাস্টারগুলোকে সাব-বাটন না বানিয়ে বোল্ড Section Headers আকারে দেখানো
- **#005** (`catalog/archive-browser.ts`): মোবাইলে এক টানে নির্দিষ্ট ক্লাস্টারে যাওয়ার Horizontal Quick-Jump Pills
- **#006** (`catalog/archive-browser.ts`): সেক্টরে ক্লিক করা মাত্রই সরাসরি সার্চ বার ও রিপোর্ট শিরোনামের তালিকা দেখানো
- **#007** (`catalog/archive-browser.ts`): হলুদ রঙমুক্ত রয়্যাল ইন্ডিগো ও টাইটানিয়াম কার্ড ডিজাইন
- **#008** (`catalog/archive-browser.ts`): ইউজার যে সেক্টরে বেশি ক্লিক করে সেটিকে অটোমেটিক সবার ওপরে সাজানো (Most Used Ranking)
- **#009** (`catalog/catalog-loader.ts`): প্রতিটি সেক্টরে মোট কয়টি রিপোর্ট বা আইটেম আছে তার লাইভ সংখ্যা ব্যাজ
- **#010** (`catalog/catalog-loader.ts`): content-data ফোল্ডারের ফাইলগুলো থেকে নিরাপদ শিরোনাম, সারসংক্ষেপ ও রেফারেন্স লোড করার সার্ভার ইঞ্জিন
- **#011** (`catalog/dynamic-button-grid.tsx`): হোমপেজ ও ভল্ট ড্যাশবোর্ডে মূল ক্যাটাগরি বাটনগুলোকে সুন্দর গ্রিড আকারে দেখানোর কম্পোনেন্ট।
- **#012** (`catalog/dynamic-button-grid.tsx`): ইউজারের ক্লিক ও ব্যবহারের ওপর ভিত্তি করে বাটনগুলো সাজানো এবং রেসপন্সিভ মোবাইল-ডেস্কটপ লেআউট নিয়ন্ত্রণ করে।
- **#013** (`catalog/master-grid-orchestrator.tsx`): পুরো ওয়েবসাইটের মূল ড্যাশবোর্ড কন্ট্রোলার, যা ট্যাব পরিবর্তন, সার্চ ফিল্টার, থিম মোড এবং কন্টেন্ট কার্ডগুলোকে একসাথে পরিচালনা করে।
- **#014** (`catalog/master-grid-orchestrator.tsx`): ইউজার কোন রিপোর্ট বা টুল আনলক করেছে তা ট্র্যাক করে স্ক্রিনে আপডেট দেখায়।
- **#015** (`catalog/executive-vault-panel.tsx`): Executive Archive (২৭টি সেক্টর)-এর ফ্রি ও পেইড জোনের রিপোর্টগুলো দেখানোর মূল প্যানেল।
- **#016** (`catalog/executive-vault-panel.tsx`): প্রতিটি ইন্ডাস্ট্রি সেক্টরের ভেতরে রিপোর্টের তালিকা, সার্চ বার এবং ক্রেডিট লক ব্যাজ প্রদর্শন করে।
- **#017** (`catalog/open-archive-panel.tsx`): Open Archive (২৩টি ইনভেন্টরি)-এর কন্টেন্ট, কোর্স, সার্ভিস ও টুলসগুলোকে ক্লাস্টার হেডার আকারে দেখানোর ব্রাউজার প্যানেল।
- **#018** (`catalog/open-archive-panel.tsx`): মোবাইল ইউজারদের জন্য দ্রুত ক্লাস্টারে যাওয়ার কুইক-জাম্প পিলস এবং সার্চ সুবিধা দেয়।
- **#019** (`catalog/open-routes-manifest.ts`): ফ্রি জোনের কোন কোন কন্টেন্ট ও রুট সবার জন্য উন্মুক্ত এবং গুগল সার্চ বটের জন্য ইনডেক্সযোগ্য, তার তালিকা নিয়ন্ত্রণ করে। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#020** (`discovery/home-feed.ts`): হোমপেজের প্রধান ৩টি প্রাইওরিটি ট্যাব (Trending, Executive Reports, Open Archive)
- **#021** (`discovery/home-feed.ts`): মাঝখানে কোনো বিজ্ঞাপন বা অপ্রয়োজনীয় প্যারাগ্রাফ ছাড়া পরিচ্ছন্ন ইনফিনিট স্ক্রল রিডিং ফিড
- **#022** (`discovery/home-feed.ts`): পাঠকদের পঠন ও রিঅ্যাকশন অনুযায়ী জনপ্রিয় রিপোর্টগুলো সবার ওপরে আনা (Trending Ranker)
- **#023** (`discovery/home-feed.ts`): নতুন প্রকাশিত ও সম্প্রতি আপডেট হওয়া রিপোর্টের New / Updated ব্যাজ
- **#024** (`discovery/home-feed.ts`): ইউজারের পছন্দের সেক্টর অনুযায়ী ব্যক্তিগতকৃত ফিড (Curated For You)
- **#025** (`discovery/home-feed.ts`): এক ক্লিকে ফিডের নতুন রিপোর্ট রিফ্রেশ করার বাটন
- **#026** (`discovery/home-feed.ts`): ইউজার চাইলে হোমপেজের কার্ড বা সেকশনগুলোকে ড্র্যাগ-অ্যান্ড-ড্রপ করে ওপরে-নিচে সাজানো
- **#027** (`discovery/dynamic-feed.tsx`): হোমপেজের নিচে পরিচ্ছন্ন ইনফিনিট স্ক্রল রিডিং ফিড রেন্ডার করার UI কম্পোনেন্ট।
- **#028** (`discovery/dynamic-feed.tsx`): পাঠকদের জন্য নতুন ও ট্রেন্ডিং রিপোর্টগুলোর শিরোনাম, সারসংক্ষেপ এবং পড়ার সময় কার্ড আকারে দেখায়।
- **#029** (`discovery/topic-vortex-engine.ts`): ইউজারের আগ্রহ ও কুয়েরি অনুযায়ী প্রাসঙ্গিক কন্টেন্ট ও ডেটা পাইপলাইন সাজিয়ে দেওয়ার ডিসকভারি ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#030** (`search/instant-search.ts`): টাইপ করার সাথে সাথে ট্রেন্ডিং সাজেশন ও দ্রুত ফলাফল দেখানো (Instant Autocomplete)
- **#031** (`search/instant-search.ts`): সার্চ বক্সে টাইপ করার সময় সাজেশন অন/অফ করার সুইচ
- **#032** (`search/instant-search.ts`): হুবহু বাক্য মিলিয়ে খোঁজার অপারেটর ("exact phrase")
- **#033** (`search/instant-search.ts`): কোনো শব্দ বাদ দিয়ে খোঁজার অপারেটর (-exclude)
- **#034** (`search/instant-search.ts`): শুধু শিরোনামের ভেতরে খোঁজার অপারেটর (intitle:)
- **#035** (`search/instant-search.ts`): দুটি শব্দের যেকোনো একটি খোঁজার অপারেটর (OR)
- **#036** (`search/instant-search.ts`): নির্দিষ্ট সাল বা সংখ্যার রেঞ্জ ফিল্টার (2020..2026)
- **#037** (`search/instant-search.ts`): হুবহু শব্দ মিলিয়ে সার্চ (Verbatim Search Mode)
- **#038** (`search/search-filters.ts`): বিভাগ অনুযায়ী ফিল্টার (All, Open Archive, Executive Reports, Videos, Tools)
- **#039** (`search/search-filters.ts`): সময় অনুযায়ী ফিল্টার (Any Time, Past 24 Hours, Past Week, Past Month, Past Year)
- **#040** (`search/search-filters.ts`): সেফসার্চ ফিল্টার (SafeSearch: Strict / Moderate)
- **#041** (`search/search-filters.ts`): সার্চ রেজাল্ট নতুন ট্যাবে ওপেন করার সুইচ
- **#042** (`search/search-filters.ts`): মুখে বলে সার্চ (Voice Search) এবং মুখে উত্তর শোনা (Spoken Answers)
- **#043** (`search/search-filters.ts`): ডকুমেন্ট বা চার্টের ছবি দিয়ে সম্পর্কিত রিপোর্ট খোঁজা (Visual Document Lookup)
- **#044** (`search/search-filters.ts`): খোলা রিপোর্টের ভেতরে নির্দিষ্ট শব্দ খুঁজে বের করা (Find in Page / Ctrl+F)
- **#045** (`search/search-filters.ts`): সার্চ হিস্ট্রি দেখা, পজ করা এবং এক ক্লিকে মুছে ফেলা
- **#046** (`search/smart-search.ts`): বানানে সামান্য ভুল করে সার্চ করলেও সঠিক রিপোর্ট খুঁজে বের করা (Typo-Tolerant Fuzzy Search)
- **#047** (`search/smart-search.ts`): নির্দিষ্ট সার্চ ফিল্টার সেভ করে রাখলে নতুন মিল পাওয়া মাত্রই অ্যালার্ট পাওয়া
- **#048** (`search/smart-search.ts`): একাডেমিক জার্নাল, সরকারি নথি ও স্বাধীন গবেষণার সূত্রগুলোকে আলাদা লেন্স দিয়ে ফিল্টার করা
- **#049** (`search/instant-search-client.js`): সার্চ বক্সে টাইপ করার সাথে সাথে তাৎক্ষণিক ফলাফল ফিল্টার ও সাজেশন দেখানোর ক্লায়েন্ট-সাইড সার্চ ইঞ্জিন।
- **#050** (`search/search-ranking-brain.ts`): সার্চ কুয়েরি বিশ্লেষণ করে সবচেয়ে প্রাসঙ্গিক আর্টিকেল, কোর্স বা টুলগুলোকে র‍্যাংকিং করে সবার ওপরে আনার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#051** (`data-explorer/market-charts.ts`): অর্থনীতি, ফাইন্যান্স ও ইন্ডাস্ট্রির পরিসংখ্যান পরিষ্কার গ্রাফ ও চার্ট আকারে দেখা
- **#052** (`data-explorer/market-charts.ts`): কোন বিষয়গুলো পাঠকরা সবচেয়ে বেশি খুঁজছেন ও পড়ছেন তার লাইভ তালিকা (Trending Topics Pulse)
- **#053** (`data-explorer/market-charts.ts`): ইউজারের পছন্দের বিষয়ে নতুন রিপোর্ট প্রকাশিত হলে ইমেইল বা অ্যাপে নোটিফিকেশন পাঠানো
- **#054** (`data-explorer/market-charts.ts`): দুটি ইন্ডাস্ট্রি বা দেশের অর্থনৈতিক ডেটা পাশাপাশি তুলনা করার টুল
- **#055** (`data-explorer/market-charts.ts`): গ্রাফ বা চার্টের নির্দিষ্ট বছরের ওপর আঙুল বা মাউস নিলে সঠিক সংখ্যা দেখা (Interactive Zoom & Tooltip)
- **#056** (`data-explorer/market-charts.ts`): বিভিন্ন দেশের কেন্দ্রীয় ব্যাংকের সভা ও অর্থনৈতিক রিপোর্ট প্রকাশের ক্যালেন্ডার
- **#057** (`data-explorer/market-charts.ts`): কোন খাতে প্রবৃদ্ধি বা পরিবর্তন সবচেয়ে বেশি হচ্ছে তার ভিজ্যুয়াল হিটম্যাপ
- **#058** (`data-explorer/market-charts.ts`): অর্থনৈতিক চার্টের ওপর ইউজার নিজেই দাগ টেনে বা নোট বসিয়ে বিশ্লেষণ সেভ করা
- **#059** (`data-explorer/metric-overlay.ts`): একই গ্রাফের ওপর দুটি ভিন্ন সূচক (যেমন মুদ্রাস্ফীতি বনাম বিনিয়োগ প্রবৃদ্ধি) একসাথে বসিয়ে তুলনা করা
- **#060** (`data-explorer/interactive-poll-vs-battle.ts`): যেকোনো দুটি অর্থনৈতিক নীতি, প্রযুক্তি বা কোম্পানির মধ্যে পাঠকদের লাইভ ভোট ও তুলনা (Compare A vs B) দেখানোর ইন্টারঅ্যাক্টিভ স্ক্রিন কার্ড। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০২ │ src/reading-studio/ কাজ: রিডার, হাইলাইট-নোট, ডকুমেন্ট ভিউ, ক্রিয়েটর স্টুডিও ও স্মার্ট সারসংক্ষেপ মোট: ৬টি ফোল্ডার · ১৯টি ফাইল (+৬টি index.ts) · ৬২টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
