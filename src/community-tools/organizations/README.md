# `src/community-tools/organizations/`

## Responsibility

- English: Holds the planned organizations modules and their related features.
- বাংলা: এই ফোল্ডারে organizations সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/community-tools/organizations/client-crm.ts` — planned; implementation not created; #385, #386, #387, #388
- `src/community-tools/organizations/editorial-team.ts` — planned; implementation not created; #389, #390, #391, #392
- `src/community-tools/organizations/enterprise-domain.ts` — planned; implementation not created; #383, #384
- `src/community-tools/organizations/events-calendar.ts` — planned; implementation not created; #397, #398, #399, #400
- `src/community-tools/organizations/index.ts` — planned; implementation not created
- `src/community-tools/organizations/research-projects.ts` — planned; implementation not created; #393, #394, #395, #396
- `src/community-tools/organizations/team-workspace.ts` — planned; implementation not created; #375, #376, #377, #378, #379, #380, #381, #382

## Blueprint features

- **#375** (`team-workspace.ts`): কোম্পানি, বিশ্ববিদ্যালয় বা গবেষণা দলের জন্য আলাদা শেয়ার্ড ওয়ার্কস্পেস
- **#376** (`team-workspace.ts`): প্রতিষ্ঠানের সদস্যদের ইমেইল দিয়ে আমন্ত্রণ জানানো ও আসন সংখ্যা নিয়ন্ত্রণ (Team Seat Manager)
- **#377** (`team-workspace.ts`): সদস্যদের জন্য Admin, Editor, Researcher, বা Viewer রোল নির্ধারণ
- **#378** (`team-workspace.ts`): পুরো টিমের কেনা পেইড রিপোর্টগুলো একসাথে শেয়ার করে পড়ার লাইব্রেরি
- **#379** (`team-workspace.ts`): পুরো প্রতিষ্ঠানের ক্রেডিট ও ইনভয়েস একটি অ্যাকাউন্ট থেকে পরিচালনা (Centralized Billing)
- **#380** (`team-workspace.ts`): প্রতিষ্ঠানের নিজস্ব ইমেইল ডোমেইন (@company.com) যাচাই করে অটো-জয়েন চালু করা
- **#381** (`team-workspace.ts`): প্রতিষ্ঠানের অ্যাডমিন কর্তৃক প্রতিটি সদস্যের জন্য মাসিক ক্রেডিট সীমা নির্ধারণ
- **#382** (`team-workspace.ts`): এন্টারপ্রাইজ টিম ওয়ার্কস্পেসের ওপরে প্রতিষ্ঠানের নিজস্ব লোগো যুক্ত করা
- **#383** (`enterprise-domain.ts`): প্রতিষ্ঠানের কোন বিভাগে কোন বিষয়গুলো বেশি পড়া হচ্ছে তার সংক্ষিপ্ত পরিসংখ্যান
- **#384** (`enterprise-domain.ts`): বড় প্রতিষ্ঠানগুলো চাইলে তাদের নিজস্ব সাবডোমেনে (https://company.com) টিম ওয়ার্কস্পেস চালানো
- **#385** (`client-crm.ts`): বড় কোম্পানি বা বিশ্ববিদ্যালয়ের প্রাতিষ্ঠানিক সাবস্ক্রিপশন অনুরোধ ব্যবস্থাপনা (Inquiry Pipeline)
- **#386** (`client-crm.ts`): কর্পোরেট ক্লায়েন্টদের জন্য নির্দিষ্ট বিষয়ে বিশেষ গবেষণা রিপোর্টের অর্ডার ফর্ম
- **#387** (`client-crm.ts`): প্রাতিষ্ঠানিক ক্লায়েন্টদের চাহিদা ও যোগাযোগের ইতিহাস সংরক্ষণ
- **#388** (`client-crm.ts`): এন্টারপ্রাইজ ক্লায়েন্টদের জন্য নির্ধারিত প্রতিনিধির যোগাযোগ তথ্য (Account Manager Card)
- **#389** (`editorial-team.ts`): স্বাধীন গবেষক, অর্থনীতিবিদ ও বিশ্লেষকদের যুক্ত হওয়ার আবেদন ফর্ম
- **#390** (`editorial-team.ts`): প্রতিষ্ঠানের বিভাগভিত্তিক সম্পাদক ও গবেষণা প্যানেলের তালিকা (Editorial Roster)
- **#391** (`editorial-team.ts`): সম্পাদক ও তথ্য যাচাইকারীদের একাডেমিক ও পেশাগত যোগ্যতার বিবরণ
- **#392** (`editorial-team.ts`): অনুমোদিত গবেষকদের প্রকাশিত রিপোর্টের সম্মানী হিসাব (Royalty & Payout Tracker)
- **#393** (`research-projects.ts`): দলগত গবেষণার কাজগুলো ধাপ অনুযায়ী (Drafting, Fact-Checking, Peer Review, Published) সাজানো কানবান বোর্ড
- **#394** (`research-projects.ts`): নির্ধারিত সময়ের মধ্যে বড় রিপোর্ট বা প্রজেক্ট শেষ করার অগ্রগতি পরিমাপ
- **#395** (`research-projects.ts`): টিম মেম্বারদের জন্য প্রয়োজনীয় রিপোর্ট পড়ার চেকলিস্ট ও ডেডলাইন
- **#396** (`research-projects.ts`): প্রতিটি রিপোর্ট প্রকাশের আগে তথ্যসূত্র যাচাইয়ের বাধ্যতামূলক চেকলিস্ট
- **#397** (`events-calendar.ts`): আসন্ন লাইভ ওয়েবিনার, রিসার্চ রিলিজ ও ইভেন্টের সময়সূচি (Upcoming Briefings Calendar)
- **#398** (`events-calendar.ts`): যেকোনো ইভেন্ট সরাসরি Google Calendar, Apple Calendar বা Outlook-এ যোগ করা
- **#399** (`events-calendar.ts`): ইউজারের পছন্দের সময়ে দৈনিক পঠন রিমাইন্ডার সেট করা
- **#400** (`events-calendar.ts`): আন্তর্জাতিক ইভেন্টের সময় ইউজারের নিজস্ব শহরের সময়ে রূপান্তর করে দেখানো (Timezone Auto-Converter) ────────────────────────────────────────────────────────────────────────────────────────────────
