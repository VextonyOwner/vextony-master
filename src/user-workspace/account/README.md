# `src/user-workspace/account/`

## Responsibility

- English: Holds the planned account modules and their related features.
- বাংলা: এই ফোল্ডারে account সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/user-workspace/account/account-sharing.ts` — planned; implementation not created; #309, #310
- `src/user-workspace/account/index.ts` — planned; implementation not created
- `src/user-workspace/account/membership-tier-logic.js` — implemented source present at `src/user-workspace/account/membership-tier-logic.ts`; #311
- `src/user-workspace/account/user-profile.ts` — planned; implementation not created; #301, #302, #303, #304, #305, #306, #307, #308

## Blueprint features

- **#301** (`user-profile.ts`): গুগল অ্যাকাউন্টের মতো প্রোফাইল ছবি আপলোড ও দৃশ্যমানতা কন্ট্রোল
- **#302** (`user-profile.ts`): নাম, ডাকনাম এবং পেশা/সংক্ষিপ্ত পরিচয় (Bio) পরিবর্তন
- **#303** (`user-profile.ts`): প্রাইমারি ইমেইল, রিকভারি ইমেইল এবং বিকল্প ইমেইল ম্যানেজমেন্ট
- **#304** (`user-profile.ts`): ফোন নম্বর যোগ, পরিবর্তন এবং ভেরিফিকেশন
- **#305** (`user-profile.ts`): প্রাতিষ্ঠানিক ইনভয়েসের জন্য অফিস বা বাড়ির ঠিকানা সেভ করা
- **#306** (`user-profile.ts`): পাসওয়ার্ড পরিবর্তন এবং সর্বশেষ কবে পরিবর্তন করা হয়েছে তার তারিখ দেখা
- **#307** (`user-profile.ts`): কমেন্ট বা পাবলিক ফোরামে নিজের কোন তথ্য দেখা যাবে তা নিয়ন্ত্রণ (Visibility Control)
- **#308** (`user-profile.ts`): বিশ্ববিদ্যালয়ের ইমেইল দিয়ে সাইন-আপ করলে বিশেষ গবেষক ব্যাজ (Verified Academic .edu Badge)
- **#309** (`account-sharing.ts`): চাইলে নিজের পছন্দের রিপোর্ট তালিকা একটি পরিচ্ছন্ন লিংকে শেয়ার করা (Public Reading List URL)
- **#310** (`account-sharing.ts`): ভুল করে দুটি আলাদা ইমেইলে অ্যাকাউন্ট খুলে ফেললে দুটি অ্যাকাউন্টের কেনা রিপোর্ট ও ক্রেডিট একত্রিত করা (Account Merger)
- **#311** (`membership-tier-logic.js`): ইউজার ফ্রি, প্রো নাকি এন্টারপ্রাইজ মেম্বার—তার মেম্বারশিপ স্তর ও সুবিধা যাচাই করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
