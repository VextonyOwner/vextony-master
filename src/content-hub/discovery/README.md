# `src/content-hub/discovery/`

## Responsibility

- English: Holds the planned discovery modules and their related features.
- বাংলা: এই ফোল্ডারে discovery সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/content-hub/discovery/dynamic-feed.tsx` — implemented source present; #027, #028
- `src/content-hub/discovery/home-feed.ts` — planned; implementation not created; #020, #021, #022, #023, #024, #025, #026
- `src/content-hub/discovery/index.ts` — planned; implementation not created
- `src/content-hub/discovery/topic-vortex-engine.ts` — implemented source present; #029

## Blueprint features

- **#020** (`home-feed.ts`): হোমপেজের প্রধান ৩টি প্রাইওরিটি ট্যাব (Trending, Executive Reports, Open Archive)
- **#021** (`home-feed.ts`): মাঝখানে কোনো বিজ্ঞাপন বা অপ্রয়োজনীয় প্যারাগ্রাফ ছাড়া পরিচ্ছন্ন ইনফিনিট স্ক্রল রিডিং ফিড
- **#022** (`home-feed.ts`): পাঠকদের পঠন ও রিঅ্যাকশন অনুযায়ী জনপ্রিয় রিপোর্টগুলো সবার ওপরে আনা (Trending Ranker)
- **#023** (`home-feed.ts`): নতুন প্রকাশিত ও সম্প্রতি আপডেট হওয়া রিপোর্টের New / Updated ব্যাজ
- **#024** (`home-feed.ts`): ইউজারের পছন্দের সেক্টর অনুযায়ী ব্যক্তিগতকৃত ফিড (Curated For You)
- **#025** (`home-feed.ts`): এক ক্লিকে ফিডের নতুন রিপোর্ট রিফ্রেশ করার বাটন
- **#026** (`home-feed.ts`): ইউজার চাইলে হোমপেজের কার্ড বা সেকশনগুলোকে ড্র্যাগ-অ্যান্ড-ড্রপ করে ওপরে-নিচে সাজানো
- **#027** (`dynamic-feed.tsx`): হোমপেজের নিচে পরিচ্ছন্ন ইনফিনিট স্ক্রল রিডিং ফিড রেন্ডার করার UI কম্পোনেন্ট।
- **#028** (`dynamic-feed.tsx`): পাঠকদের জন্য নতুন ও ট্রেন্ডিং রিপোর্টগুলোর শিরোনাম, সারসংক্ষেপ এবং পড়ার সময় কার্ড আকারে দেখায়।
- **#029** (`topic-vortex-engine.ts`): ইউজারের আগ্রহ ও কুয়েরি অনুযায়ী প্রাসঙ্গিক কন্টেন্ট ও ডেটা পাইপলাইন সাজিয়ে দেওয়ার ডিসকভারি ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
