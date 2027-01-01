# ragheb-mostafa-portfolio

The one-page portfolio of Ragheb Mostafa: static HTML, CSS and JavaScript with no build step, served by Vercel from `main`, with Supabase as the content backend. Arabic (RTL) by default with an English toggle, dark/light themes, per-project image galleries, optional per-project YouTube videos, and a full owner admin (`?admin=1`, Supabase Auth login required, saves publish instantly). If Supabase is empty or unreachable, the exact static content in `script.js` is the fallback.

Live: https://my-portfolio-lake-five-42.vercel.app/

## What is on the page

1. Hero. One sentence about what he builds, two actions, and a coded Arabic reception screen that shows a real clinic queue.
2. About. What he builds and runs, the call-center years, the stack, and a short tools list.
3. Experience. Three roles with dates, newest first.
4. Projects. Seven systems, in a fixed order, each with a showcase gallery, details, and room for YouTube videos (promo, explainer, updates).
5. Contact. WhatsApp, email, phone, LinkedIn, location.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure and the small pre-paint theme/language script. |
| `script.js` | All copy (Arabic/English), project data, rendering, galleries, project videos, owner mode. |
| `style.css` | Every style, both themes, all breakpoints. Tokens at the top. |
| `assets/projects/` | Designed showcase images for the project galleries (mock data only). |
| `vercel.json` | Security response headers, including the Content-Security-Policy. |
| `profile.jpg` | Portrait, kept for reuse. Not currently on the page. |
| `og-image.jpg` | 1200x630 link preview, rendered from the live hero. |
| `favicon.svg`, `apple-touch-icon.png` | Icons. |
| `docs/` | Design, content, security and agent rules. |

## Editing

- Day-to-day editing happens in the admin at `?admin=1` (hero/about/services/projects/experience/process/contact in Arabic and English, profile photo, project galleries and multiple YouTube videos per project). Saving publishes instantly through Supabase. On first login, use “Import current content to Supabase” once to seed the database from the static fallback.
- The static fallback copy and project data live in `script.js` (the `UI` object and `DEFAULT_PROJECTS`). Structure lives in `index.html`, styling in `style.css`. There is no build step, no framework and no dependency to install.
- Colours, type, spacing and radii are CSS custom properties at the top of `style.css`. Change them there, never inline.
- Read `docs/DESIGN.md` before changing anything visual and `docs/CONTENT.md` before changing any words.
- Read `docs/SECURITY.md` before adding a link, an image, or a new section.

## Themes

Two designed themes. Light is warm paper, dark is the same ramp inverted.

- Automatic: `@media (prefers-color-scheme: dark)`.
- Manual: the toggle sets `data-theme` on `<html>` and stores the choice in `localStorage` under `portfolio-theme` (language under `portfolio-lang`).
- The inline script in `<head>` applies a stored choice before paint, so there is no flash of the wrong theme.
- Both dark blocks, the media query and the `[data-theme="dark"]` attribute, must stay identical. If you change one, change the other.

## إضافة فيديو يوتيوب لمشروع — Adding a project video

قناة يوتيوب: **Ragheb Systems** — https://www.youtube.com/@RaghebSystems

كل مشروع يقدر يشيل فيديو واحد أو اتنين أو تلاتة أو أكتر (مثلًا فيديو تعريفي دقيقتين + شرح كامل ست دقايق). الفيديو بيشتغل جوه صفحة البورتفوليو نفسها بعد ما الزائر يدوس Play، ويوتيوب هو اللي بيخزّن الفيديو ويبثّه، فمفيش Backend ولا ملفات فيديو في الريبو.

1. ارفع الفيديو على القناة وخلّيه **Public** أو **Unlisted** (مش Private)، وفعّل السماح بالتضمين **Allow embedding** من إعدادات الفيديو.
2. انسخ الـ **ID** من رابط الفيديو: الجزء اللي بعد `watch?v=` أو بعد `youtu.be/` — 11 حرف/رقم بالظبط.
3. افتح `script.js` ودور على `PROJECT_VIDEOS`، وحط سطر واحد جوه قائمة المشروع المطلوب:

   ```js
   'telecom-bundles': [
     { youtubeVideoId: 'VIDEO_ID_HERE', type: 'promo', duration: '2:00',
       title: bi('فيديو تعريفي بنظام تجار الباقات', 'Telecom bundle system promo') },
     { youtubeVideoId: 'ANOTHER_ID_HERE', type: 'explainer', duration: '6:00',
       title: bi('شرح كامل للنظام', 'Full system explainer') }
   ],
   ```

4. `type` واحدة من `promo` (تعريفي) أو `explainer` (شرح كامل) أو `update` (تحديث)، و`duration` و`title` اختياريين. كرر السطر لكل فيديو إضافي.
5. القائمة الفاضية `[]` معناها إن المشروع مش هيظهر له قسم فيديو خالص. لما يبقى فيه أكتر من فيديو، الزائر بيبدّل بينهم من أزرار صغيرة فوق المشغل.

ملحوظة: الفيديوهات دلوقتي بتتعدل من الأدمن (`?admin=1`) بعد تسجيل الدخول وبتتنشر فورًا. تعديل `PROJECT_VIDEOS` في الكود بيغيّر النسخة الثابتة الاحتياطية بس.

## Local preview

```
python3 -m http.server 8000
```

Then open http://localhost:8000/. Opening `index.html` directly also works.

## Deploy

Work on a branch and open a pull request. Vercel builds a preview deployment for the PR; after Ragheb approves the preview, merge to `main` and Vercel serves production from `main`. Nothing is built; the files are served as they are.

After every merge, check the live page, not only the repository: fetch the live HTML/CSS/JS and compare them with the files you committed, check the security headers, then look at 390, 768 and 1600 in both themes and both languages. A push is not a deploy until the live bytes match.

## Attribution

The design method follows unslop by Damir Sokolovsky (https://x.com/heydamir), CC BY 4.0. The palette, type and layout here are this site's own; the pass structure and the direction format come from that work.

## الأدمن: الصور والنسخة الاحتياطية وKeepalive

- رفع صورة البروفايل أو صور المشاريع من الأدمن بيفتح معاينة قص: اسحب لتحريك الصورة وكبّر بالشريط، وبعد التأكيد الصورة بتتظبط وتتضغط تلقائيًا قبل الرفع (البروفايل 800×1000 طولي، وصور المشاريع 1280×800 عريض، JPEG).
- زرار «نسخة احتياطية» في الأدمن بينزّل ملف JSON فيه محتوى الموقع وكل المشاريع. «استرجاع نسخة» بيقرأ الملف وبيطلب تأكيد قبل ما يبدّل المحتوى المنشور.
- ملف `.github/workflows/supabase-keepalive.yml` بيبعت 3 طلبات قراءة عامة لـSupabase كل يوم (إرشاد Supabase الرسمي: كام طلب قاعدة بيانات كل يوم عادةً يكفي، من غير ضمان) عشان المشروع المجاني ما ينامش بعد أسبوع خمول، وبيشتغل يدويًا من تبويب Actions كمان (`workflow_dispatch`). بيستخدم المفتاح العام publishable بس، وهو علني بالتصميم ومحمي بـRLS؛ ممنوع تحط `service_role` أو أي مفتاح سري فيه.
- لتطبيق Keepalive على مشروع تاني: انسخ نفس ملف الـworkflow لريبو المشروع، وبدّل `SUPABASE_URL` والمفتاح العام واسم الجدول في رابط الـREST بجدول القراءة العامة عندك، وسيب الجدولة يومية. لو المشروع معندوش جدول قراءة عامة أصلًا، اعمل جدول صغير مخصوص للـKeepalive فيه صف واحد مالوش أي بيانات حساسة وخلي القراءة العامة عليه هو بس — ومتفتحش قراءة عامة على أي جدول فيه بيانات مرضى أو تجار أو عملاء عشان النبضة تشتغل، ومتستخدمش مفتاح سري أبدًا.
