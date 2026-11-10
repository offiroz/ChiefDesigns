'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/data/site'

/*
 * ראש האתר: הפס הנייבי (surface-inverse) והלוקאפ האופקי on-dark.
 * הלוקאפ הוא קובץ צורות (הסמליל לא מוקלד בפונט), ותמיד LTR.
 * שטח מוגן: רבע מגובה הסימן. בגובה 32px זה 8px, והפס (64px) נותן 16.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Esc סוגר את התפריט — ציפייה בסיסית בניווט מקלדת */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`on-inverse fixed inset-x-0 top-0 z-50 bg-surface-inverse transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-black/20' : ''
      }`}
    >
      <nav
        aria-label="ניווט ראשי"
        className="container-content flex h-16 items-center justify-between"
      >
        <Link href="#home" className="flex shrink-0 items-center rounded-sm py-space-xs">
          <Image
            src="/brand/chief-lockup-horizontal-on-dark.svg"
            alt={`${site.name} — לעמוד הבית`}
            width={160}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </Link>

        {/* דסקטופ */}
        <ul className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-sm px-space-sm py-space-xs font-display text-body font-medium
                           text-on-inverse-muted transition-colors hover:text-on-inverse"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* מובייל */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'סגירת התפריט' : 'פתיחת התפריט'}
          className="flex h-11 w-11 items-center justify-center rounded-sm text-on-inverse md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? <path d="M6 6 18 18M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-white/10 bg-surface-inverse md:hidden"
      >
        <ul className="container-content py-space-xs">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-sm px-space-md py-space-sm font-display text-lede font-medium
                           text-on-inverse hover:bg-white/10"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
