export const site = {
  name: 'Chief Designs',
  nameHe: 'צ׳יף דיזיינס',
  url: 'https://chiefdesigns.co.il',
  /* בלי אמוג'י — סימן הגל נושא את זה עכשיו, והאמוג'י נצבע
     אחרת בכל מערכת הפעלה ושובר את אחידות ההדר. */
  tagline: 'גולשים על הגל של החדשנות',
  title: 'Chief Designs — מיתוג, אתרים וכלים דיגיטליים',
  description:
    'סטודיו עיצוב שמוביל אופיר עוז: מיתוג, אתרי תדמית ומכירה, אוטומציות וכלי AI מותאמים אישית. איכות של סוכנות במחיר של פרילנסר.',
  locale: 'he_IL',

  contact: {
    phone: '050-2410616',
    phoneIntl: '+972502410616',
    whatsapp: '972502410616',
    email: 'offiroz@chiefdesigns.co.il',
  },

  /*
   * תאריך העדכון של שלושת העמודים המשפטיים. מקום אחד, שלושה
   * עמודים — ביום העלייה לאוויר משנים כאן שורה אחת.
   * פורמט DD.MM.YYYY.
   */
  legalUpdated: '01.10.2026',

  /* פרטי עסק גלויים בפוטר — שלב 6 + סעיף 2 ברשימת התיקונים */
  business: {
    legalName: 'אופיר עוז — Chief Designs',
    type: 'עוסק פטור',
    taxId: '307978684',
    address: 'עמק יזרעאל',
  },

  /*
   * סעיף 21: באתר הישן ארבעת הכפתורים הצביעו ל-'#'.
   * כאן כל ערוץ מוצג רק אם יש לו כתובת — עדיף בלי כפתור מכפתור מת.
   * להוסיף ערוץ: למלא את ה-url. להסיר: להחזיר למחרוזת ריקה.
   */
  social: [
    { label: 'אינסטגרם', url: 'https://www.instagram.com/chief.designs21/' },
    { label: 'פייסבוק',  url: 'https://www.facebook.com/profile.php?id=61591256966889' },
    { label: 'לינקדאין', url: '' },
    { label: 'Behance',  url: '' },
  ],

  /*
   * מזהי מעקב. אינם סודות — הם גלויים ממילא בקוד המקור של הדף,
   * ולכן הם כאן ולא ב-.env. כל מזהה ריק = הסקריפט שלו לא נטען.
   *
   * ⚠ הוספה או שינוי כאן מחייבת שורת CSP תואמת ב-
   *   deploy/nginx/snippets/security-headers.conf — אחרת הדפדפן
   *   יחסום את הסקריפט בשקט ותחשוב שהמעקב עובד כשהוא לא.
   */
  /*
   * Google Ads הוסר ב-01.10.2026 — הקמפיינים לא פעילים, ובלי תג
   * פרסום אין צורך בבאנר עוגיות. המזהה הישן, אם יוחזר יום אחד:
   * AW-17466147922. להחזרה צריך קודם באנר הסכמה — ראו Analytics.tsx.
   */
  analytics: {
    /* מזהה הפרויקט מ-clarity.microsoft.com. נטען רק בפרודקשן — ראו Analytics.tsx */
    clarity: 'ssi5g800j7',
  },

  /*
   * ה-anchors נשמרים זהים לאתר הישן (#home, #services, #portfolio,
   * #about, #contact) כדי שקישורים קיימים שמצביעים אליהם לא יישברו.
   */
  nav: [
    { label: 'בית', href: '#home' },
    { label: 'שירותים', href: '#services' },
    { label: 'תיק עבודות', href: '#portfolio' },
    { label: 'אודות', href: '#about' },
    { label: 'צור קשר', href: '#contact' },
  ],
} as const
