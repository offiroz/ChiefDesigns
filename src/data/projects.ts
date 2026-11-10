export type ProjectKind = 'client' | 'demo' | 'course' | 'project'

/** תמונה בגלריה של חלון הפרויקט */
/* video: נתיב ל-mp4. אז src הוא פריים הפתיחה (poster) והתמונה הממוזערת */
export type GalleryItem = { src: string; alt: string; caption?: string; video?: string }

/** קישור החוצה מחלון הפרויקט (אתר חי, פרוטוטייפ) */
export type ProjectLink = { label: string; href: string }

export type Project = {
  id: string
  title: string
  /** שם הלקוח. null = דמו אישי או לקוח שלא אישר שם */
  client: string | null
  /**
   * 'client' = לקוח אמיתי, 'demo' = קונספט ('קונספט'), 'course' = עבודת קורס
   * ('עבודת קורס'), 'project' = פרויקט אישי בלי תגית.
   */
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
  /** תמונות נוספות לחלון הפרויקט. הראשונה בגלריה היא זו שמוצגת בפתיחה. */
  gallery?: GalleryItem[]
  /** קישורים החוצה: אתר חי, פרוטוטייפ פיגמה */
  links?: ProjectLink[]
  /** כלים שבהם נבנה הפרויקט — מוצגים בחלון */
  tools?: string[]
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
 *  כל תמונות התיק יושבות בריפו, תחת public/images/projects/ (תיקייה
 *  לכל פרויקט עם גלריה). המקור: תיק העבודות האישי של אופיר
 *  (portfolio.chiefdesigns.co.il), אותם קבצים בדיוק.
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
  /* פרודיה על פוסטר של Marvel עם שמות של שחקנים אמיתיים בקרדיטים. אופיר אישר להציג (10.11.2026). */
  {
    id: "hulk-poster",
    title: "פוסטר סיום קורס פוטושופ",
    client: null,
    kind: "course",
    tags: [
      "פוטושופ",
      "כלי AI"
    ],
    summary: "פוסטר קולנועי בהתאמה אישית: אני, בתור הענק הירוק.",
    detail: "פרויקט המשלב עבודת פוטושופ מתקדמת וכלי AI: בניית קומפוזיציה, הטמעת הדמות בסצנה, דיוק תאורה וצבע, וטיפוגרפיה קולנועית מוקפדת עד רמת שורת הקרדיטים.",
    image: "/images/projects/hulk.webp",
    imageAlt: "פוסטר בסגנון סרט קולנוע: אופיר עוז כענק ירוק בלב רחוב עירוני, מעליו הכותרת The Incredible Hulk",
    href: null,
    featured: true,
    approved: true
  },
  {
    id: "axiom",
    title: "AXIOM: מכונה אחת, שלוש דרכים לבנות אותה",
    client: null,
    kind: "demo",
    tags: [
      "Art Direction",
      "Motion",
      "3D",
      "AI",
      "Web"
    ],
    summary: "מותג מומצא של רובוטים שהופכים לרכבים, ואתר השקה בגלילה שבנוי בשלוש דרכים שונות.",
    detail: "AXIOM הוא מותג מומצא של רובוטים שהופכים לרכבים. בניתי לו אתר בגלילה, כמו דף השקה של מוצר: הרכב מתעורר בחושך, נפתח לחלקים, הופך לרובוט ומציג את הצוות שלו.\n\nאותו סיפור בנוי בשלוש דרכים, ובראש העמוד בוחרים איזו מהן לראות:\n• AI VIDEO: סרטונים שיצרתי ב-Adobe Firefly ומתנגנים פריים אחר פריים עם הגלילה.\n• HYPERFRAMES: אנימציה בסגנון שרטוט הנדסי שנכתבה בקוד.\n• LIVE 3D: רובוט בתלת-ממד בזמן אמת, עם נקודות מידע שאפשר ללחוץ עליהן ומוסך שאפשר לסובב בו את המכונה.\n\nמה עשיתי: קונספט, מיתוג, ניהול אמנותי, עיצוב ותנועה. עבדתי עם כלי AI: Firefly לתמונות ולווידאו, ו-Claude Code לפיתוח. כל ההחלטות, הבחירות והבקרה על התוצאה היו שלי.\n\nאיך לצפות: הכי טוב מהמחשב, במסך מלא. בוחרים טכנולוגיה למעלה וגוללים לאט. עובד גם בנייד.",
    image: "/images/projects/axiom.webp",
    imageAlt: "AXIOM: מסך הפתיחה עם הרכב בחושך, ומתחתיו שלוש הגרסאות — וידאו AI, שרטוט הנדסי ותלת-ממד",
    gallery: [
      {
        src: "/images/projects/axiom/hero.webp",
        alt: "מסך הפתיחה: Every machine has a second self, הרכב בחושך",
        caption: "AI VIDEO · פתיחה"
      },
      {
        src: "/images/projects/axiom/stands.webp",
        alt: "הרובוט נעמד באמצע הטרנספורמציה",
        caption: "AI VIDEO · הטרנספורמציה"
      },
      {
        src: "/images/projects/axiom/anatomy-video.webp",
        alt: "הרובוט עם נקודות מידע לחיצות",
        caption: "AI VIDEO · אנטומיה"
      },
      {
        src: "/images/projects/axiom/hf-machine.webp",
        alt: "הרכב כשרטוט הנדסי עם תוויות לכל חלק",
        caption: "HYPERFRAMES · 74 חלקים"
      },
      {
        src: "/images/projects/axiom/hf-shift.webp",
        alt: "החלקים מתפרקים ומתארגנים מחדש בשרטוט",
        caption: "HYPERFRAMES · הטרנספורמציה"
      },
      {
        src: "/images/projects/axiom/live-anatomy.webp",
        alt: "הרובוט בתלת-ממד בזמן אמת עם נקודות מידע",
        caption: "LIVE 3D · אנטומיה"
      },
      {
        src: "/images/projects/axiom/engines.webp",
        alt: "השוואה בין שלוש הדרכים: AI VIDEO, HYPERFRAMES, LIVE 3D",
        caption: "שלוש הדרכים, זו לצד זו"
      }
    ],
    links: [
      {
        label: "לאתר החי",
        href: "https://axiom.chiefdesigns.co.il"
      }
    ],
    tools: [
      "Adobe Firefly",
      "three.js",
      "GSAP",
      "HyperFrames",
      "Claude Code"
    ],
    href: null,
    featured: true,
    approved: true
  },
  {
    id: "4dawn",
    title: "4Dawn",
    client: null,
    kind: "demo",
    tags: [
      "מיתוג",
      "אתרים",
      "אפליקציה"
    ],
    summary: "עיצוב קונספט מקצה לקצה: זהות מותג, אתר, אפליקציה ושפת עיצוב מלאה.",
    detail: "מיתוג מאפס למועדון אימונים הפועל החל מ-04:00 בבוקר. הפרויקט כלל פיתוח לוגו בהשראת קו אופק, פלטת צבעים ייחודית (קרם, כתום שרוף וכחול לילה) ומערכת עיצוב אחידה המיושמת באתר מלא לדסקטופ ומובייל, דף נחיתה, אפליקציית שגרה יומית וקמפיין שילוט חוצות ודיגיטל.",
    image: "/images/projects/4dawn.webp",
    imageAlt: "עמוד הבית של 4Dawn — הירו עם כרטיס ההרשמה ופס הנתונים מתחתיו",
    gallery: [
      {
        src: "/images/projects/4dawn.webp",
        alt: "עמוד הבית של אתר 4Dawn",
        caption: "אתר: עמוד הבית"
      },
      {
        src: "/images/projects/4dawn/billboard.webp",
        alt: "שלט חוצות של 4Dawn בשקיעה: היום מתחיל ב-04:00",
        caption: "קמפיין: שלט חוצות"
      },
      {
        src: "/images/projects/4dawn/landing.webp",
        alt: "דף הנחיתה של 4Dawn",
        caption: "דף נחיתה"
      },
      {
        src: "/images/projects/4dawn/mobile.webp",
        alt: "שלושה מסכים מהאתר במובייל",
        caption: "אתר במובייל"
      },
      {
        src: "/images/projects/4dawn/app.webp",
        alt: "ארבעה מסכים מאפליקציית 4Dawn: בוקר, שגרות, מעקב ושגרה פעילה",
        caption: "אפליקציה"
      },
      {
        src: "/images/projects/4dawn/shelter.webp",
        alt: "פוסטר 4Dawn בתחנת אוטובוס בלילה",
        caption: "קמפיין: תחנת אוטובוס"
      },
      {
        src: "/images/projects/4dawn/story.webp",
        alt: "סטורי של 4Dawn בטלפון",
        caption: "קמפיין: סטורי"
      }
    ],
    links: [
      {
        label: "פרוטוטייפ · אתר",
        href: "https://www.figma.com/proto/rnFnFzvSw4JdrXLKM3aZp3/4Dawn?node-id=20-2&starting-point-node-id=20%3A2&scaling=scale-down-width&content-scaling=fixed"
      },
      {
        label: "פרוטוטייפ · מובייל",
        href: "https://www.figma.com/proto/rnFnFzvSw4JdrXLKM3aZp3/4Dawn?node-id=110-91&starting-point-node-id=110%3A91&scaling=scale-down&content-scaling=fixed"
      },
      {
        label: "פרוטוטייפ · אפליקציה",
        href: "https://www.figma.com/proto/rnFnFzvSw4JdrXLKM3aZp3/4Dawn?node-id=140-177&starting-point-node-id=140%3A177&scaling=scale-down&content-scaling=fixed"
      }
    ],
    href: null,
    featured: true,
    approved: true
  },
  {
    id: "titan",
    title: "TITAN",
    client: null,
    kind: "demo",
    tags: [
      "מיתוג",
      "אריזה"
    ],
    summary: "מיתוג ועיצוב אריזות: חיבור בין גרפיטי מחוספס למיתולוגיה יוונית.",
    detail: "מיתוג לחטיף שוקולד חלבוני עתיר חלבון ודל סוכר, שובר מוסכמות ומרוחק מהמראה הסטנדרטי של מוצרי בריאות. הקונספט מציג את דמות הטיטאן בגרסת רחוב מעוטרת קעקועים ווסט ג'ינס, עם התאמת צבעים ייעודית לכל טעם: סגול למריר, ירוק לחלב וורוד ללבן. השפה הוויזואלית משלבת לוגו גרפיטי בעל הילה, אלמנט מאנדר יווני ואיור אתלט עתיק, ומתרחבת גם לקו תוויות לחזרת בשתי דרגות חריפות.",
    image: "/images/projects/titan.webp",
    imageAlt: "עטיפת שוקולד מריר של TITAN בסגול, עם דמות הטיטאן והלוגו בגרפיטי",
    gallery: [
      {
        src: "/images/projects/titan.webp",
        alt: "עטיפת שוקולד מריר של TITAN",
        caption: "שוקולד מריר"
      },
      {
        src: "/images/projects/titan/milk.webp",
        alt: "עטיפת שוקולד חלב של TITAN בירוק, הטיטאן עם בומבוקס",
        caption: "שוקולד חלב"
      },
      {
        src: "/images/projects/titan/white.webp",
        alt: "עטיפת שוקולד לבן של TITAN בוורוד",
        caption: "שוקולד לבן"
      },
      {
        src: "/images/projects/titan/horseradish.webp",
        alt: "שתי תוויות חזרת של TITAN: חריפה ומתונה",
        caption: "תוויות חזרת: חריפה ומתונה"
      }
    ],
    href: null,
    featured: true,
    approved: true
  },
  {
    id: "teva-guide",
    title: "Teva Guide",
    client: null,
    kind: "demo",
    tags: [
      "אפליקציה",
      "UX/UI"
    ],
    summary: "אפליקציית גילוי ומשחוק לחי־בר כרמל: מצלמים, מזהים ואוספים.",
    detail: "חוויית ביקור אינטראקטיבית: המשתמשים מצלמים בעלי חיים, מקבלים זיהוי מיידי וצוברים פריטים לאוסף האישי דרך משימות, דרגות וליווי של הדמות שולי. הפרויקט כולל אב-טיפוס לחיץ בן 24 מסכים, שימוש בצילומים מקוריים והקפדה על תקני נגישות וניגודיות צבעים.",
    image: "/images/projects/teva.webp",
    imageAlt: "שער Teva Guide: שלושה מסכי אפליקציה והקמע שולי על רקע ירוק כהה",
    gallery: [
      {
        src: "/images/projects/teva/cover.webp",
        alt: "שער Teva Guide",
        caption: "שער הפרויקט"
      },
      {
        src: "/images/projects/teva/flow-1.webp",
        alt: "ספלאש, בית, מצב שטח ותגלית",
        caption: "ספלאש → בית → צילום בשטח → תגלית"
      },
      {
        src: "/images/projects/teva/flow-2.webp",
        alt: "כרטיס מין, ספרייה, סיור צוות ועליית דרגה",
        caption: "כרטיס מין → ספרייה → סיור צוות → עליית דרגה"
      }
    ],
    links: [
      {
        label: "פרוטוטייפ",
        href: "https://www.figma.com/proto/1Sfv9BhJhVov3EqRuoMzyH/Teva-Guide?node-id=427-171&starting-point-node-id=427%3A171&scaling=scale-down&content-scaling=fixed"
      }
    ],
    href: null,
    featured: true,
    approved: true
  },
  /* אופיר אישר להציג (10.11.2026): ההסכמות של מי שמופיע בטיזרים קיימות. */
  {
    id: "social-video",
    title: "סושיאל וצילום",
    client: null,
    kind: "project",
    tags: [
      "סושיאל",
      "צילום",
      "וידאו"
    ],
    summary: "צילום ועריכת טיזרים לצד עיצוב מעטפת סושיאל לעמותת אלומות בעומר.",
    detail: "הפקה עצמאית של שני טיזרי וידאו אנכיים לרשתות, לצד פיתוח גריד תוכן ייעודי לעמותה: פוסט ציטוט וקרוסלה המציגה את תכולת ערכת הגיוס למתגייסים. הנראות כולה נשענת על מערכת תבניות אחידה בגוני ירוק וזהב, השומרת על קו עיצובי עקבי, מכבד ורגיש.",
    image: "/images/projects/social.webp",
    imageAlt: "שני פריימים מטיזרים אנכיים ופוסט 'מה אנחנו שמים בתיק?' של אלומות בעומר",
    gallery: [
      {
        src: "/images/projects/social/poster-golden.webp",
        alt: "טיזר: שירה מול מיקרופון באור שקיעה",
        caption: "טיזר · Golden",
        video: "/images/projects/social/teaser-golden.mp4"
      },
      {
        src: "/images/projects/social/poster-balcony.webp",
        alt: "טיזר: עמידה במרפסת מול נוף העיר",
        caption: "טיזר · Balcony",
        video: "/images/projects/social/teaser-balcony.mp4"
      },
      {
        src: "/images/projects/social/alumot-carousel.webp",
        alt: "קרוסלה של אלומות בעומר: מה אנחנו שמים בתיק?",
        caption: "אלומות בעומר · קרוסלה"
      },
      {
        src: "/images/projects/social/alumot-quote.webp",
        alt: "פוסט ציטוט של אלומות בעומר",
        caption: "אלומות בעומר · פוסט ציטוט"
      }
    ],
    href: null,
    featured: true,
    approved: true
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
