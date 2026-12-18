# `src/networking/`

## Responsibility

- English: Routing, gateways, proxies, and network protections.
- বাংলা: রাউটিং, গেটওয়ে, প্রক্সি ও নেটওয়ার্ক সুরক্ষা।

## Planned files

- `src/networking/anon-node-router.ts` — planned; implementation not created; #755
- `src/networking/api-rotator.js` — implemented source present; #750
- `src/networking/api-router-cache.ts` — implemented source present; #751
- `src/networking/emergency-relocation.js` — planned; implementation not created; #749
- `src/networking/ghost-vpn-logic.js` — implemented source present at `src/networking/ghost-vpn-logic.ts`; #760
- `src/networking/index.ts` — planned; implementation not created
- `src/networking/ip-masker.ts` — implemented source present; #752
- `src/networking/local-gateway-router.js` — implemented source present; #748
- `src/networking/omega-sub-gateway.ts` — implemented source present; #757
- `src/networking/proxy-balancer.ts` — implemented source present; #753
- `src/networking/proxy-rotator.ts` — implemented source present; #754
- `src/networking/shadow-ingress.ts` — implemented source present; #756
- `src/networking/subdomain-router.ts` — implemented source present; #747
- `src/networking/vercel-gatekeeper.ts` — implemented source present; #758
- `src/networking/vortex-gatekeeper.ts` — implemented source present; #759

## Blueprint features

- **#747** (`subdomain-router.ts`): ২৬৪টি ভাষা ও এন্টারপ্রাইজ সাবডোমেন রাউটার।
- **#748** (`local-gateway-router.js`): আঞ্চলিক পেমেন্ট ও ট্রাফিক গেটওয়ে রাউটার।
- **#749** (`emergency-relocation.js`): সার্ভার অঞ্চলে সমস্যা হলে বিকল্প নোডে ট্রাফিক সরানোর রাউটার।
- **#750** (`api-rotator.js`): থার্ড-পার্টি এপিআই রিকোয়েস্ট রোটেশন মডিউল।
- **#751** (`api-router-cache.ts`): এপিআই রেসপন্স ক্যাশিং ইঞ্জিন।
- **#752** (`ip-masker.ts`): ইউজারের আইপি গোপনীয়তা রক্ষাকারী মডিউল।
- **#753** (`proxy-balancer.ts`): ইনবাউন্ড ট্রাফিক লোড ব্যালেন্সার।
- **#754** (`proxy-rotator.ts`): নেটওয়ার্ক প্রক্সি রোটেশন ম্যানেজার।
- **#755** (`anon-node-router.ts`): নিরাপদ প্রাইভেসি নোড রাউটার।
- **#756** (`shadow-ingress.ts`): ব্যাকএন্ড ইনগ্রেস গেটওয়ে ফিল্টার।
- **#757** (`omega-sub-gateway.ts`): সাব-সিস্টেম কমিউনিকেশন গেটওয়ে।
- **#758** (`vercel-gatekeeper.ts`): এজ নেটওয়ার্ক ফায়ারওয়াল গেটকিপার।
- **#759** (`vortex-gatekeeper.ts`): ইনবাউন্ড ট্রাফিক ইন্টারসেপ্টর।
- **#760** (`ghost-vpn-logic.js`): এনক্রিপ্টেড টানেলিং ও নেটওয়ার্ক রাউটিং ইউটিলিটি। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ২৬ │ src/infrastructure/ কাজ: মনিটরিং, ক্যাশ, স্টোরেজ, লগ ও সার্ভার সহনশীলতা মোট: ১টি ফোল্ডার · ১৮টি ফাইল (+১টি index.ts) · ৩০টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
