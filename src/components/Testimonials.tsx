import { visibleTestimonials } from '@/data/testimonials'

/*
 * ════════════════════════════════════════════════════════════════
 *  המלצות
 *
 *  כל כרטיס הוא <figure>: ציטוט קצר ב-<blockquote>, החותמים
 *  ב-<figcaption>. המכתב המלא נפתח ב-<details> נייטיב — בלי JS,
 *  ומקלדת וקורא מסך מקבלים אותו מהדפדפן.
 *
 *  הסקשן לא מוצג בכלל אם אין המלצה מאושרת.
 * ════════════════════════════════════════════════════════════════
 */

export function Testimonials() {
  if (visibleTestimonials.length === 0) return null

  return (
    <section id="testimonials" className="section">
      <div className="container-content">
        <p className="section-kicker">מה אומרים עלינו</p>
        <h2 className="section-title">המלצות</h2>
        <p className="section-lede">מכתבים שקיבלנו מלקוחות, במילים שלהם.</p>

        <ul className="mt-space-lg grid gap-space-md lg:grid-cols-2">
          {visibleTestimonials.map((t) => (
            <li key={t.id} className="card flex flex-col p-space-lg">
              <figure className="flex flex-1 flex-col">
                {/* מירכאות דקורטיביות — הציטוט עצמו כבר מסומן ב-blockquote */}
                <span
                  aria-hidden="true"
                  className="block h-7 font-display text-[48px] leading-none text-accent-text"
                >
                  ”
                </span>

                <blockquote className="mt-space-xs flex-1 text-lede text-ink">
                  <p>{t.quote}</p>
                </blockquote>

                <figcaption className="mt-space-md border-t border-line pt-space-sm">
                  {t.signers.map((s) => (
                    <p key={s.name} className="text-body text-ink">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-ink-muted">, {s.role}</span>
                    </p>
                  ))}
                  <p className="mt-space-xs font-display text-title text-teal-text">{t.org}</p>
                </figcaption>
              </figure>

              <details className="group mt-space-md">
                <summary
                  className="inline-flex cursor-pointer list-none items-center gap-space-xs rounded-sm
                             text-body font-medium text-accent-text underline decoration-2
                             underline-offset-4 [&::-webkit-details-marker]:hidden"
                >
                  <span className="group-open:hidden">לקריאת המכתב המלא</span>
                  <span className="hidden group-open:inline">סגירת המכתב</span>
                </summary>

                <div className="mt-space-sm space-y-space-sm text-body text-ink-muted">
                  {t.date && <p>{t.date}</p>}
                  {t.letter.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  <p className="text-ink">
                    {t.signers.map((s) => `${s.name}, ${s.role}`).join(' · ')}
                    <br />
                    {t.org}
                  </p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
