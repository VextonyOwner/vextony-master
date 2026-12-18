# `src/reading-studio/reader/`

## Responsibility

- English: Holds the planned reader modules and their related features.
- বাংলা: এই ফোল্ডারে reader সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/reading-studio/reader/article-reader.ts` — implemented source present at `src/reading-studio/reader/article-reader.tsx`; #061, #062, #063, #064, #065, #066, #067, #068
- `src/reading-studio/reader/executive-article-reader.tsx` — planned; implementation not created; #077, #078
- `src/reading-studio/reader/index.ts` — planned; implementation not created
- `src/reading-studio/reader/reading-tools.ts` — planned; implementation not created; #069, #070, #071, #072, #073, #074, #075, #076

## Blueprint features

- **#061** (`article-reader.ts`): মূল এক্সিকিউটিভ রিডিং স্ক্রিন (পেইড রিপোর্টের সারসংক্ষেপ ও প্রথম ৩ প্যারাগ্রাফ ফ্রি প্রিভিউসহ)
- **#062** (`article-reader.ts`): ১-ক্লিক ক্রেডিট আনলক ও স্থায়ী মালিকানা নিশ্চিতকরণ
- **#063** (`article-reader.ts`): ফন্ট সাইজ অ্যাডজাস্টার (Small, Normal, Large, Extra Large)
- **#064** (`article-reader.ts`): ফন্ট স্টাইল সুইচার (Modern Sans, Editorial Serif, Monospace)
- **#065** (`article-reader.ts`): লাইন স্পেসিং ও কলাম মার্জিন উইডথ কন্ট্রোল
- **#066** (`article-reader.ts`): দ্রুত পড়ার সুবিধার্থে প্রতিটি শব্দের শুরুর অংশ বোল্ড করার ১-ক্লিক টগল (Bionic Reading Mode)
- **#067** (`article-reader.ts`): পেজের একদম ওপরে সূক্ষ্ম রিডিং প্রোগ্রেস বার
- **#068** (`article-reader.ts`): আনুমানিক পড়ার সময় ব্যাজ (5 min read)
- **#069** (`reading-tools.ts`): ফুলস্ক্রিন ডিস্ট্রাকশন-ফ্রি ফোকাস রিডিং মোড
- **#070** (`reading-tools.ts`): যেকোনো রিপোর্টকে পরিচ্ছন্ন PDF বা প্রিন্ট ফরম্যাটে সেভ করা (Print & Save as PDF)
- **#071** (`reading-tools.ts`): সূত্র নম্বরে মাউস বা আঙুল রাখলেই নিচে না গিয়ে সেখানেই পপ-আপে তথ্য দেখা (Footnote Hover Card)
- **#072** (`reading-tools.ts`): লম্বা রিপোর্ট স্ক্রল করার সময় ডান পাশে অধ্যায়ের ভাসমান মিনি ম্যাপ
- **#073** (`reading-tools.ts`): পড়ার সময় বর্তমান প্যারাগ্রাফটি সবসময় স্ক্রিনের ঠিক মাঝখানে স্থির রাখা (Typewriter Center-Line Focus)
- **#074** (`reading-tools.ts`): রিপোর্টের ভেতরে থাকা সব সংখ্যা ও তারিখ এক বক্সে আলাদা করে দেখা
- **#075** (`reading-tools.ts`): স্ক্রিনের ঠিক মাঝখানে একটি করে শব্দ নির্ধারিত গতিতে দেখানোর স্পিড-রিডিং মোড (RSVP)
- **#076** (`reading-tools.ts`): লম্বা প্যারাগ্রাফ পড়ার সময় লাইন হারিয়ে না যায় সেজন্য মাউস বা আঙুলের সাথে চলা হাইলাইট রুলার
- **#077** (`executive-article-reader.tsx`): মূল আর্টিকেল ও রিপোর্ট পড়ার রিডার স্ক্রিন—যেখানে ফন্ট সাইজ পরিবর্তন, Bionic Reading মোড, অডিও রিডার (Text-to-Speech), APA সাইটেশন কপি এবং PDF প্রিন্ট বাটন রয়েছে।
- **#078** (`executive-article-reader.tsx`): পেইড রিপোর্টের ক্ষেত্রে প্রথম ৩ প্যারাগ্রাফ ফ্রি প্রিভিউ দেখিয়ে ক্রেডিট দিয়ে আনলক করার সুবিধা দেয়। ────────────────────────────────────────────────────────────────────────────────────────────────
