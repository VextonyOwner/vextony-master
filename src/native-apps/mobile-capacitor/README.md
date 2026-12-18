# `src/native-apps/mobile-capacitor/`

## Responsibility

- English: Holds the planned mobile-capacitor modules and their related features.
- বাংলা: এই ফোল্ডারে mobile-capacitor সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/native-apps/mobile-capacitor/in-app-purchase-bridge.ts` — planned; implementation not created; #552
- `src/native-apps/mobile-capacitor/index.ts` — planned; implementation not created
- `src/native-apps/mobile-capacitor/native-biometric-auth.ts` — planned; implementation not created; #551
- `src/native-apps/mobile-capacitor/native-share-and-haptics.ts` — planned; implementation not created; #553

## Blueprint features

- **#551** (`native-biometric-auth.ts`): অ্যান্ড্রয়েড ফোনের ফিঙ্গারপ্রিন্ট সেন্সর এবং আইফোনের Face ID দিয়ে পাসওয়ার্ড ছাড়াই সরাসরি অ্যাপ আনলক করার নেটিভ হার্ডওয়্যার ব্রিজ।
- **#552** (`in-app-purchase-bridge.ts`): মোবাইল অ্যাপের ভেতর থেকে Apple App Store ও Google Play Billing-এর অফিশিয়াল পেমেন্ট সিস্টেমের মাধ্যমে ক্রেডিট প্যাক কেনার গেটওয়ে।
- **#553** (`native-share-and-haptics.ts`): মোবাইলের নেটিভ শেয়ার মেনু (WhatsApp, Telegram, AirDrop) ওপেন করা এবং বাটনে চাপ দিলে হালকা ভাইব্রেশন (Haptic Engine) অনুভূতি দেওয়ার ফাইল। ────────────────────────────────────────────────────────────────────────────────────────────────
