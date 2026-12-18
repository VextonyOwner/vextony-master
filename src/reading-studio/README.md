# `src/reading-studio/`

## Responsibility

- English: Reader, annotations, documents, publishing, and intelligence.
- বাংলা: রিডার, নোট, ডকুমেন্ট, প্রকাশনা ও কনটেন্ট ইন্টেলিজেন্স।

## Planned files

- `src/reading-studio/creator-studio/content-execution-engine.ts` — planned; implementation not created; #113
- `src/reading-studio/creator-studio/dynamic-social-og-generator.ts` — planned; implementation not created; #110
- `src/reading-studio/creator-studio/editorial-humanizer.ts` — implemented source present; #112
- `src/reading-studio/creator-studio/image-processor.ts` — implemented source present; #111
- `src/reading-studio/creator-studio/index.ts` — planned; implementation not created
- `src/reading-studio/creator-studio/narrative-story-builder.ts` — implemented source present; #114
- `src/reading-studio/creator-studio/publishing-flow.ts` — planned; implementation not created; #104, #105, #106, #107, #108, #109
- `src/reading-studio/creator-studio/seo-metadata-generator.ts` — implemented source present; #115
- `src/reading-studio/creator-studio/visual-cards.ts` — planned; implementation not created; #100, #101, #102, #103
- `src/reading-studio/documents/citation-pdf-verifier.ts` — planned; implementation not created; #098
- `src/reading-studio/documents/document-viewer.ts` — planned; implementation not created; #093, #094, #095, #096, #097
- `src/reading-studio/documents/format-architect.ts` — implemented source present; #099
- `src/reading-studio/documents/index.ts` — planned; implementation not created
- `src/reading-studio/highlights-notes/index.ts` — planned; implementation not created
- `src/reading-studio/highlights-notes/library-bookmarks.ts` — planned; implementation not created; #079, #080, #081, #082, #083, #084, #085, #086
- `src/reading-studio/highlights-notes/note-organizer.ts` — planned; implementation not created; #087, #088, #089, #090, #091, #092
- `src/reading-studio/index.ts` — planned; implementation not created
- `src/reading-studio/intelligence/content-intelligence-core.ts` — implemented source present; #121
- `src/reading-studio/intelligence/context-stream-injector.ts` — implemented source present; #122
- `src/reading-studio/intelligence/index.ts` — planned; implementation not created
- `src/reading-studio/intelligence/smart-summary.ts` — planned; implementation not created; #116, #117, #118, #119, #120
- `src/reading-studio/reader/article-reader.ts` — implemented source present at `src/reading-studio/reader/article-reader.tsx`; #061, #062, #063, #064, #065, #066, #067, #068
- `src/reading-studio/reader/executive-article-reader.tsx` — planned; implementation not created; #077, #078
- `src/reading-studio/reader/index.ts` — planned; implementation not created
- `src/reading-studio/reader/reading-tools.ts` — planned; implementation not created; #069, #070, #071, #072, #073, #074, #075, #076

## Blueprint features

- **#061** (`reader/article-reader.ts`): মূল এক্সিকিউটিভ রিডিং স্ক্রিন (পেইড রিপোর্টের সারসংক্ষেপ ও প্রথম ৩ প্যারাগ্রাফ ফ্রি প্রিভিউসহ)
- **#062** (`reader/article-reader.ts`): ১-ক্লিক ক্রেডিট আনলক ও স্থায়ী মালিকানা নিশ্চিতকরণ
- **#063** (`reader/article-reader.ts`): ফন্ট সাইজ অ্যাডজাস্টার (Small, Normal, Large, Extra Large)
- **#064** (`reader/article-reader.ts`): ফন্ট স্টাইল সুইচার (Modern Sans, Editorial Serif, Monospace)
- **#065** (`reader/article-reader.ts`): লাইন স্পেসিং ও কলাম মার্জিন উইডথ কন্ট্রোল
- **#066** (`reader/article-reader.ts`): দ্রুত পড়ার সুবিধার্থে প্রতিটি শব্দের শুরুর অংশ বোল্ড করার ১-ক্লিক টগল (Bionic Reading Mode)
- **#067** (`reader/article-reader.ts`): পেজের একদম ওপরে সূক্ষ্ম রিডিং প্রোগ্রেস বার
- **#068** (`reader/article-reader.ts`): আনুমানিক পড়ার সময় ব্যাজ (5 min read)
- **#069** (`reader/reading-tools.ts`): ফুলস্ক্রিন ডিস্ট্রাকশন-ফ্রি ফোকাস রিডিং মোড
- **#070** (`reader/reading-tools.ts`): যেকোনো রিপোর্টকে পরিচ্ছন্ন PDF বা প্রিন্ট ফরম্যাটে সেভ করা (Print & Save as PDF)
- **#071** (`reader/reading-tools.ts`): সূত্র নম্বরে মাউস বা আঙুল রাখলেই নিচে না গিয়ে সেখানেই পপ-আপে তথ্য দেখা (Footnote Hover Card)
- **#072** (`reader/reading-tools.ts`): লম্বা রিপোর্ট স্ক্রল করার সময় ডান পাশে অধ্যায়ের ভাসমান মিনি ম্যাপ
- **#073** (`reader/reading-tools.ts`): পড়ার সময় বর্তমান প্যারাগ্রাফটি সবসময় স্ক্রিনের ঠিক মাঝখানে স্থির রাখা (Typewriter Center-Line Focus)
- **#074** (`reader/reading-tools.ts`): রিপোর্টের ভেতরে থাকা সব সংখ্যা ও তারিখ এক বক্সে আলাদা করে দেখা
- **#075** (`reader/reading-tools.ts`): স্ক্রিনের ঠিক মাঝখানে একটি করে শব্দ নির্ধারিত গতিতে দেখানোর স্পিড-রিডিং মোড (RSVP)
- **#076** (`reader/reading-tools.ts`): লম্বা প্যারাগ্রাফ পড়ার সময় লাইন হারিয়ে না যায় সেজন্য মাউস বা আঙুলের সাথে চলা হাইলাইট রুলার
- **#077** (`reader/executive-article-reader.tsx`): মূল আর্টিকেল ও রিপোর্ট পড়ার রিডার স্ক্রিন—যেখানে ফন্ট সাইজ পরিবর্তন, Bionic Reading মোড, অডিও রিডার (Text-to-Speech), APA সাইটেশন কপি এবং PDF প্রিন্ট বাটন রয়েছে।
- **#078** (`reader/executive-article-reader.tsx`): পেইড রিপোর্টের ক্ষেত্রে প্রথম ৩ প্যারাগ্রাফ ফ্রি প্রিভিউ দেখিয়ে ক্রেডিট দিয়ে আনলক করার সুবিধা দেয়। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#079** (`highlights-notes/library-bookmarks.ts`): ইউজারের কেনা সব পেইড রিপোর্টের স্থায়ী ও সার্চেবল ব্যক্তিগত লাইব্রেরি (My Unlocked Library)
- **#080** (`highlights-notes/library-bookmarks.ts`): স্টার (★) চিহ্ন দিয়ে প্রিয় রিপোর্ট বুকমার্ক করা
- **#081** (`highlights-notes/library-bookmarks.ts`): পরে পড়ার জন্য আলাদা তালিকা (Reading List)
- **#082** (`highlights-notes/library-bookmarks.ts`): বিষয় অনুযায়ী বুকমার্ক ফোল্ডার তৈরি ও সাজানো
- **#083** (`highlights-notes/library-bookmarks.ts`): বুকমার্ক ইমপোর্ট ও এক্সপোর্ট (HTML ও JSON ফরম্যাটে)
- **#084** (`highlights-notes/library-bookmarks.ts`): রিপোর্টের গুরুত্বপূর্ণ লাইন বিভিন্ন রঙে হাইলাইট করে সেভ রাখা (Text Highlighter)
- **#085** (`highlights-notes/library-bookmarks.ts`): রিপোর্টের পাশে নিজের ব্যক্তিগত নোট ও চেকলিস্ট লিখে রাখা (Personal Margin Notes)
- **#086** (`highlights-notes/library-bookmarks.ts`): সেভ করা নোটের ভেতরে সার্চ ও কালার কোডিং
- **#087** (`highlights-notes/note-organizer.ts`): একটি নোটের ভেতরে অন্য রিপোর্টের লিংক দিলে স্বয়ংক্রিয়ভাবে ব্যাকলিংক তৈরি হওয়া
- **#088** (`highlights-notes/note-organizer.ts`): বুকমার্ক ফোল্ডারের ভেতরে একাধিক স্তরের সাব-ফোল্ডার তৈরি
- **#089** (`highlights-notes/note-organizer.ts`): ভুল করে ডিলিট হওয়া নোট বা বুকমার্ক ৩০ দিনের মধ্যে রিস্টোর করা (Recycle Bin)
- **#090** (`highlights-notes/note-organizer.ts`): রিপোর্টের সব হাইলাইট করা অংশ আলাদা সারসংক্ষেপ ফাইলে ডাউনলোড
- **#091** (`highlights-notes/note-organizer.ts`): ইউজার এক মাস আগে যেসব গুরুত্বপূর্ণ লাইন হাইলাইট করেছিল, তা মনে করিয়ে দেওয়ার জন্য প্রতিদিন ৩টি করে রিভিউ কার্ড
- **#092** (`highlights-notes/note-organizer.ts`): বিশেষজ্ঞ পাঠকদের অনুমোদিত পাবলিক টীকা বা ব্যাখ্যা মূল লেখার পাশে দেখার সুবিধা ────────────────────────────────────────────────────────────────────────────────────────────────
- **#093** (`documents/document-viewer.ts`): সংযুক্ত PDF, স্প্রেডশিট বা রিসার্চ শিট অ্যাপের ভেতরেই খুলে দেখা (Document Viewer Modal)
- **#094** (`documents/document-viewer.ts`): রিপোর্টের ভেতরের ডেটা টেবিলগুলোকে CSV বা Excel ফরম্যাটে ডাউনলোড করা
- **#095** (`documents/document-viewer.ts`): গবেষকদের জন্য রেফারেন্স ও নোট একসাথে ডাউনলোড করার সুবিধা (Citation Bundle)
- **#096** (`documents/document-viewer.ts`): Markdown এবং Plain Text ফরম্যাটে রিপোর্ট এক্সপোর্ট
- **#097** (`documents/document-viewer.ts`): মোবাইল ফোনের ছোট স্ক্রিনে PDF পড়ার সময় চারপাশের অপ্রয়োজনীয় সাদা মার্জিন স্বয়ংক্রিয়ভাবে কেটে লেখা বড় করা
- **#098** (`documents/citation-pdf-verifier.ts`): ডাউনলোড করা কোনো গবেষণা রিপোর্ট বা সার্টিফিকেট আসল কি না তা যাচাই করার পাবলিক ভেরিফিকেশন পেজ (/verify/[id]) এবং রেজাল্ট কার্ড।
- **#099** (`documents/format-architect.ts`): যেকোনো রিপোর্ট বা ডেটা টেবিলকে পরিচ্ছন্ন Markdown, JSON বা ডাউনলোডযোগ্য ডকুমেন্ট ফরম্যাটে রূপান্তর করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#100** (`creator-studio/visual-cards.ts`): রিপোর্টের যেকোনো গুরুত্বপূর্ণ লাইন সিলেক্ট করে ব্র্যান্ড লোগোসহ সুন্দর ইমেজ কার্ড তৈরি (Visual Quote Card Maker)
- **#101** (`creator-studio/visual-cards.ts`): বড় কোনো রিপোর্টের মূল পয়েন্টগুলোকে প্রেজেন্টেশন স্লাইড ভিউতে রূপান্তর করা (Executive Slide Builder)
- **#102** (`creator-studio/visual-cards.ts`): রিপোর্টের চার্ট বা ডায়াগ্রাম পরিষ্কার ছবি হিসেবে সেভ করার টুল (Diagram Snapshot)
- **#103** (`creator-studio/visual-cards.ts`): যেকোনো রিপোর্ট বা প্যারাগ্রাফের ডিরেক্ট শেয়ারযোগ্য QR Code তৈরি
- **#104** (`creator-studio/publishing-flow.ts`): রিপোর্ট খসড়া থেকে যাচাই হয়ে পাবলিশ হওয়ার সম্পাদকীয় ধাপ নিয়ন্ত্রণ (Editorial Workflow)
- **#105** (`creator-studio/publishing-flow.ts`): কোনো রিপোর্ট আপডেট হলে তার আগের সংস্করণ ও পরিবর্তনের তারিখ দেখা (Revision History)
- **#106** (`creator-studio/publishing-flow.ts`): প্রতিটি রিপোর্টের নিচে যাচাইকৃত প্রাইমারি সূত্র তালিকা (Primary References)
- **#107** (`creator-studio/publishing-flow.ts`): ১-ক্লিকে APA, IEEE ও MLA ফরম্যাটে একাডেমিক সাইটেশন কপি
- **#108** (`creator-studio/publishing-flow.ts`): কপিরাইট ও মেধাস্বত্ব সুরক্ষা যাচাই
- **#109** (`creator-studio/publishing-flow.ts`): দ্রুত পরিবর্তনশীল বিষয়ের রিপোর্টে সর্বশেষ তথ্য যাচাইয়ের তারিখ স্পষ্ট ব্যাজে দেখানো (Freshness Indicator)
- **#110** (`creator-studio/dynamic-social-og-generator.ts`): ইউজার যখন যাকাত ক্যালকুলেটর বা কোনো কুইজ ব্যবহার করবে, তখন তার ফলাফলের ওপর ভিত্তি করে স্বয়ংক্রিয়ভাবে হোয়াটসঅ্যাপ ও ফেসবুকে শেয়ারযোগ্য সুন্দর কার্ড ছবি তৈরি করে।
- **#111** (`creator-studio/image-processor.ts`): আর্টিকেলের ফিচার্ড ছবি ও থাম্বনেইল কম্প্রেস, রিসাইজ এবং অপ্টিমাইজ করার ইমেজ ইঞ্জিন।
- **#112** (`creator-studio/editorial-humanizer.ts`): এআই দিয়ে লেখা খসড়া আর্টিকেলকে মানুষের স্বাভাবিক লেখার ছন্দে ও প্রাঞ্জল ভাষায় রূপান্তর করার এডিটোরিয়াল ইঞ্জিন।
- **#113** (`creator-studio/content-execution-engine.ts`): নতুন আর্টিকেল বা রিসার্চ সামারি তৈরি ও সম্পাদনা করার মূল প্রোডাকশন ইঞ্জিন।
- **#114** (`creator-studio/narrative-story-builder.ts`): ঐতিহাসিক, বৈজ্ঞানিক ও শিক্ষামূলক বিষয়গুলোকে গল্পের ছলে সহজবোধ্য করে সাজানোর কন্টেন্ট মডিউল।
- **#115** (`creator-studio/seo-metadata-generator.ts`): প্রতিটি আর্টিকেল ও পেজের জন্য গুগল-বান্ধব SEO শিরোনাম (Title), বিবরণ (Meta Description) এবং ওপেনগ্রাফ ট্যাগ তৈরির ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#116** (`intelligence/smart-summary.ts`): দীর্ঘ রিপোর্টের মূল ৩টি পয়েন্ট এক ক্লিকে সংক্ষিপ্ত আকারে দেখানো (Executive Key Takeaways)
- **#117** (`intelligence/smart-summary.ts`): ইউজার যে রিপোর্ট পড়ছে তার সাথে প্রাসঙ্গিক অন্য রিপোর্টগুলো নিচে সাজিয়ে দেওয়া (Related Briefs)
- **#118** (`intelligence/smart-summary.ts`): রিপোর্টের কোনো জটিল বা কারিগরি লাইন সিলেক্ট করলে সহজ ভাষায় ব্যাখ্যা দেখানো (Inline Concept Explainer)
- **#119** (`intelligence/smart-summary.ts`): দুটি ভিন্ন রিপোর্ট বা ইন্ডাস্ট্রি বিশ্লেষণ পাশাপাশি রেখে তুলনা করা
- **#120** (`intelligence/smart-summary.ts`): সাধারণ পাঠক নাকি বিশেষজ্ঞ পর্যায়ের ব্যাখ্যা দেখতে চান তা বাছাই করা (Difficulty Calibrator)
- **#121** (`intelligence/content-intelligence-core.ts`): কন্টেন্টের মান যাচাই, অনুপযুক্ত শব্দ ফিল্টার এবং মূল সারসংক্ষেপ বিশ্লেষণ করার বুদ্ধিমত্তা ইঞ্জিন।
- **#122** (`intelligence/context-stream-injector.ts`): পাঠক যে বিষয়টি পড়ছেন তার সাথে প্রাসঙ্গিক রেফারেন্স ও ব্যাখ্যা সংযুক্ত করার ইঞ্জিন। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৩ │ src/media-learning/ কাজ: অডিও, ভিডিও, শেখার ট্র্যাক ও নলেজ হাব মোট: ৫টি ফোল্ডার · ১০টি ফাইল (+৫টি index.ts) · ৩৬টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
