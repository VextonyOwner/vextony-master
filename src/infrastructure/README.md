# `src/infrastructure/`

## Responsibility

- English: Monitoring, storage, messaging, caching, and runtime reliability.
- বাংলা: মনিটরিং, স্টোরেজ, মেসেজিং, ক্যাশ ও রানটাইম নির্ভরযোগ্যতা।

## Planned files

- `src/infrastructure/custom-domain-ssl-provisioner.ts` — planned; implementation not created; #779
- `src/infrastructure/dead-letter-queue.ts` — planned; implementation not created; #783
- `src/infrastructure/distributed-tracing.ts` — planned; implementation not created; #782
- `src/infrastructure/edge-failover.ts` — implemented source present at `src/infrastructure/edge-failover.js`; #769
- `src/infrastructure/file-uploader.ts` — planned; implementation not created; #780
- `src/infrastructure/graceful-shutdown-handler.ts` — planned; implementation not created; #778
- `src/infrastructure/image-cdn-optimizer.ts` — planned; implementation not created; #781
- `src/infrastructure/immutable-ledger.ts` — implemented source present; #785
- `src/infrastructure/index.ts` — planned; implementation not created
- `src/infrastructure/multi-tenant-db.ts` — implemented source present; #784
- `src/infrastructure/node-validator.ts` — implemented source present; #789
- `src/infrastructure/payload-buffer.ts` — implemented source present; #786
- `src/infrastructure/proxy-image-cache.ts` — planned; implementation not created; #790
- `src/infrastructure/quota-manager.ts` — implemented source present; #787
- `src/infrastructure/realtime-event-stream.ts` — planned; implementation not created; #777
- `src/infrastructure/redis-rate-cache.ts` — planned; implementation not created; #776
- `src/infrastructure/storage-cache.ts` — planned; implementation not created; #770, #771, #772, #773, #774, #775
- `src/infrastructure/system-logs.ts` — implemented source present; #788
- `src/infrastructure/system-monitoring.ts` — implemented source present; #761, #762, #763, #764, #765, #766, #767, #768

## Blueprint features

- **#761** (`system-monitoring.ts`): ওয়েবসাইটের সব সার্ভার, সার্চ ইঞ্জিন ও পেমেন্ট গেটওয়ে সচল থাকার লাইভ স্ট্যাটাস বোর্ড (System Status Page)
- **#762** (`system-monitoring.ts`): অ্যাডমিন ও সিস্টেমের গুরুত্বপূর্ণ পরিবর্তনের অপরিবর্তনীয় অডিট লগ (Immutable Audit Log)
- **#763** (`system-monitoring.ts`): কোনো ইউজারের ব্রাউজারে ত্রুটি দেখা দিলে তা স্বয়ংক্রিয়ভাবে শনাক্ত করে লগ রাখা (Client Error Reporter)
- **#764** (`system-monitoring.ts`): পেমেন্ট গেটওয়ে থেকে আসা প্রতিটি নিশ্চিতকরণ বার্তার নির্ভুল রেকর্ড (Payment Webhook Log)
- **#765** (`system-monitoring.ts`): অ্যাপের বর্তমান ভার্সন নম্বর ও সর্বশেষ আপডেটের তারিখ দেখা (Release Version & Build Info)
- **#766** (`system-monitoring.ts`): ইউজাররা যেসব বিষয়ে সার্চ করে ফলাফল পাচ্ছে না তা অ্যাডমিনকে জানানো (Search Zero- Result Alert)
- **#767** (`system-monitoring.ts`): সার্ভারের ডেটাবেজ সংযোগের গতি ও সুস্থতা পরীক্ষা করা (Database Health Check)
- **#768** (`system-monitoring.ts`): পুরো প্ল্যাটফর্মের সামগ্রিক কার্যকারিতা ও নির্ভরযোগ্যতার লাইভ ব্যাজ (Ecosystem Health Badge)
- **#769** (`edge-failover.ts`): কোনো একটি সার্ভার অঞ্চলে সমস্যা হলে স্বয়ংক্রিয়ভাবে নিকটতম অন্য সার্ভার থেকে ১ সেকেন্ডের কম সময়ে সাইট চালু রাখা (Multi-Region Edge Failover)
- **#770** (`storage-cache.ts`): প্রোফাইল ছবি সুন্দরভাবে ক্রপ ও কম্প্রেস করে নিরাপদে আপলোড করা (User Avatar Uploader)
- **#771** (`storage-cache.ts`): ইউজারের সেভ করা অফলাইন রিপোর্ট, নোট ও ফাইল কতটুকু জায়গা নিয়েছে তার হিসাব (Storage Quota Meter)
- **#772** (`storage-cache.ts`): শুধু পুরানো ছবি নাকি অফলাইন আর্টিকেল মুছবেন তা বেছে পরিষ্কার করার টুল (Selective Cache Cleanup)
- **#773** (`storage-cache.ts`): ইন্টারনেট ফিরে এলে অফলাইনে লেখা নোট ও বুকমার্ক ক্লাউডে সিঙ্ক করা (Multi-Device Cloud Sync Queue)
- **#774** (`storage-cache.ts`): ডেস্কটপ অ্যাপে ইউজারের সব নোট ও হাইলাইট স্বয়ংক্রিয়ভাবে কম্পিউটারের লোকাল ফোল্ডারে সেভ হওয়া (Local Markdown Auto-Backup)
- **#775** (`storage-cache.ts`): কোন রিপোর্ট বা অডিও ফাইল ব্রাউজারে কত মেগাবাইট জায়গা নিয়েছে তা আলাদাভাবে দেখে ডিলিট করা (Storage Cache Inspector)
- **#776** (`redis-rate-cache.ts`): হঠাৎ হাজার হাজার ভিজিটর এলে যেন সার্ভার স্লো না হয়, সেজন্য বারবার চাওয়া ডেটাগুলো মিলিসেকেন্ডে ক্যাশ থেকে দেখানো (Upstash Redis)।
- **#777** (`realtime-event-stream.ts`): কোনো নতুন আর্টিকেল পাবলিশ হলে বা ওয়ালেটে ক্রেডিট যোগ হলে ইউজারকে পেজ রিফ্রেশ না করিয়েই সাথে সাথে স্ক্রিনে লাইভ আপডেট দেখানো।
- **#778** (`graceful-shutdown-handler.ts`): সার্ভার রিস্টার্ট বা আপডেট হওয়ার সময় চলমান পেমেন্ট বা ডেটাবেজ লেখা শেষ না হওয়া পর্যন্ত নিরাপদে অপেক্ষা করা।
- **#779** (`custom-domain-ssl-provisioner.ts`): এন্টারপ্রাইজ ক্লায়েন্টরা তাদের নিজস্ব ডোমেইন (https://company.com) যুক্ত করলে স্বয়ংক্রিয়ভাবে ফ্রি SSL সার্টিফিকেট চালু করা।
- **#780** (`file-uploader.ts`): ইউজারের প্রোফাইল ছবি, সার্টিফিকেট এবং PDF ফাইল ক্লাউডে (Cloudflare R2 / AWS S3) নিরাপদে আপলোড ও ডাউনলোড করা।
- **#781** (`image-cdn-optimizer.ts`): সব ছবি ও থাম্বনেইল স্বয়ংক্রিয়ভাবে আধুনিক WebP / AVIF ফরম্যাটে ছোট করে লোড করা, যাতে স্লো ইন্টারনেটেও পেজ ১ সেকেন্ডে খোলে।
- **#782** (`distributed-tracing.ts`): ওয়েবসাইটের কোন বাটন বা API রিকোয়েস্ট কত মিলিসেকেন্ড সময় নিচ্ছে তা রিয়েল-টাইমে মেপে স্লো অংশ খুঁজে বের করা (OpenTelemetry)।
- **#783** (`dead-letter-queue.ts`): নেটওয়ার্ক সমস্যার কারণে কোনো ইমেইল, ওয়েবহুক বা ক্রেডিট আপডেট আটকে গেলে সেটি হারিয়ে না ফেলে আলাদা নিরাপদ কিউতে রেখে পুনরায় সম্পন্ন করা।
- **#784** (`multi-tenant-db.ts`): মাল্টি-টেন্যান্ট ডেটাবেজ কানেকশন ও ডেটা আইসোলেশন ম্যানেজার।
- **#785** (`immutable-ledger.ts`): অপরিবর্তনীয় লেনদেন ও অডিট খাতা।
- **#786** (`payload-buffer.ts`): বিভিন্ন চ্যানেলের ডেটা বাফারিং ও কিউ ম্যানেজার।
- **#787** (`quota-manager.ts`): এপিআই ও রিসোর্স ব্যবহারের কোটা নিয়ন্ত্রক।
- **#788** (`system-logs.ts`): সিস্টেমের কার্যক্রম ও এরর লগ সংরক্ষণকারী।
- **#789** (`node-validator.ts`): সার্ভার নোড ও ইনবাউন্ড ডেটা টাইপ ভ্যালিডেটর ।
- **#790** (`proxy-image-cache.ts`): AI দিয়ে তৈরি করা থাম্বনেইল ছবিগুলোর লিংক ও ফাইল ক্যাশ করে রাখা, যাতে ইউজারদের স্ক্রিনে ছবিগুলো দ্রুত লোড হয়। ════════════════════════════════════════════════════════════════════════════════════════════════════ 📁 ফোল্ডার ২৭ │ src/database/ কাজ: ডেটাবেজ স্কিমা, সিড, মাইগ্রেশন ও কানেকশন পুল মোট: ১টি ফোল্ডার · ৪টি ফাইল (+১টি index.ts) · ৫টি ফিচার/UI ════════════════════════════════════════════════════════════════════════════════════════════════════ ────────────────────────────────────────────────────────────────────────────────────────────────
