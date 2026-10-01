'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { visibleProjects, allTags, type Project } from '@/data/projects'

/*
 * ════════════════════════════════════════════════════════════════
 *  תיק עבודות
 *
 *  הכרטיס הוא כפתור שפותח חלון עם התמונה בגודל מלא. רוב התמונות
 *  הן צילומי ממשק — בגודל כרטיס אי אפשר לקרוא אותן, ולכן החלון
 *  מציג object-contain ולא crop.
 *
 *  אין תגיות "לקוח אמיתי" / "דמו". ההבחנה נשארת, אבל שקטה:
 *  פרויקט לקוח מציג את שם הלקוח מתחת לכותרת, וקונספט מקבל
 *  תגית אפורה "קונספט" בשורת התגיות, כמו כל תגית אחרת.
 *  ההבחנה עצמה לא נעלמת — סעיף 4 ברשימת התיקונים דורש שהמבקר
 *  יוכל להבדיל בין עבודת לקוח לקונספט.
 *
 *  החלון הוא <dialog> נייטיב: מלכודת פוקוס, Esc וסדר שכבות
 *  מגיעים מהדפדפן ולא מקוד שלנו.
 * ════════════════════════════════════════════════════════════════
 */

/** שורת התגיות. קונספט מקבל תגית ראשונה, באותו עיצוב בדיוק. */
function TagRow({ p, className = '' }: { p: Project; className?: string }) {
  const pills = p.kind === 'demo' ? ['קונספט', ...p.tags] : p.tags
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {pills.map((t) => (
        <li
          key={t}
          className="rounded-md bg-muted px-2.5 py-1 text-xs text-ink-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  )
}

function Thumb({ p, zoom }: { p: Project; zoom: boolean }) {
  if (!p.image) {
    return (
      <div className="flex h-full items-center justify-center bg-brand-gradient-soft">
        <span className="text-sm font-medium text-ink-muted">תמונה בקרוב</span>
      </div>
    )
  }
  return (
    <Image
      src={p.image}
      alt={p.imageAlt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className={`object-cover transition-transform duration-500 ${
        zoom ? 'group-hover:scale-105' : ''
      }`}
    />
  )
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="group block w-full overflow-hidden rounded-2xl border border-border
                   bg-white text-start transition-all duration-300
                   hover:-translate-y-1 hover:border-surface-fuchsia hover:shadow-lg"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Thumb p={p} zoom />
          {/* רמז שיש מה לפתוח — מופיע רק בהובר/פוקוס */}
          <span
            aria-hidden="true"
            className="absolute bottom-3 end-3 rounded-full bg-ink-navy/85 px-3 py-1.5
                       text-xs font-semibold text-white opacity-0 transition-opacity
                       duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            להגדלה
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-display font-bold text-ink-navy">
            {p.title}
          </h3>
          {p.client && (
            <p className="mt-1 text-sm font-medium text-ink-teal">{p.client}</p>
          )}

          <p className="mt-3 leading-relaxed text-ink-muted">{p.summary}</p>

          <TagRow p={p} className="mt-4" />
        </div>
      </button>
    </li>
  )
}

function ProjectDialog({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return

    d.showModal()

    /* Esc: מונעים את הסגירה הנייטיבית כדי שה-state ייסגר יחד איתה */
    const onCancel = (e: Event) => {
      e.preventDefault()
      onClose()
    }
    d.addEventListener('cancel', onCancel)

    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      d.removeEventListener('cancel', onCancel)
      document.body.style.overflow = prev
      if (d.open) d.close()
    }
  }, [onClose])

  /*
   * קישור ל"צור קשר": סוגרים ידנית ואז גוללים. ניווט עוגן רגיל היה
   * מנסה לגלול בזמן שה-body עדיין נעול, והגלילה הייתה הולכת לאיבוד.
   */
  const goContact = (e: React.MouseEvent) => {
    e.preventDefault()
    onClose()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({
        behavior: still ? 'auto' : 'smooth',
        block: 'start',
      })
    })
  }

  /* קליק על הרקע — ה-dialog עצמו הוא הרקע, התוכן יושב בתוכו */
  const onBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === ref.current) onClose()
  }

  return (
    <dialog
      ref={ref}
      onClick={onBackdrop}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[min(60rem,92vw)] max-w-none rounded-3xl bg-white p-0
                 text-ink-navy shadow-2xl backdrop:bg-ink-navy/70
                 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[88vh] overflow-y-auto">
        <div className="relative">
          <div className="relative h-[min(58vh,34rem)] bg-muted">
            {p.image ? (
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 60rem"
                className="object-contain"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-brand-gradient-soft">
                <span className="text-sm font-medium text-ink-muted">
                  תמונה בקרוב
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת חלון הפרויקט"
            className="absolute top-4 end-4 flex h-11 w-11 items-center justify-center
                       rounded-full bg-white/95 text-ink-navy shadow-md
                       transition-colors hover:bg-white"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6 18 18M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="p-7 sm:p-9">
          <h3
            id="project-dialog-title"
            className="text-2xl font-display font-bold text-ink-navy sm:text-3xl"
          >
            {p.title}
          </h3>
          {p.client && (
            <p className="mt-1 font-medium text-ink-teal">{p.client}</p>
          )}

          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {p.summary}
          </p>
          {p.detail && (
            <p className="mt-4 leading-relaxed text-ink-muted">{p.detail}</p>
          )}

          <TagRow p={p} className="mt-6" />

          <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
            <a
              href="#contact"
              onClick={goContact}
              className="inline-flex min-h-[44px] items-center rounded-xl bg-ink-fuchsia
                         px-5 py-2.5 font-semibold text-white transition-opacity
                         hover:opacity-90"
            >
              רוצים משהו כזה? בואו נדבר
            </a>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-xl border
                           border-border px-5 py-2.5 font-semibold text-ink-navy
                           transition-colors hover:bg-muted"
              >
                לצפייה בפרויקט
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

export function Portfolio() {
  const [tag, setTag] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  const shown = useMemo(
    () =>
      tag ? visibleProjects.filter((p) => p.tags.includes(tag)) : visibleProjects,
    [tag]
  )

  const open = shown.find((p) => p.id === openId) ?? null
  const close = useCallback(() => setOpenId(null), [])

  const tabClass = (active: boolean) =>
    `min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
      active ? 'bg-ink-fuchsia text-white' : 'bg-white text-ink-navy hover:bg-white/60'
    }`

  return (
    <section id="portfolio" className="section bg-muted/40">
      <div className="container-content">
        <p className="section-kicker">מה כבר עשינו</p>
        <h2 className="section-title">תיק עבודות</h2>
        <p className="mt-4 max-w-2xl text-ink-muted">
          עבודות לקוח לצד קונספטים שפיתחנו בסטודיו. לחיצה על כרטיס פותחת את
          הפרויקט בגודל מלא.
        </p>

        {/* סינון לפי תגית */}
        <div
          role="group"
          aria-label="סינון פרויקטים לפי תחום"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setTag(null)}
            aria-pressed={tag === null}
            className={tabClass(tag === null)}
          >
            הכל
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={tabClass(tag === t)}
            >
              {t}
            </button>
          ))}
        </div>

        {shown.length > 0 ? (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.id} p={p} onOpen={() => setOpenId(p.id)} />
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-2xl border border-dashed border-border
                        bg-white p-10 text-center text-ink-muted">
            אין עדיין פרויקטים שאושרו להצגה בתגית הזו.
          </p>
        )}
      </div>

      {open && <ProjectDialog key={open.id} p={open} onClose={close} />}
    </section>
  )
}
