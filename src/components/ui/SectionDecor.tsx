/*
 * ════════════════════════════════════════════════════════════════
 *  דקורציית רקע לסקשנים הבהירים
 *
 *  שתי וריאציות, שתיהן SVG סטטי בלי JS ובלי תמונות:
 *
 *   variant="grid"  — רשת נקודות דקה + שתי קונסטלציות של צמתים
 *                     מחוברים. זו אמירת החדשנות: רשת, לא קישוט.
 *   variant="wave"  — גל המותג בקנה מידה ענק, חוצה את הסקשן.
 *                     אותו נתיב בדיוק שב-BrandMark.
 *
 *  כללי ברזל:
 *   · aria-hidden + pointer-events-none — דקורציה, לא תוכן
 *   · האטימות נמוכה מספיק שלא תיגע בניגודיות הטקסט (AA נשמר)
 *   · מסכת רדיאל מרוקנת את מרכז הסקשן, שם יושב הטקסט
 *   · בלי אנימציה — אין מה לכבד ב-prefers-reduced-motion
 *
 *  שימוש: על ה-section צריך `relative overflow-hidden`, ועל
 *  ה-container הפנימי `relative`, אחרת הדקורציה תכסה את התוכן.
 * ════════════════════════════════════════════════════════════════
 */

/** אותו נתיב גל כמו ב-BrandMark. לא לשנות בלי לעדכן את המפרט. */
const WAVE =
  'M14 65 C 24 56 34 56 44 63 C 55 71 67 70 78 57 C 87 47 97 44 106 50'

/* ── רשת נקודות + צמתים ─────────────────────────────────────── */

/** קונסטלציה קטנה — צמתים מחוברים. viewBox 200×140. */
function Nodes({ className }: { className: string }) {
  const pts = [
    [18, 104],
    [58, 58],
    [96, 112],
    [128, 40],
    [172, 86],
    [146, 126],
    [78, 18],
  ] as const
  const edges = [
    [0, 1],
    [1, 2],
    [1, 3],
    [2, 5],
    [3, 4],
    [4, 5],
    [1, 6],
    [3, 6],
  ] as const

  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#00706A" strokeWidth="1" opacity="0.28">
        {edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={pts[a][0]}
            y1={pts[a][1]}
            x2={pts[b][0]}
            y2={pts[b][1]}
          />
        ))}
      </g>
      <g fill="#00706A" opacity="0.45">
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 1 || i === 3 ? 3.4 : 2.2} />
        ))}
      </g>
      {/* צומת אחד בפוקסיה — נקודת מבט, לא דפוס */}
      <circle cx={pts[4][0]} cy={pts[4][1]} r="4" fill="#E75480" opacity="0.5" />
    </svg>
  )
}

function Grid() {
  return (
    <>
      {/*
        בלי viewBox — יחידות ה-SVG הן פיקסלים של ה-CSS, ולכן הדפוס
        לא נמתח כשהסקשן משנה פרופורציה. זה כל ההבדל בין רשת לנקודות
        סגלגלות.
      */}
      <svg
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id="cd-dots"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.7" cy="1.7" r="1.7" fill="#273E47" />
          </pattern>
          {/* שקוף במרכז, אטום בקצוות — הטקסט נשאר על לבן נקי */}
          <radialGradient id="cd-dots-fade" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
          </radialGradient>
          <mask id="cd-dots-mask">
            <rect width="100%" height="100%" fill="url(#cd-dots-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#cd-dots)"
          mask="url(#cd-dots-mask)"
          opacity="0.18"
        />
      </svg>

      {/*
        שתיהן בצד ה-end (שמאל ב-RTL) ובתחתית — הכותרות יושבות בצד
        ה-start, וקונסטלציה מאחורי כותרת היא רעש, לא רקע.
      */}
      <Nodes className="absolute -top-10 -end-20 w-64 opacity-50 sm:w-80" />
      <Nodes className="absolute -bottom-12 -start-20 w-56 rotate-180 opacity-40 sm:w-72" />
    </>
  )
}

/* ── גל ענק ──────────────────────────────────────────────────── */

function Wave() {
  /* שלוש שכבות, אותו וקטור הזזה כמו בסימן: (8− ,22−). */
  const layers = [
    { shift: 'translate(8 -22)', width: 6, stroke: '#00D9C0', opacity: 0.5 },
    { shift: undefined, width: 8, stroke: '#E75480', opacity: 0.28 },
    { shift: 'translate(-8 22)', width: 10, stroke: '#273E47', opacity: 0.09 },
  ] as const

  return (
    <svg
      viewBox="0 0 120 120"
      preserveAspectRatio="none"
      fill="none"
      /* יושב בשליש התחתון ובולט החוצה — קורא כמעבר בין סקשנים,
         ולא כקו שחוצה פסקה */
      className="absolute -bottom-[22%] -start-[15%] h-[50%] w-[130%]"
      aria-hidden="true"
      focusable="false"
    >
      {layers.map((l) => (
        <path
          key={l.stroke}
          d={WAVE}
          transform={l.shift}
          stroke={l.stroke}
          strokeOpacity={l.opacity}
          strokeWidth={l.width}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}

/* ── העטיפה ──────────────────────────────────────────────────── */

export function SectionDecor({ variant }: { variant: 'grid' | 'wave' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {variant === 'grid' ? <Grid /> : <Wave />}
    </div>
  )
}
