import Script from 'next/script'
import { site } from '@/data/site'

/*
 * ════════════════════════════════════════════════════════════════
 *  מעקב — Microsoft Clarity בלבד
 *
 *  Google Ads (AW-17466147922) הוסר ב-01.10.2026, לפי ההחלטה
 *  המשפטית: הקמפיינים לא פעילים, ובלי תג פרסום אין צורך בבאנר
 *  עוגיות. התג לא נמצא כאן יותר — לא בקוד ולא כהערה שנטענת.
 *
 *  ⚠ להחזרת Google Ads צריך קודם באנר הסכמה. סדר הפעולות:
 *      1. באנר עם שני כפתורים שווי משקל — "מאשר" / "לא מאשר"
 *      2. gtag ו-Clarity לא נטענים לפני לחיצה על "מאשר"
 *         (ב-Clarity: Consent API)
 *      3. שמירת הבחירה + קישור "הגדרות עוגיות" בפוטר
 *      4. החזרת סעיף Google Ads למדיניות הפרטיות ועדכון
 *         "למי המידע מועבר"
 *      5. החזרת הדומיינים של גוגל ל-CSP
 *         (deploy/nginx/snippets/security-headers.conf)
 *    הנוסח השמור לסעיף המדיניות נמצא במסמך
 *    chief-designs-legal-pages-v2.
 *
 *  afterInteractive = נטען אחרי שהדף אינטראקטיבי, ולא חוסם רינדור.
 *
 *  ⚠ Clarity מוזכר במפורש במדיניות הפרטיות. אם מסירים אותו —
 *    להסיר גם את הסעיף שם ואת הדומיינים מה-CSP.
 *
 *  ⚠ רץ בפרודקשן בלבד. בלי התנאי הזה כל פריסה לסטייג'ינג וכל
 *    בדיקה מקומית היו נרשמות כהקלטה. NEXT_PUBLIC_SITE_ENV נקבע
 *    ב-Action: 'production' רק בדחיפה ל-main.
 * ════════════════════════════════════════════════════════════════
 */
export function Analytics() {
  if (process.env.NEXT_PUBLIC_SITE_ENV !== 'production') return null

  const { clarity } = site.analytics
  if (!clarity) return null

  return (
    <Script id="clarity-init" strategy="afterInteractive">
      {`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${clarity}");
      `}
    </Script>
  )
}
