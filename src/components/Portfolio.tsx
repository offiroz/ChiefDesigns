'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { buttonBase, buttonVariants } from '@/components/ui/Button'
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
          className="rounded-pill border border-line px-2.5 py-0.5 text-caption text-ink-muted"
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
      <div className="flex h-full items-center justify-center bg-surface-page">
        <span className="text-caption text-ink">תמונה בקרוב</span>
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
        className="card group block w-full overflow-hidden text-start
                   transition-[border-color,transform] duration-300
                   hover:-translate-y-0.5 hover:border-brand-fuchsia"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-page">
          <Thumb p={p} zoom />
          {/* רמז שיש מה לפתוח — מופיע רק בהובר/פוקוס */}
          <span
            aria-hidden="true"
            className="absolute bottom-3 end-3 rounded-pill bg-brand-navy/90 px-3 py-1.5
                       text-caption font-medium text-white opacity-0 transition-opacity
                       duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            להגדלה
          </span>
        </div>

        <div className="p-space-lg">
          <h3 className="text-title">{p.title}</h3>
          {p.client && (
            <p className="mt-1 text-body font-medium text-teal-text">{p.client}</p>
          )}

          <p className="mt-space-xs text-body text-ink-muted">{p.summary}</p>

          <TagRow p={p} className="mt-space-sm" />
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
      className="m-auto w-[min(60rem,92vw)] max-w-none rounded-lg bg-surface-card p-0
                 text-ink shadow-2xl backdrop:bg-brand-navy/70
                 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[88vh] overflow-y-auto">
        <div className="relative">
          <div className="relative h-[min(58vh,34rem)] bg-surface-page">
            {p.image ? (
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 60rem"
                className="object-contain"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-surface-page">
                <span className="text-caption text-ink">תמונה בקרוב</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת חלון הפרויקט"
            className="absolute top-4 end-4 flex h-11 w-11 items-center justify-center
                       rounded-pill bg-surface-card text-ink shadow-md"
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

        <div className="p-space-lg sm:p-space-xl">
          <h3 id="project-dialog-title" className="text-heading-sm sm:text-heading">
            {p.title}
          </h3>
          {p.client && (
            <p className="mt-1 text-body font-medium text-teal-text">{p.client}</p>
          )}

          <p className="mt-space-sm text-lede text-ink-muted">{p.summary}</p>
          {p.detail && (
            <p className="mt-space-sm text-body text-ink-muted">{p.detail}</p>
          )}

          <TagRow p={p} className="mt-space-md" />

          <div className="mt-space-lg flex flex-wrap gap-space-sm border-t border-line pt-space-lg">
            <a
              href="#contact"
              onClick={goContact}
              className={`${buttonBase} ${buttonVariants.primary} px-5 py-2.5 text-body`}
            >
              רוצים משהו כזה? בואו נדבר
            </a>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonBase} border border-line px-5 py-2.5 text-body text-ink hover:bg-surface-page`}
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
    `min-h-[44px] rounded-pill px-space-md py-space-xs font-display text-body font-medium transition-colors ${
      active
        ? 'bg-accent-text text-on-accent'
        : 'border border-line bg-surface-card text-ink hover:border-accent-text'
    }`

  return (
    <section id="portfolio" className="section">
      <div className="container-content">
        <p className="section-kicker">מה כבר עשינו</p>
        <h2 className="section-title">תיק עבודות</h2>
        <p className="section-lede">
          עבודות לקוח לצד קונספטים שפיתחנו בסטודיו. לחיצה על כרטיס פותחת את
          הפרויקט בגודל מלא.
        </p>

        {/* סינון לפי תגית */}
        <div
          role="group"
          aria-label="סינון פרויקטים לפי תחום"
          className="mt-space-lg flex flex-wrap gap-space-xs"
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
          <ul className="mt-space-lg grid gap-space-md sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.id} p={p} onOpen={() => setOpenId(p.id)} />
            ))}
          </ul>
        ) : (
          <p className="card mt-space-lg border-dashed p-space-xl text-center text-body text-ink-muted">
            אין עדיין פרויקטים שאושרו להצגה בתגית הזו.
          </p>
        )}
      </div>

      {open && <ProjectDialog key={open.id} p={open} onClose={close} />}
    </section>
  )
}
