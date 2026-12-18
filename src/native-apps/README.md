# `src/native-apps/`

## Responsibility

- English: Native mobile and desktop shells and their shared bridge.
- বাংলা: নেটিভ মোবাইল/ডেস্কটপ অ্যাপ ও তাদের কমন ব্রিজ।

## Planned files

- `src/native-apps/capacitor.config.ts` — planned; implementation not created; #549
- `src/native-apps/desktop-tauri/desktop-tray-and-shortcuts.ts` — planned; implementation not created; #554
- `src/native-apps/desktop-tauri/index.ts` — planned; implementation not created
- `src/native-apps/desktop-tauri/local-filesystem-vault.ts` — planned; implementation not created; #555
- `src/native-apps/index.ts` — planned; implementation not created
- `src/native-apps/mobile-capacitor/in-app-purchase-bridge.ts` — planned; implementation not created; #552
- `src/native-apps/mobile-capacitor/index.ts` — planned; implementation not created
- `src/native-apps/mobile-capacitor/native-biometric-auth.ts` — planned; implementation not created; #551
- `src/native-apps/mobile-capacitor/native-share-and-haptics.ts` — planned; implementation not created; #553
- `src/native-apps/tauri.conf.json` — planned; implementation not created; #550
- `src/native-apps/universal-bridge/deep-link-universal-router.ts` — planned; implementation not created; #556
- `src/native-apps/universal-bridge/index.ts` — planned; implementation not created
- `src/native-apps/universal-bridge/push-token-registry.ts` — planned; implementation not created; #557

## Blueprint features

- **#549** (`capacitor.config.ts`): Google Play Store ও Apple App Store-এ অ্যাপ পাবলিশ করার জন্য অফিশিয়াল প্যাকেজ আইডি (com.vextony.app), অ্যাপ নাম, স্প্ল্যাশ স্ক্রিন ও স্ট্যাটাস বার কনফিগারেশন।
- **#550** (`tauri.conf.json`): Windows (.exe), macOS (.dmg) এবং Linux (.AppImage)-এর জন্য ডেস্কটপ সফটওয়্যারের উইন্ডো সাইজ, সিস্টেম ট্রে আইকন ও অটো-আপডেট কনফিগারেশন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#551** (`mobile-capacitor/native-biometric-auth.ts`): অ্যান্ড্রয়েড ফোনের ফিঙ্গারপ্রিন্ট সেন্সর এবং আইফোনের Face ID দিয়ে পাসওয়ার্ড ছাড়াই সরাসরি অ্যাপ আনলক করার নেটিভ হার্ডওয়্যার ব্রিজ।
- **#552** (`mobile-capacitor/in-app-purchase-bridge.ts`): মোবাইল অ্যাপের ভেতর থেকে Apple App Store ও Google Play Billing-এর অফিশিয়াল পেমেন্ট সিস্টেমের মাধ্যমে ক্রেডিট প্যাক কেনার গেটওয়ে।
- **#553** (`mobile-capacitor/native-share-and-haptics.ts`): মোবাইলের নেটিভ শেয়ার মেনু (WhatsApp, Telegram, AirDrop) ওপেন করা এবং বাটনে চাপ দিলে হালকা ভাইব্রেশন (Haptic Engine) অনুভূতি দেওয়ার ফাইল। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#554** (`desktop-tauri/desktop-tray-and-shortcuts.ts`): কম্পিউটারের টাস্কবার বা মেনুবারে অ্যাপটি মিনিমাইজ হয়ে থাকা এবং যেকোনো সফটওয়্যারে কাজ করার সময় গ্লোবাল শর্টকাট (Alt+Space) চেপে অ্যাপ খোলার ফাইল।
- **#555** (`desktop-tauri/local-filesystem-vault.ts`): ডেস্কটপ অ্যাপ ব্যবহারকারীদের কেনা রিপোর্ট ও নোটগুলো সরাসরি তাদের কম্পিউটারের হার্ডড্রাইভে এনক্রিপ্টেড ফোল্ডারে নিরাপদে সেভ করার ফাইল। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#556** (`universal-bridge/deep-link-universal-router.ts`): হোয়াটসঅ্যাপ, ফেসবুক বা ইমেইলের কোনো লিংকে ক্লিক করলে ফোনে অ্যাপ ইনস্টল থাকলে ব্রাউজারের বদলে সরাসরি অ্যাপের নির্দিষ্ট আর্টিকেলটি ওপেন হওয়া (Universal Links)।
- **#557** (`universal-bridge/push-token-registry.ts`): ইউজারের অ্যান্ড্রয়েড, আইফোন এবং ব্রাউজারের পুশ নোটিফিকেশন টোকেন (FCM / APNs) নিরাপদে সংরক্ষণ ও ম্যানেজ করার সিস্টেম। ████████████████████████████████████████████████████████████████████████████████████████████████████ █ স্তর চ ▸ ইঞ্জিন, এআই ও ইন্টিগ্রেশন ████████████████████████████████████████████████████████████████████████████████████████████████████ ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৯ │ src/engines/ কাজ: অ্যানালিটিক্স ও এআই ইঞ্জিন মোট: ১টি ফোল্ডার · ৬টি ফাইল (+১টি index.ts) · ১০টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
