# Chief Designs — שלד האתר

מימוש שלב 5 בתכנית העבודה. Next.js 14 (App Router) + Tailwind + TypeScript, RTL מלא.

## הרצה

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # מייצר out/ — HTML סטטי
npm run serve:static
```

הבנייה לא דורשת רשת לפונטים. שלושת הפונטים — Rubik, Heebo ו-Frank Ruhl Libre — יושבים ב-`public/fonts/` ונכנסים לגיט. פרטים ב"פונטים" למטה.

## מה כבר עובד

- שבע הקומפוננטות משלב 5, עם הטקסטים הסגורים משלב 2
- `tailwind.config.ts` עם כל טוקני הצבע בשמות שנקבעו
- `lang="he" dir="rtl"`, skip link, focus-visible, `prefers-reduced-motion`
- סינון תיק עבודות לפי תגית, מבוסס `src/data/projects.ts`
- טופס יצירת קשר עם ולידציה, הודעות שגיאה מקושרות ל-`aria-describedby`, ו-honeypot
- `sitemap.xml`, `robots.txt`, JSON-LD מסוג `ProfessionalService`, Open Graph
- עמוד 404 מעוצב, עם סטטוס 404 אמיתי
- הצהרת נגישות, מדיניות פרטיות ותנאי שימוש
- פריסה אוטומטית משני ברנצ'ים, עם rollback
- Microsoft Clarity בלבד, afterInteractive, בפרודקשן בלבד. Google Ads הוסר 01.10.2026 —
  בלי תג פרסום אין צורך בבאנר עוגיות. להחזרה: ראו `src/components/Analytics.tsx`
- CSP, favicon, וכל כותרות האבטחה
- סימן הגל בהדר ובהירו, עם פרלקס שמכבד `prefers-reduced-motion`
- אייקוני שירותים בקו אחד, צבע אחד, יורשים `currentColor`
- פונטים מאוחסנים עצמית, בלי תלות בגוגל בבנייה או בריצה
- רקע דקורטיבי בסקשנים הבהירים — רשת צמתים בשירותים, גל ענק באודות
- כרטיס בתיק העבודות פותח חלון עם התמונה בגודל מלא (`<dialog>` נייטיב)

## החלטה שהוכרעה: אתר סטטי

`next.config.mjs` מוגדר ל-`output: 'export'`. הבנייה מייצרת `out/` ש-nginx מגיש ישירות — בלי PM2, בלי תהליך Node, בלי ניטור.

הטופס עובד בלי שרת: הוא מרכיב הודעה ופותח אותה בוואטסאפ. אין endpoint, ולכן גם אין משטח ספאם — ולכן גם reCAPTCHA לא נחוץ.

אם בכל זאת יידרש צד שרת, `optional/contact-route.ts` מוכן עם rate-limiting, ולידציה ו-reCAPTCHA. ההוראות להחלפה בראש הקובץ.

## כלל הצבע

הפלטה מפוצלת לשניים:

- `surface.*` — רקעים, גרדיאנטים, דקורציה. **אסור כטקסט.**
- `ink.*` / `on-dark.*` — טקסט. כל ערך נבדק ועובר WCAG AA.

`#E75480` כטקסט נותן 3.51:1 על לבן ו-3.20:1 על נייבי — שניהם נכשלים. לטקסט פוקסיה משתמשים ב-`ink-fuchsia` (`#A82A4C`, 6.77:1).

```bash
node scripts/check-contrast.mjs
```

בודק את כל 21 צמדי הצבע שבשימוש בפועל. כרגע כולם עוברים. כדאי להריץ אחרי כל שינוי צבע.

## מבנה

```
src/
  app/          layout (RTL, פונטים, metadata, JSON-LD), page, 404, sitemap, robots
  components/   Header Hero Services Portfolio About Contact Footer
                ui/Button · ui/BrandMark · ui/ServiceIcon · ui/SectionDecor
  data/         site.ts · services.ts · projects.ts   ← התוכן חי כאן, לא בקומפוננטות
  lib/fonts.ts  רשימת ה-preload. ה-@font-face ב-styles/fonts.css
  styles/fonts.css  נוצר על ידי scripts/fetch-fonts.ps1 — לא לערוך ביד
  app/{accessibility,privacy,terms}/  שלושת העמודים המשפטיים
deploy/         nginx/ · server-setup.md · rollback.sh
.github/        workflows/deploy.yml
optional/       contact-route.ts
scripts/        check-contrast.mjs · fetch-project-images.mjs · fetch-fonts.ps1
public/fonts/   14 קבצי woff2, בגיט
```

להוספת פרויקט לתיק: רשומה אחת ב-`src/data/projects.ts`. אין צורך לגעת בקומפוננטה.

## מה חסר, לפי סדר

1. **אישור בכתב מאלקה כהן** — שני הפרויקטים שלה עם `approved: false` ולא מוצגים. תשובת "מאשר" בוואטסאפ מספיקה. אחרי האישור: `approved: true` + `approvedAt` + `approvedVia`.
2. **אישור עו״ד לשלושת העמודים המשפטיים** — הנוסח עודכן 01.10.2026 לפי שבע ההחלטות. שתי נקודות נשארו פתוחות: סעיף הקניין הרוחני, וסמכות השיפוט. בראש כל קובץ יש בלוק הערה.
3. **`site.legalUpdated`** — לשנות לתאריך העלייה לאוויר. שורה אחת, שלושה עמודים.
4. **לבדוק מיסוך בדשבורד של Clarity** — הקלטה אמיתית, לוודא שהטופס ממוסך. מצב מיסוך Balanced, לא Relaxed.
5. **logrotate בשרת** — `/etc/logrotate.d/nginx`, לא יותר מ-90 יום. המדיניות מבטיחה את זה.
6. **מסמך מאגר פנימי** — תקנות אבטחת מידע, מסלול מקל. לא באתר: מה נשמר בגיליון הלידים, למה, מי ניגש ואיך הוא מוגן.
7. **לינקדאין ו-Behance** — `site.social`, אם יש פרופילים. אינסטגרם ופייסבוק כבר מוגדרים.

הצלבה מלאה מול רשימת התיקונים מ-25/06/2026 נמצאת בפרויקט, `chiefdesigns-fixes-crosscheck.md` — כל 29 הסעיפים סגורים.

## הסימן והאייקונים

`src/components/ui/BrandMark.tsx` — סימן הגל, מיושם לפי `claude/chief-studios-brand-spec.md`: גל אחד, שלושה עותקים לפי וקטור (8−, 22−), נבדלים רק בעובי. **לא לשנות את הנתיב או את הווקטור בלי לעדכן את המפרט.**

- `tone="light"` — השכבה הקרובה בנייבי · `tone="dark"` — בלבן
- `parallax` — תגובה לעכבר ונדנוד עצמאי. התזוזה ביחידות ה-viewBox ולא בפיקסלים, כך שההדר וההירו מקבלים אותה עוצמה יחסית. מכובה לגמרי ב-`prefers-reduced-motion`, ונעצר כשהטאב מוסתר.
- הבמה שממנה נמדד מיקום העכבר מסומנת ב-`data-parallax-stage`

**הסימן לא תלוי בשם.** הלוגוטייפ מגיע מ-`site.name`, ולכן מעבר ל-Chief Studios הוא שורה אחת שם — ראו `claude/chief-studios-rename-plan.md`.

`src/components/ui/ServiceIcon.tsx` — שישה אייקונים על גריד 24×24, `stroke` בלבד, בלי צבע קשיח. הצבע מגיע מ-`currentColor`: `ink-teal` במנוחה, `ink-fuchsia` ב-hover. הוחלפו אמוג'י, שנצבע בידי מערכת ההפעלה ונראה אחרת בכל מכשיר.

## פונטים

שלושת הפונטים יושבים ב-`public/fonts/` — 14 קבצי woff2, 300KB בסך הכול, בגיט.

היה כאן `next/font/google`, שהוריד אותם מגוגל **בכל בנייה**. ב-23.09 גוגל לא הייתה זמינה מהראנר והבנייה נפלה על שלושה `Failed to fetch`. עכשיו אין תלות: לא בזמן build, ולא בזמן ריצה.

`src/styles/fonts.css` נוצר אוטומטית ומכיל את כללי ה-`@font-face`, כולל `unicode-range` לכל תת-קבוצה — דפדפן שמציג רק עברית לא מוריד את הקובץ הלטיני. שלושת קבצי העברית שנטענים בכל עמוד מקבלים `preload` ב-`layout.tsx` (`preloadedFonts` ב-`src/lib/fonts.ts`).

להוספת משקל או פונט:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\fetch-fonts.ps1
```

הסקריפט קורא את `$families` שבתוכו, מוריד מגוגל וכותב מחדש את `fonts.css`. לערוך את הרשימה שם, להריץ, ולקמט את הקבצים החדשים. **לא לערוך את `fonts.css` ביד** — הוא נדרס בכל הרצה.

## תיק העבודות

12 פרויקטים ב-`src/data/projects.ts`: 3 לקוחות, 9 קונספטים ומוצרי סטודיו. ארבעה פרויקטים ישנים הוסרו ב-01.10.2026.

ההבחנה בין עבודת לקוח לקונספט נשארת — סעיף 4 ברשימת התיקונים — אבל שקטה: לקוח מציג את שם הלקוח מתחת לכותרת, קונספט מקבל תגית אפורה "קונספט" בשורת התגיות.

`approved: false` על פרויקט = הוא לא מוצג, נקודה. הצגה באתר הישן **אינה** אישור. פרויקט לקוח מוצג חייב אישור בכתב, מתועד ב-`approvedAt` ו-`approvedVia` — יש שומר בזמן בנייה שמפיל את הבנייה אם חסר. כרגע ממתינים לאישור שני הפרויקטים של אלקה כהן.

### התמונות

10 מהן הן אותן תמונות שהאתר הישן הגיש, מחשבון ה-Cloudinary של הסטודיו. הן **לא בריפו** — הן נמשכות בזמן הבנייה:

```bash
node scripts/fetch-project-images.mjs
```

ב-GitHub Actions זה קורה אוטומטית לפני `npm run build`. לבנייה מקומית — להריץ פעם אחת. הסקריפט מדלג על קבצים שכבר קיימים, אז הרצה חוזרת לא עולה כלום.

התוצאה: האתר מגיש את התמונות מהדומיין של עצמו. אין דומיין שלישי ב-CSP, אין DNS נוסף לכל ביקור, ואם חשבון ה-Cloudinary ייעלם — הן כבר אצלנו. אם תמונה נכשלת, הבנייה נעצרת; עדיף מאשר לפרוס תיק עבודות עם ריבועים שבורים.

10 השמות האלה נמצאים ב-`.gitignore` — אבל רק הם. סקרינשוט שאתה מוסיף בעצמך לאותה תיקייה נכנס לגיט כרגיל.

## פריסה

הכול ב-`deploy/`. ההקמה החד-פעמית מתוארת שלב-שלב ב-`deploy/server-setup.md`; אחריה כל פריסה היא `git push`.

```
redesign  →  staging.chiefdesigns.co.il   (מוגן בסיסמה, חסום לאינדוקס)
main      →  chiefdesigns.co.il
```

`.github/workflows/deploy.yml` בונה, מריץ את בדיקת הניגודיות ואת `tsc --noEmit`, מעלה ב-rsync לתיקיית release חדשה, ומחליף symlink. ההחלפה אטומית. חזרה אחורה: `cd-rollback` על השרת, פחות משנייה.

הקונפיגורציות ב-`deploy/nginx/` נבדקו מול nginx אמיתי שהגיש את הבנייה: הריידיירקטים, ה-404, כותרות האבטחה, ה-gzip והקאשינג כולם אומתו.
