'use client'

import { useState } from 'react'
import { site } from '@/data/site'
import { buttonBase, buttonVariants } from '@/components/ui/Button'

/*
 * באתר סטטי אין צד שרת, ולכן הטופס לא "נשלח" — הוא מרכיב הודעה
 * ופותח אותה בוואטסאפ או במייל. שני יתרונות: אפס תשתית לתחזק,
 * ואפס משטח ספאם (אין endpoint לתקוף, ולכן גם אין צורך ב-reCAPTCHA).
 *
 * אם בהמשך תעבור ל-server (ראה next.config.mjs), מעבירים את
 * optional/contact-route.ts ל-src/app/api/contact/route.ts ומחליפים
 * את buildWhatsAppUrl ב-fetch. אז — וגם רק אז — צריך rate-limiting
 * ו-reCAPTCHA, לפי שלב 5.
 */

type Form = { name: string; email: string; message: string; company: string }

const empty: Form = { name: '', email: '', message: '', company: '' }

export function Contact() {
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  function validate(f: Form) {
    const next: Partial<Record<keyof Form, string>> = {}
    if (f.name.trim().length < 2) next.name = 'נא להזין שם'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) next.email = 'נא להזין כתובת מייל תקינה'
    if (f.message.trim().length < 10) next.message = 'נא לכתוב לפחות 10 תווים'
    return next
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    // honeypot — בוטים ממלאים שדות נסתרים, בני אדם לא
    if (form.company) return

    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = document.getElementById(Object.keys(found)[0])
      first?.focus()
      return
    }

    const text = `שלום, הגעתי מהאתר.\n\nשם: ${form.name}\nמייל: ${form.email}\n\n${form.message}`
    window.open(
      `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const field =
    'mt-space-xs w-full rounded-sm border border-line bg-surface-card px-space-md py-space-sm ' +
    'text-lede text-ink min-h-[44px]'

  return (
    <section id="contact" className="section">
      <div className="container-content grid gap-space-xl lg:grid-cols-2">
        <div>
          <p className="section-kicker">נעים להכיר</p>
          <h2 className="section-title">צור קשר</h2>
          <p className="section-lede">
            מוזמנים לכתוב, להתקשר או פשוט לשלוח הודעה בוואטסאפ. עונים מהר.
          </p>

          <dl className="mt-space-lg space-y-space-md">
            <div>
              <dt className="text-body text-ink">טלפון</dt>
              <dd>
                <a
                  href={`tel:${site.contact.phoneIntl}`}
                  className="font-display text-title text-accent-text underline decoration-2 underline-offset-4"
                >
                  {site.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-body text-ink">מייל</dt>
              <dd>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="font-display text-title text-accent-text underline decoration-2 underline-offset-4"
                >
                  {site.contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          /*
           * מיסוך Clarity על כל הטופס. שדות קלט ממוסכים אצל Microsoft
           * בכל מצב ממילא, אבל התכונה הזו מכסה גם טקסט שמוצג בתוך
           * הטופס — למשל תצוגה מקדימה של הודעת הוואטסאפ. מופיע
           * במפורש במדיניות הפרטיות.
           * בדשבורד של Clarity: מצב מיסוך Balanced, לא Relaxed.
           */
          data-clarity-mask="true"
          className="card p-space-lg sm:p-space-xl"
        >
          <div>
            <label htmlFor="name" className="font-display text-body font-semibold text-ink">
              שם <span aria-hidden="true" className="text-accent-text">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={set('name')}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={field}
            />
            {errors.name && (
              <p id="name-error" role="alert" className="mt-space-xs text-body font-medium text-accent-text">
                {errors.name}
              </p>
            )}
          </div>

          <div className="mt-space-md">
            <label htmlFor="email" className="font-display text-body font-semibold text-ink">
              מייל <span aria-hidden="true" className="text-accent-text">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              dir="ltr"
              value={form.email}
              onChange={set('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`${field} text-start`}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-space-xs text-body font-medium text-accent-text">
                {errors.email}
              </p>
            )}
          </div>

          <div className="mt-space-md">
            <label htmlFor="message" className="font-display text-body font-semibold text-ink">
              במה אפשר לעזור? <span aria-hidden="true" className="text-accent-text">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={set('message')}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={field}
            />
            {errors.message && (
              <p id="message-error" role="alert" className="mt-space-xs text-body font-medium text-accent-text">
                {errors.message}
              </p>
            )}
          </div>

          {/* honeypot — מוסתר מהעין ומקוראי מסך, נגיש לבוטים */}
          <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
            <label htmlFor="company">אל תמלאו שדה זה</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={set('company')}
            />
          </div>

          <button
            type="submit"
            className={`${buttonBase} ${buttonVariants.primary} mt-space-lg w-full px-6 py-3 text-lede`}
          >
            שליחה בוואטסאפ
          </button>

          <p className="mt-space-sm text-center text-caption text-ink-muted">
            הכפתור פותח את וואטסאפ עם ההודעה מוכנה — אפשר לערוך לפני השליחה.
          </p>
        </form>
      </div>
    </section>
  )
}
