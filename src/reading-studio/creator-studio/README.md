# `src/reading-studio/creator-studio/`

## Responsibility

- English: Holds the planned creator-studio modules and their related features.
- বাংলা: এই ফোল্ডারে creator-studio সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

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

## Blueprint features

- **#100** (`visual-cards.ts`): রিপোর্টের যেকোনো গুরুত্বপূর্ণ লাইন সিলেক্ট করে ব্র্যান্ড লোগোসহ সুন্দর ইমেজ কার্ড তৈরি (Visual Quote Card Maker)
- **#101** (`visual-cards.ts`): বড় কোনো রিপোর্টের মূল পয়েন্টগুলোকে প্রেজেন্টেশন স্লাইড ভিউতে রূপান্তর করা (Executive Slide Builder)
- **#102** (`visual-cards.ts`): রিপোর্টের চার্ট বা ডায়াগ্রাম পরিষ্কার ছবি হিসেবে সেভ করার টুল (Diagram Snapshot)
- **#103** (`visual-cards.ts`): যেকোনো রিপোর্ট বা প্যারাগ্রাফের ডিরেক্ট শেয়ারযোগ্য QR Code তৈরি
- **#104** (`publishing-flow.ts`): রিপোর্ট খসড়া থেকে যাচাই হয়ে পাবলিশ হওয়ার সম্পাদকীয় ধাপ নিয়ন্ত্রণ (Editorial Workflow)
- **#105** (`publishing-flow.ts`): কোনো রিপোর্ট আপডেট হলে তার আগের সংস্করণ ও পরিবর্তনের তারিখ দেখা (Revision History)
- **#106** (`publishing-flow.ts`): প্রতিটি রিপোর্টের নিচে যাচাইকৃত প্রাইমারি সূত্র তালিকা (Primary References)
- **#107** (`publishing-flow.ts`): ১-ক্লিকে APA, IEEE ও MLA ফরম্যাটে একাডেমিক সাইটেশন কপি
- **#108** (`publishing-flow.ts`): কপিরাইট ও মেধাস্বত্ব সুরক্ষা যাচাই
- **#109** (`publishing-flow.ts`): দ্রুত পরিবর্তনশীল বিষয়ের রিপোর্টে সর্বশেষ তথ্য যাচাইয়ের তারিখ স্পষ্ট ব্যাজে দেখানো (Freshness Indicator)
- **#110** (`dynamic-social-og-generator.ts`): ইউজার যখন যাকাত ক্যালকুলেটর বা কোনো কুইজ ব্যবহার করবে, তখন তার ফলাফলের ওপর ভিত্তি করে স্বয়ংক্রিয়ভাবে হোয়াটসঅ্যাপ ও ফেসবুকে শেয়ারযোগ্য সুন্দর কার্ড ছবি তৈরি করে।
- **#111** (`image-processor.ts`): আর্টিকেলের ফিচার্ড ছবি ও থাম্বনেইল কম্প্রেস, রিসাইজ এবং অপ্টিমাইজ করার ইমেজ ইঞ্জিন।
- **#112** (`editorial-humanizer.ts`): এআই দিয়ে লেখা খসড়া আর্টিকেলকে মানুষের স্বাভাবিক লেখার ছন্দে ও প্রাঞ্জল ভাষায় রূপান্তর করার এডিটোরিয়াল ইঞ্জিন।
- **#113** (`content-execution-engine.ts`): নতুন আর্টিকেল বা রিসার্চ সামারি তৈরি ও সম্পাদনা করার মূল প্রোডাকশন ইঞ্জিন।
- **#114** (`narrative-story-builder.ts`): ঐতিহাসিক, বৈজ্ঞানিক ও শিক্ষামূলক বিষয়গুলোকে গল্পের ছলে সহজবোধ্য করে সাজানোর কন্টেন্ট মডিউল।
- **#115** (`seo-metadata-generator.ts`): প্রতিটি আর্টিকেল ও পেজের জন্য গুগল-বান্ধব SEO শিরোনাম (Title), বিবরণ (Meta Description) এবং ওপেনগ্রাফ ট্যাগ তৈরির ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
