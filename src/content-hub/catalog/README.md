# `src/content-hub/catalog/`

## Responsibility

- English: Holds the planned catalog modules and their related features.
- বাংলা: এই ফোল্ডারে catalog সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/content-hub/catalog/archive-browser.ts` — planned; implementation not created; #001, #002, #003, #004, #005, #006, #007, #008
- `src/content-hub/catalog/catalog-loader.ts` — planned; implementation not created; #009, #010
- `src/content-hub/catalog/dynamic-button-grid.tsx` — implemented source present; #011, #012
- `src/content-hub/catalog/executive-vault-panel.tsx` — implemented source present; #015, #016
- `src/content-hub/catalog/index.ts` — planned; implementation not created
- `src/content-hub/catalog/master-grid-orchestrator.tsx` — planned; implementation not created; #013, #014
- `src/content-hub/catalog/open-archive-panel.tsx` — implemented source present; #017, #018
- `src/content-hub/catalog/open-routes-manifest.ts` — implemented source present; #019

## Blueprint features

- **#001** (`archive-browser.ts`): Open Archive-এর ফ্রি ও পেইড জোনের পরিষ্কার বাটন ব্যবস্থা
- **#002** (`archive-browser.ts`): Executive Archive-এর সেক্টর অনুযায়ী ফ্রি ও পেইড জোনের বাটন
- **#003** (`archive-browser.ts`): প্রতিটি ধাপে আলাদা মিনিমাল সার্চ বার (Search...)
- **#004** (`archive-browser.ts`): ভেতরের ক্লাস্টারগুলোকে সাব-বাটন না বানিয়ে বোল্ড Section Headers আকারে দেখানো
- **#005** (`archive-browser.ts`): মোবাইলে এক টানে নির্দিষ্ট ক্লাস্টারে যাওয়ার Horizontal Quick-Jump Pills
- **#006** (`archive-browser.ts`): সেক্টরে ক্লিক করা মাত্রই সরাসরি সার্চ বার ও রিপোর্ট শিরোনামের তালিকা দেখানো
- **#007** (`archive-browser.ts`): হলুদ রঙমুক্ত রয়্যাল ইন্ডিগো ও টাইটানিয়াম কার্ড ডিজাইন
- **#008** (`archive-browser.ts`): ইউজার যে সেক্টরে বেশি ক্লিক করে সেটিকে অটোমেটিক সবার ওপরে সাজানো (Most Used Ranking)
- **#009** (`catalog-loader.ts`): প্রতিটি সেক্টরে মোট কয়টি রিপোর্ট বা আইটেম আছে তার লাইভ সংখ্যা ব্যাজ
- **#010** (`catalog-loader.ts`): content-data ফোল্ডারের ফাইলগুলো থেকে নিরাপদ শিরোনাম, সারসংক্ষেপ ও রেফারেন্স লোড করার সার্ভার ইঞ্জিন
- **#011** (`dynamic-button-grid.tsx`): হোমপেজ ও ভল্ট ড্যাশবোর্ডে মূল ক্যাটাগরি বাটনগুলোকে সুন্দর গ্রিড আকারে দেখানোর কম্পোনেন্ট।
- **#012** (`dynamic-button-grid.tsx`): ইউজারের ক্লিক ও ব্যবহারের ওপর ভিত্তি করে বাটনগুলো সাজানো এবং রেসপন্সিভ মোবাইল-ডেস্কটপ লেআউট নিয়ন্ত্রণ করে।
- **#013** (`master-grid-orchestrator.tsx`): পুরো ওয়েবসাইটের মূল ড্যাশবোর্ড কন্ট্রোলার, যা ট্যাব পরিবর্তন, সার্চ ফিল্টার, থিম মোড এবং কন্টেন্ট কার্ডগুলোকে একসাথে পরিচালনা করে।
- **#014** (`master-grid-orchestrator.tsx`): ইউজার কোন রিপোর্ট বা টুল আনলক করেছে তা ট্র্যাক করে স্ক্রিনে আপডেট দেখায়।
- **#015** (`executive-vault-panel.tsx`): Executive Archive (২৭টি সেক্টর)-এর ফ্রি ও পেইড জোনের রিপোর্টগুলো দেখানোর মূল প্যানেল।
- **#016** (`executive-vault-panel.tsx`): প্রতিটি ইন্ডাস্ট্রি সেক্টরের ভেতরে রিপোর্টের তালিকা, সার্চ বার এবং ক্রেডিট লক ব্যাজ প্রদর্শন করে।
- **#017** (`open-archive-panel.tsx`): Open Archive (২৩টি ইনভেন্টরি)-এর কন্টেন্ট, কোর্স, সার্ভিস ও টুলসগুলোকে ক্লাস্টার হেডার আকারে দেখানোর ব্রাউজার প্যানেল।
- **#018** (`open-archive-panel.tsx`): মোবাইল ইউজারদের জন্য দ্রুত ক্লাস্টারে যাওয়ার কুইক-জাম্প পিলস এবং সার্চ সুবিধা দেয়।
- **#019** (`open-routes-manifest.ts`): ফ্রি জোনের কোন কোন কন্টেন্ট ও রুট সবার জন্য উন্মুক্ত এবং গুগল সার্চ বটের জন্য ইনডেক্সযোগ্য, তার তালিকা নিয়ন্ত্রণ করে। ────────────────────────────────────────────────────────────────────────────────────────────────
