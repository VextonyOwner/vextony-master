# `src/seo-growth/`

## Responsibility

- English: Search visibility, structured metadata, and indexing.
- বাংলা: সার্চে দৃশ্যমানতা, কাঠামোবদ্ধ মেটাডেটা ও ইনডেক্সিং।

## Planned files

- `src/seo-growth/ai-citation-optimizer.ts` — planned; implementation not created; #298
- `src/seo-growth/index.ts` — implemented source present
- `src/seo-growth/indexnow-instant-ping.ts` — planned; implementation not created; #299
- `src/seo-growth/json-ld-schema.ts` — planned; implementation not created; #297
- `src/seo-growth/llms-full.ts` — planned; implementation not created; #300
- `src/seo-growth/seo-metadata-generator.ts` — implemented source present; #115

## Blueprint features

- **#115** (`seo-metadata-generator.ts`): প্রতিটি আর্টিকেল ও পেজের জন্য গুগল-বান্ধব SEO শিরোনাম (Title), বিবরণ (Meta Description) এবং ওপেনগ্রাফ ট্যাগ তৈরির ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#297** (`json-ld-schema.ts`): গুগল সার্চে আপনার আর্টিকেল, কোর্স, FAQ এবং রিভিউগুলোকে স্টার রেটিং ও প্রশ্নোত্তরসহ (Rich Snippets) আকর্ষণীয়ভাবে দেখানোর স্ট্রাকচার্ড ডেটা জেনারেটর।
- **#298** (`ai-citation-optimizer.ts`): প্রতিটি আর্টিকেল ও টুলের শুরুতে সংক্ষিপ্ত "Direct Answer Block" সাজানো, যাতে ChatGPT, Perplexity ও Google AI Overview-তে আপনার সাইট ১ নম্বরে উদ্ধৃত (Cite) হয়।
- **#299** (`indexnow-instant-ping.ts`): আপনার সাইটে নতুন কোনো আর্টিকেল বা টুল পাবলিশ হওয়ার সাথে সাথেই Microsoft Bing, Yandex এবং সার্চ ইঞ্জিনগুলোকে সরাসরি সিগন্যাল (IndexNow API) পাঠিয়ে ১ মিনিটের মধ্যে ইনডেক্স করানো।
- **#300** (`llms-full.ts`): এআই সার্চ ইঞ্জিনগুলোর (ChatGPT, Claude, Perplexity) জন্য আপনার সাইটের সব কন্টেন্ট ও টুলসের পূর্ণাঙ্গ মেশিন-রিডেবল ইনডেক্স জেনারেটর। ████████████████████████████████████████████████████████████████████████████████████████████████████ █ স্তর গ ▸ ব্যবহারকারী ও কমিউনিটি ████████████████████████████████████████████████████████████████████████████████████████████████████ ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৮ │ src/user-workspace/ কাজ: অ্যাকাউন্ট, সেটিংস, অনবোর্ডিং ও অফলাইন মোট: ৫টি ফোল্ডার · ৭টি ফাইল (+৫টি index.ts) · ৩৬টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
