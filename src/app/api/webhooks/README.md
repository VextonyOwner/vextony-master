# `src/app/api/webhooks/`

## Responsibility

- English: Holds the planned webhooks modules and their related features.
- বাংলা: এই ফোল্ডারে webhooks সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/app/api/webhooks/sslcommerz/route.ts` — planned; implementation not created; #453
- `src/app/api/webhooks/stripe/route.ts` — planned; implementation not created; #452

## Blueprint features

- **#452** (`stripe/route.ts`): আন্তর্জাতিক কার্ডে পেমেন্ট সফল হওয়া মাত্রই Stripe থেকে গোপন সিগন্যাল যাচাই করে ইউজারের ওয়ালেটে ক্রেডিট যোগ করার আসল দরজা। ────────────────────────────────────────────────────────────────────────────────────
- **#453** (`sslcommerz/route.ts`): বাংলাদেশি বিকাশ, নগদ ও কার্ড পেমেন্ট সফল হলে তাৎক্ষণিক ক্রেডিট আনলক করার ওয়েবহুক দরজা। ────────────────────────────────────────────────────────────────────────────────────────
