# `src/store/`

## Responsibility

- English: Workspace tabs and shared client state.
- বাংলা: ওয়ার্কস্পেস ট্যাব ও শেয়ার করা অ্যাপ স্টেট।

## Planned files

- `src/store/button-matrix.ts` — implemented source present; #527
- `src/store/global-state-hydrator.ts` — implemented source present; #526
- `src/store/index.ts` — planned; implementation not created
- `src/store/offline-conflict-resolver.ts` — planned; implementation not created; #525
- `src/store/session-auth-store.ts` — planned; implementation not created; #691
- `src/store/workspace-profiles.ts` — planned; implementation not created; #521, #522, #523, #524
- `src/store/workspace-tabs.ts` — planned; implementation not created; #513, #514, #515, #516, #517, #518, #519, #520

## Blueprint features

- **#513** (`workspace-tabs.ts`): ক্রোম ব্রাউজারের মতো একসাথে একাধিক রিপোর্ট আলাদা ট্যাবে খুলে রাখা
- **#514** (`workspace-tabs.ts`): জরুরি রিপোর্ট ট্যাব বাম পাশে Pin Tab করে রাখা
- **#515** (`workspace-tabs.ts`): বিষয়ভিত্তিক Tab Groups এবং রঙ দিয়ে চিহ্নিত করা
- **#516** (`workspace-tabs.ts`): ভুল করে বন্ধ হয়ে যাওয়া ট্যাব ফিরিয়ে আনা (Reopen Closed Tab / Ctrl+Shift+T)
- **#517** (`workspace-tabs.ts`): Ctrl+K / Cmd+K চাপলে ইনস্ট্যান্ট কমান্ড সার্চ ওপেন হওয়া
- **#518** (`workspace-tabs.ts`): তীর চিহ্ন (↑ ↓ ← →) ও Esc দিয়ে মাউস ছাড়াই পুরো অ্যাপ চালানো
- **#519** (`workspace-tabs.ts`): সরাসরি শর্টকাট কমান্ড (যেমন: wallet, library, note.new, dark)
- **#520** (`workspace-tabs.ts`): সম্প্রতি ব্যবহৃত কমান্ডগুলোর কুইক হিস্ট্রি
- **#521** (`workspace-profiles.ts`): কাজের ধরন অনুযায়ী (Morning Briefing, Deep Research) ট্যাব সেটআপ সেভ রাখা
- **#522** (`workspace-profiles.ts`): সর্বশেষ খোলা দুটি রিপোর্টের মধ্যে ১-ক্লিকে অদলবদল করা (Ctrl + ~)
- **#523** (`workspace-profiles.ts`): পাওয়ার ইউজারদের জন্য নিজের পছন্দমতো কীবোর্ড শর্টকাট পরিবর্তন (Shortcut Remapper)
- **#524** (`workspace-profiles.ts`): ২৪ ঘণ্টা বা ৭ দিন ধরে যে রিপোর্ট ট্যাবগুলো পড়া হয়নি সেগুলো স্বয়ংক্রিয়ভাবে আর্কাইভ হয়ে ট্যাব বার পরিষ্কার রাখা
- **#525** (`offline-conflict-resolver.ts`): ইউজার অফলাইনে থাকা অবস্থায় মোবাইল ও ল্যাপটপ দুই জায়গাতেই নোট লিখলে, ইন্টারনেট ফিরে এলে কোনো লেখা না হারিয়ে দুটোই একসাথে যুক্ত করার ইঞ্জিন।
- **#526** (`global-state-hydrator.ts`): সার্ভার থেকে ক্লায়েন্টে ইউজারের ভাষা, থিম ও সেশন স্টেট সিঙ্ক করার ইঞ্জিন।
- **#527** (`button-matrix.ts`): ড্যাশবোর্ডের বাটন ও ক্যাটাগরি ম্যাপিং রেজিস্ট্রি। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৫ │ src/hooks/ কাজ: কাস্টম রিঅ্যাক্ট হুক মোট: ১টি ফোল্ডার · ৪টি ফাইল (+১টি index.ts) · ৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
- **#691** (`session-auth-store.ts`): লগইন সেশন ও টোকেন অবস্থা সংরক্ষণকারী মডিউল।
