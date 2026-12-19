# `src/media-learning/audio/`

## Responsibility

- English: Holds the planned audio modules and their related features.
- বাংলা: এই ফোল্ডারে audio সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/media-learning/audio/ambient-audio-engine.js` — implemented source present; #802
- `src/media-learning/audio/audio-bookmarks.ts` — planned; implementation not created; #131
- `src/media-learning/audio/audio-narrator.ts` — planned; implementation not created; #123, #124, #125, #126, #127, #128, #129, #130
- `src/media-learning/audio/brainwave-sync.ts` — implemented source present; #803
- `src/media-learning/audio/index.ts` — implemented source present
- `src/media-learning/audio/voice-clone-shield.js` — implemented source present at `src/media-learning/audio/voice-clone-shield.ts`; #132

## Blueprint features

- **#123** (`audio-narrator.ts`): নেটিভ অডিও রিডার (Text-to-Speech প্লে, পজ ও স্টপ কন্ট্রোল)
- **#124** (`audio-narrator.ts`): অডিও শোনার গতি নিয়ন্ত্রণ (0.75x, 1.0x, 1.25x, 1.5x, 2.0x)
- **#125** (`audio-narrator.ts`): ভাষা ও ভয়েস অ্যাকসেন্ট সিলেক্টর
- **#126** (`audio-narrator.ts`): দীর্ঘ গবেষণা রিপোর্টের সংক্ষিপ্ত অডিও আলোচনা শোনার মিনি প্লেয়ার (Audio Briefing Player)
- **#127** (`audio-narrator.ts`): অডিও চলার সময় নিচে পঠিত লাইনগুলো হাইলাইট হয়ে দেখা (Live Audio Captions)
- **#128** (`audio-narrator.ts`): ব্যাকগ্রাউন্ড অডিও প্লেব্যাক (ফোনের স্ক্রিন বন্ধ করেও রিপোর্ট শোনা)
- **#129** (`audio-narrator.ts`): অডিওতে কথার মাঝখানের অতিরিক্ত নীরবতা স্বয়ংক্রিয়ভাবে কমিয়ে সময় বাঁচানো (Smart Silence Trimmer)
- **#130** (`audio-narrator.ts`): কোলাহলপূর্ণ জায়গায় স্পষ্ট শোনার জন্য ভয়েস এনহ্যান্সার ও ভলিউম বুস্ট
- **#131** (`audio-bookmarks.ts`): অডিও রিডার শোনার সময় হেডফোনের বাটনে বা স্ক্রিনে ট্যাপ করে নির্দিষ্ট সেকেন্ডে অডিও বুকমার্ক ও নোট যোগ করা
- **#132** (`voice-clone-shield.js`): প্ল্যাটফর্মের অডিও ব্রিফিং ও ভয়েস ডেটা যেন কেউ অবৈধভাবে নকল বা বিকৃত করতে না পারে, তার অডিও সুরক্ষা ফিল্টার। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#802** (`ambient-audio-engine.js`): ব্যাকগ্রাউন্ড অ্যাম্বিয়েন্ট সাউন্ড ইঞ্জিন।
- **#803** (`brainwave-sync.ts`): অডিও ফ্রিকোয়েন্সি ও পালস সিনক্রোনাইজার।
