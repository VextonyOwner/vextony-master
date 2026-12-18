# `src/billing-wallet/promotions/`

## Responsibility

- English: Holds the planned promotions modules and their related features.
- বাংলা: এই ফোল্ডারে promotions সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/billing-wallet/promotions/index.ts` — planned; implementation not created
- `src/billing-wallet/promotions/pricing-coupons.ts` — planned; implementation not created; #248, #249, #250, #251, #252, #253
- `src/billing-wallet/promotions/regional-price-controller.ts` — planned; implementation not created; #254

## Blueprint features

- **#248** (`pricing-coupons.ts`): ইউজারের দেশ ও সাবডোমেন অনুযায়ী স্বয়ংক্রিয়ভাবে ন্যায্য ডিসকাউন্ট দাম নির্ধারণ (Regional PPP Pricing)
- **#249** (`pricing-coupons.ts`): VPN ব্যবহার করে অন্য দেশের ডিসকাউন্ট নেওয়ার চেষ্টা শনাক্ত করে পূর্ণ মূল্য দেখানো (Anti-VPN Discount Guard)
- **#250** (`pricing-coupons.ts`): বিশেষ অফার বা উৎসবের কুপন কোড যাচাই ও ১-ক্লিকে ডিসকাউন্ট অ্যাপ্লাই (Promo & Coupon Applier)
- **#251** (`pricing-coupons.ts`): সীমিত সময়ের প্রোমোশনাল অফার ও ডিসকাউন্ট ঘোষণা বার (Flash Offer Banner)
- **#252** (`pricing-coupons.ts`): সিঙ্গেল রিপোর্টের বদলে ক্রেডিট প্যাক নিলে কত শতাংশ টাকা সাশ্রয় হচ্ছে তা দেখানো (Bundle Savings Calculator)
- **#253** (`pricing-coupons.ts`): ইউজার তার পছন্দের ৫টি রিপোর্ট বাছাই করলে কোন প্যাকেজটি নিলে সবচেয়ে কম খরচ হবে তা হিসাব করে দেখানো
- **#254** (`regional-price-controller.ts`): ইউজারের দেশ ও অর্থনৈতিক সক্ষমতা (PPP) অনুযায়ী স্বয়ংক্রিয়ভাবে ন্যায্য আঞ্চলিক দাম ও ডিসকাউন্ট নির্ধারণ করার ইঞ্জিন। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ০৬ │ src/commerce-growth/ কাজ: স্টোরফ্রন্ট, মার্কেটপ্লেস, রিওয়ার্ড ও বিজ্ঞাপন মোট: ৫টি ফোল্ডার · ২২টি ফাইল (+৫টি index.ts) · ৪২টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
