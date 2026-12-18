# `src/hooks/`

## Responsibility

- English: Reusable application hooks.
- বাংলা: পুনর্ব্যবহারযোগ্য অ্যাপ্লিকেশন হুক।

## Planned files

- `src/hooks/index.ts` — planned; implementation not created
- `src/hooks/use-debounce.ts` — planned; implementation not created; #531
- `src/hooks/use-local-storage.ts` — planned; implementation not created; #530
- `src/hooks/use-network-status.ts` — planned; implementation not created; #529
- `src/hooks/use-platform-os.ts` — planned; implementation not created; #528

## Blueprint features

- **#528** (`use-platform-os.ts`): ইউজার এখন Web, Android, iOS, Windows, macOS নাকি Linux থেকে ঢুকেছেন তা তাৎক্ষণিক শনাক্ত করে সেই ডিভাইসের উপযোগী বাটন ও লেআউট দেখানোর হুক।
- **#529** (`use-network-status.ts`): ইউজারের ইন্টারনেট সংযোগ চলে গেলে বা ফিরে এলে পুরো অ্যাপকে তাৎক্ষণিক জানানোর এবং অফলাইন মোড চালু করার হুক।
- **#530** (`use-local-storage.ts`): ইউজারের পছন্দের থিম, ফন্ট সাইজ এবং অফলাইন নোট ব্রাউজারের লোকাল স্টোরেজে নিরাপদে সেভ রাখার হুক।
- **#531** (`use-debounce.ts`): সার্চ বক্সে ইউজার দ্রুত টাইপ করার সময় প্রতি অক্ষরে সার্ভারের ওপর চাপ না ফেলে টাইপিং থামার পর স্মুথভাবে ফলাফল আনার হুক। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৬ │ src/config/ কাজ: ভাষা, সাবডোমেন ও কনফিগ হেল্পার মোট: ১টি ফোল্ডার · ৬টি ফাইল (+১টি index.ts) · ১৫টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
