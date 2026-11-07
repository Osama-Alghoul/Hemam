# Hemam Frontend - Next.js 🚀

الموقع الرسمي لمؤسسة **رواد الهمم**: البرامج والمشاريع، الأخبار، الخواطر، خريطة المواقع، التسجيل في المخيمات والبرامج، التقييمات، التبرع، وطلبات الانضمام والاستشارة. يضم الموقع أيضاً **لوحة تحكم** (`/admin`) و**وضع تعديل مباشر** يتيح للمدير تعديل نصوص الموقع وصوره وروابطه من الصفحة نفسها.

الواجهة عربية بالكامل (`dir="rtl"`).

## 🛠️ التقنيات المستخدمة (Tech Stack)

* **Framework:** Next.js 16 (App Router، يعمل بـ webpack: `next dev --webpack`)
* **Language:** TypeScript
* **UI:** React 19، Tailwind CSS 4، مكونات shadcn/ui (Radix UI)
* **Forms:** react-hook-form + zod
* **Data Fetching:** `fetch` الأصلي مع Route Handlers في Next.js و Server Actions
* **Maps:** Leaflet / react-leaflet (بلاطات CARTO، أو OpenStreetMap عند غياب المفتاح)
* **Animations:** framer-motion
* **Icons:** Lucide React
* **Analytics:** Vercel Analytics

## ✨ المميزات الرئيسية

* ✅ **Server-Side Rendering (SSR):** لضمان سرعة التحميل وأرشفة محركات البحث.
* ✅ **لوحة تحكم كاملة (`/admin`):** إدارة البرامج، المشاريع، الأخبار، الخواطر، الشركاء، المدربين، الإحصائيات، الفيديو، خريطة المواقع، التقييمات، ورسائل التواصل وطلبات الانضمام والاستشارات.
* ✅ **وضع التعديل المباشر:** المدير المسجّل دخوله يعدّل النصوص والصور والروابط وبطاقات الأقسام (الأهداف، الإحصائيات، الشركاء، المدربين) في مكانها على الموقع (انظر أدناه).
* ✅ **تخزين مؤقت للطلبات العامة:** تمر طلبات القراءة العامة عبر وكيل مخزّن مؤقتاً (`lib/cached-public-proxy.ts`) حتى لا تستنفد حدّ الطلبات في Laravel.
* ✅ **Responsive Design:** واجهات متوافقة تماماً مع الجوال والأجهزة اللوحية.

## ⚙️ البدء بالعمل (Installation)

مدير الحزم المستخدم هو **pnpm**.

```bash
# 1. Clone للمستودع
git clone https://github.com/Osama-Alghoul/Hemam.git
cd Hemam

# 2. Install dependencies
pnpm install

# 3. إعداد ملف البيئة (انظر الجدول أدناه)
# أنشئ ملف .env.local

# 4. تشغيل المشروع
pnpm dev        # التطوير
pnpm build      # البناء للإنتاج
pnpm start      # تشغيل نسخة الإنتاج
```

### 🔑 متغيرات البيئة (Environment Variables)

| المتغير | الاستخدام |
|---|---|
| `BASE_API_URL` | رابط الباك اند من جهة الخادم (مثال: `http://localhost:8000`)، **بدون** `/api`. يُستخدم في Route Handlers و Server Actions وفي إعادة توجيه `/api/:path*` في `next.config.mjs`. الافتراضي: `https://api.rowwadhimam.org` |
| `NEXT_PUBLIC_API` | الرابط الأساسي (بدون `/api`) لطلبات بعض الصفحات والنماذج من المتصفح، ويُستخدم أيضاً كـ `metadataBase` في `app/layout.tsx` (مطلوب، وإلا يفشل `new URL("")`) |
| `NEXT_PUBLIC_STORAGE` | رابط مجلد التخزين في Laravel (للصور المرفوعة، مثل صور الأخبار) |
| `NEXT_PUBLIC_CARTO_KEY` | اختياري: مفتاح بلاطات خريطة CARTO. بدونه تُستخدم بلاطات OpenStreetMap |

```env
BASE_API_URL=http://localhost:8000
NEXT_PUBLIC_API=http://localhost:8000
NEXT_PUBLIC_STORAGE=http://localhost:8000/storage
NEXT_PUBLIC_CARTO_KEY=
```

## 📂 هيكلية المجلدات (Project Structure)

```bash
├── app/
│   ├── page.tsx          # الصفحة الرئيسية
│   ├── (secondary)/      # الصفحات العامة: about, contact, donate, join, expert,
│   │                     # programs, projects, news, khawater, reviews
│   ├── admin/            # لوحة التحكم (محمية بـ middleware.ts)
│   ├── actions/          # Server Actions (حفظ محتوى وضع التعديل)
│   └── api/              # Route Handlers: guest/ و v1/ (عامة)، admin/ (للمدير)
├── components/
│   ├── editable/         # وضع التعديل المباشر (نصوص، صور، روابط، بطاقات)
│   ├── admin/            # نوافذ ونماذج لوحة التحكم
│   ├── HomePage/ ...     # مكونات الأقسام والصفحات
│   └── ui/               # مكونات shadcn/ui
├── hooks/                # الخطافات المخصصة (Custom Hooks)
├── lib/                  # الدوال المساعدة، محتوى الصفحات، الوكيل المخزّن مؤقتاً
├── types/                # تعريفات TypeScript
└── middleware.ts         # حماية مسارات /admin
```

## 🔐 لوحة التحكم والمصادقة

* تسجيل الدخول من `/admin/login`، ويحفظ الباك اند كوكي `admin_token`.
* `middleware.ts` يحوّل أي زائر بدون الكوكي من `/admin/*` إلى صفحة الدخول، ويحوّل المسجّل دخوله من صفحة الدخول إلى `/admin/dashboard`.
* `getIsAdmin()` في `lib/page-content.ts` يتحقق من صلاحية الكوكي لدى الباك اند (`/api/admin/check`) قبل إظهار أدوات التعديل على الموقع العام.

## ✏️ وضع التعديل المباشر (In-place Editing)

يظهر للمدير المسجّل دخوله زر لتفعيل وضع التعديل على الموقع العام (تُحفظ حالته في الجلسة عبر التنقل بين الصفحات). الزوار لا يحمّلون أي كود خاص بالتعديل.

* **النصوص / الصور / الروابط:** `EditableText`، `EditableImage`، `EditableLink` في `components/editable/`. كل عنصر له مفتاح (`k`) ونص افتراضي يظهر حتى يحفظ المدير قيمة أخرى. حفظ قيمة فارغة يعيد القيمة الافتراضية.
* **البطاقات:** الأهداف، الإحصائيات، الشركاء، المدربون، بإضافة وتعديل وحذف وإعادة ترتيب (`components/editable/cards/`، والقواعد في `schemas.ts` مطابقة لقواعد الباك اند).
* **المحتوى الذي يُدار من لوحة التحكم** (الأخبار، البرامج، المشاريع، الخواطر...): يظهر في وضع التعديل اختصار "تعديل في لوحة التحكم" يفتح نافذة تعديل العنصر مباشرة عبر `?edit=<id>` (`hooks/use-edit-deep-link.ts`).
* القيم تُقرأ من `GET /api/v1/content` وتُخزَّن مؤقتاً في Next (وسم `page-content`)، وتُحفظ عبر `PUT /api/admin/content` (`app/actions/page-content.ts`) مع إبطال الذاكرة المؤقتة فوراً.

> ⚠️ **عند إضافة مفتاح محتوى جديد** يجب إضافته أيضاً إلى `hemam-backend/config/page_content.php`، وإلا سيرفض الباك اند حفظه.

## 🔗 الارتباط بالباك اند (Backend API)

يعتمد هذا المشروع على باك اند Laravel:
[Hemam Backend Repository](https://github.com/MaiOsamaALMoqayad/hemam-backend)

توثيق واجهات خريطة المواقع موجود في [`map.md`](./map.md).