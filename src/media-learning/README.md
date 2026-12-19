# `src/media-learning/`

## Responsibility

- English: Audio, video, learning tracks, and knowledge resources.
- বাংলা: অডিও, ভিডিও, শেখার ট্র্যাক ও জ্ঞানভিত্তিক সহায়তা।

## Planned files

- `src/media-learning/audio/ambient-audio-engine.js` — implemented source present; #802
- `src/media-learning/audio/audio-bookmarks.ts` — planned; implementation not created; #131
- `src/media-learning/audio/audio-narrator.ts` — planned; implementation not created; #123, #124, #125, #126, #127, #128, #129, #130
- `src/media-learning/audio/brainwave-sync.ts` — implemented source present; #803
- `src/media-learning/audio/index.ts` — implemented source present
- `src/media-learning/audio/voice-clone-shield.js` — implemented source present at `src/media-learning/audio/voice-clone-shield.ts`; #132
- `src/media-learning/index.ts` — planned; implementation not created
- `src/media-learning/knowledge-hub/help-glossary.ts` — planned; implementation not created; #152, #153, #154, #155, #156, #157
- `src/media-learning/knowledge-hub/index.ts` — planned; implementation not created
- `src/media-learning/knowledge-hub/socratic-dialogue-engine.ts` — implemented source present; #158
- `src/media-learning/learning/index.ts` — planned; implementation not created
- `src/media-learning/learning/knowledge-games.ts` — planned; implementation not created; #142, #143, #144, #145
- `src/media-learning/learning/study-tracks.ts` — planned; implementation not created; #147, #148, #149, #150, #151
- `src/media-learning/video/dual-subtitles.ts` — planned; implementation not created; #141
- `src/media-learning/video/index.ts` — planned; implementation not created
- `src/media-learning/video/video-player.ts` — planned; implementation not created; #133, #134, #135, #136, #137, #138, #139, #140
- `src/media-learning/video/video-script-architect.ts` — implemented source present; #146

## Blueprint features

- **#123** (`audio/audio-narrator.ts`): নেটিভ অডিও রিডার (Text-to-Speech প্লে, পজ ও স্টপ কন্ট্রোল)
- **#124** (`audio/audio-narrator.ts`): অডিও শোনার গতি নিয়ন্ত্রণ (0.75x, 1.0x, 1.25x, 1.5x, 2.0x)
- **#125** (`audio/audio-narrator.ts`): ভাষা ও ভয়েস অ্যাকসেন্ট সিলেক্টর
- **#126** (`audio/audio-narrator.ts`): দীর্ঘ গবেষণা রিপোর্টের সংক্ষিপ্ত অডিও আলোচনা শোনার মিনি প্লেয়ার (Audio Briefing Player)
- **#127** (`audio/audio-narrator.ts`): অডিও চলার সময় নিচে পঠিত লাইনগুলো হাইলাইট হয়ে দেখা (Live Audio Captions)
- **#128** (`audio/audio-narrator.ts`): ব্যাকগ্রাউন্ড অডিও প্লেব্যাক (ফোনের স্ক্রিন বন্ধ করেও রিপোর্ট শোনা)
- **#129** (`audio/audio-narrator.ts`): অডিওতে কথার মাঝখানের অতিরিক্ত নীরবতা স্বয়ংক্রিয়ভাবে কমিয়ে সময় বাঁচানো (Smart Silence Trimmer)
- **#130** (`audio/audio-narrator.ts`): কোলাহলপূর্ণ জায়গায় স্পষ্ট শোনার জন্য ভয়েস এনহ্যান্সার ও ভলিউম বুস্ট
- **#131** (`audio/audio-bookmarks.ts`): অডিও রিডার শোনার সময় হেডফোনের বাটনে বা স্ক্রিনে ট্যাপ করে নির্দিষ্ট সেকেন্ডে অডিও বুকমার্ক ও নোট যোগ করা
- **#132** (`audio/voice-clone-shield.js`): প্ল্যাটফর্মের অডিও ব্রিফিং ও ভয়েস ডেটা যেন কেউ অবৈধভাবে নকল বা বিকৃত করতে না পারে, তার অডিও সুরক্ষা ফিল্টার। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#133** (`video/video-player.ts`): এম্বেডেড ও হোস্টেড গবেষণা ভিডিও দেখার কাস্টম প্লেয়ার
- **#134** (`video/video-player.ts`): Picture-in-Picture (PiP): ভিডিও ছোট স্ক্রিনে চালু রেখে একই সাথে অন্য রিপোর্ট পড়া
- **#135** (`video/video-player.ts`): লম্বা ভিডিওর নির্দিষ্ট অধ্যায়ে সরাসরি যাওয়ার টাইমস্ট্যাম্প (Video Chapter Markers)
- **#136** (`video/video-player.ts`): কীবোর্ড শর্টকাট দিয়ে ভিডিও কন্ট্রোল (J ১০ সেকেন্ড পেছনে, K পজ, L ১০ সেকেন্ড সামনে)
- **#137** (`video/video-player.ts`): ভিডিও কোয়ালিটি ও প্লেব্যাক স্পিড কন্ট্রোল
- **#138** (`video/video-player.ts`): ভিডিওর নিচের স্ক্রিপ্টে কোনো শব্দে ক্লিক করলে ভিডিওর ঠিক ওই সেকেন্ডে যাওয়া (Transcript Keyword Jump)
- **#139** (`video/video-player.ts`): দুর্বল ইন্টারনেটে ভিডিওর ছবি বন্ধ রেখে শুধু অডিও চালানো (Audio-Only Stream Mode)
- **#140** (`video/video-player.ts`): গবেষণা ভিডিওর কোনো চার্ট বা স্লাইড এক ক্লিকে পরিষ্কার ছবি হিসেবে সেভ করা (Video Frame Screenshot)
- **#141** (`video/dual-subtitles.ts`): ভিডিও দেখার সময় নিচে একই সাথে দুটি ভাষায় (যেমন ইংরেজি ও বাংলা) সাবটাইটেল দেখা (Dual-Language Subtitles)
- **#142** (`learning/knowledge-games.ts`): ইতিহাস, বিজ্ঞান, ভূগোল ও অর্থনীতির ওপর প্রতিদিন ৫টি পরিচ্ছন্ন সাধারণ জ্ঞান প্রশ্নোত্তর (Daily Knowledge Trivia)
- **#143** (`learning/knowledge-games.ts`): অবসর সময়ে মস্তিষ্কের ব্যায়ামের জন্য ক্লাসিক শব্দ-ধাঁধা ও লজিক পাজল
- **#144** (`learning/knowledge-games.ts`): মানব ইতিহাসের গুরুত্বপূর্ণ আবিষ্কার ও ঘটনাগুলো টাইমলাইনে ঘুরে দেখা (Historical Timeline Explorer)
- **#145** (`learning/knowledge-games.ts`): ইন্টারনেট সংযোগ চলে গেলে অবসর কাটানোর জন্য হালকা ক্লাসিক অফলাইন মিনি-গেম
- **#146** (`video/video-script-architect.ts`): গবেষণা রিপোর্ট থেকে শিক্ষামূলক ভিডিও ও অডিও ব্রিফিংয়ের স্ক্রিপ্ট ও চ্যাপ্টার টাইমস্ট্যাম্প তৈরি করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#147** (`learning/study-tracks.ts`): নতুন থেকে বিশেষজ্ঞ পর্যায়ের পাঠকদের জন্য সাজানো ধারাবাহিক পাঠ্যক্রম (Curated Reading Tracks)
- **#148** (`learning/study-tracks.ts`): দীর্ঘ রিপোর্ট পড়ার পর মূল বিষয়গুলো মনে রাখার জন্য ঐচ্ছিক প্রশ্নোত্তর (Concept Self-Check)
- **#149** (`learning/study-tracks.ts`): নিয়মিত পাঠকদের দৈনিক পঠন অভ্যাস ও মাইলফলক ব্যাজ (Reading Streak Tracker)
- **#150** (`learning/study-tracks.ts`): পঠিত রিপোর্ট ও অর্জিত জ্ঞানের ব্যক্তিগত অগ্রগতি চার্ট
- **#151** (`learning/study-tracks.ts`): ইউজার প্রতি মিনিটে কত শব্দ পড়ছেন (WPM) তার ব্যক্তিগত পরিসংখ্যান ও উন্নতি ────────────────────────────────────────────────────────────────────────────────────────────────
- **#152** (`knowledge-hub/help-glossary.ts`): প্ল্যাটফর্ম ব্যবহারের সব নির্দেশিকা এক জায়গায় সাজানো হেল্প সেন্টার (Help Center Hub)
- **#153** (`knowledge-hub/help-glossary.ts`): ক্রেডিট ওয়ালেট, সাবডোমেন ও অ্যাপ ইনস্টল সংক্রান্ত সাধারণ জিজ্ঞাসা (FAQ Accordion)
- **#154** (`knowledge-hub/help-glossary.ts`): রিপোর্টের যেকোনো কঠিন বা বিশেষায়িত শব্দে ডাবল-ক্লিক করলেই তার সহজ অর্থ দেখা (Built-in Glossary Dictionary)
- **#155** (`knowledge-hub/help-glossary.ts`): বিষয়ভিত্তিক সার্চযোগ্য গাইড ও টিউটোরিয়াল
- **#156** (`knowledge-hub/help-glossary.ts`): অপরিচিত অর্থনৈতিক, ঐতিহাসিক বা বৈজ্ঞানিক শব্দের সঠিক উচ্চারণ শুনে নেওয়া (Pronunciation Guide)
- **#157** (`knowledge-hub/help-glossary.ts`): একটি বড় রিপোর্টের মূল ধারণাগুলো কীভাবে একে অপরের সাথে যুক্ত তা ভিজ্যুয়াল ট্রি-ম্যাপে দেখা (Concept Map)
- **#158** (`knowledge-hub/socratic-dialogue-engine.ts`): কঠিন বিষয়গুলোকে প্রশ্নোত্তর ও যুক্তির মাধ্যমে সহজভাবে বুঝিয়ে দেওয়ার লার্নিং ও ডায়ালগ ইঞ্জিন। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৪ │ src/content-data/ কাজ: আর্টিকেল, কোর্স, সার্ভিস ও টুলসের মূল ডেটা (ফ্রি ও পেইড জোন) মোট: ১২টি ফোল্ডার · ৪৯টি ফাইল (+১২টি index.ts) · ৪৯টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
- **#802** (`audio/ambient-audio-engine.js`): ব্যাকগ্রাউন্ড অ্যাম্বিয়েন্ট সাউন্ড ইঞ্জিন।
- **#803** (`audio/brainwave-sync.ts`): অডিও ফ্রিকোয়েন্সি ও পালস সিনক্রোনাইজার।
