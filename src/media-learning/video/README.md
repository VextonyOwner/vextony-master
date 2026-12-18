# `src/media-learning/video/`

## Responsibility

- English: Holds the planned video modules and their related features.
- বাংলা: এই ফোল্ডারে video সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/media-learning/video/dual-subtitles.ts` — planned; implementation not created; #141
- `src/media-learning/video/index.ts` — planned; implementation not created
- `src/media-learning/video/knowledge-games.ts` — planned; implementation not created; #142, #143, #144, #145
- `src/media-learning/video/video-player.ts` — planned; implementation not created; #133, #134, #135, #136, #137, #138, #139, #140
- `src/media-learning/video/video-script-architect.ts` — implemented source present; #146

## Blueprint features

- **#133** (`video-player.ts`): এম্বেডেড ও হোস্টেড গবেষণা ভিডিও দেখার কাস্টম প্লেয়ার
- **#134** (`video-player.ts`): Picture-in-Picture (PiP): ভিডিও ছোট স্ক্রিনে চালু রেখে একই সাথে অন্য রিপোর্ট পড়া
- **#135** (`video-player.ts`): লম্বা ভিডিওর নির্দিষ্ট অধ্যায়ে সরাসরি যাওয়ার টাইমস্ট্যাম্প (Video Chapter Markers)
- **#136** (`video-player.ts`): কীবোর্ড শর্টকাট দিয়ে ভিডিও কন্ট্রোল (J ১০ সেকেন্ড পেছনে, K পজ, L ১০ সেকেন্ড সামনে)
- **#137** (`video-player.ts`): ভিডিও কোয়ালিটি ও প্লেব্যাক স্পিড কন্ট্রোল
- **#138** (`video-player.ts`): ভিডিওর নিচের স্ক্রিপ্টে কোনো শব্দে ক্লিক করলে ভিডিওর ঠিক ওই সেকেন্ডে যাওয়া (Transcript Keyword Jump)
- **#139** (`video-player.ts`): দুর্বল ইন্টারনেটে ভিডিওর ছবি বন্ধ রেখে শুধু অডিও চালানো (Audio-Only Stream Mode)
- **#140** (`video-player.ts`): গবেষণা ভিডিওর কোনো চার্ট বা স্লাইড এক ক্লিকে পরিষ্কার ছবি হিসেবে সেভ করা (Video Frame Screenshot)
- **#141** (`dual-subtitles.ts`): ভিডিও দেখার সময় নিচে একই সাথে দুটি ভাষায় (যেমন ইংরেজি ও বাংলা) সাবটাইটেল দেখা (Dual-Language Subtitles)
- **#142** (`knowledge-games.ts`): ইতিহাস, বিজ্ঞান, ভূগোল ও অর্থনীতির ওপর প্রতিদিন ৫টি পরিচ্ছন্ন সাধারণ জ্ঞান প্রশ্নোত্তর (Daily Knowledge Trivia)
- **#143** (`knowledge-games.ts`): অবসর সময়ে মস্তিষ্কের ব্যায়ামের জন্য ক্লাসিক শব্দ-ধাঁধা ও লজিক পাজল
- **#144** (`knowledge-games.ts`): মানব ইতিহাসের গুরুত্বপূর্ণ আবিষ্কার ও ঘটনাগুলো টাইমলাইনে ঘুরে দেখা (Historical Timeline Explorer)
- **#145** (`knowledge-games.ts`): ইন্টারনেট সংযোগ চলে গেলে অবসর কাটানোর জন্য হালকা ক্লাসিক অফলাইন মিনি-গেম
- **#146** (`video-script-architect.ts`): গবেষণা রিপোর্ট থেকে শিক্ষামূলক ভিডিও ও অডিও ব্রিফিংয়ের স্ক্রিপ্ট ও চ্যাপ্টার টাইমস্ট্যাম্প তৈরি করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
