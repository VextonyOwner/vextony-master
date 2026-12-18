# `src/native-apps/universal-bridge/`

## Responsibility

- English: Holds the planned universal-bridge modules and their related features.
- বাংলা: এই ফোল্ডারে universal-bridge সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/native-apps/universal-bridge/deep-link-universal-router.ts` — planned; implementation not created; #556
- `src/native-apps/universal-bridge/index.ts` — planned; implementation not created
- `src/native-apps/universal-bridge/push-token-registry.ts` — planned; implementation not created; #557

## Blueprint features

- **#556** (`deep-link-universal-router.ts`): হোয়াটসঅ্যাপ, ফেসবুক বা ইমেইলের কোনো লিংকে ক্লিক করলে ফোনে অ্যাপ ইনস্টল থাকলে ব্রাউজারের বদলে সরাসরি অ্যাপের নির্দিষ্ট আর্টিকেলটি ওপেন হওয়া (Universal Links)।
- **#557** (`push-token-registry.ts`): ইউজারের অ্যান্ড্রয়েড, আইফোন এবং ব্রাউজারের পুশ নোটিফিকেশন টোকেন (FCM / APNs) নিরাপদে সংরক্ষণ ও ম্যানেজ করার সিস্টেম। ████████████████████████████████████████████████████████████████████████████████████████████████████ █ স্তর চ ▸ ইঞ্জিন, এআই ও ইন্টিগ্রেশন ████████████████████████████████████████████████████████████████████████████████████████████████████ ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৯ │ src/engines/ কাজ: অ্যানালিটিক্স ও এআই ইঞ্জিন মোট: ১টি ফোল্ডার · ৬টি ফাইল (+১টি index.ts) · ১০টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
