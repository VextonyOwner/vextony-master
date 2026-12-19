# `src/components/`

## Responsibility

- English: Reusable device layouts, navigation, accessibility, and widgets.
- বাংলা: পুনর্ব্যবহারযোগ্য ডিভাইস লেআউট, নেভিগেশন, অ্যাক্সেসিবিলিটি ও উইজেট।

## Planned files

- `src/components/accessibility-audit.ts` — planned; implementation not created; #505, #506, #507
- `src/components/accessibility-core.ts` — planned; implementation not created; #497, #498, #499, #500, #501, #502, #503, #504
- `src/components/adaptive-navigation-shell.ts` — planned; implementation not created; #508
- `src/components/app-shell.tsx` — implemented source present; #432, #433, #434, #435, #436, #437, #438, #439
- `src/components/device-addons.ts` — planned; implementation not created; #480, #481, #482
- `src/components/device-detector.js` — implemented source present; #509
- `src/components/device-layout.ts` — planned; implementation not created; #472, #473, #474, #475, #476, #477, #478, #479
- `src/components/gpu-scaler.js` — implemented source present; #510
- `src/components/index.ts` — implemented source present
- `src/components/navigation-bars.ts` — planned; implementation not created; #483, #484, #485, #486, #487, #488, #489, #490
- `src/components/navigation-menus.ts` — planned; implementation not created; #491, #492, #493, #494, #495, #496
- `src/components/space-telemetry-widget.tsx` — planned; implementation not created; #511
- `src/components/treasury-rate-widget.tsx` — planned; implementation not created; #512

## Blueprint features

- **#432** (`app-shell.tsx`): মূল অ্যাপ ও ওয়েবসাইটের ইউনিফাইড লেআউট ফ্রেম
- **#433** (`app-shell.tsx`): সব ফোল্ডারের প্লাগ-অ্যান্ড-প্লে সংযোগ ব্যবস্থা (মূল কোডে হাত না দিয়ে নতুন ফিচার যোগ করা)
- **#434** (`app-shell.tsx`): গ্লোবাল ইউজার সেশন, থিম ও কারেন্সি স্টেট সিঙ্ক
- **#435** (`app-shell.tsx`): কোনো অংশে সাময়িক ত্রুটি হলে পুরো পেজ ক্র্যাশ না করে নিরাপদ রিকভারি স্ক্রিন (Error Boundary)
- **#436** (`app-shell.tsx`): প্রোগ্রামিং ফাইল যেন কখনোই বাটন বা শিরোনাম হিসেবে না দেখায় তার ডিসপ্লে সেফটি গার্ড
- **#437** (`app-shell.tsx`): পেজ লোডিংয়ের সময় স্মুথ স্কেলিটন শিমার (Skeleton Loader)
- **#438** (`app-shell.tsx`): মডাল ও ড্রপডাউন পপ-আপের কেন্দ্রীয় স্তর নিয়ন্ত্রণ (Z-Index Layer Manager)
- **#439** (`app-shell.tsx`): ভুল করে কোনো নোট মুছে ফেললে বা বুকমার্ক সরালে কীবোর্ডে Ctrl+Z বা Undo বাটনে চেপে আগের অবস্থায় ফেরা
- **#472** (`device-layout.ts`): Android ও iOS ফোনের নিচের অংশে বৃদ্ধাঙ্গুলি (Thumb-Zone) দিয়ে চালানোর উপযোগী বাটন লেআউট
- **#473** (`device-layout.ts`): Windows, macOS ও Linux বড় মনিটরে মাল্টি-কলাম ওয়াইড ভিউ
- **#474** (`device-layout.ts`): ট্যাবলেট (iPad/Android Tab) ও ফোল্ডেবল ফোনে দুই পাশে ভাগ করা (Split-View) স্ক্রিন
- **#475** (`device-layout.ts`): আইফোন ও অ্যান্ড্রয়েডের ক্যামেরা নচ ও নিচের নেভিগেশন বারের সাথে নিরাপদ দূরত্ব (Safe-Area Guard)
- **#476** (`device-layout.ts`): মোবাইল অ্যাপে বাটনে চাপ দিলে হালকা ভাইব্রেশন অনুভূতি (Haptic Feedback)
- **#477** (`device-layout.ts`): টাচ স্ক্রিনে ভুল করে ডাবল-ট্যাপ জুম আটকে রাখার গার্ড
- **#478** (`device-layout.ts`): ল্যাপটপের ট্র্যাকপ্যাড ও মাউস হুইলের স্মুথ স্ক্রলিং ইঞ্জিন
- **#479** (`device-layout.ts`): কীবোর্ড-অনলি ও মাউস-অনলি ইউজারদের জন্য আলাদা ফোকাস রিং
- **#480** (`device-addons.ts`): ডেস্কটপ অ্যাপ ইনস্টল করলে টাস্কবার বা মেনুবার থেকে তাৎক্ষণিক সার্চ (Tray Quick Search)
- **#481** (`device-addons.ts`): ট্যাবলেটে পেন্সিল বা স্টাইলাস দিয়ে রিপোর্টের পাশে হাতের লেখায় নোট নেওয়া
- **#482** (`device-addons.ts`): মোবাইল অ্যাপ ইনস্টল করলে ফোনের হোমস্ক্রিনের জন্য ৩–৪টি অভিজাত অ্যাপ আইকন ডিজাইন বেছে নেওয়া
- **#483** (`navigation-bars.ts`): পরিচ্ছন্ন Vextony লোগো ও ১-ক্লিক হোম রিসেট বাটন
- **#484** (`navigation-bars.ts`): মিনিমাল Search... ইনপুট বার
- **#485** (`navigation-bars.ts`): গুগল ও ক্রোম-স্টাইল থ্রি-ডট মেনু (⋮)
- **#486** (`navigation-bars.ts`): এক ধাপ করে পেছনে ফেরার Step-by-Step Back বাটন
- **#487** (`navigation-bars.ts`): মোবাইল ফোনের হার্ডওয়্যার ব্যাক বাটন ও সোয়াইপ-ব্যাক সাপোর্ট
- **#488** (`navigation-bars.ts`): আর্টিকেল পড়ে ব্যাক করলে ঠিক যে বাটনে ছিল সেখানেই ফিরে আসা (Scroll Position Memory)
- **#489** (`navigation-bars.ts`): ওপরে বর্তমান অবস্থান দেখানোর ব্রেডক্রাম্ব পথ (Breadcrumb Trail)
- **#490** (`navigation-bars.ts`): Android ও iOS ফোনের নিচে ফিক্সড ৫-বাটন Mobile Bottom Dock
- **#491** (`navigation-menus.ts`): ডেস্কটপ স্ক্রিনে নিচের মোবাইল বারটি লুকিয়ে ওপরে চলে যাওয়া
- **#492** (`navigation-menus.ts`): স্ক্রল করে নিচে নামলে টপ হেডারটি স্মার্টভাবে সংকুচিত হওয়া
- **#493** (`navigation-menus.ts`): বড় স্ক্রিনের ফোনে ওপরের বাটনগুলো এক টানে নিচে নামিয়ে আনার সুবিধা (Reachability Pull-Down)
- **#494** (`navigation-menus.ts`): ডেস্কটপে কার্ডে রাইট-ক্লিক করলে Open in New Tab, Bookmark, Copy Link মেনু আসা
- **#495** (`navigation-menus.ts`): সর্বশেষ ভিজিট করা ৩টি সেক্টরে ১-ক্লিকে ফিরে যাওয়ার শর্টকাট (Recent Sectors)
- **#496** (`navigation-menus.ts`): রিপোর্ট বা লিংকে Shift + Click বা লং-প্রেস করলে ভাসমান ছোট উইন্ডোতে পুরো রিপোর্ট দেখে নেওয়া (Quick-Peek)
- **#497** (`accessibility-core.ts`): দৃষ্টিপ্রতিবন্ধী বা কম আলোতে পড়ার জন্য High-Contrast Mode
- **#498** (`accessibility-core.ts`): TalkBack ও VoiceOver স্ক্রিন রিডারের জন্য সম্পূর্ণ ARIA লেবেল সাপোর্ট
- **#499** (`accessibility-core.ts`): অ্যানিমেশন বন্ধ করার সুইচ (Reduced Motion)
- **#500** (`accessibility-core.ts`): ডিসলেক্সিয়া-বান্ধব স্পষ্ট অক্ষরের ফন্ট অপশন (Dyslexia-Friendly Font)
- **#501** (`accessibility-core.ts`): টাইপিং ও রিডিংয়ের সময় টেক্সট কার্সার হাইলাইট
- **#502** (`accessibility-core.ts`): লিংক ও বাটনের নিচে স্পষ্ট আন্ডারলাইন দেখানোর অপশন
- **#503** (`accessibility-core.ts`): পেজ জুম লেভেল কন্ট্রোল (90% থেকে 150%)
- **#504** (`accessibility-core.ts`): ছবির অল্টারনেটিভ টেক্সট বর্ণনা (Image Descriptions)
- **#505** (`accessibility-audit.ts`): প্রতিটি থিমে লেখার স্পষ্টতা স্বয়ংক্রিয়ভাবে যাচাই করা (WCAG Contrast Audit)
- **#506** (`accessibility-audit.ts`): বর্ণান্ধ (Color-Blind) পাঠকদের জন্য চার্ট ও গ্রাফে আলাদা প্যাটার্ন ও নিরাপদ রঙ ব্যবহার
- **#507** (`accessibility-audit.ts`): শুধু Tab ও তীর চিহ্ন দিয়ে স্ক্রিনের যেকোনো কার্ডে দ্রুত লাফ দিয়ে যাওয়া (Spatial Navigation)
- **#508** (`adaptive-navigation-shell.ts`): মোবাইলে নিচে Bottom Tab Bar, ট্যাবলেটে Side Rail, আর কম্পিউটারে Top Header + Desktop Menu স্বয়ংক্রিয়ভাবে পরিবর্তন করার ডিজাইন ফ্রেম।
- **#509** (`device-detector.js`): ইউজারের ডিভাইস ও স্ক্রিন সাইজ শনাক্তকারী হেল্পার।
- **#510** (`gpu-scaler.js`): ডিভাইসের ক্ষমতা অনুযায়ী অ্যানিমেশন ও গ্রাফিক্স অপ্টিমাইজ করার মডিউল।
- **#511** (`space-telemetry-widget.tsx`): নাসার লাইভ স্যাটেলাইট, মহাকাশ ও বৈজ্ঞানিক তথ্য ড্যাশবোর্ডে সুন্দরভাবে দেখানোর UI উইজেট।
- **#512** (`treasury-rate-widget.tsx`): ডলার, টাকা ও লাইভ মুদ্রার বিনিময় হার পেজ রিলোড ছাড়াই স্ক্রিনে ভাসমান অবস্থায় দেখানোর UI উইজেট। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৪ │ src/store/ কাজ: ওয়ার্কস্পেস ট্যাব ও গ্লোবাল স্টেট মোট: ১টি ফোল্ডার · ৫টি ফাইল (+১টি index.ts) · ১৫টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
