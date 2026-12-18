# `src/compliance/`

## Responsibility

- English: Legal, ethical, editorial, and policy safeguards.
- বাংলা: আইনি, নৈতিক, সম্পাদকীয় ও নীতিমালা-সংক্রান্ত সুরক্ষা।

## Planned files

- `src/compliance/Sovereign_Master_Constitution_Brain.ts` — implemented source present at `src/compliance/sovereign-constitution.ts`; #746
- `src/compliance/consumer-rights.ts` — planned; implementation not created; #729, #730, #731
- `src/compliance/cookie-consent-ledger.ts` — planned; implementation not created; #741
- `src/compliance/dmca-watermark-guard.ts` — planned; implementation not created; #740
- `src/compliance/editorial-governance.ts` — implemented source present; #732, #733, #734, #735, #736, #737
- `src/compliance/ethical-compliance.ts` — planned; implementation not created; #716, #717, #718, #719, #720
- `src/compliance/gdpr-right-to-erasure.ts` — planned; implementation not created; #739
- `src/compliance/index.ts` — planned; implementation not created
- `src/compliance/legal-policies.ts` — planned; implementation not created; #721, #722, #723, #724, #725, #726, #727, #728
- `src/compliance/legal-trust-charter.ts` — implemented source present; #742
- `src/compliance/mental-shield.ts` — implemented source present; #745
- `src/compliance/propaganda-detector.ts` — implemented source present; #744
- `src/compliance/trade-regulations.ts` — implemented source present; #743
- `src/compliance/zakat-nisab-live-oracle.ts` — planned; implementation not created; #738

## Blueprint features

- **#716** (`ethical-compliance.ts`): কোনো লেনদেনে সুদ, বিলম্ব ফি বা লুকানো চার্জ না থাকার স্বয়ংক্রিয় যাচাই (Ethical Finance Guard)
- **#717** (`ethical-compliance.ts`): ইউরোপ (GDPR) ও আন্তর্জাতিক ডেটা সুরক্ষা আইন অনুযায়ী কুকি ও সম্মতি ব্যবস্থাপনা (Consent Manager)
- **#718** (`ethical-compliance.ts`): সংবেদনশীল ও অনুপযুক্ত বিষয়বস্তু থেকে নিরাপদ ফিল্টারিং (Content Safety Filter)
- **#719** (`ethical-compliance.ts`): কপিরাইট ও মেধাস্বত্ব সুরক্ষা যাচাই (Intellectual Property Guard)
- **#720** (`ethical-compliance.ts`): বয়স ও আঞ্চলিক নীতিমালা অনুযায়ী কন্টেন্ট সীমাবদ্ধতা নিয়ন্ত্রণ
- **#721** (`legal-policies.ts`): About Vextony: স্বাধীন গবেষণা প্রতিষ্ঠান হিসেবে পরিচয়, লক্ষ্য ও কার্যপদ্ধতি
- **#722** (`legal-policies.ts`): Editorial & Verification Standards: কীভাবে তথ্য যাচাই, সম্পাদনা ও প্রাইমারি সূত্র সংযুক্ত করা হয় তার বিবরণ
- **#723** (`legal-policies.ts`): Ethical Finance & Zero-Riba Policy: সুদমুক্ত, স্বচ্ছ ও নৈতিক ব্যবসার মূলনীতি
- **#724** (`legal-policies.ts`): Terms of Service: প্ল্যাটফর্ম ব্যবহারের পূর্ণাঙ্গ শর্তাবলি
- **#725** (`legal-policies.ts`): Privacy Policy: ইউজারের ব্যক্তিগত তথ্য ও গোপনীয়তা রক্ষার নীতিমালা
- **#726** (`legal-policies.ts`): Cookie & Local Storage Policy: ব্রাউজার কুকি ও লোকাল স্টোরেজ ব্যবহারের স্বচ্ছ তালিকা
- **#727** (`legal-policies.ts`): Zero-Loss Credit & Refund Policy: আমানত ক্রেডিট সংরক্ষণ, রোলওভার এবং রিফান্ডের নিয়মাবলি
- **#728** (`legal-policies.ts`): Corporate Footer Navigation: সব পেজের নিচে পরিচ্ছন্ন, গোছানো ও সহজলভ্য লিগ্যাল লিংক
- **#729** (`consumer-rights.ts`): প্রতিটি দেশের ভোক্তা অধিকার আইন অনুযায়ী স্বচ্ছ শর্তাবলি প্রদর্শন (Cross-Border Consumer Rights)
- **#730** (`consumer-rights.ts`): বিশেষ চাহিদাসম্পন্ন পাঠকদের জন্য প্ল্যাটফর্মের সুবিধাসমূহের ঘোষণাপত্র (Accessibility Statement)
- **#731** (`consumer-rights.ts`): জটিল আইনি শর্তাবলির পাশে সাধারণ মানুষের বোঝার জন্য ৩ লাইনের সহজ সারসংক্ষেপ (Plain- Language Summary)
- **#732** (`editorial-governance.ts`): কোনো বাণিজ্যিক বা রাজনৈতিক প্রভাব ছাড়াই নিরপেক্ষ গবেষণা প্রকাশের অঙ্গীকার (Editorial Independence Charter)
- **#733** (`editorial-governance.ts`): প্রতিটি পরিসংখ্যান ও দাবির পেছনে একাধিক নির্ভরযোগ্য সূত্র থাকার বাধ্যবাধকতা (Multi-Source Fact Verification)
- **#734** (`editorial-governance.ts`): প্রকাশিত কোনো রিপোর্টে তথ্য হালনাগাদ বা সংশোধন করা হলে তা স্পষ্টভাবে উল্লেখ করা (Public Correction Log)
- **#735** (`editorial-governance.ts`): সাধারণ গবেষণা রিপোর্ট থেকে স্পন্সর বার্তা সম্পূর্ণ আলাদা রাখার আইন (Sponsored Separation Rule)
- **#736** (`editorial-governance.ts`): প্রতি বছর প্ল্যাটফর্মের নীতিমালা ও তথ্য সুরক্ষার সারসংক্ষেপ প্রকাশ (Annual Transparency Summary)
- **#737** (`editorial-governance.ts`): মূল ওয়েবসাইট বন্ধ হয়ে গেলেও রেফারেন্সের আর্কাইভ কপি সংরক্ষণ করে রাখা (Broken Citation Archiver)
- **#738** (`zakat-nisab-live-oracle.ts`): যাকাত ক্যালকুলেটরের জন্য প্রতিদিনের আন্তর্জাতিক স্বর্ণ ও রৌপ্যের লাইভ বাজারদর অনুযায়ী স্বয়ংক্রিয়ভাবে নিসাব সীমা আপডেট রাখা।
- **#739** (`gdpr-right-to-erasure.ts`): ইউরোপ ও আন্তর্জাতিক আইন অনুযায়ী ইউজার "Delete My Data" চাপলে ডেটাবেজ, লগ এবং ব্যাকআপ থেকে তার সব তথ্য স্থায়ীভাবে মুছে ফেলা।
- **#740** (`dmca-watermark-guard.ts`): পেইড রিপোর্ট বা PDF ডাউনলোড করলে প্রতিটি পাতায় সূক্ষ্মভাবে ক্রেতার ইউজার আইডি ও টাইমস্ট্যাম্প (Dynamic Watermark) বসিয়ে পাইরেসি ঠেকানো।
- **#741** (`cookie-consent-ledger.ts`): কোন ইউজার কবে এবং কোন দেশে বসে কুকি ও প্রাইভেসি নীতিমালায় সম্মতি (Consent) দিয়েছেন, তার আইনগত প্রমাণ সংরক্ষণ করা।
- **#742** (`legal-trust-charter.ts`): প্রতিষ্ঠানের আইনি নীতিমালা, নৈতিকতা ও শরিয়াহ ট্রাস্ট চার্টার।
- **#743** (`trade-regulations.ts`): আন্তর্জাতিক বাণিজ্য আইন ও ডিজিটাল কমপ্লায়েন্স চেকার।
- **#744** (`propaganda-detector.ts`): বিভ্রান্তিকর তথ্য ও পক্ষপাতদুষ্ট লেখা শনাক্তকারী ফিল্টার।
- **#745** (`mental-shield.ts`): ক্ষতিকর ও অনৈতিক কনটেন্ট থেকে ইউজার সুরক্ষা ফিল্টার।
- **#746** (`Sovereign_Master_Constitution_Brain.ts`): আপনার সুদমুক্ত, নৈতিক ও হালাল নীতিমালার মূল সংবিধান ফাইল—যা সব এআই ও পেমেন্ট ইঞ্জিন মেনে চলবে। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ২৫ │ src/networking/ কাজ: সাবডোমেন, গেটওয়ে, রাউটার ও নেটওয়ার্ক সুরক্ষা মোট: ১টি ফোল্ডার · ১৪টি ফাইল (+১টি index.ts) · ১৪টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
