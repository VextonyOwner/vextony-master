# `src/community-tools/utilities/`

## Responsibility

- English: Holds the planned utilities modules and their related features.
- বাংলা: এই ফোল্ডারে utilities সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/community-tools/utilities/advanced-calculators.ts` — planned; implementation not created; #409, #410, #411, #412, #413
- `src/community-tools/utilities/daily-calculators.ts` — planned; implementation not created; #401, #402, #403, #404, #405, #406, #407, #408
- `src/community-tools/utilities/embeddable-calculator-widget.ts` — planned; implementation not created; #280
- `src/community-tools/utilities/eye-wellbeing.ts` — planned; implementation not created; #414, #415, #416, #417
- `src/community-tools/utilities/index.ts` — implemented source present
- `src/community-tools/utilities/meditation-matrix.tsx` — implemented source present; #809
- `src/community-tools/utilities/programmatic-converter-pages.ts` — planned; implementation not created; #418
- `src/community-tools/utilities/quantum-live-clock.tsx` — implemented source present; #419

## Blueprint features

- **#280** (`embeddable-calculator-widget.ts`): যাকাত ক্যালকুলেটর, মুদ্রা কনভার্টার বা ROI টুলগুলোর জন্য ২ লাইনের <iframe> এম্বেড উইজেট স্ক্রিন, যা অন্য ব্লগে বসানো যাবে।
- **#401** (`daily-calculators.ts`): সার্চ বারে যেকোনো অঙ্ক লিখলেই তাৎক্ষণিক উত্তর দেখানো (Instant Search Calculator)
- **#402** (`daily-calculators.ts`): বিশ্বের ১৬০+ মুদ্রার বিনিময় হার হিসাব করার কনভার্টার (Live Currency Converter)
- **#403** (`daily-calculators.ts`): দৈর্ঘ্য, ওজন, তাপমাত্রা, ক্ষেত্রফল ও ডেটা স্টোরেজ (MB/GB/TB) রূপান্তর (Unit Converter)
- **#404** (`daily-calculators.ts`): নগদ অর্থ, স্বর্ণ, রৌপ্য ও ব্যবসার সম্পদ অনুযায়ী নিসাব ও যাকাত হিসাব করার নির্ভুল টুল (Zakat Calculator)
- **#405** (`daily-calculators.ts`): সুদমুক্ত কিস্তি ও মুনাফা বণ্টনের স্বচ্ছ হিসাব ক্যালকুলেটর (Murabaha Installment Calculator)
- **#406** (`daily-calculators.ts`): বিশ্বের প্রধান শহরগুলোর বর্তমান সময়, স্টপওয়াচ এবং কাজের ফোকাস টাইমার (World Clock & Timer)
- **#407** (`daily-calculators.ts`): ইংরেজি এবং হিজরি তারিখের মধ্যে রূপান্তর ও গুরুত্বপূর্ণ দিন (Hijri Date Converter)
- **#408** (`daily-calculators.ts`): যেকোনো লেখা পেস্ট করলে শব্দ সংখ্যা, অক্ষর এবং পড়তে কত মিনিট লাগবে তা বলে দেওয়া
- **#409** (`advanced-calculators.ts`): বিভিন্ন সালের মুদ্রাস্ফীতি ও ক্রয়ক্ষমতার পরিবর্তন হিসাব করার ক্যালকুলেটর (Inflation Tool)
- **#410** (`advanced-calculators.ts`): গবেষকদের জন্য গড়, স্ট্যান্ডার্ড ডেভিয়েশন ও পরিসংখ্যান হিসাব করার টুল (Statistical Calculator)
- **#411** (`advanced-calculators.ts`): ব্যবসার বিনিয়োগ ও লাভ-ক্ষতির হিসাব করার ক্যালকুলেটর (ROI & Break-Even Calculator)
- **#412** (`advanced-calculators.ts`): ঢাকা, লন্ডন, নিউ ইয়র্ক ও রিয়াদের অফিস সময়ের মিল খুঁজে বের করার টুল (Timezone Meeting Finder)
- **#413** (`advanced-calculators.ts`): স্বর্ণ, নগদ অর্থ ও ব্যবসার সম্পদের বাৎসরিক নিসাব পূর্ণ হওয়ার তারিখ মনে করিয়ে দেওয়ার ক্যালেন্ডার (Zakat Portfolio Tracker)
- **#414** (`eye-wellbeing.ts`): দীর্ঘক্ষণ স্ক্রিনে পড়ার পর ১ মিনিটের চোখের বিশ্রাম টাইমার ও শ্বাস-প্রশ্বাসের ব্যায়াম (20-20-20 Break Timer)
- **#415** (`eye-wellbeing.ts`): রাতের বেলা স্ক্রিনের নীল আলো কমিয়ে চোখের সুরক্ষা নিশ্চিত করা (Warm Night Filter)
- **#416** (`eye-wellbeing.ts`): ইউজার আজ কতক্ষণ পড়াশোনা করেছেন তার শান্ত ও সহায়ক পরিসংখ্যান (Screen-Time Summary)
- **#417** (`eye-wellbeing.ts`): নির্ধারিত ঘুমের সময় হলে স্বয়ংক্রিয়ভাবে ডার্ক মোড ও নীরব নোটিফিকেশন চালু করা (Bedtime Reading Mode)
- **#418** (`programmatic-converter-pages.ts`): একটি মাত্র কোড ফাইল দিয়ে হাজার হাজার নির্দিষ্ট সার্চ পেজ তৈরি করা (যেমন: "USD to BDT Today", "100 Gram Gold Zakat in Bangladesh", "SAR to BDT")।
- **#419** (`quantum-live-clock.tsx`): হেডার ও ড্যাশবোর্ডে ইউজারের স্থানীয় সময় ও তারিখ নিখুঁতভাবে দেখানোর লাইভ ঘড়ি উইজেট। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#809** (`meditation-matrix.tsx`): রিল্যাক্সিং অ্যানিমেশন ক্যানভাস।
