# `src/integrations/`

## Responsibility

- English: External service and provider integrations.
- বাংলা: বাহ্যিক সার্ভিস ও provider integration।

## Planned files

- `src/integrations/api-playground.ts` — planned; implementation not created; #603
- `src/integrations/device-sync.ts` — planned; implementation not created; #615, #616, #617, #618, #619
- `src/integrations/email-bounce-suppression.ts` — planned; implementation not created; #620
- `src/integrations/index.ts` — planned; implementation not created
- `src/integrations/podcast-rss-publisher.ts` — planned; implementation not created; #622
- `src/integrations/public-api.ts` — planned; implementation not created; #595, #596, #597, #598, #599, #600, #601, #602
- `src/integrations/regional-markets.ts` — planned; implementation not created; #610, #611, #612, #613, #614
- `src/integrations/third-party-sync.ts` — planned; implementation not created; #604, #605, #606, #607, #608, #609
- `src/integrations/transactional-template-engine.ts` — planned; implementation not created; #621

## Blueprint features

- **#595** (`public-api.ts`): প্রাতিষ্ঠানিক পার্টনার ও ডেভেলপারদের জন্য নিরাপদ API Key তৈরি ও বাতিল করা
- **#596** (`public-api.ts`): অন্য ওয়েবসাইট বা ব্লগে রিপোর্টের সারসংক্ষেপ ও রেফারেন্স কার্ড এম্বেড করার কোড
- **#597** (`public-api.ts`): সংবাদমাধ্যম ও গবেষকদের জন্য স্বয়ংক্রিয় RSS এবং JSON ফিড তৈরি
- **#598** (`public-api.ts`): নতুন রিপোর্ট প্রকাশিত হলে পার্টনার সার্ভারে তাৎক্ষণিক নোটিফিকেশন পাঠানো (Webhook Subscriptions)
- **#599** (`public-api.ts`): ডেভেলপারদের জন্য পরিষ্কার এপিআই ব্যবহারের নির্দেশিকা (Interactive API Docs)
- **#600** (`public-api.ts`): অন্য ওয়েবসাইট বা গবেষণাপত্রে তোর সাইটের চার্ট সূত্রসহ এম্বেড করা (Live Chart Widget)
- **#601** (`public-api.ts`): ডেভেলপার ড্যাশবোর্ডে এপিআই ব্যবহারের লাইভ হিসাব দেখা (API Quota Meter)
- **#602** (`public-api.ts`): ব্যর্থ হওয়া ওয়েবহুক রিকোয়েস্ট পুনরায় পাঠানোর কন্ট্রোল (Webhook Retry Inspector)
- **#603** (`api-playground.ts`): ডেভেলপারদের জন্য ব্রাউজারের ভেতরেই এপিআই কোয়েরি পরীক্ষা করে দেখার লাইভ টুল (API Sandbox Playground)
- **#604** (`third-party-sync.ts`): ইউজারের সেভ করা হাইলাইট ও নোটগুলোকে Notion, Obsidian বা Google Drive-এ সিঙ্ক করা
- **#605** (`third-party-sync.ts`): গবেষকদের রেফারেন্স ম্যানেজারে (Zotero / Mendeley) এক ক্লিকে সাইটেশন পাঠানো
- **#606** (`third-party-sync.ts`): অন্য রিডিং অ্যাপের (Pocket / Instapaper) সাথে বুকমার্ক যুক্ত করা
- **#607** (`third-party-sync.ts`): প্রতিষ্ঠানের Slack ও Microsoft Teams চ্যানেলে নতুন রিপোর্টের আপডেট পাঠানো
- **#608** (`third-party-sync.ts`): একাডেমিক গবেষকদের জন্য সরাসরি BibTeX ও EndNote ফাইল ডাউনলোড
- **#609** (`third-party-sync.ts`): ক্রোম বা এজ ব্রাউজারে অন্য ওয়েবসাইট পড়ার সময় জরুরি তথ্য এক ক্লিকে নোটস ভল্টে সেভ করা (Web Clipper)
- **#610** (`regional-markets.ts`): দেশ বা অঞ্চল অনুযায়ী অর্থনৈতিক তথ্য, বাণিজ্য ও আঞ্চলিক রিপোর্ট খুঁজে দেখা (Regional Market Explorer)
- **#611** (`regional-markets.ts`): যেকোনো দেশে ক্লিক করলে ওই দেশের অর্থনীতি, জনসংখ্যা ও বাজারের সারসংক্ষেপ দেখা (Country Data View)
- **#612** (`regional-markets.ts`): ইউজারের শহরের সময়সূচি এবং আঞ্চলিক সরকারি ছুটির দিন স্বয়ংক্রিয়ভাবে দেখানো
- **#613** (`regional-markets.ts`): বিশ্বের প্রধান শহরগুলোর জীবনযাত্রার ব্যয় ও অর্থনৈতিক সূচক তুলনা করা (City Cost-of- Living)
- **#614** (`regional-markets.ts`): বৈশ্বিক অর্থনীতি বা বাণিজ্যে বড় কোনো পরিবর্তন এলে সংক্ষিপ্ত ফ্যাক্ট-চেকড অ্যালার্ট
- **#615** (`device-sync.ts`): কম্পিউটারে পড়া অবস্থায় থাকা কোনো রিপোর্ট এক ক্লিকে মোবাইল ফোনে পাঠিয়ে পড়া চালিয়ে যাওয়া (Cross-Screen Handoff)
- **#616** (`device-sync.ts`): Kindle বা ই-ইঙ্ক রিডার ডিভাইসের জন্য হাই-কনট্রাস্ট সাদাকালো রিডিং মোড (E-Ink Reader Mode)
- **#617** (`device-sync.ts`): দীর্ঘ রিপোর্টকে ই-বুক (EPUB) ফরম্যাটে রূপান্তর করে ই-রিডারে পাঠানো (Send-to- Kindle)
- **#618** (`device-sync.ts`): কম্পিউটার স্ক্রিনের QR Code ফোনের ক্যামেরা দিয়ে স্ক্যান করে নিরাপদে লগইন করা
- **#619** (`device-sync.ts`): ইন্টারনেট সংযোগ ছাড়াই একই রুমে থাকা দুটি ডিভাইসের মধ্যে অফলাইন রিপোর্ট সিঙ্ক করা (P2P Local Sync)
- **#620** (`email-bounce-suppression.ts`): ভুল ইমেইল বা বাউন্স হওয়া ঠিকানায় বারবার মেইল না পাঠিয়ে ডোমেইনের রেপুটেশন ১০০% নিরাপদ রাখা।
- **#621** (`transactional-template-engine.ts`): পেমেন্ট রসিদ, OTP কোড এবং সাপ্তাহিক ডাইজেস্টের জন্য মোবাইল-বান্ধব প্রফেশনাল ইমেইল টেমপ্লেট (React Email)।
- **#622** (`podcast-rss-publisher.ts`): আপনার অডিও ব্রিফিং ও টেক্সট-টু-স্পিচ অডিওগুলোকে স্বয়ংক্রিয়ভাবে Apple Podcasts ও Spotify-এর উপযোগী পডকাস্ট ফিডে প্রকাশ করার ইঞ্জিন। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ২২ │ src/workers/ কাজ: ব্যাকগ্রাউন্ড জব ও এক্সপেরিমেন্ট মোট: ১টি ফোল্ডার · ৬টি ফাইল (+১টি index.ts) · ১২টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
