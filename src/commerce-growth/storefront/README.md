# `src/commerce-growth/storefront/`

## Responsibility

- English: Holds the planned storefront modules and their related features.
- বাংলা: এই ফোল্ডারে storefront সম্পর্কিত পরিকল্পিত module ও feature রাখা হয়।

## Planned files

- `src/commerce-growth/storefront/abandoned-checkout-recovery.ts` — planned; implementation not created; #264
- `src/commerce-growth/storefront/digital-delivery.ts` — planned; implementation not created; #260, #261
- `src/commerce-growth/storefront/digital-gift-voucher.ts` — planned; implementation not created; #262
- `src/commerce-growth/storefront/digital-license-issuer.ts` — planned; implementation not created; #263
- `src/commerce-growth/storefront/index.ts` — planned; implementation not created
- `src/commerce-growth/storefront/shipping-optimizer.js` — implemented source present at `src/commerce-growth/storefront/shipping-optimizer.ts`; #265
- `src/commerce-growth/storefront/shopping-cart.ts` — planned; implementation not created; #255, #256, #257, #258, #259

## Blueprint features

- **#255** (`shopping-cart.ts`): ভবিষ্যতে প্ল্যাটফর্মে যুক্ত হওয়া যেকোনো সফটওয়্যার, বই বা সার্ভিসের ক্যাটালগ গ্রিড
- **#256** (`shopping-cart.ts`): একাধিক প্রোডাক্ট বা ক্রেডিট প্যাক একসাথে কার্টে রেখে চেকআউট করার সুবিধা (Unified Shopping Cart)
- **#257** (`shopping-cart.ts`): ইউজারের সব অর্ডারের বর্তমান অবস্থা ও ডেলিভারি হিস্ট্রি (Order History Tracker)
- **#258** (`shopping-cart.ts`): সহকর্মী বা বন্ধুকে ইমেইলের মাধ্যমে ক্রেডিট প্যাক বা নির্দিষ্ট রিপোর্ট উপহার পাঠানো (Gift Purchase)
- **#259** (`shopping-cart.ts`): একসাথে ১০, ৫০ বা ১০০ জন সদস্যের জন্য প্রাতিষ্ঠানিক প্যাকেজ কেনা (Corporate Bulk Seat Checkout)
- **#260** (`digital-delivery.ts`): পেমেন্ট সফল হওয়ার সাথে সাথেই কেনা রিপোর্ট বা ফাইল লাইব্রেরিতে স্থায়ীভাবে আনলক করে দেওয়া (Instant Digital Delivery)
- **#261** (`digital-delivery.ts`): সীমিত আসনের কোনো লাইভ ওয়ার্কশপ বা সার্ভিসের কোটা নিয়ন্ত্রণ (Seat & Quota Guard)
- **#262** (`digital-gift-voucher.ts`): গিফট কার্ড বা প্রোমো কোড কিনে অন্য বন্ধুকে পাঠানোর এবং গিফট কোড রিডিম করে ক্রেডিট নেওয়ার স্ক্রিন UI।
- **#263** (`digital-license-issuer.ts`): পেইড সফটওয়্যার টুলস বা কোর্স কিনলে প্রতিটি ইউজারের জন্য ইউনিক লাইসেন্স কী (License Key) ও ইনভয়েস অ্যাক্সেস টোকেন তৈরি করা।
- **#264** (`abandoned-checkout-recovery.ts`): কোনো ইউজার চেকআউট পেজে গিয়েও পেমেন্ট শেষ না করে বেরিয়ে গেলে ২ ঘণ্টা পর তাকে একটি ভদ্র রিমাইন্ডার ইমেইল পাঠিয়ে বিক্রি নিশ্চিত করা।
- **#265** (`shipping-optimizer.js`): ভৌত পণ্য বা বই ডেলিভারির ক্ষেত্রে রুট ও খরচ অপ্টিমাইজ করার লজিস্টিকস মডিউল। ────────────────────────────────────────────────────────────────────────────────────────────────
