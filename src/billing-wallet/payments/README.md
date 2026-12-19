# `src/billing-wallet/payments/`

## Responsibility

- English: Holds the planned payments modules and their related features.
- বাংলা: এই ফোল্ডারে payments সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/billing-wallet/payments/hybrid-checkout-modal.tsx` — planned; implementation not created; #229
- `src/billing-wallet/payments/index.ts` — implemented source present
- `src/billing-wallet/payments/payment-security-shield.ts` — implemented source present; #712
- `src/billing-wallet/payments/privacy-payment-gateway.js` — implemented source present; #231
- `src/billing-wallet/payments/refund-processor.ts` — planned; implementation not created; #228
- `src/billing-wallet/payments/stripe-payment-gateway.ts` — implemented source present; #230
- `src/billing-wallet/payments/verified-checkout.ts` — implemented source present at `src/billing-wallet/payments/verified-checkout.tsx`; #220, #221, #222, #223, #224, #225, #226, #227

## Blueprint features

- **#220** (`verified-checkout.ts`): Stripe, SSLCommerz এবং ভেরিফায়েড পেমেন্ট গেটওয়ের মাধ্যমে নিরাপদ লেনদেন (Verified Checkout Gateway)
- **#221** (`verified-checkout.ts`): ইউজারের সেভ করা কার্ড বা পেমেন্ট মাধ্যম নিরাপদে ব্যবস্থাপনা ও মুছে ফেলা (Saved Payment Methods)
- **#222** (`verified-checkout.ts`): প্রতিটি সফল পেমেন্টের বিস্তারিত বিবরণ, তারিখ ও পিডিএফ রসিদ ডাউনলোড (PDF Invoice & Receipt)
- **#223** (`verified-checkout.ts`): নেটওয়ার্ক স্লো থাকলেও একই পেমেন্ট থেকে দুবার টাকা না কাটার সুরক্ষা (Idempotency Double-Charge Guard)
- **#224** (`verified-checkout.ts`): ইউজার যে দেশের মুদ্রায় (USD, BDT, EUR, SAR, GBP) দেখতে চায় সেই মুদ্রায় বিল প্রদর্শন
- **#225** (`verified-checkout.ts`): মাসে একাধিক লেনদেন করলে সবগুলো মিলিয়ে একটি মাসিক পিডিএফ স্টেটমেন্ট ডাউনলোড
- **#226** (`verified-checkout.ts`): বিশ্ববিদ্যালয় বা অলাভজনক প্রতিষ্ঠানের জন্য ভ্যাট-মুক্ত সার্টিফিকেট আপলোড
- **#227** (`verified-checkout.ts`): প্রতিটি পেমেন্ট ইনভয়েসে একটি ইউনিক ভেরিফিকেশন QR Code থাকা, যা স্ক্যান করে রসিদের সত্যতা যাচাই করা যায়
- **#228** (`refund-processor.ts`): কোনো পেমেন্ট রিফান্ড অনুমোদিত হলে বা ভুল লেনদেন হলে পেছন থেকে স্বয়ংক্রিয়ভাবে ইউজারের ক্রেডিট সমন্বয় করা এবং আপডেটকৃত রসিদ তৈরি করা।
- **#229** (`hybrid-checkout-modal.tsx`): আন্তর্জাতিক কার্ড (Stripe) এবং আঞ্চলিক পেমেন্ট মাধ্যম নির্বাচন করে নিরাপদে চেকআউট করার মডাল স্ক্রিন।
- **#230** (`stripe-payment-gateway.ts`): Stripe পেমেন্ট গেটওয়ের সাথে সার্ভার-সাইড সংযোগ, পেমেন্ট সেশন তৈরি এবং লেনদেন যাচাই করার ইঞ্জিন।
- **#231** (`privacy-payment-gateway.js`): গোপনীয়তা-সুরক্ষিত বিকল্প পেমেন্ট প্রসেসিং গেটওয়ে মডিউল। ────────────────────────────────────────────────────────────────────────────────────────────────
- **#712** (`payment-security-shield.ts`): পেমেন্ট লেনদেনে জালিয়াতি প্রতিরোধক শিল্ড।
