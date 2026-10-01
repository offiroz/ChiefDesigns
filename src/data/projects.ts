export type ProjectKind = 'client' | 'demo'

export type Project = {
  id: string
  title: string
  /** שם הלקוח. null = דמו אישי או לקוח שלא אישר שם */
  client: string | null
  /** 'client' = לקוח אמיתי, 'demo' = קונספט/דמו. 'demo' מקבל תגית שקטה "קונספט". */
  kind: ProjectKind
  tags: string[]
  summary: string
  /**
   * טקסט ארוך שמופיע רק בחלון הפרויקט, מתחת לתקציר.
   * אופציונלי — בלעדיו החלון מציג את התמונה הגדולה ואת התקציר.
   */
  detail?: string
  /** נתיב תחת public/ (WebP). null = מציג placeholder */
  image: string | null
  /** alt תיאורי — לא "תמונת פרויקט" */
  imageAlt: string
  href: string | null
  featured: boolean
  /** true = מותר להציג פומבית. ראו הערת האישורים למטה. */
  approved: boolean
  /** תאריך האישור בכתב, ISO. חובה על כל פרויקט לקוח שמוצג. */
  approvedAt?: string
  /** איך האישור התקבל — 'WhatsApp', 'מייל', 'הסכם'. */
  approvedVia?: string
}

/*
 * ════════════════════════════════════════════════════════════════
 *  התמונות
 *
 *  14 מהתמונות הן אותן תמונות שהאתר הישן הגיש, מחשבון ה-Cloudinary
 *  של הסטודיו. הן *לא* יושבות בריפו — הן נמשכות בזמן הבנייה:
 *  `scripts/fetch-project-images.mjs` רץ ב-GitHub Actions לפני
 *  `npm run build`, מוריד אותן כ-WebP ל-public/images/projects/,
 *  והן נפרסות כחלק מהאתר.
 *
 *  למה ככה ולא קישור ישיר ל-Cloudinary: ככה האתר מגיש הכול מהדומיין
 *  של עצמו. אין דומיין שלישי ב-CSP, אין DNS נוסף לכל ביקור, ואם
 *  חשבון ה-Cloudinary ייעלם יום אחד — התמונות כבר אצלנו.
 *
 *  לבנייה מקומית: `node scripts/fetch-project-images.mjs` פעם אחת.
 *  הסקריפט מדלג על קבצים שכבר קיימים, אז אפשר להריץ אותו שוב בלי חשש.
 * ════════════════════════════════════════════════════════════════
 */

/*
 * ════════════════════════════════════════════════════════════════
 *  אישורי לקוחות — סעיף 4 ברשימת התיקונים
 *  עודכן 01.10.2026, לפי ההחלטה המשפטית (סעיף 7 במסמך)
 *
 *  הצגה באתר הישן *אינה* אישור. היא הסכמה משתמעת במקרה הטוב,
 *  ולכן היא כבר לא עילה להצגה. approved: true ניתן כאן לשניים:
 *
 *    1. אישור בכתב מהלקוח. חובה למלא גם approvedAt ו-approvedVia.
 *       תשובת "מאשר" בוואטסאפ נחשבת אישור בכתב.
 *    2. פרויקט של הסטודיו עצמו, או קונספט (kind: 'demo') —
 *       אין למי לבקש אישור.
 *
 *  פרויקט לקוח בלי אישור בכתב נשאר false ולא מוצג, נקודה.
 *  הגייט נאכף בקוד ולא בזיכרון — visibleProjects מסנן, ואין דרך
 *  לעקוף אותו.
 *
 *  לפני בקשת אישור: לוודא שבצילום המסך אין שמות או תמונות של
 *  אנשים.
 * ════════════════════════════════════════════════════════════════
 */
export const projects: Project[] = [
  /* ── ראשון בתור (featured — משפיע על הסדר בלבד) ─────────── */
  {
    id: '4dawn',
    title: '4Dawn',
    client: null,
    kind: 'demo',
    tags: ['מיתוג', 'אתרים'],
    summary:
      'קונספט אישי בעיצוב מקצה לקצה: זהות מותג, אתר, אפליקציה ומערכת עיצוב מלאה.',
    image: '/images/projects/4dawn.webp',
    imageAlt: 'עמוד הבית של 4Dawn — הירו עם כרטיס ההרשמה ופס הנתונים מתחתיו',
    href: null,
    featured: true,
    approved: true,
  },

  /* ── לקוחות ─────────────────────────────────────────────── */
  {
    id: 'alkaa-branding',
    title: 'מיתוג וזהות ויזואלית',
    client: 'אלקה כהן',
    kind: 'client',
    tags: ['מיתוג', 'עיצוב גרפי'],
    summary:
      'זהות ויזואלית מלאה למאמנת עסקית־רוחנית: לוגו, פלטת צבעים, טיפוגרפיה ושפה חזותית לרשתות.',
    image: '/images/projects/alkaa-branding.webp',
    imageAlt: 'הלוגו והשפה הוויזואלית של אלקה',
    href: null,
    featured: false,
    // ממתין לאישור בכתב מאלקה כהן. הצגה באתר הישן אינה אישור.
    approved: false,
  },
  {
    id: 'alkaa-social',
    title: 'ניהול תוכן לאינסטגרם',
    client: 'אלקה כהן',
    kind: 'client',
    tags: ['סושיאל', 'עיצוב גרפי'],
    summary:
      'לוח תוכן חודשי ועיצוב פוסטים בשפת המותג — מהקונספט ועד הפרסום.',
    image: '/images/projects/alkaa-social.webp',
    imageAlt: 'סדרת פוסטים מעוצבים לאינסטגרם של אלקה',
    href: null,
    featured: false,
    // ממתין לאישור בכתב מאלקה כהן. הצגה באתר הישן אינה אישור.
    approved: false,
  },
  {
    id: 'alumot-social',
    title: 'לוח תוכן שנתי לרשתות',
    client: 'עמותת אלומות בעומר',
    kind: 'client',
    tags: ['סושיאל', 'עיצוב גרפי'],
    summary:
      'למעלה מארבעים פוסטים מתוכננים לשנה: פוסטים, קרוסלות, סטוריז ורילים, כל אחד עם תאריך, סדרה וקופי מוכן. עמותה שמציידת מתגייסים בתיק ציוד מלא.',
    image: '/images/projects/alumot-social.webp',
    imageAlt:
      'שלושה פוסטים מעוצבים מלוח התוכן של אלומות בעומר — שער קרוסלה, פוסט ציטוט ושקף סיום עם הלוגו',
    href: null,
    featured: false,
    approved: true,
    approvedAt: '2026-09-27',
    approvedVia: 'WhatsApp',
  },

  /* ── מוצרים של הסטודיו ──────────────────────────────────── */
  {
    id: 'chief-bot',
    title: 'Chief Bot — בוט וואטסאפ עסקי',
    client: null,
    kind: 'demo',
    tags: ['אוטומציות'],
    summary:
      'בוט וואטסאפ עסקי חי, מחובר ישירות ל-Meta WhatsApp Business API. מוצר של הסטודיו, רץ בפרודקשן.',
    image: '/images/projects/chief-bot.webp',
    imageAlt: 'מסך שיחה של בוט הוואטסאפ העסקי',
    href: null,
    featured: false,
    approved: true,
  },

  /* ── דמו אישי וקונספטים ─────────────────────────────────── */
  {
    id: 'chef-julie',
    title: "שף ג'ולי — מתכונים עם AI",
    client: null,
    kind: 'demo',
    tags: ['כלי AI', 'אתרים'],
    summary:
      'אפליקציית ווב מלאה שמייצרת מתכונים לפי מה שיש במקרר, עם בינה מלאכותית.',
    image: '/images/projects/chef-julie.webp',
    imageAlt: "מסכי אפליקציית המתכונים שף ג'ולי",
    href: null,
    featured: false,
    approved: true,
  },
  {
    id: 'space-cv',
    title: 'Space CV — התאמת קורות חיים',
    client: null,
    kind: 'demo',
    tags: ['כלי AI'],
    summary:
      'מערכת שמתאימה קורות חיים לתיאורי משרות ומסמנת את הפערים — ניסוי בעיבוד שפה.',
    image: '/images/projects/space-cv.webp',
    imageAlt: 'מסך התוצאות של מערכת Space CV',
    href: null,
    featured: false,
    approved: true,
  },
  {
    id: 'tziluin',
    title: 'צילוין — חנות תכשיטים',
    client: null,
    kind: 'demo',
    tags: ['אתרים'],
    summary: 'קונספט אתר חנות תכשיטים בעיצוב מינימליסטי.',
    image: '/images/projects/tziluin.webp',
    imageAlt: 'עמוד הבית של קונספט אתר התכשיטים צילוין',
    href: null,
    featured: false,
    approved: true,
  },
  {
    id: 'music-teacher',
    title: 'אתר תדמית למורה לנגינה',
    client: null,
    kind: 'demo',
    tags: ['אתרים'],
    summary:
      'אתר תדמית אישי עם עמוד שיעורים ואזור להעלאת חומרים לתלמידים.',
    image: '/images/projects/music-teacher.webp',
    imageAlt: 'עמוד הבית של אתר התדמית למורה לנגינה',
    href: null,
    featured: false,
    approved: true,
  },
  {
    id: 'john-chimuchi',
    title: 'מיתוג מוזיקלי — John Chimuchi',
    client: null,
    kind: 'demo',
    tags: ['מיתוג', 'עיצוב גרפי'],
    summary:
      'קונספט זהות ויזואלית לאומן עצמאי: לוגו, עטיפות ושפה לרשתות.',
    image: '/images/projects/john-chimuchi.webp',
    imageAlt: 'הזהות הוויזואלית של האומן John Chimuchi',
    href: null,
    featured: false,
    approved: true,
  },
  {
    id: 'protest-postcards',
    title: 'גלויות מחאה — אחדות חברתית',
    client: null,
    kind: 'demo',
    tags: ['עיצוב גרפי'],
    summary: 'סדרת גלויות גרפיות בנושא אחדות החברה. פרויקט אישי.',
    image: '/images/projects/protest-postcards.webp',
    imageAlt: 'גלויות גרפיות מסדרת המחאה בנושא אחדות חברתית',
    href: null,
    featured: false,
    approved: true,
  },
  {
    id: 'music-shop-flyer',
    title: 'פלאייר לחנות כלי נגינה',
    client: null,
    kind: 'demo',
    tags: ['עיצוב גרפי'],
    summary: 'פלאייר שיווקי לחנות נגינה — קונספט.',
    image: '/images/projects/music-shop-flyer.webp',
    imageAlt: 'הפלאייר השיווקי לחנות כלי הנגינה',
    href: null,
    featured: false,
    approved: true,
  },
]

/** רק פרויקטים שאושרו להצגה פומבית עולים לאוויר */
export const visibleProjects = projects.filter((p) => p.approved)

/*
 * שומר בזמן בנייה: פרויקט לקוח שמוצג חייב אישור בכתב מתועד.
 * הבנייה נופלת אם מישהו הפך approved ל-true בלי לתעד — עדיף
 * להיכשל כאן מאשר לגלות את זה אחרי שהעבודה כבר באוויר.
 */
for (const p of visibleProjects) {
  if (p.kind === 'client' && !p.approvedAt) {
    throw new Error(
      `פרויקט הלקוח "${p.id}" מסומן approved: true בלי approvedAt. ` +
        'אישור בכתב חייב להיות מתועד — ראו הערת האישורים למעלה.'
    )
  }
}

export const featuredProjects = visibleProjects.filter((p) => p.featured)

/**
 * סדר התגיות בסרגל הסינון. תגית בלי פרויקט גלוי לא מוצגת.
 * סדר קבוע ולא אלפביתי — כדי ששורת הכפתורים לא תקפוץ כשמוסיפים פרויקט.
 */
const TAG_ORDER = [
  'מיתוג',
  'אתרים',
  'עיצוב גרפי',
  'סושיאל',
  'כלי AI',
  'אוטומציות',
]

const usedTags = new Set(visibleProjects.flatMap((p) => p.tags))

export const allTags = [
  ...TAG_ORDER.filter((t) => usedTags.has(t)),
  ...Array.from(usedTags)
    .filter((t) => !TAG_ORDER.includes(t))
    .sort(),
]
