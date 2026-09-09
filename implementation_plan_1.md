# ذكرتني ذكرى — خطة التنفيذ الكاملة

منصة تربوية يمنية عربية بتصميم مستوحى من فن الكولاج الورقي (Paper Collage)، تستهدف الأمهات وأولياء الأمور.

## المراجعة المطلوبة

> [!IMPORTANT]
> **Tailwind CSS Version**: المشروع سيستخدم Tailwind CSS v4 (أحدث إصدار مستقر مع Astro). هل تفضل إصدارًا محددًا؟

> [!IMPORTANT]  
> **صورة الأخصائية**: القسم 10 يتطلب صورة شخصية لأ. ذكرى علي عثمان. سأضع placeholder حاليًا. يرجى تزويدي بالصورة لاحقًا.

> [!NOTE]
> **Instagram & Facebook**: تم ذكر عدم توفرهما حاليًا. سأضع placeholders في ملف الإعدادات ليسهل إضافتهما لاحقًا.

## الأسئلة المفتوحة

> [!IMPORTANT]
> 1. هل ترغب في استخدام Tailwind CSS v3 أم v4؟
> 2. هل يوجد favicon أو أيقونة خاصة بالمنصة؟ وإلا سأنشئ واحدة بسيطة.
> 3. هل هناك محتوى إضافي لصفحة "من نحن" غير ما تم ذكره (شهادات، خبرات، إلخ)؟

---

## التغييرات المقترحة

### 1. إعداد المشروع (Project Setup)

#### [NEW] Astro Project Initialization
- إنشاء مشروع Astro جديد في المجلد الحالي
- إضافة Tailwind CSS integration
- إعداد TypeScript
- تكوين RTL و `lang="ar"`

#### [NEW] [astro.config.mjs](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/astro.config.mjs)
- إعداد Astro مع Tailwind CSS
- تكوين Content Collections للمدونة

#### [NEW] [tailwind.config.mjs](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/tailwind.config.mjs)
- تعريف Design Tokens (الألوان، الخطوط، الظلال، الزوايا)
- إضافة الألوان المخصصة: `warm-white`, `sage`, `taupe`, `dusty-rose`, `primary-brown`
- تكوين خط Noto Sans Arabic / IBM Plex Sans Arabic

#### [NEW] [tsconfig.json](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/tsconfig.json)
- إعداد TypeScript مع path aliases

---

### 2. ملف الإعدادات المركزي (Configuration)

#### [NEW] [src/config/site.ts](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/config/site.ts)
```typescript
// جميع البيانات القابلة للتعديل في مكان واحد
export const siteConfig = {
  name: "ذكرتني ذكرى",
  tagline: "نذكر بحب لنربي بوعي",
  description: "أول منصة يمنية تربوية توعوية",
  whatsapp: {
    number: "+967771268313",
    defaultMessage: "السلام عليكم أ. ذكرى، أرغب في حجز استشارة تربوية.",
    url: "https://wa.me/967771268313?text=..."
  },
  instagram: { url: "" },
  facebook: { url: "" },
  booking: {
    googleCalendarUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ32H3pggeVdHJxrRfER0srobftJXBvLLl_2O6A0CB4VE8ouzRgFt6cZPlECVpH8ZczC4fP9WoRW?gv=true"
  }
}
```

---

### 3. التصميم الأساسي (Base Styles & Design System)

#### [NEW] [src/styles/global.css](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/styles/global.css)
- استيراد خط Noto Sans Arabic من Google Fonts
- تعريف CSS custom properties للألوان والمتغيرات
- خلفية ورقية subtle texture (CSS-based)
- أنماط الأساس: typography، spacing، RTL
- أنماط masking tape، torn paper، paper cards
- أنماط الأزرار والبطاقات

---

### 4. التخطيط العام (Layouts)

#### [NEW] [src/layouts/BaseLayout.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/layouts/BaseLayout.astro)
- HTML base مع `dir="rtl"` و `lang="ar"`
- SEO meta tags
- Open Graph metadata
- Google Fonts loading
- Slot للمحتوى

#### [NEW] [src/layouts/BlogPostLayout.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/layouts/BlogPostLayout.astro)
- تخطيط مقالات المدونة
- عرض العنوان والتاريخ والفئة
- تنسيق المحتوى

---

### 5. المكونات (Components)

#### Navigation
- [NEW] [src/components/Header.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/Header.astro) — Header sticky مع شعار + navigation + CTA
- [NEW] [src/components/MobileMenu.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/MobileMenu.astro) — Hamburger menu للهاتف (vanilla JS)
- [NEW] [src/components/Footer.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/Footer.astro) — Footer مع روابط ووسائل التواصل

#### UI Components
- [NEW] [src/components/ui/Button.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/ui/Button.astro) — أزرار بأنماط مختلفة (primary, secondary, outline)
- [NEW] [src/components/ui/PaperCard.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/ui/PaperCard.astro) — بطاقة ورقية مع masking tape
- [NEW] [src/components/ui/TornPaper.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/ui/TornPaper.astro) — عنصر ورقي ممزق
- [NEW] [src/components/ui/SectionTitle.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/ui/SectionTitle.astro) — عنوان قسم بتصميم ورقي
- [NEW] [src/components/ui/WhatsAppButton.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/ui/WhatsAppButton.astro) — زر واتساب

#### Homepage Sections
- [NEW] [src/components/sections/Hero.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/Hero.astro) — Hero section بتكوين كولاج ورقي
- [NEW] [src/components/sections/WhatDoYouNeed.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/WhatDoYouNeed.astro) — "ماذا تحتاجين اليوم؟"
- [NEW] [src/components/sections/AboutPreview.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/AboutPreview.astro) — "من نحن؟" مختصر
- [NEW] [src/components/sections/SpecialistSection.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/SpecialistSection.astro) — قسم الأخصائية
- [NEW] [src/components/sections/ServicesPreview.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/ServicesPreview.astro) — "ماذا نقدم؟"
- [NEW] [src/components/sections/BlogPreview.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/BlogPreview.astro) — "من جرعة الوعي"
- [NEW] [src/components/sections/ProgramsPreview.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/ProgramsPreview.astro) — "برامجنا ودوراتنا"
- [NEW] [src/components/sections/BookingSection.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/BookingSection.astro) — "احجزي استشارتك"
- [NEW] [src/components/sections/ContactSection.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/sections/ContactSection.astro) — "تواصلي معنا"

#### Blog Components
- [NEW] [src/components/blog/BlogCard.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/blog/BlogCard.astro) — بطاقة مقال بتصميم ورقي

#### Decorative Components
- [NEW] [src/components/decorative/MaskingTape.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/decorative/MaskingTape.astro) — شريط لاصق زخرفي (CSS)
- [NEW] [src/components/decorative/BotanicalElement.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/decorative/BotanicalElement.astro) — عنصر نباتي (SVG)
- [NEW] [src/components/decorative/PaperTexture.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/components/decorative/PaperTexture.astro) — خلفية ورقية

---

### 6. الصفحات (Pages)

#### [NEW] [src/pages/index.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/pages/index.astro)
الصفحة الرئيسية — تجمع جميع الأقسام:
1. Hero
2. ماذا تحتاجين اليوم؟
3. من نحن؟
4. تعرّفي إلى أ. ذكرى
5. ماذا نقدم؟
6. من جرعة الوعي (المدونة)
7. برامجنا ودوراتنا
8. احجزي استشارتك
9. تواصلي معنا

#### [NEW] [src/pages/about.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/pages/about.astro)
صفحة "من نحن" — تفصيل عن المنصة والأخصائية

#### [NEW] [src/pages/services.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/pages/services.astro)
صفحة الخدمات — عرض تفصيلي للخدمات الأربع

#### [NEW] [src/pages/blog/index.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/pages/blog/index.astro)
صفحة المدونة — عرض جميع المقالات

#### [NEW] [src/pages/blog/[slug].astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/pages/blog/%5Bslug%5D.astro)
قالب المقال الفردي — Dynamic route

#### [NEW] [src/pages/contact.astro](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/pages/contact.astro)
صفحة التواصل — نموذج + واتساب + وسائل التواصل + Google Calendar embed

---

### 7. المحتوى (Content Collections)

#### [NEW] [src/content/config.ts](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/content/config.ts)
- تعريف collection للمدونة مع schema (title, excerpt, category, date, type)

#### [NEW] مقالات تجريبية
- [src/content/blog/anger-tantrums.md](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/content/blog/anger-tantrums.md) — نوبات الغضب
- [src/content/blog/school-anxiety.md](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/content/blog/school-anxiety.md) — قلق الطفل من المدرسة
- [src/content/blog/house-rules.md](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/content/blog/house-rules.md) — قوانين البيت
- [src/content/blog/child-stubbornness.md](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/src/content/blog/child-stubbornness.md) — كيف أتعامل مع عناد طفلي؟

---

### 8. الرسومات والأيقونات (Illustrations & Icons)

#### الرسومات المطلوبة (ستُنشأ باستخدام أداة توليد الصور)
1. **Hero illustration** — تكوين كولاج ورقي عربي مع عناصر تربوية
2. **أم عربية مع طفلها** — للقسم التعريفي
3. **أخصائية تربوية** — placeholder لقسم الأخصائية
4. **أيقونات الخدمات** — 4 أيقونات بأسلوب hand-drawn
5. **عناصر زخرفية** — نباتات، قلوب، كتب، أقلام

#### SVG Icons
- أيقونات واتساب، إنستغرام، فيسبوك
- أيقونات القائمة (hamburger, close)
- أيقونات الخدمات والتصنيفات

---

### 9. SEO & Meta

#### [NEW] [public/robots.txt](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/public/robots.txt)
#### [NEW] [public/favicon.svg](file:///d:/MJS/Confidential/DigitalEYEs/DEProjects/DhakaratniDhikra/public/favicon.svg)

---

## البنية النهائية للمشروع

```
DhakaratniDhikra/
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
├── public/
│   ├── robots.txt
│   ├── favicon.svg
│   └── images/
│       ├── illustrations/
│       └── textures/
├── src/
│   ├── config/
│   │   └── site.ts
│   ├── styles/
│   │   └── global.css
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── BlogPostLayout.astro
│   ├── components/
│   │   ├── Header.astro
│   │   ├── MobileMenu.astro
│   │   ├── Footer.astro
│   │   ├── ui/
│   │   │   ├── Button.astro
│   │   │   ├── PaperCard.astro
│   │   │   ├── TornPaper.astro
│   │   │   ├── SectionTitle.astro
│   │   │   └── WhatsAppButton.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── WhatDoYouNeed.astro
│   │   │   ├── AboutPreview.astro
│   │   │   ├── SpecialistSection.astro
│   │   │   ├── ServicesPreview.astro
│   │   │   ├── BlogPreview.astro
│   │   │   ├── ProgramsPreview.astro
│   │   │   ├── BookingSection.astro
│   │   │   └── ContactSection.astro
│   │   ├── blog/
│   │   │   └── BlogCard.astro
│   │   └── decorative/
│   │       ├── MaskingTape.astro
│   │       ├── BotanicalElement.astro
│   │       └── PaperTexture.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── services.astro
│   │   ├── contact.astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── content/
│       ├── config.ts
│       └── blog/
│           ├── anger-tantrums.md
│           ├── school-anxiety.md
│           ├── house-rules.md
│           └── child-stubbornness.md
```

---

## خطة التحقق

### اختبارات تلقائية
```bash
# بناء المشروع والتحقق من عدم وجود أخطاء
npm run build

# تشغيل خادم التطوير
npm run dev
```

### تحقق يدوي
- التحقق من عرض الموقع على الهاتف والكمبيوتر
- التحقق من اتجاه RTL الصحيح
- التحقق من عمل جميع الروابط
- التحقق من عمل أزرار واتساب والحجز
- التحقق من SEO meta tags
- التحقق من Accessibility (keyboard navigation, contrast)
- التحقق من الرسومات المولدة
