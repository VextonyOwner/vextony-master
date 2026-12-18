# `src/user-workspace/offline/`

## Responsibility

- English: Holds the planned offline modules and their related features.
- বাংলা: এই ফোল্ডারে offline সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/user-workspace/offline/index.ts` — planned; implementation not created
- `src/user-workspace/offline/offline-fallback.ts` — planned; implementation not created; #335, #336
- `src/user-workspace/offline/pwa-offline.ts` — planned; implementation not created; #327, #328, #329, #330, #331, #332, #333, #334

## Blueprint features

- **#327** (`pwa-offline.ts`): Android, iOS, Windows, macOS ও Linux-এ এক ক্লিকে App Install (PWA) বাটন
- **#328** (`pwa-offline.ts`): ইন্টারনেট সংযোগ ছাড়া পড়ার জন্য সেভ করা রিপোর্ট (Offline Reading Storage)
- **#329** (`pwa-offline.ts`): নিষ্ক্রিয় ট্যাবের মেমোরি খালি করে অ্যাপ ফাস্ট রাখা (Memory Saver Mode)
- **#330** (`pwa-offline.ts`): ফোনের বা ল্যাপটপের চার্জ কমে গেলে অ্যানিমেশন কমিয়ে চার্জ বাঁচানো (Battery Saver)
- **#331** (`pwa-offline.ts`): স্লো ইন্টারনেটে ছবি বা স্লাইড বন্ধ রেখে শুধু লেখা দ্রুত লোড করা (Low-Data Mode)
- **#332** (`pwa-offline.ts`): লিংকে ক্লিক করার আগেই ব্যাকগ্রাউন্ডে পেজ লোড করে রাখা (Preload Pages)
- **#333** (`pwa-offline.ts`): ইন্টারনেট সংযোগ চলে গেলে বা ফিরে এলে ওপরে সতর্কবার্তা ব্যানার
- **#334** (`pwa-offline.ts`): অ্যাপের ভেতরে জমে থাকা অস্থায়ী ক্যাশ ফাইল পরিষ্কার করার বাটন
- **#335** (`offline-fallback.ts`): নতুন ফিচার যোগ হলে পেজ রিফ্রেশ করার জন্য সূক্ষ্ম বার্তা দেখানো (Zero-Downtime Update Toast)
- **#336** (`offline-fallback.ts`): ইন্টারনেট না থাকলে ওপেন না হওয়া পেজের বদলে সেভ করা অফলাইন রিপোর্টগুলো দেখানো (Offline Fallback Page) ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৯ │ src/community-tools/ কাজ: কমিউনিটি, মেসেজিং, নোটিফিকেশন, সাপোর্ট, প্রতিষ্ঠান, ইউটিলিটি ও অ্যাডমিন মোট: ৮টি ফোল্ডার · ২৪টি ফাইল (+৮টি index.ts) · ৯৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
