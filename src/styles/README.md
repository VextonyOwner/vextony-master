# `src/styles/`

## Responsibility

- English: Theme presets, contrast, global styles, and visual effects.
- বাংলা: থিম, কনট্রাস্ট, গ্লোবাল স্টাইল ও ভিজ্যুয়াল ইফেক্ট।

## Planned files

- `src/styles/display-contrast.ts` — planned; implementation not created; #466, #467, #468
- `src/styles/globals.css` — planned; implementation not created; #469
- `src/styles/holographic-engine.ts` — implemented source present; #470
- `src/styles/index.ts` — planned; implementation not created
- `src/styles/liquid-interface.js` — implemented source present; #471
- `src/styles/theme-presets.ts` — planned; implementation not created; #458, #459, #460, #461, #462, #463, #464, #465

## Blueprint features

- **#458** (`theme-presets.ts`): Obsidian Dark Mode (ডিফল্ট প্রিমিয়াম #09090B ডার্ক ব্যাকগ্রাউন্ড ও রয়্যাল ইন্ডিগো অ্যাক্সেন্ট)
- **#459** (`theme-presets.ts`): Pure OLED Black Mode (AMOLED ফোনের ব্যাটারি বাঁচানোর পিওর কালো থিম)
- **#460** (`theme-presets.ts`): Daylight Clean Mode (দিনের আলোয় পড়ার জন্য সফট সিলভার ও পরিচ্ছন্ন সাদা থিম)
- **#461** (`theme-presets.ts`): Sepia Paper Mode (বইয়ের পাতার মতো চোখের আরামদায়ক উষ্ণ রিডিং থিম)
- **#462** (`theme-presets.ts`): ফোন বা কম্পিউটারের সিস্টেম থিমের সাথে অটোমেটিক পরিবর্তন (Auto OS Theme Sync)
- **#463** (`theme-presets.ts`): সূর্যাস্ত থেকে সূর্যোদয় পর্যন্ত স্বয়ংক্রিয় ডার্ক মোড শিডিউল (Sunset Schedule)
- **#464** (`theme-presets.ts`): কার্ড ও প্যানেলের স্বচ্ছতা বা গ্লাস-ব্লার (Glassmorphism) কমানো-বাড়ানোর সুইচ
- **#465** (`theme-presets.ts`): পছন্দসই অ্যাক্সেন্ট কালার বাছাই (রয়্যাল ইন্ডিগো, স্কাই সায়ান, এমারেল্ড, স্লেট সিলভার)
- **#466** (`display-contrast.ts`): রাতের অন্ধকারে স্ক্রিনের উজ্জ্বলতা আরও কমানোর সফট স্লাইডার (OLED Extra-Dim Slider)
- **#467** (`display-contrast.ts`): ইউজারের কম্পিউটার বা ফোনে ইনস্টল থাকা পছন্দের ফন্ট ব্যবহারের অপশন (Custom System Font Selector)
- **#468** (`display-contrast.ts`): দিনের আলো ও রাতের সময়ের সাথে মিলিয়ে ব্যাকগ্রাউন্ডের কনট্রাস্ট স্বয়ংক্রিয়ভাবে নরম রাখা
- **#469** (`globals.css`): পুরো প্রজেক্টের গ্লোবাল CSS স্টাইল ও কালার ভেরিয়েবল।
- **#470** (`holographic-engine.ts`): কার্ড ও প্যানেলের প্রিমিয়াম ভিজ্যুয়াল রিফ্লেকশন ইফেক্ট ইঞ্জিন।
- **#471** (`liquid-interface.js`): মসৃণ অ্যানিমেশন ও ইন্টারঅ্যাক্টিভ ট্রানজিশন ইফেক্ট। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ১৩ │ src/components/ কাজ: ডিভাইস-লেআউট, নেভিগেশন, অ্যাক্সেসিবিলিটি ও UI উইজেট মোট: ১টি ফোল্ডার · ১১টি ফাইল (+১টি index.ts) · ৪১টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
