# `src/reading-studio/documents/`

## Responsibility

- English: Holds the planned documents modules and their related features.
- বাংলা: এই ফোল্ডারে documents সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/reading-studio/documents/citation-pdf-verifier.ts` — planned; implementation not created; #098
- `src/reading-studio/documents/document-viewer.ts` — planned; implementation not created; #093, #094, #095, #096, #097
- `src/reading-studio/documents/format-architect.ts` — implemented source present; #099
- `src/reading-studio/documents/index.ts` — planned; implementation not created

## Blueprint features

- **#093** (`document-viewer.ts`): সংযুক্ত PDF, স্প্রেডশিট বা রিসার্চ শিট অ্যাপের ভেতরেই খুলে দেখা (Document Viewer Modal)
- **#094** (`document-viewer.ts`): রিপোর্টের ভেতরের ডেটা টেবিলগুলোকে CSV বা Excel ফরম্যাটে ডাউনলোড করা
- **#095** (`document-viewer.ts`): গবেষকদের জন্য রেফারেন্স ও নোট একসাথে ডাউনলোড করার সুবিধা (Citation Bundle)
- **#096** (`document-viewer.ts`): Markdown এবং Plain Text ফরম্যাটে রিপোর্ট এক্সপোর্ট
- **#097** (`document-viewer.ts`): মোবাইল ফোনের ছোট স্ক্রিনে PDF পড়ার সময় চারপাশের অপ্রয়োজনীয় সাদা মার্জিন স্বয়ংক্রিয়ভাবে কেটে লেখা বড় করা
- **#098** (`citation-pdf-verifier.ts`): ডাউনলোড করা কোনো গবেষণা রিপোর্ট বা সার্টিফিকেট আসল কি না তা যাচাই করার পাবলিক ভেরিফিকেশন পেজ (/verify/[id]) এবং রেজাল্ট কার্ড।
- **#099** (`format-architect.ts`): যেকোনো রিপোর্ট বা ডেটা টেবিলকে পরিচ্ছন্ন Markdown, JSON বা ডাউনলোডযোগ্য ডকুমেন্ট ফরম্যাটে রূপান্তর করার ইঞ্জিন। ────────────────────────────────────────────────────────────────────────────────────────────────
